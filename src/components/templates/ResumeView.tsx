import React, { useState, useEffect } from 'react';
import {
  Printer,
  Copy,
  Check,
  Mail,
  Phone,
  MapPin,
  Download,
  Share2,
  Linkedin,
  Github,
  MessageCircle,
  Link as LinkIcon,
  ExternalLink,
  Globe,
  ChevronDown,
  Lock,
  Unlock,
  LogIn,
  FileText,
  FileCode,
  FileCheck,
  Shield,
} from 'lucide-react';
import { CURRICULUM_NODES, PROFILE_DATA } from '../../data/curriculumData';
import { AppLanguage, AppTheme, ArchitectureNode } from '../../types';
import { t, getNodeContent } from '../../i18n/translations';
import { useAuth } from '../../hooks/useAuth';
import { logAnalyticsEvent } from '../../services/firebaseAuth';
import { getTrackingUrl } from '../../utils/trackingLinks';
import {
  getProfileTitle,
  getProfileLocation,
  getProfileSummary,
  generateMarkdownResume,
} from '../../utils/resumeGenerator';
import { generateVectorResumePdf, PdfResumePayload } from '../../utils/pdfResumeGenerator';



interface ResumeViewProps {
  language: AppLanguage;
  theme: AppTheme;
  onOpenContact?: () => void;
  onOpenPrivacy?: () => void;
}

export const ResumeView: React.FC<ResumeViewProps> = ({
  language,
  theme,
  onOpenContact,
  onOpenPrivacy,
}) => {
  const { isAuthenticated, contact, signInWithGoogle } = useAuth();
  const [copied, setCopied] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [emailCopiedFeedback, setEmailCopiedFeedback] = useState(false);
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const email = contact?.email || '';
  const phone = contact?.phone || '';

  useEffect(() => {
    logAnalyticsEvent('cv_view', { language });
  }, [language]);

  const renderRichText = (text: string): React.ReactNode => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={idx} className="font-semibold text-zinc-900 dark:text-zinc-100 print:text-black">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const parsePeriodEndScore = (periodStr: string): number => {
    if (!periodStr) return 0;
    const p = periodStr.toLowerCase();
    if (p.includes('present') || p.includes('atual') || p.includes('présent') || p.includes('actualidad')) {
      return 99999999;
    }
    const years = periodStr.match(/\b(20\d\d|19\d\d)\b/g);
    if (!years || years.length === 0) return 19900000;
    const endYear = parseInt(years[years.length - 1], 10);
    const startYear = parseInt(years[0], 10);
    const monthMap: Record<string, number> = {
      jan: 1, ene: 1, feb: 2, fev: 2, mar: 3, apr: 4, abr: 4, avr: 4,
      may: 5, mai: 5, jun: 6, jul: 7, aug: 8, ago: 8, aou: 8, sep: 9,
      set: 9, oct: 10, out: 10, nov: 11, dec: 12, dez: 12, dic: 12,
    };
    let endMonth = 12;
    const periodParts = periodStr.split(/[-–—]/);
    const endPart = (periodParts.length > 1 ? periodParts[1] : periodParts[0]).toLowerCase();
    const numMatch = endPart.match(/\b(0?[1-9]|1[0-2])\/\d{4}\b/);
    if (numMatch) {
      endMonth = parseInt(numMatch[1], 10);
    } else {
      for (const [mName, mNum] of Object.entries(monthMap)) {
        if (endPart.includes(mName)) {
          endMonth = mNum;
          break;
        }
      }
    }
    return endYear * 10000 + endMonth * 100 + (startYear % 100);
  };

  type ResumeDisplayNode = ArchitectureNode & { bullets?: string[] };

  const getProfessionalNodes = (): ResumeDisplayNode[] => {
    const baseEmpty = {
      metricDetails: [],
      contextProblem: '',
      engineeringLesson: '',
      category: 'integration' as const,
      visualShape: 'GATEWAY_SHIELD' as const,
      lenses: ['ALL' as const, 'ARCHITECTURE' as const, 'SOFTWARE_ENG' as const],
      modeVisibility: 'digital' as const,
      position: { digital: { x: 0, y: 0 }, physical: { x: 0, y: 0 } },
      connectedTo: [] as string[],
    };

    const nexaNode: ResumeDisplayNode = {
      id: 'nexa-current-node',
      number: '00',
      layer: 'INTEGRATION',
      canvasLabel: 'Nexa Platform',
      shortTitle: 'Nexa Platform',
      company: 'Nexa Platform',
      role:
        language === 'PT'
          ? 'Engenheiro Líder de Soluções & Integração'
          : language === 'ES'
          ? 'Ingeniero Líder de Soluciones e Integración'
          : language === 'FR'
          ? 'Ingénieur Principal Solutions & Intégration'
          : 'Lead Solutions & Integration Engineer',
      period: language === 'PT' ? 'Fev 2024 – Atual' : language === 'ES' ? 'Feb 2024 – Actualidad' : language === 'FR' ? 'Fév 2024 – Présent' : 'Feb 2024 – Present',
      location: language === 'PT' ? 'São Paulo, Brasil (Remoto)' : language === 'ES' ? 'São Paulo, Brasil (Remoto)' : language === 'FR' ? 'São Paulo, Brésil (Télétravail)' : 'São Paulo, Brazil (Remote)',
      metricHighlight: 'trace_id + AWS KMS',
      businessValue: '',
      engineeringFeat: '',
      architecturalSolution: '',
      bullets:
        language === 'PT'
          ? [
              'Realizou suporte e troubleshooting de uma **plataforma multi-tenant de integração** abrangendo webhooks de parceiros em tempo real, APIs REST seguras e widget cliente JavaScript incorporável.',
              'Analisou logs JSON estruturados e diagnósticos no **AWS CloudWatch** usando **correlação ponta a ponta por trace_id** para isolar erros de integração do lado do parceiro de falhas da plataforma e guiar desenvolvedores externos até a solução.',
              'Validou payloads de API, entregas de webhooks (**HMAC-SHA256**) e fluxos de credenciais com **AWS KMS (AES-256-GCM)** utilizando suítes diagnósticas em **Postman e curl** para homologar parceiros e resolver chamados de integração.',
            ]
          : language === 'ES'
          ? [
              'Realizó soporte y troubleshooting de una **plataforma multi-tenant de integración** con webhooks de socios en tiempo real, APIs REST seguras y un widget cliente JavaScript embebible.',
              'Analizó logs JSON estructurados y diagnósticos en **AWS CloudWatch** mediante **correlación extremo a extremo con trace_id** para aislar errores de integración de socios de fallos de la plataforma y guiar a desarrolladores externos hacia la solución.',
              'Validó payloads de API, entregas de webhooks (**HMAC-SHA256**) y flujos de credenciales con **AWS KMS (AES-256-GCM)** mediante suites diagnósticas en **Postman y curl** para verificar onboarding de socios y resolver tickets de integración.',
            ]
          : language === 'FR'
          ? [
              "Assuré le support et le diagnostic d'une **plateforme d'intégration multi-tenant** couvrant des webhooks partenaires temps réel, des APIs REST sécurisées et un widget client JavaScript intégrable.",
              "Analysé des logs JSON structurés et les métriques **AWS CloudWatch** via la **corrélation trace_id bout en bout** pour isoler les erreurs d'intégration partenaires des pannes plateforme et guider les développeurs externes.",
              "Validé les payloads API, les livraisons webhooks (**HMAC-SHA256**) et les flux d'authentification **AWS KMS (AES-256-GCM)** avec des suites **Postman et curl** afin de valider l'onboarding partenaire et clôturer les tickets.",
            ]
          : [
              'Troubleshot and supported a **multi-tenant integration platform** spanning real-time partner webhooks, secure REST APIs, and an embeddable JavaScript client widget.',
              'Analyzed structured JSON logs and **AWS CloudWatch** diagnostics using end-to-end **trace_id request correlation** to isolate partner-side integration errors from platform faults and guide external developers to resolution.',
              'Validated API payloads, webhook deliveries (**HMAC-SHA256**), and **AWS KMS (AES-256-GCM)** credential flows using **Postman and curl** diagnostic suites to verify partner onboarding and resolve integration tickets.',
            ],
      technologies: ['REST APIs', 'AWS KMS', 'AWS CloudWatch', 'trace_id Logging', 'Webhooks', 'Postman', 'curl', 'TypeScript', 'Node.js', 'React'],
      ...baseEmpty,
      pt: {
        shortTitle: 'Nexa Platform',
        role: 'Engenheiro Líder de Soluções & Integração',
        canvasLabel: 'Nexa Platform',
        metricHighlight: 'trace_id + AWS KMS',
        businessValue: '',
        engineeringFeat: '',
        contextProblem: '',
        architecturalSolution: '',
        engineeringLesson: '',
        metricDetails: [],
      },
    };

    const summerhillNode: ResumeDisplayNode = {
      id: 'summerhill-consolidated-node',
      number: '01',
      layer: 'OPERATIONS',
      canvasLabel: 'Summerhill Market',
      shortTitle: 'Summerhill Market',
      company: 'Summerhill Market',
      role:
        language === 'PT'
          ? 'Líder de TI & DBA Fundador'
          : language === 'ES'
          ? 'Líder de TI y DBA Fundador'
          : language === 'FR'
          ? 'Responsable IT & DBA Fondateur'
          : 'IT Lead & Founding DBA',
      period: language === 'PT' ? 'Jul 2020 – Fev 2024' : language === 'ES' ? 'Jul 2020 – Feb 2024' : language === 'FR' ? 'Juil 2020 – Fév 2024' : 'Jul 2020 – Feb 2024',
      location: language === 'PT' ? 'Toronto, ON, Canadá' : language === 'ES' ? 'Toronto, ON, Canadá' : 'Toronto, ON, Canada',
      careerProgression:
        language === 'PT'
          ? 'Progressão de Carreira: Promovido de Operações de Loja para estruturar o departamento de TI do zero (DBA Fundador -> Líder de TI: Desenvolvedor, DBA & Estagiário de TI)'
          : language === 'ES'
          ? 'Progresión de Carrera: Promovido desde Operaciones de Tienda para crear el departamento de TI desde cero (DBA Fundador -> Líder de TI: Desarrollador, DBA y Becario de TI)'
          : language === 'FR'
          ? 'Progression : Promu depuis les Opérations Magasin pour créer le département IT de zéro (DBA Fondateur -> Responsable IT : Développeur, DBA & Stagiaire IT)'
          : 'Career Progression: Promoted from Store Operations to establish the IT department from scratch (Founding DBA -> IT Lead: Developer, DBA & IT Intern)',
      metricHighlight: '5 Stores · 500k+ tx/mo',
      businessValue: '',
      engineeringFeat: '',
      architecturalSolution: '',
      bullets:
        language === 'PT'
          ? [
              '**Estruturou a área de TI do zero** e liderou uma equipe multidisciplinar (Desenvolvedor, DBA, Estagiário de TI) em **5 lojas (500 mil+ transações/mês, 30 mil SKUs)**, conduzindo onboarding, mentoria e criação de SOPs e runbooks de troubleshooting para equipes não técnicas.',
              'Conduziu triagem, roteamento e controle de SLA de chamados no **Jira e Asana**; suportou e depurou **APIs REST em tempo real com PDVs distribuídos** (incluindo resiliência WAN/failover offline), fluxos GS1 e etiquetas eletrônicas, arquitetou **espelhamento MS SQL Server e Sybase** e executou **DR/BCP restaurando 1 mês de dados em 24 horas**.',
              'Isolou falhas multicamadas em produção entre redes físicas/lógicas, **Firewalls, VPNs**, hardware/periféricos locais e APIs utilizando **Wireshark, Postman, curl** e SQL/scripts para processamento de logs.',
            ]
          : language === 'ES'
          ? [
              '**Construyó el área de TI desde cero** y lideró un equipo multidisciplinario (Desarrollador, DBA, Becario de TI) en **5 tiendas (500k+ transacciones mensuales, 30k SKUs)**, realizando onboarding, mentoría y creación de SOPs y runbooks de troubleshooting para personal no técnico.',
              'Gestionó recepción, triaje, enrutamiento y seguimiento de SLA de tickets en **Jira y Asana**; soportó y depuró **APIs REST en tiempo real con POS distribuidos** (incluyendo resiliencia WAN/failover offline), flujos GS1 y etiquetas electrónicas, diseñó **replicación MS SQL Server y Sybase** y ejecutó **DR/BCP restaurando 1 mes de datos en 24 horas**.',
              'Aisló fallos multicapa en producción entre redes físicas/lógicas, **Firewalls, VPNs**, hardware/periféricos locales y APIs con **Wireshark, Postman, curl** y SQL/scripting para procesamiento de logs.',
            ]
          : language === 'FR'
          ? [
              '**Créé la fonction IT de zéro** et encadré une équipe pluridisciplinaire (Développeur, DBA, Stagiaire IT) sur **5 magasins (500k+ transactions/mois, 30k SKUs)**, avec onboarding, mentorat et SOP/runbooks pour le personnel non technique.',
              'Géré la réception, le triage, le routage et le suivi SLA des tickets sous **Jira et Asana** ; supporté des **APIs REST temps réel avec POS distribués** (résilience WAN/bascule hors-ligne), flux GS1 et étiquettes électroniques, conçu la **réplication MS SQL Server et Sybase** et exécuté un **DR/BCP restaurant 1 mois de données en 24 heures**.',
              "Isolé des pannes multicouches en production entre réseaux physiques/logiques, **Pare-feux, VPN**, matériel sur site et APIs à l'aide de **Wireshark, Postman, curl** et SQL/scripts d'analyse de logs.",
            ]
          : [
              '**Built the IT function from scratch** and led a multidisciplinary team (Developer, DBA, IT Intern) across **5 stores (500k+ monthly transactions, 30k SKUs)**, onboarding and mentoring staff while creating troubleshooting SOPs and runbooks for non-technical store personnel.',
              'Handled ticket intake, triage, routing, and SLA tracking in **Jira and Asana**; supported and troubleshot real-time **REST APIs with distributed POS** (including WAN/offline failover resilience), GS1 workflows, and electronic shelf tags, engineered **MS SQL Server and Sybase mirroring**, and executed **DR/BCP restoring 1 month of data within 24 hours**.',
              'Isolated multi-layer production faults across physical/logical networks, **Firewalls, VPNs**, on-site hardware/peripherals, and APIs using **Wireshark, Postman, curl**, and SQL/scripting for log processing.',
            ],
      technologies: ['Jira', 'Asana', 'Distributed POS & Peripherals', 'Electronic Shelf Tags', 'GS1 Workflows', 'REST APIs', 'Firewalls', 'VPNs', 'Wireshark', 'MS SQL Server', 'Sybase', 'Postman', 'curl', 'SQL', 'Scripting', 'DR/BCP'],
      ...baseEmpty,
      pt: {
        shortTitle: 'Summerhill Market',
        role: 'Líder de TI & DBA Fundador',
        canvasLabel: 'Summerhill Market',
        metricHighlight: '5 Lojas · 500k+ tx/mês',
        businessValue: '',
        engineeringFeat: '',
        contextProblem: '',
        architecturalSolution: '',
        engineeringLesson: '',
        metricDetails: [],
      },
    };

    const altitudeNode: ResumeDisplayNode = {
      id: 'altitude-ultra-node',
      number: '02',
      layer: 'DATABASE',
      canvasLabel: 'Altitude & Grupo Ultra',
      shortTitle: 'Altitude Software & Grupo Ultra',
      company: 'Altitude Software & Grupo Ultra',
      role:
        language === 'PT'
          ? 'Analista Desenvolvedor & Desenvolvedor de Software'
          : language === 'ES'
          ? 'Analista Desarrollador y Desarrollador de Software'
          : language === 'FR'
          ? 'Analyste Développeur & Développeur Logiciel'
          : 'Analyst Developer & Software Developer',
      period: language === 'PT' ? 'Jan 2017 – Jun 2019' : language === 'ES' ? 'Ene 2017 – Jun 2019' : language === 'FR' ? 'Jan 2017 – Juin 2019' : 'Jan 2017 – Jun 2019',
      location: language === 'PT' ? 'São Paulo, Brasil (Contrato)' : language === 'ES' ? 'São Paulo, Brasil (Contrato)' : language === 'FR' ? 'São Paulo, Brésil (Contrat)' : 'São Paulo, Brazil (Contract)',
      metricHighlight: '11 TB Reclaimed · 0 Downtime',
      businessValue: '',
      engineeringFeat: '',
      architecturalSolution: '',
      bullets:
        language === 'PT'
          ? [
              '**Recuperou 11 Terabytes de espaço em disco** em bancos de produção operando a **99% de capacidade** sem aquisição emergencial de storage e sem um minuto de downtime—expurgando dados legados desindexados de clusters de alta disponibilidade com **zero falhas de rollback transacional**.',
              'Formulou estratégia auditada de arquivamento e expurgo em lotes com salvaguardas de rollback transacional; realizou engenharia reversa de bancos legados de e-commerce, **refatorou consultas não-SARGable** e **reconstruiu estratégias de índices clusterizados**.',
            ]
          : language === 'ES'
          ? [
              '**Recuperó 11 Terabytes de espacio en disco** en bases de producción al **99% de capacidad** sin comprar hardware adicional ni causar un minuto de inactividad—depurando datos legados no indexados de clústeres de alta disponibilidad con **cero fallos de rollback transaccional**.',
              'Formuló una estrategia auditada de archivado y purga por lotes con garantías de rollback transaccional; realizó ingeniería inversa de motores legados de e-commerce, **refactorizó consultas no-SARGable** y **reconstruyó estrategias de índices agrupados**.',
            ]
          : language === 'FR'
          ? [
              "**Récupéré 11 To d'espace disque** sur des bases de production saturées à **99% de capacité** sans achat matériel ni interruption de service—en purgeant des données historiques non indexées sur des clusters haute disponibilité avec **zéro échec de rollback transactionnel**.",
              "Défini une stratégie auditée d'archivage et de purge par lots avec garanties de rollback ; rétro-ingénierie de moteurs e-commerce existants, **refactorisation de requêtes non-SARGable** et **reconstruction d'index clusterisés**.",
            ]
          : [
              '**Reclaimed 11 Terabytes of disk space** on production databases at **99% storage capacity** without buying expensive storage arrays or causing a minute of downtime—safely purging unindexed legacy data from high-availability production clusters with **zero transactional rollback failures**.',
              'Formulated an audited chunk-wise archival and purge strategy with transactional rollback safeguards; reverse-engineered legacy e-commerce database engines, **refactored non-SARGable queries**, and **rebuilt clustered index strategies**.',
            ],
      technologies: ['Jira', 'MS SQL Server', 'Sybase', 'Oracle DB', 'T-SQL Tuning', 'Index Defragmentation', 'C#', '.NET Framework'],
      ...baseEmpty,
      pt: {
        shortTitle: 'Altitude Software & Grupo Ultra',
        role: 'Analista Desenvolvedor & Desenvolvedor de Software',
        canvasLabel: 'Altitude & Grupo Ultra',
        metricHighlight: '11 TB Recuperados · 0 Downtime',
        businessValue: '',
        engineeringFeat: '',
        contextProblem: '',
        architecturalSolution: '',
        engineeringLesson: '',
        metricDetails: [],
      },
    };

    const atentoNode: ResumeDisplayNode = {
      id: 'atento-consolidated-node',
      number: '03',
      layer: 'TELECOM_CTI',
      canvasLabel: 'Atento',
      shortTitle: 'Atento',
      company: 'Atento',
      role:
        language === 'PT'
          ? 'Especialista de Suporte Tier-3 (CTI & Telecom)'
          : language === 'ES'
          ? 'Especialista de Soporte Tier-3 (CTI y Telecom)'
          : language === 'FR'
          ? 'Spécialiste Support Tier-3 (CTI & Télécoms)'
          : 'Tier-3 Support Specialist (CTI & Telecom)',
      period: language === 'PT' ? 'Out 2007 – Dez 2016' : language === 'ES' ? 'Oct 2007 – Dic 2016' : language === 'FR' ? 'Oct 2007 – Déc 2016' : 'Oct 2007 – Dec 2016',
      location: language === 'PT' ? 'São Paulo, Brasil' : language === 'ES' ? 'São Paulo, Brasil' : language === 'FR' ? 'São Paulo, Brésil' : 'São Paulo, Brazil',
      careerProgression:
        language === 'PT'
          ? 'Progressão de Carreira: Analista de Suporte (2007) -> Eng. de Suporte I (2011) -> Eng. de Suporte II (2014) -> Eng. de Suporte III (2015–2016) -> Coordenador Técnico Interino'
          : language === 'ES'
          ? 'Progresión de Carrera: Analista de Soporte (2007) -> Ing. de Soporte I (2011) -> Ing. de Soporte II (2014) -> Ing. de Soporte III (2015–2016) -> Coordinador Técnico Interino'
          : language === 'FR'
          ? 'Progression : Analyste Support (2007) -> Ing. Support I (2011) -> Ing. Support II (2014) -> Ing. Support III (2015–2016) -> Coordinateur Technique par intérim'
          : 'Career Progression: Support Analyst (2007) -> Support Eng. I (2011) -> Support Eng. II (2014) -> Support Eng. III (2015–2016) -> Acting Technical Coordinator',
      metricHighlight: '99.98% Uptime · <1h SLA',
      businessValue: '',
      engineeringFeat: '',
      architecturalSolution: '',
      bullets:
        language === 'PT'
          ? [
              'Assumiu **incidentes Tier-3 ponta a ponta** em CTI, URA/IVR, discadores preditivos (**Avaya**) e gravadores de voz/tela (**Nice Perform**) para **40.000+ estações (99,98% uptime, SLAs <1h, economia de US$ 500 mil+)** e redigiu relatórios formais e diplomáticos de RCA para grandes bancos e operadoras brasileiras.',
              'Identificou padrões sistêmicos em 100.000+ registros diários para criar playbooks, desenvolver correções automatizadas (**-99,8% no tempo de relatórios**; reduzindo **auditorias de 1 semana para 10 segundos**) e conduzir chamados com fabricantes até patches oficiais.',
              'Recebeu, abriu, triou, roteou e encerrou chamados Tier-3 em **fluxos corporativos de ITSM/ticketing**—aplicando **isolamento de falhas baseado em evidências** entre Dev, Redes (LAN/WAN, SIP/VoIP), Firewalls, SO Windows/Linux, Active Directory, Bancos de Dados ou fornecedores externos antes de escalonar.',
            ]
          : language === 'ES'
          ? [
              'Gestionó **incidentes Tier-3 extremo a extremo** en CTI, IVR, marcadores predictivos (**Avaya**) y grabadores de voz/pantalla (**Nice Perform**) para **40.000+ estaciones (99,98% uptime, SLAs <1h, US$ 500k+ ahorrados)** y redactó informes formales y diplomáticos de RCA para grandes bancos y operadoras de Brasil.',
              'Detectó patrones sistémicos en 100.000+ registros diarios para crear playbooks, automatizar correcciones (**-99,8% en tiempo de reportes**; reduciendo **auditorías de 1 semana a 10 segundos**) e impulsar tickets con proveedores hasta parches oficiales.',
              'Recibió, creó, clasificó, enrutó y cerró tickets Tier-3 en **flujos corporativos ITSM/ticketing**—aplicando **aislamiento de fallos basado en evidencias** entre Dev, Redes (LAN/WAN, SIP/VoIP), Firewalls, SO Windows/Linux, Active Directory, Bases de Datos o proveedores externos antes de escalar.',
            ]
          : language === 'FR'
          ? [
              'Piloté les **incidents Tier-3 de bout en bout** sur CTI, IVR, composeurs prédictifs (**Avaya**) et enregistreurs voix/écran (**Nice Perform**) pour **40 000+ postes (99,98% disponibilité, SLA <1h, 500k+ $US économisés)** et rédigé des rapports RCA formels et diplomatiques pour les grandes banques et opérateurs brésiliens.',
              "Identifié des schémas systémiques sur 100 000+ enregistrements quotidiens pour rédiger des playbooks, automatiser les correctifs (**-99,8% temps de reporting** ; **audits réduits d'1 semaine à 10 secondes**) et suivre les tickets fournisseurs jusqu'aux correctifs officiels.",
              "Reçu, créé, trié, routé et clôturé les tickets Tier-3 dans des **workflows ITSM d'entreprise**—appliquant une **isolation de panne basée sur les preuves** entre Dev, Réseaux (LAN/WAN, SIP/VoIP), Pare-feux, OS Windows/Linux, Active Directory, Bases de Données ou éditeurs externes avant escalade.",
            ]
          : [
              'Owned **Tier-3 incidents end-to-end** across CTI, IVR, predictive dialers (**Avaya**), and voice/screen recorders (**Nice Perform**) for **40,000+ workstations (99.98% uptime, <1-hour SLAs, US$ 500k+ saved)** and authored formal diplomatic client RCA reports for major Brazilian banks and telecoms.',
              'Uncovered systemic patterns across 100,000+ daily records to create playbooks, build automated fixes (**-99.8% reporting time**; reducing **audits from 1 week to 10 seconds**), and drive vendor tickets to official patches.',
              'Received, created, triaged, routed, and closed Tier-3 incident tickets across **enterprise ITSM ticketing workflows**—enforcing **evidence-based fault isolation** across Dev, Networks (LAN/WAN, SIP/VoIP), Firewalls, Windows/Linux OS, Active Directory, Databases, or external vendors before escalating.',
            ],
      technologies: ['Enterprise ITSM / Ticketing Workflows', 'Tier-3 Support', 'CTI / IVR / Dialers (Avaya, Nice Perform)', 'Active Directory', 'TCP/IP & Routing', 'SIP / VoIP', 'Windows & Linux OS', 'Firewalls', 'Bash / Batch Scripting', 'T-SQL Automation', 'RCA Reports'],
      ...baseEmpty,
      pt: {
        shortTitle: 'Atento',
        role: 'Especialista de Suporte Tier-3 (CTI & Telecom)',
        canvasLabel: 'Atento',
        metricHighlight: '99,98% Uptime · <1h SLA',
        businessValue: '',
        engineeringFeat: '',
        contextProblem: '',
        architecturalSolution: '',
        engineeringLesson: '',
        metricDetails: [],
      },
    };

    return [nexaNode, summerhillNode, altitudeNode, atentoNode];
  };

  const getSkillsList = () =>
    language === 'PT'
      ? [
          { category: 'Liderança de Suporte & Operações ITSM', items: 'Ownership de Incidentes Tier-2 / Tier-3 & Triagem de Chamados (Abertura, Roteamento, Escalonamento e Fechamento), Análise de Causa-Raiz (RCA), Governança de SLA (<1h), Playbooks, Runbooks & Base de Conhecimento (SOPs), Mentoria & Onboarding, Plataformas de Ticketing & Fluxos (Jira, Asana, Enterprise ITSM).' },
          { category: 'Hardware, Periféricos & Redes', items: 'Redes Físicas e Lógicas (TCP/IP, LAN/WAN), Firewalls, VPNs, Wireshark, SO Windows & Linux, Active Directory, PDVs/POS Distribuídos & Periféricos, Etiquetas Eletrônicas / Fluxos GS1, CTI / IVR / SIP & VoIP, Troubleshooting Remoto e On-Site.' },
          { category: 'APIs, Cloud & Observabilidade', items: 'APIs RESTful, Postman, curl, AWS (CloudWatch Logs/Metrics, KMS Encryption, API Gateway, Lambda), Rastreabilidade Ponta a Ponta (trace_id), Telemetria & Verificação de Webhooks, Análise de Logs & Alertas.' },
          { category: 'Bancos de Dados & Engenharia', items: 'MS SQL Server, Sybase (Espelhamento/Integração), Oracle DB, PostgreSQL, C# (.NET Core), TypeScript, Node.js, React, Python, T-SQL, Bash / Shell Scripting, Docker, DR/BCP.' },
        ]
      : language === 'ES'
      ? [
          { category: 'Liderazgo de Soporte y Operaciones ITSM', items: 'Ownership de Incidentes Tier-2 / Tier-3 y Triaje de Tickets (Recepción, Enrutamiento, Escalación y Cierre), Análisis de Causa Raíz (RCA), Gobernanza SLA (<1h), Playbooks, Runbooks y Base de Conocimiento (SOPs), Mentoría y Onboarding, Plataformas de Ticketing y Flujos (Jira, Asana, Enterprise ITSM).' },
          { category: 'Hardware, Periféricos y Redes', items: 'Redes Físicas y Lógicas (TCP/IP, LAN/WAN), Firewalls, VPNs, Wireshark, SO Windows y Linux, Active Directory, POS Distribuidos y Periféricos, Etiquetas Electrónicas / Flujos GS1, CTI / IVR / SIP y VoIP, Troubleshooting Remoto y On-Site.' },
          { category: 'APIs, Cloud y Observabilidad', items: 'APIs RESTful, Postman, curl, AWS (CloudWatch Logs/Metrics, KMS Encryption, API Gateway, Lambda), Trazabilidad Extremo a Extremo (trace_id), Telemetría y Verificación de Webhooks, Análisis de Logs y Alertas.' },
          { category: 'Bases de Datos e Ingeniería', items: 'MS SQL Server, Sybase (Replicación/Integración), Oracle DB, PostgreSQL, C# (.NET Core), TypeScript, Node.js, React, Python, T-SQL, Bash / Shell Scripting, Docker, DR/BCP.' },
        ]
      : language === 'FR'
      ? [
          { category: 'Leadership Support & Opérations ITSM', items: "Gestion d'Incidents Tier-2 / Tier-3 & Triage (Réception, Routage, Escalade & Clôture), Analyse de Cause Racine (RCA), Gouvernance SLA (<1h), Playbooks, Runbooks & Base de Connaissances (SOP), Mentorat & Onboarding, Plateformes ITSM & Tickets (Jira, Asana, Enterprise ITSM)." },
          { category: 'Matériel, Périphériques & Réseaux', items: 'Réseaux Physiques et Logiques (TCP/IP, LAN/WAN), Pare-feux, VPN, Wireshark, OS Windows & Linux, Active Directory, POS Distribués & Périphériques, Étiquettes Électroniques / GS1, CTI / IVR / SIP & VoIP, Dépannage à Distance & Sur Site.' },
          { category: 'APIs, Cloud & Observabilité', items: 'APIs RESTful, Postman, curl, AWS (CloudWatch Logs/Metrics, KMS Encryption, API Gateway, Lambda), Traçabilité Bout en Bout (trace_id), Télémétrie & Vérification Webhooks, Analyse de Logs & Alerting.' },
          { category: 'Bases de Données & Ingénierie', items: 'MS SQL Server, Sybase (Réplication/Intégration), Oracle DB, PostgreSQL, C# (.NET Core), TypeScript, Node.js, React, Python, T-SQL, Bash / Shell Scripting, Docker, DR/BCP.' },
        ]
      : [
          { category: 'Support Leadership & ITSM Operations', items: 'Tier-2 / Tier-3 Incident Ownership & Ticket Triage (Intake, Routing, Escalation & Closure), Root Cause Analysis (RCA), SLA Governance (<1h), Playbooks, Runbooks & Knowledge Base (SOPs), Team Mentoring & Onboarding, Ticketing & Workflow Platforms (Jira, Asana, Enterprise ITSM).' },
          { category: 'Hardware, Peripherals & Networking', items: 'Physical & Logical Networking (TCP/IP, LAN/WAN), Firewalls, VPNs, Wireshark, Windows & Linux OS, Active Directory, Distributed POS & Store Peripherals, Electronic Shelf Tags / GS1 Workflows, CTI / IVR / SIP & VoIP, Remote On-Site Troubleshooting.' },
          { category: 'APIs, Cloud & Observability', items: 'RESTful APIs, Postman, curl, AWS (CloudWatch Logs/Metrics, KMS Encryption, API Gateway, Lambda), End-to-End Traceability (trace_id), Webhook Telemetry & Verification, Log Analysis & Alerting.' },
          { category: 'Databases & Engineering', items: 'MS SQL Server, Sybase (Mirroring/Integration), Oracle DB, PostgreSQL, C# (.NET Core), TypeScript, Node.js, React, Python, T-SQL, Bash / Shell Scripting, Docker, DR/BCP.' },
        ];

  const getDegreesList = () =>
    language === 'PT'
      ? [
          {
            title: 'Bacharelado em Ciência da Computação',
            institution: 'Universidade Estácio de Sá (Estácio)',
            period: '2023 – Nov 2026 (Concluído)',
            coursework: 'Protocolos de Redes, Microcontroladores & IoT, Sistemas Distribuídos & Computação Paralela, Computação em Nuvem, Big Data, Algoritmos em Grafos, Inteligência Artificial.',
          },
          {
            title: 'Tecnólogo em Jogos Digitais & Arquitetura de Software',
            institution: 'Universidade Cruzeiro do Sul (UNICSUL)',
            period: '2013 – 2014',
            wesEquivalency: 'Equivalência Acadêmica Canadense (WES): Canadian Two-Year Post-Secondary Diploma',
            coursework: 'Otimização de Framerate, Matemática Vetorial, Física de Sistemas, Gestão Determinística de Memória, C#, T-SQL.',
          },
        ]
      : language === 'ES'
      ? [
          {
            title: 'Grado en Ciencias de la Computación',
            institution: 'Universidade Estácio de Sá (Estácio)',
            period: '2023 – Nov 2026 (Graduado)',
            coursework: 'Protocolos de Red, Microcontroladores e IoT, Sistemas Distribuidos y Computación Paralela, Cloud Computing, Big Data, Algoritmos de Grafos, Inteligencia Artificial.',
          },
          {
            title: 'Tecnólogo en Desarrollo de Juegos y Arquitectura de Software',
            institution: 'Universidade Cruzeiro do Sul (UNICSUL)',
            period: '2013 – 2014',
            wesEquivalency: 'Evaluación Académica Canadiense (WES): Canadian Two-Year Post-Secondary Diploma',
            coursework: 'Optimización de Framerate, Matemática Vectorial, Física de Sistemas, Gestión Determinista de Memoria, C#, T-SQL.',
          },
        ]
      : language === 'FR'
      ? [
          {
            title: 'Licence (B.Sc.) en Informatique',
            institution: 'Universidade Estácio de Sá (Estácio)',
            period: '2023 – Nov 2026 (Diplômé)',
            coursework: 'Protocoles Réseau, Microcontrôleurs & IoT, Systèmes Distribués & Calcul Parallèle, Cloud Computing, Big Data, Algorithmes de Graphes, Intelligence Artificielle.',
          },
          {
            title: 'Diplôme Technologique en Développement de Jeux & Architecture Logicielle',
            institution: 'Universidade Cruzeiro do Sul (UNICSUL)',
            period: '2013 – 2014',
            wesEquivalency: 'Équivalence Académique Canadienne (WES) : Canadian Two-Year Post-Secondary Diploma',
            coursework: 'Optimisation Framerate, Mathématiques Vectorielles, Physique Système, Gestion Déterministe de Mémoire, C#, T-SQL.',
          },
        ]
      : [
          {
            title: 'Bachelor of Science in Computer Science',
            institution: 'Universidade Estácio de Sá (Estácio)',
            period: '2023 – Nov 2026 (Graduated)',
            coursework: 'Network Protocols, Microcontrollers & IoT, Distributed Systems & Parallel Computing, Cloud Computing, Big Data, Graph Algorithms, Artificial Intelligence.',
          },
          {
            title: 'Associate Degree in Game Development & Software Architecture',
            institution: 'Universidade Cruzeiro do Sul (UNICSUL)',
            period: '2013 – 2014',
            wesEquivalency: 'Canadian Educational Credential Assessment (WES): Canadian Two-Year Post-Secondary Diploma',
            coursework: 'Framerate Optimization, Vector Mathematics, System Physics, Deterministic Memory Management, C#, T-SQL.',
          },
        ];

  const getCertificationsList = () =>
    language === 'PT'
      ? [
          { title: 'Certificação Especialista Linux (Admin, Network Servers & Security)', markdown: '**Certificação Especialista Linux (Admin, Network Servers & Security)** — 4Linux' },
          { title: 'Redes de Computadores & Infraestrutura — Impacta Tecnologia · Montagem e Manutenção de Hardware — SENAI', markdown: '**Redes de Computadores & Infraestrutura** — Impacta Tecnologia · **Montagem e Manutenção de Hardware** — SENAI' },
          { title: 'Telecomunicações Críticas & Sistemas CTI', markdown: '**Telecomunicações Críticas & Sistemas CTI** — Avaya (Nice Perform) & ddCom Systems' },
          { title: 'SQL Tuning & Otimização de Queries (MSSQL / Oracle) · Padrões de Projeto GoF & Clean Architecture em C# · GitFlow & CI', markdown: '**SQL Tuning & Otimização de Queries (MSSQL / Oracle)** · **Padrões de Projeto GoF & Clean Architecture em C#** · **GitFlow & CI**' },
          { title: 'Extensão Universitária em Desenvolvimento de Games com Unity 3D', markdown: '**Extensão Universitária em Desenvolvimento de Games com Unity 3D** — Pontifícia Universidade Católica de São Paulo (PUC-SP) (48 horas, 2016)' },
        ]
      : language === 'ES'
      ? [
          { title: 'Certificación Especialista Linux (Admin, Network Servers & Security)', markdown: '**Certificación Especialista Linux (Admin, Network Servers & Security)** — 4Linux' },
          { title: 'Redes de Computadoras e Infraestructura — Impacta Tecnologia · Ensamblaje y Mantenimiento de Hardware — SENAI', markdown: '**Redes de Computadoras e Infraestructura** — Impacta Tecnologia · **Ensamblaje y Mantenimiento de Hardware** — SENAI' },
          { title: 'Telecomunicaciones Críticas y Sistemas CTI', markdown: '**Telecomunicaciones Críticas y Sistemas CTI** — Avaya (Nice Perform) & ddCom Systems' },
          { title: 'SQL Tuning & Query Optimization (MSSQL / Oracle) · GoF Design Patterns & Clean Architecture in C# · GitFlow & CI', markdown: '**SQL Tuning & Query Optimization (MSSQL / Oracle)** · **GoF Design Patterns & Clean Architecture in C#** · **GitFlow & CI**' },
          { title: 'Extensión Universitaria en Desarrollo de Juegos con Unity 3D', markdown: '**Extensión Universitaria en Desarrollo de Juegos con Unity 3D** — Pontifícia Universidade Católica de São Paulo (PUC-SP) (48 horas, 2016)' },
        ]
      : language === 'FR'
      ? [
          { title: 'Certification Spécialiste Linux (Admin, Network Servers & Security)', markdown: '**Certification Spécialiste Linux (Admin, Network Servers & Security)** — 4Linux' },
          { title: 'Réseaux Informatiques & Infrastructure — Impacta Tecnologia · Assemblage & Maintenance Matérielle — SENAI', markdown: '**Réseaux Informatiques & Infrastructure** — Impacta Tecnologia · **Assemblage & Maintenance Matérielle** — SENAI' },
          { title: 'Télécommunications Critiques & Systèmes CTI', markdown: '**Télécommunications Critiques & Systèmes CTI** — Avaya (Nice Perform) & ddCom Systems' },
          { title: 'SQL Tuning & Query Optimization (MSSQL / Oracle) · GoF Design Patterns & Clean Architecture in C# · GitFlow & CI', markdown: '**SQL Tuning & Query Optimization (MSSQL / Oracle)** · **GoF Design Patterns & Clean Architecture in C#** · **GitFlow & CI**' },
          { title: 'Extension Universitaire en Développement de Jeux Unity 3D', markdown: '**Extension Universitaire en Développement de Jeux Unity 3D** — Pontifícia Universidade Católica de São Paulo (PUC-SP) (48 heures, 2016)' },
        ]
      : [
          { title: 'Linux Specialist Certification (Admin, Network Servers & Security)', markdown: '**Linux Specialist Certification (Admin, Network Servers & Security)** — 4Linux' },
          { title: 'Computer Networks & Infrastructure — Impacta Tecnologia · Computer Hardware Assembly & Maintenance — SENAI', markdown: '**Computer Networks & Infrastructure** — Impacta Tecnologia · **Computer Hardware Assembly & Maintenance** — SENAI' },
          { title: 'Critical Telecommunications & CTI Systems', markdown: '**Critical Telecommunications & CTI Systems** — Avaya (Nice Perform) & ddCom Systems' },
          { title: 'SQL Tuning & Query Optimization (MSSQL / Oracle) · GoF Design Patterns & Clean Architecture in C# · GitFlow & CI', markdown: '**SQL Tuning & Query Optimization (MSSQL / Oracle)** · **GoF Design Patterns & Clean Architecture in C#** · **GitFlow & CI**' },
          { title: 'University Extension in Game Development with Unity 3D', markdown: '**University Extension in Game Development with Unity 3D** — Pontifícia Universidade Católica de São Paulo (PUC-SP) (48 hours, 2016)' },
        ];

  const getLanguagesLineText = () =>
    language === 'PT'
      ? 'Inglês: Fluente / Proficiência Profissional Plena (CEFR C1 — 3,5+ Anos de Experiência no Canadá) | Português: Nativo (CEFR C2) | Espanhol: Elementar (A2) | Francês: Elementar (A2)'
      : language === 'ES'
      ? 'Inglés: Fluido / Competencia Profesional Plena (CEFR C1 — 3,5+ Años de Experiencia en Canadá) | Portugués: Nativo (CEFR C2) | Español: Elemental (A2) | Francés: Elemental (A2)'
      : language === 'FR'
      ? "Anglais: Courant / Maîtrise Professionnelle Complète (CEFR C1 — 3,5+ Ans d'Expérience au Canada) | Portugais: Natif (CEFR C2) | Espagnol: Élémentaire (A2) | Français: Élémentaire (A2)"
      : 'English: Fluent / Full Professional Working Proficiency (CEFR C1 — 3.5+ Years Canadian Work Experience) | Portuguese: Native (CEFR C2) | Spanish: Elementary (A2) | French: Elementary (A2)';

  const buildPdfPayload = (): PdfResumePayload => {
    const nodes = getProfessionalNodes();
    const experiences = nodes.map((node) => ({
      company: node.company,
      role: node.role,
      period: node.period,
      location: node.location,
      careerProgression: node.careerProgression,
      bullets: node.bullets || [],
      technologies: node.technologies,
    }));

    return {
      language,
      fullName: PROFILE_DATA.name,
      headline: getProfileTitle(language),
      locationLine: getProfileLocation(language),
      email,
      phone,
      linkedinUrl: 'https://linkedin.com/in/thaleseverardo',
      linkedinLabel: 'linkedin.com/in/thaleseverardo',
      githubUrl: 'https://github.com/thaleseverardo',
      githubLabel: 'github.com/thaleseverardo',
      portfolioUrl: 'https://thaleseverardo.github.io/thales-everardo-cv/',
      portfolioLabel: 'thaleseverardo.github.io/thales-everardo-cv',
      summaryTitle: t(language, 'resume.executiveSummary'),
      summaryText: getProfileSummary(language),
      experienceTitle: t(language, 'resume.coreExperience'),
      experiences,
      skillsTitle:
        language === 'PT'
          ? 'COMPETÊNCIAS TÉCNICAS & OPERACIONAIS'
          : language === 'FR'
          ? 'COMPÉTENCES TECHNIQUES'
          : language === 'ES'
          ? 'COMPETENCIAS TÉCNICAS'
          : 'TECHNICAL SKILLS & COMPETENCIES',
      skills: getSkillsList(),
      educationTitle:
        language === 'PT'
          ? 'FORMAÇÃO ACADÊMICA & CREDENCIAIS'
          : language === 'FR'
          ? 'FORMATION & DIPLÔMES'
          : language === 'ES'
          ? 'EDUCACIÓN Y CREDENCIALES'
          : 'EDUCATION & CREDENTIALS',
      degrees: getDegreesList(),
      certificationsTitle:
        language === 'PT'
          ? 'CERTIFICAÇÕES & CURSOS ESPECIALIZADOS'
          : language === 'FR'
          ? 'CERTIFICATIONS & FORMATIONS SPÉCIALISÉES'
          : language === 'ES'
          ? 'CERTIFICACIONES Y CURSOS ESPECIALIZADOS'
          : 'CERTIFICATIONS & SPECIALIZED COURSES',
      certifications: getCertificationsList(),
      languagesTitle:
        language === 'PT'
          ? 'IDIOMAS'
          : language === 'FR'
          ? 'LANGUES'
          : language === 'ES'
          ? 'IDIOMAS'
          : 'LANGUAGES',
      languagesLine: getLanguagesLineText(),
    };
  };

  const handleGeneratePdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    logAnalyticsEvent('cv_download', { extension: 'pdf', language });

    try {
      await generateVectorResumePdf(buildPdfPayload());
    } catch (err) {
      console.error('Falha ao gerar arquivo PDF vetorial:', err);
    } finally {
      setIsGeneratingPdf(false);
      setShowDownloadMenu(false);
    }
  };

  const getShareUrl = () => {
    if (typeof window !== 'undefined') {
      const base = import.meta.env.BASE_URL.replace(/\/$/, '');
      return `${window.location.origin}${base}/?lang=${language.toLowerCase()}`;
    }
    return '';
  };

  const downloadStaticFile = (extension: 'txt' | 'md') => {
    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    const filename = `Thales_Everardo_CV_${language}.${extension}`;
    const fileUrl = `${base}/resumes/${filename}`;

    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    logAnalyticsEvent('cv_download', { extension, language });

    setShowDownloadMenu(false);
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(generateMarkdownResume(language, isAuthenticated, email, phone));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignora falha de permissão sem gerar falso positivo
    }
  };

  const handleCopyPdfLink = async () => {
    const shareUrl = getShareUrl();
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => {
        setCopiedLink(false);
        setShowShareMenu(false);
      }, 1800);
    } catch {
      setShowShareMenu(false);
    }
  };

  const handleShareWhatsApp = () => {
    const shareUrl = getShareUrl();
    const msg = `${t(language, 'resume.shareWhatsAppMsg')}${shareUrl}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    setShowShareMenu(false);
  };

  const handleShareLinkedIn = () => {
    const shareUrl = getShareUrl();
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setShowShareMenu(false);
  };

  const handleShareEmail = async () => {
    const shareUrl = getShareUrl();
    const subject = t(language, 'resume.shareEmailSubject');
    const body = t(language, 'resume.shareEmailBody').replace('{url}', shareUrl);

    const mailtoUrl = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const anchor = document.createElement('a');
    anchor.href = mailtoUrl;
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    try {
      await navigator.clipboard.writeText(shareUrl);
      setEmailCopiedFeedback(true);
      setTimeout(() => {
        setEmailCopiedFeedback(false);
        setShowShareMenu(false);
      }, 1800);
    } catch {
      setShowShareMenu(false);
    }
  };

  const handleNativeShare = async () => {
    const shareUrl = getShareUrl();
    const title = `Thales Everardo - CV (${language})`;
    const text = `${PROFILE_DATA.name} - ${getProfileTitle(language)}`;

    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({ title, text, url: shareUrl });
        setShowShareMenu(false);
      }
    } catch {}
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-2 sm:px-6 pt-3 pb-20 sm:py-8 flex-1 animate-in fade-in duration-200 print:p-0 print:m-0 print:max-w-none print:w-full print:block">
      {/* 1. BARRA SUPERIOR DE AÇÕES EXECUTIVAS */}
      <div className="mb-6 flex items-center justify-end gap-2 print:hidden select-none">
        {/* GRUPO DE UTILITÁRIOS: COPIAR MARKDOWN + IMPRIMIR + COMPARTILHAR */}
        <div
          className={`flex items-center h-9 rounded-xl border overflow-hidden divide-x ${
            theme === 'dark'
              ? 'bg-zinc-950 border-zinc-800 divide-zinc-800 text-zinc-300'
              : 'bg-white border-zinc-200 divide-zinc-200 text-zinc-700 shadow-2xs'
          }`}
        >
          {/* COPIAR MARKDOWN */}
          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="h-full px-2.5 sm:px-3 flex items-center gap-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer text-xs font-mono"
            title={copied ? t(language, 'resume.copied') : t(language, 'resume.copy')}
            aria-label={t(language, 'resume.copy')}
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 opacity-70" />}
            <span className="hidden sm:inline font-medium">
              {copied ? t(language, 'resume.copied') : 'Markdown'}
            </span>
          </button>

          {/* IMPRIMIR (EXCLUSIVO PARA DESKTOP) */}
          <button
            type="button"
            onClick={handlePrint}
            className="hidden sm:flex h-full px-2.5 sm:px-3 items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
            title={t(language, 'resume.print')}
            aria-label={t(language, 'resume.print')}
          >
            <Printer className="w-3.5 h-3.5 opacity-70" />
          </button>

          {/* COMPARTILHAR */}
          <div className="relative h-full flex items-center">
            <button
              type="button"
              onClick={() => {
                setShowShareMenu((prev) => !prev);
                setShowDownloadMenu(false);
              }}
              className={`h-full px-2.5 sm:px-3 flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer ${
                showShareMenu ? 'bg-zinc-200 dark:bg-zinc-900 text-blue-600 dark:text-blue-400' : ''
              }`}
              title={t(language, 'resume.shareResume')}
              aria-expanded={showShareMenu}
            >
              <Share2 className="w-3.5 h-3.5 opacity-70" />
            </button>

            {showShareMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowShareMenu(false)} />
                <div className="absolute top-full right-0 mt-2 w-54 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-2xl overflow-hidden z-50 font-mono text-xs animate-in fade-in zoom-in-95 duration-100">
                  <div className="px-3.5 py-2 text-[10px] font-bold opacity-60 uppercase border-b border-zinc-100 dark:border-zinc-800 tracking-wider">
                    {t(language, 'resume.shareResume')}
                  </div>
                  <button
                    onClick={handleShareWhatsApp}
                    className="w-full text-left px-3.5 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-zinc-800 dark:text-zinc-200 border-b border-zinc-100 dark:border-zinc-800/80 flex items-center gap-2.5 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>WhatsApp</span>
                  </button>
                  <button
                    onClick={handleShareLinkedIn}
                    className="w-full text-left px-3.5 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-zinc-800 dark:text-zinc-200 border-b border-zinc-100 dark:border-zinc-800/80 flex items-center gap-2.5 cursor-pointer"
                  >
                    <Linkedin className="w-4 h-4 text-[#0A66C2] shrink-0" />
                    <span>LinkedIn</span>
                  </button>
                  <button
                    onClick={handleShareEmail}
                    className="w-full text-left px-3.5 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-zinc-800 dark:text-zinc-200 border-b border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                      <span>E-mail</span>
                    </span>
                    {emailCopiedFeedback && (
                      <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                        {t(language, 'resume.linkCopied')}
                      </span>
                    )}
                  </button>
                  {typeof navigator !== 'undefined' && 'share' in navigator && (
                    <button
                      onClick={handleNativeShare}
                      className="w-full text-left px-3.5 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-zinc-800 dark:text-zinc-200 border-b border-zinc-100 dark:border-zinc-800/80 flex items-center gap-2.5 cursor-pointer"
                    >
                      <ExternalLink className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
                      <span>{t(language, 'resume.otherApps')}</span>
                    </button>
                  )}
                  <button
                    onClick={handleCopyPdfLink}
                    className="w-full text-left px-3.5 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-zinc-800 dark:text-zinc-200 flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      {copiedLink ? (
                        <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      ) : (
                        <LinkIcon className="w-4 h-4 opacity-60 shrink-0" />
                      )}
                      <span className="truncate">
                        {copiedLink
                          ? t(language, 'resume.linkCopied')
                          : t(language, 'resume.copyPdfLink')}
                      </span>
                    </span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* CTA PRIMÁRIO: BAIXAR MULTIFORMATO */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowDownloadMenu((prev) => !prev);
              setShowShareMenu(false);
            }}
            className="h-9 px-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-sans text-xs font-semibold tracking-wide transition-all shadow-md shadow-blue-900/20 ring-1 ring-inset ring-white/20 flex items-center gap-1.5 cursor-pointer active:scale-95"
            title={t(language, 'resume.staticDownload')}
            aria-expanded={showDownloadMenu}
          >
            <Download className="w-3.5 h-3.5" />
            <span>
              {language === 'PT'
                ? 'Baixar'
                : language === 'ES'
                ? 'Descargar'
                : language === 'FR'
                ? 'Télécharger'
                : 'Download'}
            </span>
            <ChevronDown className={`w-3 h-3 transition-transform ${showDownloadMenu ? 'rotate-180' : ''}`} />
          </button>

          {showDownloadMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowDownloadMenu(false)} />
              <div className="absolute top-full right-0 mt-2.5 w-64 rounded-2xl border border-zinc-200/90 dark:border-white/10 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-2xl shadow-2xl shadow-black/70 overflow-hidden z-50 font-sans animate-in fade-in zoom-in-95 duration-150">
                <div className="px-4 py-2.5 text-[11px] font-semibold tracking-wider text-zinc-400 dark:text-zinc-500 uppercase border-b border-zinc-100 dark:border-white/5">
                  {t(language, 'resume.staticDownload')}
                </div>
                <div className="p-1.5 space-y-0.5">
                  <button
                    onClick={handleGeneratePdf}
                    disabled={isGeneratingPdf}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/70 transition-colors flex items-center justify-between cursor-pointer group disabled:opacity-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 flex items-center justify-center shrink-0 text-red-500 dark:text-red-400">
                        {isGeneratingPdf ? (
                          <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <FileCheck className="w-4.5 h-4.5" />
                        )}
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                          {isGeneratingPdf
                            ? language === 'PT'
                              ? 'Gerando arquivo...'
                              : language === 'ES'
                              ? 'Generando archivo...'
                              : language === 'FR'
                              ? 'Génération du fichier...'
                              : 'Generating file...'
                            : t(language, 'resume.formatPdfTitle')}
                        </div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{t(language, 'resume.formatPdfSub')}</div>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => downloadStaticFile('txt')}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/70 transition-colors flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 flex items-center justify-center shrink-0 text-blue-500 dark:text-blue-400">
                        <FileText className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{t(language, 'resume.formatTxtTitle')}</div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{t(language, 'resume.formatTxtSub')}</div>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => downloadStaticFile('md')}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/70 transition-colors flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 flex items-center justify-center shrink-0 text-emerald-500 dark:text-emerald-400">
                        <FileCode className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{t(language, 'resume.formatMdTitle')}</div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{t(language, 'resume.formatMdSub')}</div>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* 2. BLOCO MODULAR DE CONTATO (NÍVEL WORKSPACE APP, FORA DO CURRÍCULO) */}
      {!isAuthenticated && (
        <div
          data-nosnippet="true"
          className={`mb-6 rounded-xl border divide-y overflow-hidden transition-all print:hidden ${
            theme === 'dark'
              ? 'bg-zinc-950/80 border-zinc-800 divide-zinc-800/80 text-zinc-200 shadow-xs'
              : 'bg-white border-zinc-200 divide-zinc-200 text-zinc-800 shadow-xs'
          }`}
        >
          {/* CABEÇALHO DO BLOCO: TÍTULO EXECUTIVO + SALVAGUARDA DE PRIVACIDADE */}
          <div className="px-4 py-2 bg-zinc-50/90 dark:bg-zinc-900/50 flex items-center justify-between">
            <h2 className="font-sans font-semibold text-xs text-zinc-900 dark:text-zinc-100 tracking-tight">
              {t(language, 'resume.gateTitle')}
            </h2>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-[10.5px] font-sans text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300 transition-colors flex items-center gap-1.5 cursor-pointer hover:underline"
            >
              <span>{t(language, 'footer.privacyLink')}</span>
            </button>
          </div>

          {/* LINHA 1: LINKEDIN COM CADEADO ABERTO (CANAL LIVRE / PÚBLICO) */}
          <div className="p-3.5 sm:px-4 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-2.5 pr-2 min-w-0">
              <Unlock className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5 sm:mt-0" strokeWidth={1.8} />
              <p className="font-sans text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {t(language, 'resume.gateRow1')}
              </p>
            </div>
            <a
              href="https://linkedin.com/in/thaleseverardo"
              target="_blank"
              rel="me noopener noreferrer"
              onClick={() => logAnalyticsEvent('social_outbound', { platform: 'linkedin', source: 'gate_web' })}
              className="h-8 font-sans font-medium text-xs text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 transition-colors flex items-center justify-center gap-1 shrink-0 cursor-pointer active:scale-95 group/link"
            >
              <span className="group-hover/link:underline">{t(language, 'auth.connectLinkedIn')}</span>
              <ExternalLink className="w-3 h-3 opacity-80 group-hover/link:opacity-100 shrink-0 transition-opacity" />
            </a>
          </div>

          {/* LINHA 2: LOGIN COM CADEADO FECHADO (CANAL PROTEGIDO POR CREDENCIAIS) */}
          <div className="p-3.5 sm:px-4 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-2.5 pr-2 min-w-0">
              <Lock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5 sm:mt-0" strokeWidth={1.8} />
              <p className="font-sans text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {t(language, 'resume.gateRow2')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (onOpenContact) onOpenContact();
                else signInWithGoogle();
              }}
              className="h-8 px-3.5 rounded-lg font-sans text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-900 shadow-xs transition-colors flex items-center justify-center gap-1.5 shrink-0 cursor-pointer active:scale-95"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{t(language, 'resume.gateButton')}</span>
            </button>
          </div>
        </div>
      )}

      {/* 3. CORPO DO CV TIMBRADO (CONTAINER PURO DO DOCUMENTO EXECUTIVO - PADRÃO WYSIWYG) */}
      <article
        id="printable-resume-card"
        lang={language === 'PT' ? 'pt-BR' : language === 'ES' ? 'es-ES' : language === 'FR' ? 'fr-FR' : 'en-US'}
        className={`w-full cv-sheet-font leading-relaxed text-[13px] print:border-none print:shadow-none print:p-0 print:m-0 print:text-black p-5 sm:p-10 rounded-2xl border transition-all ${
          theme === 'dark'
            ? 'bg-[#0c0c0f]/80 border-zinc-800/80 text-zinc-200 shadow-xs'
            : 'bg-white border-zinc-200/90 text-zinc-800 shadow-xs'
        }`}
      >
        {/* CABEÇALHO DO CURRÍCULO (PADRÃO EXECUTIVO WYSIWYG: TELA & IMPRESSÃO IDÊNTICAS) */}
        <div className="border-b pb-4 sm:pb-5 mb-5 dark:border-zinc-800 border-zinc-200 print:border-zinc-300 print:pb-3 print:mb-3.5 overflow-hidden">
          <h1 className="text-[clamp(0.95rem,4.3vw,1.65rem)] font-bold tracking-tight whitespace-nowrap text-zinc-900 dark:text-zinc-100 leading-tight print:text-black">
            {PROFILE_DATA.name.toUpperCase()}
          </h1>
          <div className="text-[clamp(0.68rem,2.5vw,0.875rem)] font-medium text-zinc-700 dark:text-zinc-300 mt-1 flex flex-wrap sm:flex-nowrap items-center gap-x-2 gap-y-0.5 tracking-tight leading-tight print:text-zinc-800 print:text-[10pt]">
            <span>{getProfileTitle(language)}</span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-sans text-zinc-700 dark:text-zinc-300 leading-snug print:text-[9pt] print:mt-1.5">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0 -translate-y-px print:text-zinc-600" />
              <span className="font-medium">{getProfileLocation(language)}</span>
            </div>
          </div>

          {/* 1. LINHA DE CONTATOS INTERATIVA (EXCLUSIVA DE TELA, OCULTA NA IMPRESSÃO) */}
          <div className="mt-2 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-y-1.5 sm:gap-x-2.5 text-xs font-sans text-zinc-600 dark:text-zinc-400 print:hidden">
            {/* Bloco 1: Contatos Diretos */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              {isAuthenticated ? (
                <>
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors group cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0 translate-y-px" />
                    <span className="hover:underline font-medium select-all">{email || t(language, 'resume.loading')}</span>
                  </a>
                  <span className="text-zinc-300 dark:text-zinc-700 select-none">|</span>
                  <a
                    href={`https://wa.me/${phone.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors group cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0 translate-y-px" />
                    <span className="hover:underline font-medium select-all">{phone || t(language, 'resume.loading')}</span>
                  </a>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => (onOpenContact ? onOpenContact() : signInWithGoogle())}
                    className="group inline-flex items-center gap-1.5 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors cursor-pointer text-left"
                    title={t(language, 'resume.gateTitle')}
                  >
                    <Mail className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0 -translate-y-px" />
                    <span className="tracking-wide select-none font-medium text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-800 dark:group-hover:text-zinc-200">
                      thales••••••@•••••.com
                    </span>
                    <Lock className="w-3 h-3 text-amber-500 shrink-0 translate-y-px" strokeWidth={1.8} />
                  </button>
                  <span className="text-zinc-300 dark:text-zinc-700 select-none">|</span>
                  <button
                    type="button"
                    onClick={() => (onOpenContact ? onOpenContact() : signInWithGoogle())}
                    className="group inline-flex items-center gap-1.5 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors cursor-pointer text-left"
                    title={t(language, 'resume.gateTitle')}
                  >
                    <Phone className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0 -translate-y-px" />
                    <span className="tracking-wide select-none font-medium text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-800 dark:group-hover:text-zinc-200">
                      +55 11 9••••-••••
                    </span>
                    <Lock className="w-3 h-3 text-amber-500 shrink-0 translate-y-px" strokeWidth={1.8} />
                  </button>
                </>
              )}
            </div>

            <span className="text-zinc-300 dark:text-zinc-700 select-none hidden sm:inline">|</span>

            {/* Bloco 2: Perfis Profissionais (URLs Canônicas com rel="me" para Knowledge Graph) */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <a
                href="https://linkedin.com/in/thaleseverardo"
                target="_blank"
                rel="me noopener noreferrer"
                onClick={() => logAnalyticsEvent('social_outbound', { platform: 'linkedin', source: 'cv_web' })}
                className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0 -translate-y-px" />
                <span className="hover:underline">LinkedIn</span>
              </a>
              <span className="text-zinc-300 dark:text-zinc-700 select-none">|</span>
              <a
                href="https://github.com/thaleseverardo"
                target="_blank"
                rel="me noopener noreferrer"
                onClick={() => logAnalyticsEvent('social_outbound', { platform: 'github', source: 'cv_web' })}
                className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0 -translate-y-px" />
                <span className="hover:underline">GitHub</span>
              </a>
              <span className="text-zinc-300 dark:text-zinc-700 select-none">|</span>
              <a
                href="https://thaleseverardo.github.io/thales-everardo-cv/"
                className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0 -translate-y-px" />
                <span className="hover:underline">{language === 'PT' ? 'Portfólio' : language === 'ES' ? 'Portafolio' : 'Portfolio'}</span>
              </a>
            </div>
          </div>

          {/* 2. LINHA DE CONTATOS DEDICADA PARA IMPRESSÃO / PDF (RASTREADOS COM ?src=cv_pdf) */}
          <div className="hidden print:flex flex-wrap items-center gap-x-2 gap-y-1 text-[9pt] font-sans text-zinc-700 mt-1.5">
            <span className="inline-flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-zinc-600 shrink-0 translate-y-px" />
              <span>{email || 'thales••••••@•••••.com'}</span>
            </span>
            <span className="text-zinc-400 select-none">|</span>
            <span className="inline-flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-zinc-600 shrink-0 translate-y-px" />
              <span>{phone || '+55 11 9••••-••••'}</span>
            </span>
            <span className="text-zinc-400 select-none">|</span>
            <a
              href="https://linkedin.com/in/thaleseverardo"
              className="inline-flex items-center gap-1 text-inherit no-underline"
            >
              <Linkedin className="w-3.5 h-3.5 text-zinc-600 shrink-0 translate-y-px" />
              <span>linkedin.com/in/thaleseverardo</span>
            </a>
            <span className="text-zinc-400 select-none">|</span>
            <a
              href="https://github.com/thaleseverardo"
              className="inline-flex items-center gap-1 text-inherit no-underline"
            >
              <Github className="w-3.5 h-3.5 text-zinc-600 shrink-0 translate-y-px" />
              <span>github.com/thaleseverardo</span>
            </a>
            <span className="text-zinc-400 select-none">|</span>
            <a
              href="https://thaleseverardo.github.io/thales-everardo-cv/"
              className="inline-flex items-center gap-1 text-inherit no-underline"
            >
              <Globe className="w-3.5 h-3.5 text-zinc-600 shrink-0 translate-y-px" />
              <span>thaleseverardo.github.io/thales-everardo-cv</span>
            </a>
          </div>


        </div>

        {/* RESUMO PROFISSIONAL */}
        <div className="mb-6 space-y-2.5">
          <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
            {t(language, 'resume.executiveSummary')}
          </h2>
          <p className="text-sm leading-relaxed font-sans text-zinc-700 dark:text-zinc-300 cv-justified-text">
            {renderRichText(getProfileSummary(language))}
          </p>
        </div>

        {/* EXPERIÊNCIA PROFISSIONAL — ORDEM CRONOLÓGICA REVERSA (UNIFICADA EM PT/EN/ES/FR) */}
        <div className="mb-6 space-y-5 sm:space-y-6">
          <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
            {t(language, 'resume.coreExperience')}
          </h2>

          {getProfessionalNodes().map((node) => (
            <div key={node.id} className="space-y-1 text-xs sm:text-[13px]">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between font-bold gap-1 sm:gap-4">
                <div className="text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 print:text-black leading-snug">
                  <span className="font-bold mr-2">{node.company}</span>
                  <span className="opacity-40 font-normal mr-1.5">—</span>
                  <span className="text-zinc-700 dark:text-zinc-300 font-medium print:text-black">
                    {node.role}
                  </span>
                </div>
                <span className="font-mono text-[11px] opacity-70 shrink-0 sm:pt-0.5">
                  {node.period} | {node.location}
                </span>
              </div>

              {node.careerProgression && (
                <div className="text-[11px] font-sans font-medium text-blue-600/90 dark:text-blue-400/90 print:text-zinc-600 print:text-[8.5pt] italic pt-0.5 pb-0.5">
                  {node.careerProgression}
                </div>
              )}

              <div className="mt-1.5 space-y-1.5 text-xs sm:text-[12.5px] text-zinc-700 dark:text-zinc-300 leading-relaxed cv-justified-text">
                {(node.bullets || []).map((bulletText, bIdx) => (
                  <p key={bIdx} className="flex items-start gap-2">
                    <span className="text-zinc-400 select-none mt-1 text-[8px]">•</span>
                    <span>{renderRichText(bulletText)}</span>
                  </p>
                ))}
                <div className="font-mono text-[10.5px] opacity-70 pt-0.5 ml-4">
                  <strong>
                    {language === 'PT' ? 'Tecnologias:' : language === 'ES' ? 'Tecnologías:' : 'Technologies:'}
                  </strong>{' '}
                  {node.technologies.join(', ')}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SEÇÕES INFERIORES UNIFICADAS: SKILLS -> EDUCATION -> CERTIFICATIONS -> LANGUAGES */}
        <div className="mb-6 space-y-7">
          <div className="space-y-2.5">
            <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
              {language === 'PT'
                ? 'COMPETÊNCIAS TÉCNICAS & OPERACIONAIS'
                : language === 'FR'
                ? 'COMPÉTENCES TECHNIQUES'
                : language === 'ES'
                ? 'COMPETENCIAS TÉCNICAS'
                : 'TECHNICAL SKILLS & COMPETENCIES'}
            </h2>
            <div className="space-y-1.5 text-xs sm:text-[12.5px] leading-relaxed text-zinc-700 dark:text-zinc-300">
              {getSkillsList().map((skill, idx) => (
                <p key={idx} className="flex items-start gap-1.5">
                  <span className="text-zinc-400 select-none shrink-0">•</span>
                  <span>
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">{skill.category}:</strong>{' '}
                    {skill.items}
                  </span>
                </p>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
              {language === 'PT'
                ? 'FORMAÇÃO ACADÊMICA & CREDENCIAIS'
                : language === 'FR'
                ? 'FORMATION & DIPLÔMES'
                : language === 'ES'
                ? 'EDUCACIÓN Y CREDENCIALES'
                : 'EDUCATION & CREDENTIALS'}
            </h2>
            <div className="space-y-3 text-xs sm:text-[13px]">
              {getDegreesList().map((deg, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between font-bold gap-1">
                    <div className="text-zinc-900 dark:text-zinc-100 print:text-black">
                      <span>{deg.title}</span>
                      <span className="opacity-40 font-normal mx-1.5">—</span>
                      <span className="text-zinc-700 dark:text-zinc-300 font-medium print:text-black">{deg.institution}</span>
                    </div>
                    <span className="font-mono text-[11px] opacity-70 shrink-0">{deg.period}</span>
                  </div>
                  {deg.wesEquivalency && (
                    <div className="text-[11.5px] font-sans leading-tight text-zinc-600 dark:text-zinc-400 print:text-zinc-700 pt-0.5 italic">
                      {deg.wesEquivalency}
                    </div>
                  )}
                  <p className="opacity-80 text-xs text-zinc-600 dark:text-zinc-400 leading-normal pt-0.5">
                    <em>
                      {language === 'PT' ? 'Disciplinas:' : language === 'ES' ? 'Asignaturas:' : language === 'FR' ? 'Cours :' : 'Coursework:'}
                    </em>{' '}
                    {deg.coursework}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
              {language === 'PT'
                ? 'CERTIFICAÇÕES & CURSOS ESPECIALIZADOS'
                : language === 'FR'
                ? 'CERTIFICATIONS & FORMATIONS SPÉCIALISÉES'
                : language === 'ES'
                ? 'CERTIFICACIONES Y CURSOS ESPECIALIZADOS'
                : 'CERTIFICATIONS & SPECIALIZED COURSES'}
            </h2>
            <div className="space-y-1 text-xs sm:text-[12.5px] leading-relaxed text-zinc-700 dark:text-zinc-300">
              {getCertificationsList().map((cert, idx) => (
                <p key={idx} className="flex items-start gap-1.5">
                  <span className="text-zinc-400 select-none shrink-0">•</span>
                  <span>{renderRichText(cert.markdown)}</span>
                </p>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
              {language === 'PT' ? 'IDIOMAS' : language === 'FR' ? 'LANGUES' : language === 'ES' ? 'IDIOMAS' : 'LANGUAGES'}
            </h2>
            <p className="text-xs sm:text-[12.5px] leading-relaxed text-zinc-700 dark:text-zinc-300">
              {getLanguagesLineText()}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
};

import { AppLanguage, ArchitectureNode } from '../types';
import { getProfileTitle, getProfileLocation, getProfileSummary } from './resumeGenerator';
import { PROFILE_DATA } from '../data/curriculumData';

export interface PdfExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  careerProgression?: string;
  bullets: string[];
  technologies: string[];
}

export interface PdfDegreeItem {
  title: string;
  institution: string;
  period: string;
  wesEquivalency?: string;
  coursework: string;
}

export interface PdfSkillItem {
  category: string;
  items: string;
}

export interface PdfCertItem {
  title: string;
  issuer?: string;
  markdown?: string;
}

export interface PdfResumePayload {
  language: AppLanguage;
  fullName: string;
  headline: string;
  locationLine: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubLabel: string;
  portfolioUrl: string;
  portfolioLabel: string;
  summaryTitle: string;
  summaryText: string;
  experienceTitle: string;
  experiences: PdfExperienceItem[];
  skillsTitle: string;
  skills: PdfSkillItem[];
  educationTitle: string;
  degrees: PdfDegreeItem[];
  certificationsTitle: string;
  certifications: PdfCertItem[];
  languagesTitle: string;
  languagesLine: string;
}

export type ResumeDisplayNode = ArchitectureNode & { bullets?: string[] };

export const getProfessionalNodes = (language: AppLanguage): ResumeDisplayNode[] => {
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

export const getSkillsList = (language: AppLanguage): PdfSkillItem[] =>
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

export const getDegreesList = (language: AppLanguage): PdfDegreeItem[] =>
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

export const getCertificationsList = (language: AppLanguage): PdfCertItem[] =>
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

export const getLanguagesLineText = (language: AppLanguage): string =>
  language === 'PT'
    ? 'Inglês: Fluente / Proficiência Profissional Plena (CEFR C1 — 3,5+ Anos de Experiência no Canadá) | Português: Nativo (CEFR C2) | Espanhol: Elementar (A2) | Francês: Elementar (A2)'
    : language === 'ES'
    ? 'Inglés: Fluido / Competencia Profesional Plena (CEFR C1 — 3,5+ Años de Experiencia en Canadá) | Portugués: Nativo (CEFR C2) | Español: Elemental (A2) | Francés: Elemental (A2)'
    : language === 'FR'
    ? "Anglais: Courant / Maîtrise Professionnelle Complète (CEFR C1 — 3,5+ Ans d'Expérience au Canada) | Portugais: Natif (CEFR C2) | Espagnol: Élémentaire (A2) | Français: Élémentaire (A2)"
    : 'English: Fluent / Full Professional Working Proficiency (CEFR C1 — 3.5+ Years Canadian Work Experience) | Portuguese: Native (CEFR C2) | Spanish: Elementary (A2) | French: Elementary (A2)';

export function buildPdfResumePayload(
  language: AppLanguage,
  contact?: { email?: string; phone?: string } | null
): PdfResumePayload {
  const nodes = getProfessionalNodes(language);
  const experiences = nodes.map((node) => ({
    company: node.company,
    role: node.role,
    period: node.period,
    location: node.location,
    careerProgression: node.careerProgression,
    bullets: node.bullets || [],
    technologies: node.technologies,
  }));

  const email = contact?.email || '';
  const phone = contact?.phone || '';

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
    summaryTitle:
      language === 'PT'
        ? 'RESUMO PROFISSIONAL'
        : language === 'FR'
        ? 'RÉSUMÉ PROFESSIONNEL'
        : language === 'ES'
        ? 'RESUMEN PROFESIONAL'
        : 'PROFESSIONAL SUMMARY',
    summaryText: getProfileSummary(language),
    experienceTitle:
      language === 'PT'
        ? 'EXPERIÊNCIA PROFISSIONAL'
        : language === 'FR'
        ? 'EXPÉRIENCE PROFESSIONNELLE'
        : language === 'ES'
        ? 'EXPERIENCIA PROFESIONAL'
        : 'PROFESSIONAL EXPERIENCE',
    experiences,
    skillsTitle:
      language === 'PT'
        ? 'COMPETÊNCIAS TÉCNICAS & OPERACIONAIS'
        : language === 'FR'
        ? 'COMPÉTENCES TECHNIQUES'
        : language === 'ES'
        ? 'COMPETENCIAS TÉCNICAS'
        : 'TECHNICAL SKILLS & COMPETENCIES',
    skills: getSkillsList(language),
    educationTitle:
      language === 'PT'
        ? 'FORMAÇÃO ACADÊMICA & CREDENCIAIS'
        : language === 'FR'
        ? 'FORMATION & DIPLÔMES'
        : language === 'ES'
        ? 'EDUCACIÓN Y CREDENCIALES'
        : 'EDUCATION & CREDENTIALS',
    degrees: getDegreesList(language),
    certificationsTitle:
      language === 'PT'
        ? 'CERTIFICAÇÕES & CURSOS ESPECIALIZADOS'
        : language === 'FR'
        ? 'CERTIFICATIONS & FORMATIONS SPÉCIALISÉES'
        : language === 'ES'
        ? 'CERTIFICACIONES Y CURSOS ESPECIALIZADOS'
        : 'CERTIFICATIONS & SPECIALIZED COURSES',
    certifications: getCertificationsList(language),
    languagesTitle:
      language === 'PT'
        ? 'IDIOMAS'
        : language === 'FR'
        ? 'LANGUES'
        : language === 'ES'
        ? 'IDIOMAS'
        : 'LANGUAGES',
    languagesLine: getLanguagesLineText(language),
  };
}

const BOLD_BULLET_PREFIX_RE =
  /^(Impacto Comercial:|Feito Técnico:|Solução:|Impacto de Negócio:|Logro Técnico:|Impact Commercial\s*:|Prouesse Technique\s*:|Solution\s*:|Business ROI:|Engineering Feat:)\s*(.+)$/i;

type StyledChunk = { text: string; bold: boolean };
type WordGroup = StyledChunk[];

function sanitizePdfText(input: string): string {
  return input
    .replace(/\u2192|\u2794/g, '->')
    .replace(/[\u{1F1E6}-\u{1F1FF}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseMarkdownToWordGroups(raw: string): WordGroup[] {
  const cleaned = sanitizePdfText(raw);
  // ✅ Regex limpa e canônica: captura e preserva os delimitadores para identificação de peso
  const rawSegments = cleaned.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
  const segments: StyledChunk[] = rawSegments.map((seg) => {
    if (seg.startsWith('**') && seg.endsWith('**')) {
      return { text: seg.slice(2, -2), bold: true };
    }
    return { text: seg, bold: false };
  });

  const groups: WordGroup[] = [];
  let currentGroup: WordGroup = [];

  for (const seg of segments) {
    const pieces = seg.text.split(/(\s+)/);
    for (const piece of pieces) {
      if (!piece) continue;
      if (/^\s+$/.test(piece)) {
        if (currentGroup.length > 0) {
          groups.push(currentGroup);
          currentGroup = [];
        }
      } else {
        currentGroup.push({ text: piece, bold: seg.bold });
      }
    }
  }
  if (currentGroup.length > 0) {
    groups.push(currentGroup);
  }
  return groups;
}

export async function generateVectorResumePdf(payload: PdfResumePayload): Promise<void> {
  const { jsPDF } = await import('jspdf');

  const renderDocument = (fontScale: number, p1Breath: number, p2Breath: number) => {
    const pdf = new jsPDF({
      orientation: 'p',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const PAGE_W = 210;
    const PAGE_H = 297;
    const MARGIN_X = 13.5;
    const MARGIN_TOP = 13.5;
    const MARGIN_BOTTOM = 13.5;
    const CONTENT_W = PAGE_W - MARGIN_X * 2;
    const MAX_Y = PAGE_H - MARGIN_BOTTOM;

    let currentPage = 1;
    let page1EndY = MARGIN_TOP;
    let page2EndY = MARGIN_TOP;
    let page1OverflowedBeforeBreak = false;
    let y = MARGIN_TOP;

    const activeBreath = () => (currentPage === 1 ? p1Breath : p2Breath);
    const lineRelax = () => Math.min(1.26, 1 + (activeBreath() - 1) * 0.24);
    const sz = (pt: number) => +(pt * fontScale).toFixed(2);
    const lh = (mm: number) => +(mm * fontScale * lineRelax()).toFixed(2);
    const gap = (mm: number) => +(mm * activeBreath()).toFixed(2);

    const getSpaceWidth = (fontSizePt: number): number => {
      return +(sz(fontSizePt) * 0.352778 * 0.30).toFixed(3);
    };

    const getTransitionGap = (prevBold: boolean, nextBold: boolean, prevText: string, nextText: string, fontSizePt: number): number => {
      const base = getSpaceWidth(fontSizePt);
      if (!prevBold && nextBold) return +(base + 0.55 * fontScale).toFixed(3);
      if (prevBold && !nextBold) return +(base + 0.22 * fontScale).toFixed(3);
      if (nextText.startsWith('·') || prevText.endsWith('·')) return +(base + 0.35 * fontScale).toFixed(3);
      return base;
    };

    const layoutRichLines = (
      rawMarkdown: string,
      maxWidth: number,
      fontSizePt: number
    ): StyledChunk[][] => {
      const groups = parseMarkdownToWordGroups(rawMarkdown);
      if (groups.length === 0) return [];

      const lines: StyledChunk[][] = [];
      let currentLine: StyledChunk[] = [];
      let cx = 0;

      for (const group of groups) {
        let groupW = 0;
        for (const chunk of group) {
          pdf.setFont('helvetica', chunk.bold ? 'bold' : 'normal');
          pdf.setFontSize(sz(fontSizePt));
          groupW += pdf.getTextWidth(chunk.text);
        }

        const hasPrefix = currentLine.length > 0;
        const lastChunk = hasPrefix ? currentLine[currentLine.length - 1] : null;
        const interSpace = lastChunk
          ? getTransitionGap(lastChunk.bold, group[0].bold, lastChunk.text, group[0].text, fontSizePt)
          : 0;
        const neededW = (hasPrefix ? interSpace : 0) + groupW;

        if (hasPrefix && cx + neededW > maxWidth) {
          lines.push(currentLine);
          currentLine = [...group];
          cx = groupW;
        } else {
          if (hasPrefix) {
            if (lastChunk && lastChunk.bold === group[0].bold && !group[0].text.startsWith('·') && !lastChunk.text.endsWith('·')) {
              lastChunk.text += ' ' + group[0].text;
              currentLine.push(...group.slice(1));
            } else {
              currentLine.push({ text: ' ', bold: false }, ...group);
            }
            cx += neededW;
          } else {
            currentLine.push(...group);
            cx += groupW;
          }
        }
      }

      if (currentLine.length > 0) {
        lines.push(currentLine);
      }

      return lines;
    };

    const drawRichMarkdownText = (
      rawMarkdown: string,
      startX: number,
      maxWidth: number,
      fontSizePt: number,
      lineHeightMm: number,
      bulletChar?: string
    ) => {
      const lines = layoutRichLines(rawMarkdown, maxWidth, fontSizePt);
      if (lines.length === 0) return;

      if (bulletChar) {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(sz(fontSizePt));
        pdf.setTextColor(107, 114, 128);
        pdf.text(bulletChar, startX - 3.2, y);
      }

      lines.forEach((chunks, lineIdx) => {
        const lineY = y + lineIdx * lineHeightMm;
        let rx = startX;

        for (let i = 0; i < chunks.length; i++) {
          const chunk = chunks[i];

          if (chunk.text === ' ') {
            const prev = chunks[i - 1];
            const next = chunks[i + 1];
            if (prev && next) {
              rx += getTransitionGap(prev.bold, next.bold, prev.text, next.text, fontSizePt);
            } else {
              rx += getSpaceWidth(fontSizePt);
            }
            continue;
          }

          pdf.setFont('helvetica', chunk.bold ? 'bold' : 'normal');
          pdf.setFontSize(sz(fontSizePt));
          pdf.setTextColor(chunk.bold ? 17 : 31, chunk.bold ? 24 : 41, chunk.bold ? 39 : 55);
          pdf.text(chunk.text, rx, lineY);
          rx += pdf.getTextWidth(chunk.text);
        }
      });

      y += lines.length * lineHeightMm;
    };

    const addPageTwoHeader = () => {
      if (currentPage === 1) {
        page1EndY = y;
      }
      pdf.addPage('a4', 'p');
      currentPage += 1;
      y = MARGIN_TOP;

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(sz(8.5));
      pdf.setTextColor(55, 65, 81);
      pdf.text(sanitizePdfText(payload.fullName.toUpperCase()), MARGIN_X, y);

      const pageLabel =
        payload.language === 'PT'
          ? `Página ${currentPage} de 2`
          : payload.language === 'FR'
          ? `Page ${currentPage} sur 2`
          : payload.language === 'ES'
          ? `Página ${currentPage} de 2`
          : `Page ${currentPage} of 2`;

      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(107, 114, 128);
      pdf.text(pageLabel, PAGE_W - MARGIN_X, y, { align: 'right' });

      y += 1.9;
      pdf.setDrawColor(209, 213, 219);
      pdf.setLineWidth(0.25);
      pdf.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
      y += gap(5.2);
    };

    const ensureSpace = (neededMm: number) => {
      if (y + neededMm > MAX_Y) {
        addPageTwoHeader();
      }
    };

    const drawSectionHeader = (title: string) => {
      ensureSpace(lh(10));
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(sz(10.5));
      pdf.setTextColor(17, 24, 39);
      pdf.text(sanitizePdfText(title.toUpperCase()), MARGIN_X, y);
      y += gap(1.5);
      pdf.setDrawColor(209, 213, 219);
      pdf.setLineWidth(0.28);
      pdf.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
      y += gap(4.4);
    };

    const drawSplitHeaderRow = (
      leftText: string,
      rightText: string,
      leftSizePt: number,
      rightSizePt: number,
      lineHeightMm: number
    ) => {
      const cleanLeft = sanitizePdfText(leftText);
      const cleanRight = sanitizePdfText(rightText);

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(sz(rightSizePt));
      const rightW = pdf.getTextWidth(cleanRight);

      const minGutter = 4.5;
      const maxLeftW = Math.max(60, CONTENT_W - rightW - minGutter);

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(sz(leftSizePt));
      const leftLines: string[] = pdf.splitTextToSize(cleanLeft, maxLeftW);

      pdf.setTextColor(17, 24, 39);
      pdf.text(leftLines[0] || '', MARGIN_X, y);

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(sz(rightSizePt));
      pdf.setTextColor(107, 114, 128);
      pdf.text(cleanRight, PAGE_W - MARGIN_X, y, { align: 'right' });

      if (leftLines.length > 1) {
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(sz(leftSizePt));
        pdf.setTextColor(17, 24, 39);
        for (let i = 1; i < leftLines.length; i++) {
          y += lineHeightMm;
          pdf.text(leftLines[i], MARGIN_X, y);
        }
      }

      y += lineHeightMm;
    };

    const drawPipeSeparatedTokens = (
      tokens: Array<{ label: string; url?: string }>,
      fontSizePt: number,
      lineHeightMm: number
    ) => {
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(sz(fontSizePt));

      const sep = '  |  ';
      const sepW = pdf.getTextWidth(sep);
      let cx = MARGIN_X;
      let isLineStart = true;

      for (const token of tokens) {
        const cleanLabel = sanitizePdfText(token.label);
        if (!cleanLabel) continue;
        const tokenW = pdf.getTextWidth(cleanLabel);

        if (!isLineStart && cx + sepW + tokenW > PAGE_W - MARGIN_X) {
          cx = MARGIN_X;
          y += lineHeightMm;
          isLineStart = true;
        }

        if (!isLineStart) {
          pdf.setTextColor(156, 163, 175);
          pdf.text(sep, cx, y);
          cx += sepW;
        }

        if (tokenW > CONTENT_W) {
          const wrapped: string[] = pdf.splitTextToSize(cleanLabel, CONTENT_W);
          pdf.setTextColor(31, 41, 55);
          wrapped.forEach((line, idx) => {
            pdf.text(line, MARGIN_X, y + idx * lineHeightMm);
          });
          y += (wrapped.length - 1) * lineHeightMm;
          cx = MARGIN_X + pdf.getTextWidth(wrapped[wrapped.length - 1] || '');
        } else {
          if (token.url) {
            pdf.setTextColor(37, 99, 235);
            pdf.textWithLink(cleanLabel, cx, y, { url: token.url });
          } else {
            pdf.setTextColor(55, 65, 81);
            pdf.text(cleanLabel, cx, y);
          }
          cx += tokenW;
        }

        isLineStart = false;
      }
      y += lineHeightMm;
    };

    // 1. CABEÇALHO EXECUTIVO
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(sz(15.5));
    pdf.setTextColor(17, 24, 39);
    pdf.text(sanitizePdfText(payload.fullName.toUpperCase()), MARGIN_X, y);
    y += gap(5.0);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(sz(10.0));
    pdf.setTextColor(55, 65, 81);
    const headlineLines: string[] = pdf.splitTextToSize(sanitizePdfText(payload.headline), CONTENT_W);
    headlineLines.forEach((line) => {
      pdf.text(line, MARGIN_X, y);
      y += lh(4.0);
    });
    y += gap(0.35);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(sz(9.3));
    pdf.setTextColor(75, 85, 99);
    pdf.text(sanitizePdfText(payload.locationLine), MARGIN_X, y);
    y += gap(4.0);

    const contactTokens: Array<{ label: string; url?: string }> = [];
    if (payload.email && !payload.email.includes('••••')) {
      contactTokens.push({ label: `Email: ${payload.email}`, url: `mailto:${payload.email}` });
    } else {
      contactTokens.push({ label: `Email: ${payload.email || 'thales••••••@•••••.com'}` });
    }

    if (payload.phone && !payload.phone.includes('••••')) {
      const digits = payload.phone.replace(/[^0-9]/g, '');
      contactTokens.push({ label: `Phone: ${payload.phone}`, url: `https://wa.me/${digits}` });
    } else {
      contactTokens.push({ label: `Phone: ${payload.phone || '+55 11 9••••-••••'}` });
    }

    contactTokens.push(
      { label: `LinkedIn: ${payload.linkedinLabel}`, url: payload.linkedinUrl },
      { label: `GitHub: ${payload.githubLabel}`, url: payload.githubUrl },
      { label: `Portfolio: ${payload.portfolioLabel}`, url: payload.portfolioUrl }
    );

    drawPipeSeparatedTokens(contactTokens, 9.0, lh(3.85));

    y -= lh(0.6);
    pdf.setDrawColor(209, 213, 219);
    pdf.setLineWidth(0.32);
    pdf.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
    y += gap(4.8);

    // 2. PROFESSIONAL SUMMARY
    drawSectionHeader(payload.summaryTitle);
    drawRichMarkdownText(payload.summaryText, MARGIN_X, CONTENT_W, 9.5, lh(3.85));
    y += gap(4.2);

    // 3. PROFESSIONAL EXPERIENCE
    drawSectionHeader(payload.experienceTitle);

    payload.experiences.forEach((exp, idx) => {
      if (idx === 3) {
        if (currentPage > 1) {
          page1OverflowedBeforeBreak = true;
        } else {
          addPageTwoHeader();
          const contLabel =
            payload.language === 'PT'
              ? ' (Continuação)'
              : payload.language === 'FR'
              ? ' (Suite)'
              : payload.language === 'ES'
              ? ' (Continuación)'
              : ' (Continued)';
          drawSectionHeader(payload.experienceTitle + contLabel);
        }
      }

      const normalizedBullets = exp.bullets.map((b) => {
        const clean = sanitizePdfText(b);
        if (clean.includes('**')) return clean;
        const m = clean.match(BOLD_BULLET_PREFIX_RE);
        return m ? `**${m[1]}** ${m[2]}` : clean;
      });

      const estBulletsHeight = normalizedBullets.reduce((acc, b) => {
        const lineCount = layoutRichLines(b, CONTENT_W - 4.2, 9.5).length;
        return acc + lineCount * lh(3.85) + gap(1.1);
      }, 0);
      ensureSpace(gap(13) + estBulletsHeight);

      const headerRole = `${exp.company} — ${exp.role}`;
      const isLongJobHeader = headerRole.length > 58;
      drawSplitHeaderRow(
        headerRole,
        `${exp.period} | ${exp.location}`,
        isLongJobHeader ? 8.85 : 9.7,
        isLongJobHeader ? 8.2 : 8.8,
        lh(3.9)
      );
      y += gap(0.6);

      if (exp.careerProgression) {
        pdf.setFont('helvetica', 'italic');
        pdf.setFontSize(sz(8.8));
        pdf.setTextColor(37, 99, 235);
        const progLines: string[] = pdf.splitTextToSize(sanitizePdfText(exp.careerProgression), CONTENT_W);
        progLines.forEach((line) => {
          pdf.text(line, MARGIN_X, y);
          y += lh(3.65);
        });
        y += gap(0.9);
      }

      normalizedBullets.forEach((bulletMd) => {
        drawRichMarkdownText(bulletMd, MARGIN_X + 4.2, CONTENT_W - 4.2, 9.5, lh(3.85), '•');
        y += gap(1.15);
      });

      y += gap(0.45);
      const techLabel = payload.language === 'PT' ? '**Tecnologias:**' : payload.language === 'ES' ? '**Tecnologías:**' : '**Technologies:**';
      drawRichMarkdownText(`${techLabel} ${exp.technologies.join(', ')}`, MARGIN_X, CONTENT_W, 8.9, lh(3.65));

      y += idx === 2 ? gap(1.5) : gap(4.4);
    });

    // 4. TECHNICAL SKILLS & COMPETENCIES
    drawSectionHeader(payload.skillsTitle);
    payload.skills.forEach((skill) => {
      ensureSpace(lh(10));
      drawRichMarkdownText(`**${skill.category}:** ${skill.items}`, MARGIN_X + 4.2, CONTENT_W - 4.2, 9.4, lh(3.78), '•');
      y += gap(1.2);
    });
    y += gap(3.6);

    // 5. EDUCATION & CREDENTIALS
    drawSectionHeader(payload.educationTitle);
    payload.degrees.forEach((deg) => {
      ensureSpace(lh(15));
      drawSplitHeaderRow(`${deg.title} — ${deg.institution}`, deg.period, 8.65, 8.3, lh(3.8));
      y += gap(0.4);

      if (deg.wesEquivalency) {
        pdf.setFont('helvetica', 'italic');
        pdf.setFontSize(sz(8.9));
        pdf.setTextColor(55, 65, 81);
        pdf.text(sanitizePdfText(deg.wesEquivalency), MARGIN_X, y);
        y += lh(3.7) + gap(0.4);
      }

      const cwLabel = payload.language === 'PT' ? '**Disciplinas:**' : payload.language === 'ES' ? '**Asignaturas:**' : payload.language === 'FR' ? '**Cours :**' : '**Coursework:**';
      drawRichMarkdownText(`${cwLabel} ${deg.coursework}`, MARGIN_X, CONTENT_W, 9.1, lh(3.7));
      y += gap(2.8);
    });
    y += gap(1.4);

    // 6. CERTIFICATIONS & SPECIALIZED COURSES
    drawSectionHeader(payload.certificationsTitle);
    payload.certifications.forEach((cert) => {
      ensureSpace(lh(6));
      const certMd = cert.markdown
        ? cert.markdown
        : cert.issuer
        ? `**${cert.title}** — ${cert.issuer}`
        : `**${cert.title}**`;
      drawRichMarkdownText(certMd, MARGIN_X + 4.2, CONTENT_W - 4.2, 8.0, lh(3.55), '•');
      y += gap(1.0);
    });
    y += gap(3.4);

    // 7. LANGUAGES
    drawSectionHeader(payload.languagesTitle);
    const langTokens = payload.languagesLine
      .split('|')
      .map((seg) => ({ label: seg.trim() }))
      .filter((t) => Boolean(t.label));
    drawPipeSeparatedTokens(langTokens, 9.3, lh(3.85));

    if (currentPage === 1) {
      page1EndY = y;
    } else {
      page2EndY = y;
    }

    return { pdf, page1OverflowedBeforeBreak, page1EndY, page2EndY, totalPages: pdf.getNumberOfPages() };
  };

  const P1_BREATH_CANDIDATES = [1.85, 1.72, 1.60, 1.48, 1.36, 1.24, 1.12, 1.0];
  let bestP1Breath = 1.0;
  for (const b1 of P1_BREATH_CANDIDATES) {
    const test = renderDocument(1.0, b1, 1.0);
    if (!test.page1OverflowedBeforeBreak && test.page1EndY <= 276) {
      bestP1Breath = b1;
      break;
    }
  }

  const P2_BREATH_CANDIDATES = [1.65, 1.52, 1.40, 1.30, 1.20, 1.12, 1.05, 1.0];
  let finalResult = renderDocument(1.0, bestP1Breath, 1.0);
  for (const b2 of P2_BREATH_CANDIDATES) {
    const test = renderDocument(1.0, bestP1Breath, b2);
    if (!test.page1OverflowedBeforeBreak && test.totalPages === 2 && test.page2EndY <= 279) {
      finalResult = test;
      break;
    }
  }

  if (finalResult.totalPages > 2 || finalResult.page1OverflowedBeforeBreak) {
    for (const fs of [0.97, 0.93, 0.89, 0.84]) {
      const test = renderDocument(fs, 1.0, 1.0);
      finalResult = test;
      if (!test.page1OverflowedBeforeBreak && test.totalPages <= 2) {
        break;
      }
    }
  }

  finalResult.pdf.save(`Thales_Everardo_CV_${payload.language}.pdf`);
}

export async function downloadResumePdf(
  language: AppLanguage,
  contact?: { email?: string; phone?: string } | null
): Promise<void> {
  const payload = buildPdfResumePayload(language, contact);
  await generateVectorResumePdf(payload);
}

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
  getLanguagesSummary,
  getLanguagesLabel,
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
    const filteredNodes = CURRICULUM_NODES.filter((node) => {
      const id = node.id.toLowerCase();
      const comp = node.company.toLowerCase();
      const role = node.role.toLowerCase();
      return !(
        id.includes('academic') ||
        id.includes('foundation') ||
        comp.includes('cruzeiro') ||
        comp.includes('university') ||
        comp.includes('estácio') ||
        comp.includes('senai') ||
        role.includes('game developer & computer scientist') ||
        role.includes('desenvolvedor de jogos & cientista')
      );
    }).sort((a, b) => parsePeriodEndScore(b.period) - parsePeriodEndScore(a.period));

    const summerhillNodes = filteredNodes.filter((n) => n.company.toLowerCase().includes('summerhill'));
    const nonSummerhillNodes = filteredNodes.filter((n) => !n.company.toLowerCase().includes('summerhill'));

    let consolidatedSummerhillNode: ResumeDisplayNode | null = null;
    if (summerhillNodes.length > 0) {
      const baseNode = summerhillNodes[0];
      const progressionText =
        language === 'PT'
          ? 'Progressão de Carreira: Liderança Operacional (2020/21) ➔ DBA & Dados (2021/23) ➔ Gerente de Sistemas de TI & Soluções (2023/24)'
          : language === 'FR'
          ? 'Progression : Responsable Opérations (2020/21) ➔ DBA & Données (2021/23) ➔ Responsable Systèmes IT & Solutions (2023/24)'
          : language === 'ES'
          ? 'Progresión: Liderazgo Operacional (2020/21) ➔ DBA y Datos (2021/23) ➔ Gerente de Sistemas de TI y Soluciones (2023/24)'
          : 'Career Progression: Promoted from Store Operations to establish the IT department from scratch (Founding DBA -> IT Lead: Developer, DBA & IT Intern)';

      const unifiedRole =
        language === 'PT'
          ? 'Gerente de Sistemas de TI, Engenheiro de Soluções & DBA'
          : language === 'FR'
          ? 'Responsable des Systèmes IT, Ingénieur Solutions & Lead DBA'
          : language === 'ES'
          ? 'Gerente de Sistemas de TI, Ingeniero de Soluciones y DBA'
          : 'IT Lead & Founding DBA';

      const unifiedROI =
        language === 'PT'
          ? 'Unificou a governança tecnológica de 5 lojas físicas para +500.000 transações/mês (30.000 SKUs) e reduziu descarte de insumos em 70% com +50% de produtividade fabril.'
          : language === 'FR'
          ? 'Gouvernance technologique et données unifiée sur 5 magasins physiques (+500 000 transactions/mois et 30 000 SKUs) et réduction de 70% du gaspillage avec +50% de productivité.'
          : language === 'ES'
          ? 'Gobernanza tecnológica y de datos unificada en 5 tiendas físicas (+500.000 transacciones/mes y 30.000 SKUs), reduciendo el descarte en un 70% con +50% de productividad.'
          : '**Built the IT function from scratch** and led a multidisciplinary team (Developer, DBA, IT Intern) across **5 stores (500k+ monthly transactions, 30k SKUs)**, onboarding and mentoring staff while creating troubleshooting SOPs and runbooks for non-technical store personnel.';

      const unifiedFeat =
        language === 'PT'
          ? 'Implementou plano de Disaster Recovery (DR/BCP) com recuperação de dados críticos em 24h, eliminou retrabalho em 30k SKUs via catálogo GS1 em tempo real e aplicou Teoria das Filas à produção.'
          : language === 'FR'
          ? "Mise en œuvre d'un plan de reprise après sinistre (DR/BCP) restaurant les données en 24h, synchronisation POS/ERP en temps réel (standard GS1) et application de la Théorie des files d'attente."
          : language === 'ES'
          ? 'Implementó plan de Disaster Recovery (DR/BCP) recuperando datos críticos en 24h, logró sincronización GS1/POS en tiempo real en 30.000 SKUs y aplicó Teoría de Colas a la producción.'
          : 'Handled ticket intake, triage, routing, and SLA tracking in **Jira and Asana**; supported and troubleshot real-time **REST APIs with distributed POS** (including WAN/offline failover resilience), GS1 workflows, and electronic shelf tags, engineered **MS SQL Server and Sybase mirroring**, and executed **DR/BCP restoring 1 month of data within 24 hours**.';

      const unifiedSolution =
        language === 'PT'
          ? 'Desenvolveu microsserviços e APIs RESTful em C#/.NET conectando o padrão GS1 ao ERP com tolerância a falhas, modelou rotinas ETL e aplicou cadência Just-in-Time com previsão de demanda.'
          : language === 'FR'
          ? "Développement de microservices et APIs RESTful en C#/.NET reliant le standard GS1 à l'ERP avec haute résilience, optimisation ETL et flux Just-in-Time."
          : language === 'ES'
          ? 'Desarrolló microservicios y APIs RESTful en C#/.NET conectando el estándar GS1 al ERP con tolerancia a fallos, optimizó ETL y aplicó cadencia Just-in-Time.'
          : 'Isolated multi-layer production faults across physical/logical networks, **Firewalls, VPNs**, on-site hardware/peripherals, and APIs using **Wireshark, Postman, curl**, and SQL/scripting for log processing.';

      const unifiedTechs =
        language === 'EN'
          ? ['Jira', 'Asana', 'Distributed POS & Peripherals', 'Electronic Shelf Tags', 'GS1 Workflows', 'REST APIs', 'Firewalls', 'VPNs', 'Wireshark', 'MS SQL Server', 'Sybase', 'Postman', 'curl', 'SQL', 'Scripting', 'DR/BCP']
          : Array.from(new Set(summerhillNodes.flatMap((n) => n.technologies)));

      consolidatedSummerhillNode = {
        ...baseNode,
        id: 'summerhill-consolidated-node',
        role: unifiedRole,
        company: 'Summerhill Market',
        period: 'Jul 2020 – Feb 2024',
        location: 'Toronto, ON, Canada',
        technologies: unifiedTechs,
        careerProgression: progressionText,
        businessValue: unifiedROI,
        engineeringFeat: unifiedFeat,
        architecturalSolution: unifiedSolution,
        bullets: language === 'EN' ? [unifiedROI, unifiedFeat, unifiedSolution] : undefined,
      };
    }

    const atentoNodes = nonSummerhillNodes.filter((n) => n.company.toLowerCase().includes('atento'));
    const nonAtentoNodes = nonSummerhillNodes.filter((n) => !n.company.toLowerCase().includes('atento'));

    let consolidatedAtentoNode: ResumeDisplayNode | null = null;
    if (atentoNodes.length > 0) {
      const baseNode = atentoNodes[0];
      const progressionText =
        language === 'PT'
          ? 'Progressão de Carreira: Analista de Suporte (2007/08) ➔ Eng. de Suporte I (2011) ➔ Eng. de Suporte II (2014) ➔ Eng. de Suporte III (2015/16) ➔ Coordenação Técnica Interina'
          : language === 'FR'
          ? 'Progression : Analyste Support (2007/08) ➔ Ing. Support I (2011) ➔ Ing. Support II (2014) ➔ Ing. Support III (2015/16) ➔ Coordination Technique par intérim'
          : language === 'ES'
          ? 'Progresión: Analista de Soporte (2007/08) ➔ Ing. de Soporte I (2011) ➔ Ing. de Soporte II (2014) ➔ Ing. de Soporte III (2015/16) ➔ Coordinación Técnica Interina'
          : 'Career Progression: Support Analyst (2007) -> Support Eng. I (2011) -> Support Eng. II (2014) -> Support Eng. III (2015–2016) -> Acting Technical Coordinator';

      const unifiedRole =
        language === 'PT'
          ? 'Engenheiro de Suporte Técnico III (Telecomunicações, CTI & Automação)'
          : language === 'FR'
          ? 'Ingénieur Support Technique III (Télécoms, CTI & Automatisation)'
          : language === 'ES'
          ? 'Ingeniero de Soporte Técnico III (Telecomunicaciones, CTI y Automatización)'
          : 'Tier-3 Support Specialist (CTI & Telecom)';

      const unifiedROI =
        language === 'PT'
          ? 'Garantia de 99,98% de disponibilidade operacional para +40.000 PAs (economia de US$ 500k+ em multas) e redução de 99,8% no tempo de processamento de relatórios gerenciais (de 7 dias para 20 minutos).'
          : language === 'FR'
          ? "Garantie de 99,98% de disponibilité opérationnelle pour +40 000 postes (+500k$ d'économies) et réduction de 99,8% du temps de traitement des rapports (de 7 jours à 20 minutes)."
          : language === 'ES'
          ? 'Garantizó el 99,98% de disponibilidad operativa para más de 40.000 puestos (ahorro de US$ 500k+) y reducción del 99,8% en el tiempo de procesamiento de informes (de 7 días a 20 minutos).'
          : 'Owned **Tier-3 incidents end-to-end** across CTI, IVR, predictive dialers (**Avaya**), and voice/screen recorders (**Nice Perform**) for **40,000+ workstations (99.98% uptime, <1-hour SLAs, US$ 500k+ saved)** and authored formal diplomatic client RCA reports for major Brazilian banks and telecoms.';

      const unifiedFeat =
        language === 'PT'
          ? 'Projetou pipelines contínuos de ingestão para +100.000 registros diários de voz e desenvolveu esteiras ETL em T-SQL e Shell Script que reduziram auditorias manuais de 1 semana para 10 segundos.'
          : language === 'FR'
          ? "Conception de pipelines d'ingestion pour +100 000 enregistrements quotidiens de voix et développement de flux ETL en T-SQL réduisant les audits d'une semaine à 10 secondes."
          : language === 'ES'
          ? 'Diseñó pipelines continuos de ingestión para más de 100.000 registros diarios de voz y esteiras ETL en T-SQL que redujeron auditorías de 1 semana a 10 segundos.'
          : 'Uncovered systemic patterns across 100,000+ daily records to create playbooks, build automated fixes (**-99.8% reporting time**; reducing **audits from 1 week to 10 seconds**), and drive vendor tickets to official patches.';

      const unifiedSolution =
        language === 'PT'
          ? 'Gerenciou tráfego massivo de voz e dados em topologias heterogêneas 24/7 (Windows/Linux, LAN/WAN, SIP/VoIP, discadores preditivos e CTI) combinadas a procedures T-SQL otimizadas e automação de banco de dados.'
          : language === 'FR'
          ? 'Gestion du trafic massif voix/données 24/7 (Windows/Linux, LAN/WAN, SIP/VoIP, CTI et composeurs prédictifs) combinée à des procédures T-SQL optimisées sans intervention manuelle.'
          : language === 'ES'
          ? 'Gestión de tráfico masivo de voz y datos (Windows/Linux, LAN/WAN, SIP/VoIP, CTI y marcadores predictivos) integrada con procedimientos T-SQL optimizados.'
          : 'Received, created, triaged, routed, and closed Tier-3 incident tickets across **enterprise ITSM ticketing workflows**—enforcing **evidence-based fault isolation** across Dev, Networks (LAN/WAN, SIP/VoIP), Firewalls, Windows/Linux OS, Active Directory, Databases, or external vendors before escalating.';

      const unifiedTechs =
        language === 'EN'
          ? ['Enterprise ITSM / Ticketing Workflows', 'Tier-3 Support', 'CTI / IVR / Dialers (Avaya, Nice Perform)', 'Active Directory', 'TCP/IP & Routing', 'SIP / VoIP', 'Windows & Linux OS', 'Firewalls', 'Bash / Batch Scripting', 'T-SQL Automation', 'RCA Reports']
          : Array.from(new Set(atentoNodes.flatMap((n) => n.technologies)));

      consolidatedAtentoNode = {
        ...baseNode,
        id: 'atento-consolidated-node',
        role: unifiedRole,
        company: 'Atento',
        period: 'Oct 2007 – Dec 2016',
        location: 'São Paulo, Brazil',
        technologies: unifiedTechs,
        careerProgression: progressionText,
        businessValue: unifiedROI,
        engineeringFeat: unifiedFeat,
        architecturalSolution: unifiedSolution,
        bullets: language === 'EN' ? [unifiedROI, unifiedFeat, unifiedSolution] : undefined,
      };
    }

    const nexaB1 = 'Troubleshot and supported a **multi-tenant integration platform** spanning real-time partner webhooks, secure REST APIs, and an embeddable JavaScript client widget.';
    const nexaB2 = 'Analyzed structured JSON logs and **AWS CloudWatch** diagnostics using end-to-end **trace_id request correlation** to isolate partner-side integration errors from platform faults and guide external developers to resolution.';
    const nexaB3 = 'Validated API payloads, webhook deliveries (**HMAC-SHA256**), and **AWS KMS (AES-256-GCM)** credential flows using **Postman and curl** diagnostic suites to verify partner onboarding and resolve integration tickets.';

    const nexaNode: ResumeDisplayNode = {
      id: 'nexa-current-node',
      number: '00',
      layer: 'INTEGRATION',
      canvasLabel: 'Nexa Platform',
      shortTitle: 'Nexa Platform SaaS & API Telemetry',
      company: 'Nexa Platform',
      role: language === 'EN' ? 'Lead Solutions & Integration Engineer' : 'Engenheiro Líder de Soluções & Integração',
      period: language === 'EN' ? 'Feb 2024 – Present' : '02/2024 – Atual',
      location: language === 'EN' ? 'São Paulo, Brazil (Remote)' : 'São Paulo, Brasil (Remoto)',
      metricHighlight: 'trace_id + AWS KMS',
      businessValue: language === 'EN' ? nexaB1 : 'Desenvolveu plataforma multi-tenant integrando webhooks de parceiros em tempo real, pagamentos e widget SDK embeddable.',
      metricDetails: [],
      engineeringFeat: language === 'EN' ? nexaB2 : 'Implementou correlação ponta a ponta com trace_id, logs Pino estruturados em JSON e classificadores de falha de APIs parceiras.',
      contextProblem: '',
      architecturalSolution: language === 'EN' ? nexaB3 : 'Construiu segurança criptográfica com AWS KMS Envelope Encryption, validação HMAC-SHA256 e suítes de teste com Postman e curl.',
      engineeringLesson: '',
      bullets: language === 'EN' ? [nexaB1, nexaB2, nexaB3] : undefined,
      technologies:
        language === 'EN'
          ? ['REST APIs', 'AWS KMS', 'AWS CloudWatch', 'trace_id Logging', 'Webhooks', 'Postman', 'curl', 'TypeScript', 'Node.js', 'React']
          : ['REST APIs', 'AWS KMS', 'CloudWatch', 'trace_id Logging', 'Webhooks', 'Postman / curl', 'TypeScript / Node.js', 'React 19', 'PostgreSQL', 'Docker'],
      category: 'integration',
      visualShape: 'GATEWAY_SHIELD',
      lenses: ['ALL', 'ARCHITECTURE', 'SOFTWARE_ENG'],
      modeVisibility: 'digital',
      position: { digital: { x: 0, y: 0 }, physical: { x: 0, y: 0 } },
      connectedTo: [],
      pt: {
        shortTitle: 'Nexa Platform SaaS & Telemetria de API',
        role: 'Engenheiro Líder de Soluções & Integração',
        canvasLabel: 'Nexa Platform',
        metricHighlight: 'trace_id + AWS KMS',
        businessValue: 'Desenvolveu plataforma multi-tenant integrando webhooks de parceiros em tempo real, pagamentos e widget SDK embeddable.',
        engineeringFeat: 'Implementou correlação ponta a ponta com trace_id, logs Pino estruturados em JSON e classificadores de falha de APIs parceiras.',
        contextProblem: '',
        architecturalSolution: 'Construiu segurança criptográfica com AWS KMS Envelope Encryption, validação HMAC-SHA256 e suítes de teste com Postman e curl.',
        engineeringLesson: '',
        metricDetails: [],
      },
    };

    const middleNodes: ResumeDisplayNode[] = nonAtentoNodes
      .filter((n) => !n.company.toLowerCase().includes('magalu') && !n.company.toLowerCase().includes('nexa'))
      .map((n) => {
        if (language === 'EN' && (n.company.toLowerCase().includes('altitude') || n.company.toLowerCase().includes('ultra'))) {
          const b1 = '**Reclaimed 11 Terabytes of disk space** on production databases at **99% storage capacity** without buying expensive storage arrays or causing a minute of downtime—safely purging unindexed legacy data from high-availability production clusters with **zero transactional rollback failures**.';
          const b2 = 'Formulated an audited chunk-wise archival and purge strategy with transactional rollback safeguards; reverse-engineered legacy e-commerce database engines, **refactored non-SARGable queries**, and **rebuilt clustered index strategies**.';
          return {
            ...n,
            company: 'Altitude Software & Grupo Ultra',
            role: 'Analyst Developer & Software Developer',
            period: 'Jan 2017 – Jun 2019',
            location: 'São Paulo, Brazil (Contract)',
            businessValue: b1,
            engineeringFeat: b2,
            architecturalSolution: b2,
            bullets: [b1, b2],
            technologies: ['Jira', 'MS SQL Server', 'Sybase', 'Oracle DB', 'T-SQL Tuning', 'Index Defragmentation', 'C#', '.NET Framework'],
          };
        }
        return n;
      });

    return [
      nexaNode,
      ...(consolidatedSummerhillNode ? [consolidatedSummerhillNode] : []),
      ...middleNodes,
      ...(consolidatedAtentoNode ? [consolidatedAtentoNode] : []),
    ];
  };

  const buildPdfPayload = (): PdfResumePayload => {
    const nodes = getProfessionalNodes();

    const experiences = nodes.map((node) => {
      const content = getNodeContent(node, language);
      const bullets =
        node.bullets && node.bullets.length > 0
          ? node.bullets
          : [
              `${t(language, 'resume.businessRoi')} ${content.businessValue}`,
              `${t(language, 'resume.engineeringFeat')} ${content.engineeringFeat}`,
              `${t(language, 'resume.solution')} ${content.architecturalSolution}`,
            ];

      return {
        company: node.company,
        role: content.role,
        period: node.period,
        location: node.location,
        careerProgression: node.careerProgression,
        bullets,
        technologies: language === 'EN' ? node.technologies : node.technologies.slice(0, 7),
      };
    });

    const skills =
      language === 'EN'
        ? [
            {
              category: 'Support Leadership & ITSM Operations',
              items: 'Tier-2 / Tier-3 Incident Ownership & Ticket Triage (Intake, Routing, Escalation & Closure), Root Cause Analysis (RCA), SLA Governance (<1h), Playbooks, Runbooks & Knowledge Base (SOPs), Team Mentoring & Onboarding, Ticketing & Workflow Platforms (Jira, Asana, Enterprise ITSM).',
            },
            {
              category: 'Hardware, Peripherals & Networking',
              items: 'Physical & Logical Networking (TCP/IP, LAN/WAN), Firewalls, VPNs, Wireshark, Windows & Linux OS, Active Directory, Distributed POS & Store Peripherals, Electronic Shelf Tags / GS1 Workflows, CTI / IVR / SIP & VoIP, Remote On-Site Troubleshooting.',
            },
            {
              category: 'APIs, Cloud & Observability',
              items: 'RESTful APIs, Postman, curl, AWS (CloudWatch Logs/Metrics, KMS Encryption, API Gateway, Lambda), End-to-End Traceability (trace_id), Webhook Telemetry & Verification, Log Analysis & Alerting.',
            },
            {
              category: 'Databases & Engineering',
              items: 'MS SQL Server, Sybase (Mirroring/Integration), Oracle DB, PostgreSQL, C# (.NET Core), TypeScript, Node.js, React, Python, T-SQL, Bash / Shell Scripting, Docker, DR/BCP.',
            },
          ]
        : [
            {
              category: t(language, 'skills.archPatterns').replace(/:$/, ''),
              items: 'Event-Driven Architecture (EDA), Distributed Microservices, Domain-Driven Design (DDD), CQRS, Transactional Outbox Pattern, Zero-Trust Security, High Availability, Disaster Recovery (DR/BCP), ACID Compliance.',
            },
            {
              category: t(language, 'skills.langFrameworks').replace(/:$/, ''),
              items: 'C#, .NET Core, .NET Framework, Python, TypeScript, SQL (T-SQL, PL/SQL), Java, Bash/Shell Scripting, Entity Framework, ASP.NET Core RESTful APIs.',
            },
            {
              category: t(language, 'skills.dbMessaging').replace(/:$/, ''),
              items: 'Microsoft SQL Server, PostgreSQL, Sybase SQL Anywhere, Oracle DB, Apache Kafka, RabbitMQ, Clustered Index Tuning, Table Partitioning, Query Optimization, Transaction Log Management, ETL Pipelines.',
            },
            {
              category: t(language, 'skills.devopsInfra').replace(/:$/, ''),
              items: 'Docker, Kubernetes, Linux System Internals (Kernel, Networking, SysAdmin), Active Directory, LDAP, CI/CD, Computer Telephony Integration (CTI, SIP/VoIP).',
            },
          ];

    const degrees =
      language === 'EN'
        ? [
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
          ]
        : PROFILE_DATA.academicDegrees.map((deg) => ({
            title:
              language === 'PT'
                ? deg.degreeName
                : language === 'FR'
                ? deg.degreeNameFR || deg.degreeNameEN
                : deg.degreeNameES || deg.degreeNameEN,
            institution: deg.institution,
            period: deg.period,
            wesEquivalency: deg.internationalEquivalency
              ? `${
                  language === 'PT'
                    ? 'Equivalência Acadêmica Canadense (WES):'
                    : language === 'FR'
                    ? 'Équivalence Académique Canadienne (WES) :'
                    : 'Equivalencia Académica Canadiense (WES):'
                } ${deg.internationalEquivalency.canadianEquivalency}`
              : undefined,
            coursework:
              language === 'PT'
                ? deg.focus
                : language === 'FR'
                ? (deg as any).focusFR || deg.focusEN
                : (deg as any).focusES || deg.focusEN,
          }));

    const certifications =
      language === 'EN'
        ? [
            {
              title: 'Linux Specialist Certification (Admin, Network Servers & Security)',
              markdown: '**Linux Specialist Certification (Admin, Network Servers & Security)** — 4Linux',
            },
            {
              title: 'Computer Networks & Infrastructure — Impacta Tecnologia · Computer Hardware Assembly & Maintenance — SENAI',
              markdown: '**Computer Networks & Infrastructure** — Impacta Tecnologia · **Computer Hardware Assembly & Maintenance** — SENAI',
            },
            {
              title: 'Critical Telecommunications & CTI Systems',
              markdown: '**Critical Telecommunications & CTI Systems** — Avaya (Nice Perform) & ddCom Systems',
            },
            {
              title: 'SQL Tuning & Query Optimization (MSSQL / Oracle) · GoF Design Patterns & Clean Architecture in C# · GitFlow & CI',
              markdown: '**SQL Tuning & Query Optimization (MSSQL / Oracle)** · **GoF Design Patterns & Clean Architecture in C#** · **GitFlow & CI**',
            },
            {
              title: 'University Extension in Game Development with Unity 3D',
              markdown: '**University Extension in Game Development with Unity 3D** — Pontifícia Universidade Católica de São Paulo (PUC-SP) (48 hours, 2016)',
            },
          ]
        : [
            {
              title:
                language === 'PT'
                  ? 'Formação Especialista Linux (Admin, Network Servers & Security — 4Linux) · SQL Tuning & Otimização de Queries (MSSQL/Oracle) · Padrões de Projeto GoF e Clean Architecture em C# · GitFlow & Integração Contínua'
                  : language === 'FR'
                  ? 'Certification Spécialiste Linux (Admin, Serveurs Réseau & Sécurité — 4Linux) · Tuning SQL & Optimisation de Requêtes (MSSQL/Oracle) · Design Patterns GoF & Clean Architecture en C# · GitFlow & Intégration Continue'
                  : 'Certificación Especialista Linux (Admin, Servidores de Red y Seguridad — 4Linux) · SQL Tuning y Optimización de Consultas (MSSQL/Oracle) · Patrones de Diseño GoF y Clean Architecture en C# · GitFlow e Integración Continua',
            },
          ];

    const languagesLine =
      language === 'PT'
        ? 'Inglês (Profissional Pleno - CEFR C1 · Mais de 3 Anos de Experiência no Canadá) | Português (Nativo - CEFR C2) | Espanhol (Elementar - A2) | Francês (Elementar - A2)'
        : language === 'FR'
        ? "Anglais (Professionnel - CEFR C1 · 3+ Ans d'Expérience au Canada) | Portugais (Natif - CEFR C2) | Espagnol (Élémentaire - A2) | Français (Élémentaire - A2)"
        : language === 'ES'
        ? 'Inglés (Profesional - CEFR C1 · Más de 3 Años de Experiencia en Canadá) | Portugués (Nativo - CEFR C2) | Español (A2) | Francés (A2)'
        : 'English: Fluent / Full Professional Working Proficiency (CEFR C1 — 3.5+ Years Canadian Work Experience) | Portuguese: Native (CEFR C2) | Spanish: Elementary (A2) | French: Elementary (A2)';

    return {
      language,
      fullName: PROFILE_DATA.name,
      headline:
        language === 'EN'
          ? 'Senior Technical Support & Integration Specialist | Hardware, Networks, Databases & REST APIs'
          : 'Staff Systems Engineer | Principal Systems Architect',
      locationLine: getProfileLocation(language).replace(/\s{3}\|\s{3}/g, ' | '),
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
          ? 'COMPETÊNCIAS TÉCNICAS (HARD SKILLS)'
          : language === 'FR'
          ? 'COMPÉTENCES TECHNIQUES'
          : language === 'ES'
          ? 'COMPETENCIAS TÉCNICAS'
          : 'TECHNICAL SKILLS & COMPETENCIES',
      skills,
      educationTitle:
        language === 'PT'
          ? 'FORMAÇÃO ACADÊMICA & TÍTULOS SUPERIORES'
          : language === 'FR'
          ? 'FORMATION & DIPLÔMES ACADÉMIQUES'
          : language === 'ES'
          ? 'EDUCACIÓN Y TÍTULOS ACADÉMICOS'
          : 'EDUCATION & CREDENTIALS',
      degrees,
      certificationsTitle:
        language === 'PT'
          ? 'CERTIFICAÇÕES DE MERCADO'
          : language === 'FR'
          ? 'CERTIFICATIONS'
          : language === 'ES'
          ? 'CERTIFICACIONES'
          : 'CERTIFICATIONS & SPECIALIZED COURSES',
      certifications,
      languagesTitle:
        language === 'PT'
          ? 'IDIOMAS'
          : language === 'FR'
          ? 'LANGUES'
          : language === 'ES'
          ? 'IDIOMAS'
          : 'LANGUAGES',
      languagesLine,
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
            {language === 'EN' ? (
              <>
                <span>Senior Technical Support &amp; Integration Specialist</span>
                <span className="text-zinc-300 dark:text-zinc-700 select-none font-normal hidden sm:inline">|</span>
                <span>Hardware, Networks, Databases &amp; REST APIs</span>
              </>
            ) : (
              <>
                <span>Staff Systems Engineer</span>
                <span className="mx-2.5 text-zinc-300 dark:text-zinc-700 select-none font-normal">|</span>
                <span>Principal Systems Architect</span>
              </>
            )}
          </div>

          {/* LOCALIZAÇÃO E STATUS DE RESIDÊNCIA CANADENSE */}
          <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-sans text-zinc-700 dark:text-zinc-300 leading-snug print:text-[9pt] print:mt-1.5">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0 -translate-y-px print:text-zinc-600" />
              <span className="font-medium">
                {language === 'PT'
                  ? 'São Paulo, Brasil & Toronto, ON'
                  : language === 'FR'
                  ? 'São Paulo, Brésil & Toronto, ON'
                  : language === 'ES'
                  ? 'São Paulo, Brasil y Toronto, ON'
                  : 'São Paulo, SP, Brazil (Remote — US Eastern Time | Thu–Mon Schedule Compatible)'}
              </span>
            </div>
            {language !== 'EN' && (
              <>
                <span className="text-zinc-300 dark:text-zinc-700 select-none">|</span>
                <span className="text-zinc-600 dark:text-zinc-400">
                  {language === 'PT' ? (
                    <>Ex-Residente <span className="mx-2.5 text-zinc-300 dark:text-zinc-700 select-none font-normal">|</span> Realocação para o Canadá</>
                  ) : language === 'FR' ? (
                    <>Ancien Résident <span className="mx-2.5 text-zinc-300 dark:text-zinc-700 select-none font-normal">|</span> Relocalisation au Canada</>
                  ) : (
                    <>Ex-residente <span className="mx-2.5 text-zinc-300 dark:text-zinc-700 select-none font-normal">|</span> Relocalización a Canadá</>
                  )}
                </span>
              </>
            )}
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

          {/* DESTAQUE DE IDIOMAS & EXPERIÊNCIA CORPORATIVA (EXIBIDO EM PT/ES/FR; EN USA SEÇÃO DEDICADA) */}
          {language !== 'EN' && (
            <div className="mt-2 text-xs font-sans text-zinc-600 dark:text-zinc-400 leading-normal print:text-[8.8pt] print:text-zinc-700 print:mt-1.5 flex flex-wrap items-center">
              <strong className="font-semibold text-zinc-800 dark:text-zinc-200 print:text-zinc-900 mr-2.5">
                {getLanguagesLabel(language)}:
              </strong>
              <span>
                {language === 'PT'
                  ? 'Inglês (Fluente — Mais de 3 Anos de Experiência no Canadá)'
                  : language === 'FR'
                  ? "Anglais (Courant — 3+ Ans d'Expérience Professionnelle au Canada)"
                  : 'Inglés (Fluido — Más de 3 Años de Experiencia Laboral en Canadá)'}
              </span>
              <span className="mx-2.5 text-zinc-300 dark:text-zinc-700 select-none font-normal">|</span>
              <span>
                {language === 'PT'
                  ? 'Português (Nativo)'
                  : language === 'FR'
                  ? 'Portugais (Natif)'
                  : 'Portugués (Nativo)'}
              </span>
            </div>
          )}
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

        {/* EXPERIÊNCIA PROFISSIONAL — ORDEM CRONOLÓGICA REVERSA */}
        <div className="mb-6 space-y-5 sm:space-y-6">
          <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
            {t(language, 'resume.coreExperience')}
          </h2>

          {getProfessionalNodes().map((node) => {
            const content = getNodeContent(node, language);
            const isCanadianEN = language === 'EN';

            const roleText = content.role;
            const roiText = content.businessValue;
            const featText = content.engineeringFeat;
            const solText = content.architecturalSolution;

            return (
              <div key={node.id} className="space-y-1 text-xs sm:text-[13px]">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between font-bold gap-1 sm:gap-4">
                  <div className="text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 print:text-black leading-snug">
                    <span className="font-bold mr-2">{node.company}</span>
                    <span className="opacity-40 font-normal mr-1.5">—</span>
                    <span className="text-zinc-700 dark:text-zinc-300 font-medium print:text-black">
                      {roleText}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] opacity-70 shrink-0 sm:pt-0.5 inline-flex items-center gap-1.5">
                    <span>{node.period} · {node.location}</span>
                    {language !== 'EN' && (
                      <span className="inline-flex items-center text-xs leading-none print:hidden select-none" title={node.location}>
                        {node.location.toLowerCase().includes('canada') || node.company.toLowerCase().includes('summerhill') ? '🇨🇦' : '🇧🇷'}
                      </span>
                    )}
                  </span>
                </div>

                {node.careerProgression && (
                  <div className="text-[11px] font-sans font-medium text-blue-600/90 dark:text-blue-400/90 print:text-zinc-600 print:text-[8.5pt] italic pt-0.5 pb-0.5">
                    {node.careerProgression}
                  </div>
                )}

                {isCanadianEN ? (
                  <div className="mt-1.5 space-y-1.5 text-xs sm:text-[12.5px] text-zinc-700 dark:text-zinc-300 leading-relaxed cv-justified-text">
                    {(node.bullets || [content.businessValue, content.engineeringFeat, content.architecturalSolution])
                      .filter(Boolean)
                      .map((bulletText, bIdx) => (
                        <p key={bIdx} className="flex items-start gap-2">
                          <span className="text-zinc-400 select-none mt-1 text-[8px]">•</span>
                          <span>{renderRichText(bulletText)}</span>
                        </p>
                      ))}
                    <div className="font-mono text-[10.5px] opacity-70 pt-0.5 ml-4">
                      <strong>Technologies:</strong> {node.technologies.join(', ')}
                    </div>
                  </div>
                ) : (
                  <div className="mt-1 space-y-1 text-xs sm:text-[12.5px] text-zinc-700 dark:text-zinc-300 leading-relaxed cv-justified-text">
                    <div className="border-l-2 border-blue-600 dark:border-blue-400 pl-3 py-0.5 font-sans text-xs text-zinc-700 dark:text-zinc-300 print:border-gray-400">
                      <span className="font-bold text-zinc-900 dark:text-zinc-100 mr-1.5">
                        {t(language, 'resume.businessRoi')}
                      </span>
                      <span>{roiText}</span>
                    </div>

                    <p className="opacity-90 leading-relaxed">
                      <strong>{t(language, 'resume.engineeringFeat')} </strong>
                      {featText}
                    </p>

                    <p className="opacity-80 leading-relaxed">
                      <strong>{t(language, 'resume.solution')} </strong>
                      {solText}
                    </p>

                    <div className="font-mono text-[10.5px] opacity-70 pt-0.5">
                      <strong>Stack:</strong> {node.technologies.slice(0, 7).join(', ')}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* SEÇÕES INFERIORES: EN SEGUE ORDEM EXECUTIVA ATUALIZADA; PT/ES/FR MANTÊM PADRÃO ORIGINAL */}
        {language === 'EN' ? (
          <div className="mb-6 space-y-7">
            {/* 1. TECHNICAL SKILLS & COMPETENCIES */}
            <div className="space-y-2.5">
              <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
                TECHNICAL SKILLS &amp; COMPETENCIES
              </h2>
              <div className="space-y-1.5 text-xs sm:text-[12.5px] leading-relaxed text-zinc-700 dark:text-zinc-300">
                <p className="flex items-start gap-1.5">
                  <span className="text-zinc-400 select-none shrink-0">•</span>
                  <span>
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">Support Leadership &amp; ITSM Operations:</strong>{' '}
                    Tier-2 / Tier-3 Incident Ownership &amp; Ticket Triage (Intake, Routing, Escalation &amp; Closure), Root Cause Analysis (RCA), SLA Governance (&lt;1h), Playbooks, Runbooks &amp; Knowledge Base (SOPs), Team Mentoring &amp; Onboarding, Ticketing &amp; Workflow Platforms (Jira, Asana, Enterprise ITSM).
                  </span>
                </p>
                <p className="flex items-start gap-1.5">
                  <span className="text-zinc-400 select-none shrink-0">•</span>
                  <span>
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">Hardware, Peripherals &amp; Networking:</strong>{' '}
                    Physical &amp; Logical Networking (TCP/IP, LAN/WAN), Firewalls, VPNs, Wireshark, Windows &amp; Linux OS, Active Directory, Distributed POS &amp; Store Peripherals, Electronic Shelf Tags / GS1 Workflows, CTI / IVR / SIP &amp; VoIP, Remote On-Site Troubleshooting.
                  </span>
                </p>
                <p className="flex items-start gap-1.5">
                  <span className="text-zinc-400 select-none shrink-0">•</span>
                  <span>
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">APIs, Cloud &amp; Observability:</strong>{' '}
                    RESTful APIs, Postman, curl, AWS (CloudWatch Logs/Metrics, KMS Encryption, API Gateway, Lambda), End-to-End Traceability (trace_id), Webhook Telemetry &amp; Verification, Log Analysis &amp; Alerting.
                  </span>
                </p>
                <p className="flex items-start gap-1.5">
                  <span className="text-zinc-400 select-none shrink-0">•</span>
                  <span>
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">Databases &amp; Engineering:</strong>{' '}
                    MS SQL Server, Sybase (Mirroring/Integration), Oracle DB, PostgreSQL, C# (.NET Core), TypeScript, Node.js, React, Python, T-SQL, Bash / Shell Scripting, Docker, DR/BCP.
                  </span>
                </p>
              </div>
            </div>

            {/* 2. EDUCATION & CREDENTIALS */}
            <div className="space-y-3">
              <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
                EDUCATION &amp; CREDENTIALS
              </h2>
              <div className="space-y-3 text-xs sm:text-[13px]">
                <div className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between font-bold gap-1">
                    <div className="text-zinc-900 dark:text-zinc-100 print:text-black">
                      <span>Bachelor of Science in Computer Science</span>
                      <span className="opacity-40 font-normal mx-1.5">—</span>
                      <span className="text-zinc-700 dark:text-zinc-300 font-medium print:text-black">Universidade Estácio de Sá (Estácio)</span>
                    </div>
                    <span className="font-mono text-[11px] opacity-70 shrink-0">2023 – Nov 2026 (Graduated)</span>
                  </div>
                  <p className="opacity-80 text-xs text-zinc-600 dark:text-zinc-400 leading-normal pt-0.5">
                    <em>Coursework:</em> Network Protocols, Microcontrollers &amp; IoT, Distributed Systems &amp; Parallel Computing, Cloud Computing, Big Data, Graph Algorithms, Artificial Intelligence.
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between font-bold gap-1">
                    <div className="text-zinc-900 dark:text-zinc-100 print:text-black">
                      <span>Associate Degree in Game Development &amp; Software Architecture</span>
                      <span className="opacity-40 font-normal mx-1.5">—</span>
                      <span className="text-zinc-700 dark:text-zinc-300 font-medium print:text-black">Universidade Cruzeiro do Sul (UNICSUL)</span>
                    </div>
                    <span className="font-mono text-[11px] opacity-70 shrink-0">2013 – 2014</span>
                  </div>
                  <div className="text-[11.5px] font-sans leading-tight text-zinc-600 dark:text-zinc-400 print:text-zinc-700 pt-0.5 italic">
                    Canadian Educational Credential Assessment (WES): Canadian Two-Year Post-Secondary Diploma
                  </div>
                  <p className="opacity-80 text-xs text-zinc-600 dark:text-zinc-400 leading-normal pt-0.5">
                    <em>Coursework:</em> Framerate Optimization, Vector Mathematics, System Physics, Deterministic Memory Management, C#, T-SQL.
                  </p>
                </div>
              </div>
            </div>

            {/* 3. CERTIFICATIONS & SPECIALIZED COURSES */}
            <div className="space-y-2.5">
              <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
                CERTIFICATIONS &amp; SPECIALIZED COURSES
              </h2>
              <div className="space-y-1 text-xs sm:text-[12.5px] leading-relaxed text-zinc-700 dark:text-zinc-300">
                <p className="flex items-start gap-1.5">
                  <span className="text-zinc-400 select-none shrink-0">•</span>
                  <span>
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">Linux Specialist Certification (Admin, Network Servers &amp; Security)</strong>{' '}
                    — 4Linux
                  </span>
                </p>
                <p className="flex items-start gap-1.5">
                  <span className="text-zinc-400 select-none shrink-0">•</span>
                  <span>
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">Computer Networks &amp; Infrastructure</strong> — Impacta Tecnologia ·{' '}
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">Computer Hardware Assembly &amp; Maintenance</strong> — SENAI
                  </span>
                </p>
                <p className="flex items-start gap-1.5">
                  <span className="text-zinc-400 select-none shrink-0">•</span>
                  <span>
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">Critical Telecommunications &amp; CTI Systems</strong>{' '}
                    — Avaya (Nice Perform) &amp; ddCom Systems
                  </span>
                </p>
                <p className="flex items-start gap-1.5">
                  <span className="text-zinc-400 select-none shrink-0">•</span>
                  <span>
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                      SQL Tuning &amp; Query Optimization (MSSQL / Oracle) · GoF Design Patterns &amp; Clean Architecture in C# · GitFlow &amp; CI
                    </strong>
                  </span>
                </p>
                <p className="flex items-start gap-1.5">
                  <span className="text-zinc-400 select-none shrink-0">•</span>
                  <span>
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">University Extension in Game Development with Unity 3D</strong>{' '}
                    — Pontifícia Universidade Católica de São Paulo (PUC-SP) (48 hours, 2016)
                  </span>
                </p>
              </div>
            </div>

            {/* 4. LANGUAGES */}
            <div className="space-y-2">
              <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
                LANGUAGES
              </h2>
              <p className="text-xs sm:text-[12.5px] leading-relaxed text-zinc-700 dark:text-zinc-300">
                English: Fluent / Full Professional Working Proficiency (CEFR C1 — 3.5+ Years Canadian Work Experience) | Portuguese: Native (CEFR C2) | Spanish: Elementary (A2) | French: Elementary (A2)
              </p>
            </div>
          </div>
        ) : (
          <div className="mb-6 space-y-6">
            <div className="space-y-3">
              <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
                {language === 'PT'
                  ? 'FORMAÇÃO ACADÊMICA & TÍTULOS SUPERIORES'
                  : language === 'FR'
                  ? 'FORMATION & DIPLÔMES ACADÉMIQUES'
                  : 'EDUCACIÓN Y TÍTULOS ACADÉMICOS'}
              </h2>
              <div className="space-y-3 text-xs sm:text-[13px]">
                {PROFILE_DATA.academicDegrees.map((deg) => {
                  const degreeTitle =
                    language === 'PT'
                      ? deg.degreeName
                      : language === 'FR'
                      ? deg.degreeNameFR || deg.degreeNameEN
                      : deg.degreeNameES || deg.degreeNameEN;
                  const degreeFocus =
                    language === 'PT'
                      ? deg.focus
                      : language === 'FR'
                      ? (deg as any).focusFR || deg.focusEN
                      : (deg as any).focusES || deg.focusEN;

                  return (
                    <div key={deg.id} className="space-y-1">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between font-bold gap-1">
                        <div className="text-zinc-900 dark:text-zinc-100 print:text-black">
                          <span>{degreeTitle}</span>
                          <span className="opacity-40 font-normal mx-1.5">—</span>
                          <span className="text-zinc-700 dark:text-zinc-300 font-medium print:text-black">{deg.institution}</span>
                        </div>
                        <span className="font-mono text-[11px] opacity-70 shrink-0">{deg.period}</span>
                      </div>
                      {deg.internationalEquivalency && (
                        <div className="text-[11.5px] font-sans leading-tight text-zinc-600 dark:text-zinc-400 print:text-zinc-700 pt-0.5">
                          <span className="font-semibold text-zinc-800 dark:text-zinc-200 print:text-black">
                            {language === 'PT'
                              ? 'Equivalência Acadêmica Canadense (WES):'
                              : language === 'FR'
                              ? 'Équivalence Académique Canadienne (WES) :'
                              : 'Equivalencia Académica Canadiense (WES):'}
                          </span>{' '}
                          <span className="italic">{deg.internationalEquivalency.canadianEquivalency}</span>
                        </div>
                      )}
                      <p className="opacity-80 text-xs text-zinc-600 dark:text-zinc-400 leading-normal pt-0.5">
                        {degreeFocus}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
                {language === 'PT'
                  ? 'COMPETÊNCIAS TÉCNICAS (HARD SKILLS)'
                  : language === 'FR'
                  ? 'COMPÉTENCES TECHNIQUES'
                  : 'COMPETENCIAS TÉCNICAS'}
              </h2>
              <div className="space-y-1.5 text-xs sm:text-[12.5px] leading-relaxed text-zinc-700 dark:text-zinc-300">
                <p className="flex items-start gap-1.5">
                  <span className="text-zinc-400 select-none shrink-0">•</span>
                  <span>
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                      {language === 'PT' ? 'Arquitetura & Padrões:' : language === 'FR' ? 'Architectures & Patterns :' : 'Arquitectura y Patrones:'}
                    </strong>{' '}
                    Event-Driven Architecture (EDA), Distributed Microservices, Domain-Driven Design (DDD), CQRS, Transactional Outbox Pattern, Zero-Trust Security, High Availability, Disaster Recovery (DR/BCP), ACID Compliance.
                  </span>
                </p>
                <p className="flex items-start gap-1.5">
                  <span className="text-zinc-400 select-none shrink-0">•</span>
                  <span>
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                      {language === 'PT' ? 'Linguagens & Frameworks:' : language === 'FR' ? 'Langages & Frameworks :' : 'Lenguajes y Frameworks:'}
                    </strong>{' '}
                    C#, .NET Core, .NET Framework, Python, TypeScript, SQL (T-SQL, PL/SQL), Java, Bash/Shell Scripting, Entity Framework, ASP.NET Core RESTful APIs.
                  </span>
                </p>
                <p className="flex items-start gap-1.5">
                  <span className="text-zinc-400 select-none shrink-0">•</span>
                  <span>
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                      {language === 'PT' ? 'Bancos de Dados & Mensageria:' : language === 'FR' ? 'Bases de Données & Messagerie :' : 'Bases de Datos y Mensajería:'}
                    </strong>{' '}
                    Microsoft SQL Server, PostgreSQL, Sybase SQL Anywhere, Oracle DB, Apache Kafka, RabbitMQ, Clustered Index Tuning, Table Partitioning, Query Optimization, Transaction Log Management, ETL Pipelines.
                  </span>
                </p>
                <p className="flex items-start gap-1.5">
                  <span className="text-zinc-400 select-none shrink-0">•</span>
                  <span>
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                      {language === 'PT' ? 'DevOps, Infraestrutura & SO:' : language === 'FR' ? 'DevOps, Infrastructure & OS :' : 'DevOps, Infraestructura y SO:'}
                    </strong>{' '}
                    Docker, Kubernetes, Linux System Internals (Kernel, Networking, SysAdmin), Active Directory, LDAP, CI/CD, Computer Telephony Integration (CTI, SIP/VoIP).
                  </span>
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
                {language === 'PT'
                  ? 'IDIOMAS & CERTIFICAÇÕES DE MERCADO'
                  : language === 'FR'
                  ? 'LANGUES & CERTIFICATIONS'
                  : 'IDIOMAS Y CERTIFICACIONES'}
              </h2>
              <div className="space-y-1.5 text-xs sm:text-[12.5px] leading-relaxed text-zinc-700 dark:text-zinc-300">
                <p>
                  <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {language === 'PT' ? 'Idiomas:' : language === 'FR' ? 'Langues :' : 'Idiomas:'}
                  </strong>{' '}
                  {language === 'PT'
                    ? 'Inglês (Profissional Pleno - CEFR C1 · Mais de 3 Anos de Experiência no Canadá) | Português (Nativo - CEFR C2) | Espanhol (Elementar - A2) | Francês (Elementar - A2)'
                    : language === 'FR'
                    ? "Anglais (Professionnel - CEFR C1 · 3+ Ans d'Expérience au Canada) | Portugais (Natif - CEFR C2) | Espagnol (Élémentaire - A2) | Français (Élémentaire - A2)"
                    : 'Inglés (Profesional - CEFR C1 · Más de 3 Años de Experiencia en Canadá) | Portugués (Nativo - CEFR C2) | Español (A2) | Francés (A2)'}
                </p>
                <p>
                  <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {language === 'PT' ? 'Certificações & Especializações:' : language === 'FR' ? 'Certifications & Spécialisations :' : 'Certificaciones y Especializaciones:'}
                  </strong>{' '}
                  {language === 'PT'
                    ? 'Formação Especialista Linux (Admin, Network Servers & Security — 4Linux) · SQL Tuning & Otimização de Queries (MSSQL/Oracle) · Padrões de Projeto GoF e Clean Architecture em C# · GitFlow & Integração Contínua'
                    : language === 'FR'
                    ? 'Certification Spécialiste Linux (Admin, Serveurs Réseau & Sécurité — 4Linux) · Tuning SQL & Optimisation de Requêtes (MSSQL/Oracle) · Design Patterns GoF & Clean Architecture en C# · GitFlow & Intégration Continue'
                    : 'Certificación Especialista Linux (Admin, Servidores de Red y Seguridad — 4Linux) · SQL Tuning y Optimización de Consultas (MSSQL/Oracle) · Patrones de Diseño GoF y Clean Architecture en C# · GitFlow e Integración Continua'}
                </p>
              </div>
            </div>
          </div>
        )}
      </article>
    </div>
  );
};

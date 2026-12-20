import { AppLanguage } from '../types';
import { CURRICULUM_NODES, PROFILE_DATA } from '../data/curriculumData';
import { t, getNodeContent } from '../i18n/translations';

export function getProfileTitle(lang: AppLanguage): string {
  if (lang === 'EN') return 'Senior Technical Support & Integration Specialist | Hardware, Networks, Databases & REST APIs';
  return 'Staff Systems Engineer   |   Principal Systems Architect';
}

export function getProfileLocation(lang: AppLanguage): string {
  if (lang === 'PT') return 'São Paulo, Brasil & Toronto, ON   |   Ex-Residente   |   Realocação para o Canadá';
  if (lang === 'FR') return 'São Paulo, Brésil & Toronto, ON   |   Ancien Résident   |   Relocalisation au Canada';
  if (lang === 'ES') return 'São Paulo, Brasil y Toronto, ON   |   Ex-residente   |   Relocalización a Canadá';
  return 'São Paulo, SP, Brazil (Remote — US Eastern Time | Thu–Mon Schedule Compatible)';
}

export function getLanguagesSummary(lang: AppLanguage): string {
  if (lang === 'PT') return 'Inglês (Fluente — Mais de 3 Anos de Experiência no Canadá)   |   Português (Nativo)';
  if (lang === 'FR') return "Anglais (Courant — 3+ Ans d'Expérience Professionnelle au Canada)   |   Portugais (Natif)";
  if (lang === 'ES') return 'Inglés (Fluido — Más de 3 Años de Experiencia Laboral en Canadá)   |   Portugués (Nativo)';
  return 'English (Fluent — 3+ Yrs Canadian Work Experience)   |   Portuguese (Native)';
}

export function getLanguagesLabel(lang: AppLanguage): string {
  if (lang === 'PT') return 'Idiomas';
  if (lang === 'FR') return 'Langues';
  if (lang === 'ES') return 'Idiomas';
  return 'Languages';
}

export function getProfileSummary(lang: AppLanguage): string {
  if (lang === 'PT') return PROFILE_DATA.summaryPT;
  if (lang === 'ES') {
    return 'Arquitecto de Sistemas y Staff Systems Engineer con más de 15 años de experiencia en TI corporativa, sistemas de misión crítica y arquitecturas de alta disponibilidad y resiliencia. Sólida trayectoria en diagnósticos profundos de sistemas, recuperación de incidentes bajo SLAs inferiores a 1 hora para instituciones financieras Tier-1 y optimización de rendimiento en bases de datos corporativas, complementada por más de 3 años de liderazgo en TI y arquitectura de datos ERP en Toronto, Canadá. Actualmente enfocado en el desarrollo y la arquitectura de productos SaaS, aplicando patrones orientados a eventos (CQRS, Event Sourcing), seguridad Zero-Trust y explorando la integración de recursos de IA.';
  }
  if (lang === 'FR') {
    return "Architecte Systèmes & Staff Systems Engineer avec plus de 15 ans d'expérience dans l'IT d'entreprise, les environnements de mission critique et les architectures de haute disponibilité et résilience. Solide expertise en diagnostics approfondis de systèmes, résolution d'incidents sous SLA stricts de moins d'une heure pour des institutions financières Tier-1 et optimisation de performance des bases de données d'entreprise, complétée par plus de 3 ans de leadership IT et d'architecture de données ERP à Toronto, Canada. Actuellement dédié au développement et à l'architecture de produits SaaS, appliquant les paradigmes orientés événements (CQRS, Event Sourcing), la sécurité Zero-Trust et explorant l'intégration de capacités d'IA.";
  }
  if (lang === 'EN') {
    return 'Hands-on Senior Technical Support and IT Operations Specialist with **15+ years of enterprise experience**—including **8+ years owning Tier-2/Tier-3 incidents under <1-hour SLAs** and **3.5+ years in Canada**. Proven track record isolating multi-layer faults across cloud/REST APIs (AWS CloudWatch, trace_id log correlation, Postman, curl), networks (TCP/IP, Firewalls, VPNs, Wireshark), physical devices/peripherals (POS, electronic shelf tags, CTI/VoIP telephony), and databases (MS SQL Server, Sybase, Oracle, PostgreSQL). Equally comfortable resolving daily frontline/Tier-3 escalations directly and building SOPs, playbooks, and knowledge bases—having **established an IT department from scratch (Founding DBA to IT Lead)** while mentoring staff and partnering calmly with non-technical stakeholders and engineering teams.';
  }
  return PROFILE_DATA.summary;
}

export function getEducationDegree(degree: string, degreePT: string, lang: AppLanguage): string {
  if (lang === 'PT') return degreePT;
  if (lang === 'ES') {
    return degreePT.includes('Pós-Graduação')
      ? 'Posgrado en Arquitectura de Software y Sistemas Distribuidos'
      : 'Licenciatura en Tecnología de la Información y Sistemas';
  }
  if (lang === 'FR') {
    return degreePT.includes('Pós-Graduação')
      ? "Diplôme d'Études Supérieures en Architecture Logicielle et Systèmes Distribués"
      : "Licence en Technologies de l'Information et Systèmes";
  }
  return degree;
}

export function generateMarkdownResume(lang: AppLanguage, isAuthenticated: boolean, email: string, phone: string): string {
  if (lang === 'EN') {
    const contactEmail = isAuthenticated && email ? email : '[Protected - Sign-In Required]';
    const contactPhone = isAuthenticated && phone ? phone : '[Protected - Sign-In Required]';
    return `# THALES EVERARDO ALBUQUERQUE REIS
**Senior Technical Support & Integration Specialist | Hardware, Networks, Databases & REST APIs**
São Paulo, SP, Brazil (Remote — US Eastern Time | Thu–Mon Schedule Compatible)
Email: ${contactEmail} | Phone: ${contactPhone}
LinkedIn: [linkedin.com/in/thaleseverardo](https://linkedin.com/in/thaleseverardo) | GitHub: [github.com/thaleseverardo](https://github.com/thaleseverardo) | Portfolio: [thaleseverardo.github.io/thales-everardo-cv](https://thaleseverardo.github.io/thales-everardo-cv)

---

## PROFESSIONAL SUMMARY

${getProfileSummary('EN')}

---

## PROFESSIONAL EXPERIENCE

**Nexa Platform — Lead Solutions & Integration Engineer**
Feb 2024 – Present | São Paulo, Brazil (Remote)
* Troubleshot and supported a **multi-tenant integration platform** spanning real-time partner webhooks, secure REST APIs, and an embeddable JavaScript client widget.
* Analyzed structured JSON logs and **AWS CloudWatch** diagnostics using end-to-end **trace_id request correlation** to isolate partner-side integration errors from platform faults and guide external developers to resolution.
* Validated API payloads, webhook deliveries (**HMAC-SHA256**), and **AWS KMS (AES-256-GCM)** credential flows using **Postman and curl** diagnostic suites to verify partner onboarding and resolve integration tickets.
* **Technologies:** REST APIs, AWS KMS, AWS CloudWatch, trace_id Logging, Webhooks, Postman, curl, TypeScript, Node.js, React

**Summerhill Market — IT Lead & Founding DBA**
Jul 2020 – Feb 2024 | Toronto, ON, Canada
*Career Progression: Promoted from Store Operations to establish the IT department from scratch (Founding DBA → IT Lead: Developer, DBA & IT Intern)*
* **Built the IT function from scratch** and led a multidisciplinary team (Developer, DBA, IT Intern) across **5 stores (500k+ monthly transactions, 30k SKUs)**, onboarding and mentoring staff while creating troubleshooting SOPs and runbooks for non-technical store personnel.
* Handled ticket intake, triage, routing, and SLA tracking in **Jira and Asana**; supported and troubleshot real-time **REST APIs with distributed POS** (including WAN/offline failover resilience), GS1 workflows, and electronic shelf tags, engineered **MS SQL Server and Sybase mirroring**, and executed **DR/BCP restoring 1 month of data within 24 hours**.
* Isolated multi-layer production faults across physical/logical networks, **Firewalls, VPNs**, on-site hardware/peripherals, and APIs using **Wireshark, Postman, curl**, and SQL/scripting for log processing.
* **Technologies:** Jira, Asana, Distributed POS & Peripherals, Electronic Shelf Tags, GS1 Workflows, REST APIs, Firewalls, VPNs, Wireshark, MS SQL Server, Sybase, Postman, curl, SQL, Scripting, DR/BCP

**Altitude Software & Grupo Ultra — Analyst Developer & Software Developer**
Jan 2017 – Jun 2019 | São Paulo, Brazil (Contract)
* **Reclaimed 11 Terabytes of disk space** on production databases at **99% storage capacity** without buying expensive storage arrays or causing a minute of downtime—safely purging unindexed legacy data from high-availability production clusters with **zero transactional rollback failures**.
* Formulated an audited chunk-wise archival and purge strategy with transactional rollback safeguards; reverse-engineered legacy e-commerce database engines, **refactored non-SARGable queries**, and **rebuilt clustered index strategies**.
* **Technologies:** Jira, MS SQL Server, Sybase, Oracle DB, T-SQL Tuning, Index Defragmentation, C#, .NET Framework

**Atento — Tier-3 Support Specialist (CTI & Telecom)**
Oct 2007 – Dec 2016 | São Paulo, Brazil
*Career Progression: Support Analyst (2007) → Support Eng. I (2011) → Support Eng. II (2014) → Support Eng. III (2015–2016) → Acting Technical Coordinator*
* Owned **Tier-3 incidents end-to-end** across CTI, IVR, predictive dialers (**Avaya**), and voice/screen recorders (**Nice Perform**) for **40,000+ workstations (99.98% uptime, <1-hour SLAs, US$ 500k+ saved)** and authored formal diplomatic client RCA reports for major Brazilian banks and telecoms.
* Uncovered systemic patterns across 100,000+ daily records to create playbooks, build automated fixes (**-99.8% reporting time**; reducing **audits from 1 week to 10 seconds**), and drive vendor tickets to official patches.
* Received, created, triaged, routed, and closed Tier-3 incident tickets across **enterprise ITSM ticketing workflows**—enforcing **evidence-based fault isolation** across Dev, Networks (LAN/WAN, SIP/VoIP), Firewalls, Windows/Linux OS, Active Directory, Databases, or external vendors before escalating.
* **Technologies:** Enterprise ITSM / Ticketing Workflows, Tier-3 Support, CTI / IVR / Dialers (Avaya, Nice Perform), Active Directory, TCP/IP & Routing, SIP / VoIP, Windows & Linux OS, Firewalls, Bash / Batch Scripting, T-SQL Automation, RCA Reports

---

## TECHNICAL SKILLS & COMPETENCIES

* **Support Leadership & ITSM Operations:** Tier-2 / Tier-3 Incident Ownership & Ticket Triage (Intake, Routing, Escalation & Closure), Root Cause Analysis (RCA), SLA Governance (<1h), Playbooks, Runbooks & Knowledge Base (SOPs), Team Mentoring & Onboarding, Ticketing & Workflow Platforms (Jira, Asana, Enterprise ITSM).
* **Hardware, Peripherals & Networking:** Physical & Logical Networking (TCP/IP, LAN/WAN), Firewalls, VPNs, Wireshark, Windows & Linux OS, Active Directory, Distributed POS & Store Peripherals, Electronic Shelf Tags / GS1 Workflows, CTI / IVR / SIP & VoIP, Remote On-Site Troubleshooting.
* **APIs, Cloud & Observability:** RESTful APIs, Postman, curl, AWS (CloudWatch Logs/Metrics, KMS Encryption, API Gateway, Lambda), End-to-End Traceability (trace_id), Webhook Telemetry & Verification, Log Analysis & Alerting.
* **Databases & Engineering:** MS SQL Server, Sybase (Mirroring/Integration), Oracle DB, PostgreSQL, C# (.NET Core), TypeScript, Node.js, React, Python, T-SQL, Bash / Shell Scripting, Docker, DR/BCP.

---

## EDUCATION & CREDENTIALS

**Bachelor of Science in Computer Science** — Universidade Estácio de Sá (Estácio) | 2023 – Nov 2026 (Graduated)
*Coursework:* Network Protocols, Microcontrollers & IoT, Distributed Systems & Parallel Computing, Cloud Computing, Big Data, Graph Algorithms, Artificial Intelligence.

**Associate Degree in Game Development & Software Architecture** — Universidade Cruzeiro do Sul (UNICSUL) | 2013 – 2014
*Canadian Educational Credential Assessment (WES): Canadian Two-Year Post-Secondary Diploma*
*Coursework:* Framerate Optimization, Vector Mathematics, System Physics, Deterministic Memory Management, C#, T-SQL.

---

## CERTIFICATIONS & SPECIALIZED COURSES

* **Linux Specialist Certification (Admin, Network Servers & Security)** — 4Linux
* **Computer Networks & Infrastructure** — Impacta Tecnologia · **Computer Hardware Assembly & Maintenance** — SENAI
* **Critical Telecommunications & CTI Systems** — Avaya (Nice Perform) & ddCom Systems
* **SQL Tuning & Query Optimization (MSSQL / Oracle)** · **GoF Design Patterns & Clean Architecture in C#** · **GitFlow & CI**
* **University Extension in Game Development with Unity 3D** — Pontifícia Universidade Católica de São Paulo (PUC-SP) (48 hours, 2016)

---

## LANGUAGES

English: Fluent / Full Professional Working Proficiency (CEFR C1 — 3.5+ Years Canadian Work Experience)
Portuguese: Native (CEFR C2) | Spanish: Elementary (A2) | French: Elementary (A2)
`;
  }

  // Filtra nós acadêmicos e consolida os nós da Atento em uma única experiência
  const filtered = CURRICULUM_NODES.filter((n) => {
    const comp = n.company.toLowerCase();
    const id = n.id.toLowerCase();
    return !(id.includes('academic') || id.includes('foundation') || comp.includes('cruzeiro') || comp.includes('estácio') || comp.includes('senai'));
  });

  const nonSummerhill = filtered.filter((n) => !n.company.toLowerCase().includes('summerhill'));
  const summerhillNodes = filtered.filter((n) => n.company.toLowerCase().includes('summerhill'));

  const summerhillProgression =
    lang === 'PT'
      ? 'Progressão de Carreira: Liderança Operacional (2020/21) ➔ DBA & Dados (2021/23) ➔ Gerente de Sistemas de TI & Soluções (2023/24)'
      : lang === 'FR'
      ? 'Progression : Responsable Opérations (2020/21) ➔ DBA & Données (2021/23) ➔ Responsable Systèmes IT & Solutions (2023/24)'
      : lang === 'ES'
      ? 'Progresión: Liderazgo Operacional (2020/21) ➔ DBA y Datos (2021/23) ➔ Gerente de Sistemas de TI y Soluciones (2023/24)'
      : 'Progression: Promoted from Store Operations to build the IT department from scratch—starting as Founding DBA and growing into IT Lead (Developer, DBA & IT Intern)';

  const summerhillConsolidated = summerhillNodes.length > 0 ? [{
    company: 'Summerhill Market',
    role: lang === 'PT'
      ? 'Gerente de Sistemas de TI, Engenheiro de Soluções & DBA'
      : lang === 'FR'
      ? 'Responsable des Systèmes IT, Ingénieur Solutions & Lead DBA'
      : lang === 'ES'
      ? 'Gerente de Sistemas de TI, Ingeniero de Soluciones y DBA'
      : 'IT Lead, Solutions Integration & Founding DBA',
    period: 'Jul 2020 - Feb 2024',
    location: 'Toronto, ON, Canada',
    progression: summerhillProgression,
    businessValue: lang === 'PT'
      ? 'Unificou a governança tecnológica de 5 lojas físicas para +500.000 transações/mês (30.000 SKUs) e reduziu descarte de insumos em 70% com +50% de produtividade fabril.'
      : 'Built the IT department from scratch and led a multidisciplinary team (Developer, DBA, IT Intern) across 5 stores (500,000+ monthly transactions, 30,000 SKUs) with automated & manual pre-production validation SOPs.',
    engineeringFeat: lang === 'PT'
      ? 'Implementou plano de Disaster Recovery (DR/BCP) com recuperação de dados críticos em 24h, eliminou retrabalho em 30k SKUs via catálogo GS1 em tempo real e aplicou Teoria das Filas à produção.'
      : 'Integrated and troubleshot real-time REST APIs with multi-store POS, GS1, and electronic shelf tags, engineered MS SQL Server & Sybase mirroring, and executed DR/BCP restoring 1 month of data within 24h.',
    architecturalSolution: lang === 'PT'
      ? 'Desenvolveu microsserviços e APIs RESTful em C#/.NET conectando o padrão GS1 ao ERP com tolerância a falhas, modelou rotinas ETL e aplicou cadência Just-in-Time com previsão de demanda.'
      : 'Isolated multi-layer faults across physical/logical networks, Firewalls, VPNs, hardware, and backend APIs using Wireshark, Postman, curl, and SQL/scripting for log processing to detect recurring error patterns.',
    technologies: Array.from(new Set(summerhillNodes.flatMap((n) => n.technologies))),
  }] : [];

  const nonAtento = nonSummerhill.filter((n) => !n.company.toLowerCase().includes('atento'));
  const atentoNodes = nonSummerhill.filter((n) => n.company.toLowerCase().includes('atento'));

  const atentoProgression =
    lang === 'PT'
      ? 'Progressão de Carreira: Analista de Suporte (2007/08) ➔ Eng. de Suporte I (2011) ➔ Eng. de Suporte II (2014) ➔ Eng. de Suporte III (2015/16) ➔ Coordenação Técnica Interina'
      : lang === 'FR'
      ? 'Progression : Analyste Support (2007/08) ➔ Ing. Support I (2011) ➔ Ing. Support II (2014) ➔ Ing. Support III (2015/16) ➔ Coordination Technique par intérim'
      : lang === 'ES'
      ? 'Progresión: Analista de Soporte (2007/08) ➔ Ing. de Soporte I (2011) ➔ Ing. de Soporte II (2014) ➔ Ing. de Soporte III (2015/16) ➔ Coordinación Técnica Interina'
      : 'Career Progression: Support Analyst (2007/08) ➔ Support Eng. I (2011) ➔ Support Eng. II (2014) ➔ Support Eng. III (2015/16) ➔ Acting Technical Coordinator';

  const atentoConsolidated = atentoNodes.length > 0 ? [{
    company: 'Atento',
    role: lang === 'PT'
      ? 'Engenheiro de Suporte Técnico III (Telecomunicações, CTI & Automação)'
      : lang === 'FR'
      ? 'Ingénieur Support Technique III (Télécoms, CTI & Automatisation)'
      : lang === 'ES'
      ? 'Ingeniero de Soporte Técnico III (Telecomunicaciones, CTI y Automatización)'
      : 'Tier-3 Technical Support & Systems Specialist (Telecom, CTI & Automation)',
    period: 'Jan 2008 - Dec 2016',
    location: 'São Paulo, Brazil',
    progression: atentoProgression,
    businessValue: lang === 'PT'
      ? 'Garantia de 99,98% de disponibilidade operacional para +40.000 PAs (economia de US$ 500k+) e redução de 99,8% no tempo de processamento de relatórios (de 7 dias para 20 minutos).'
      : 'Owned Tier-3 incidents end-to-end across CTI, IVR (URA), predictive dialers, and voice/screen recorders for 40,000+ workstations (99.98% uptime, <1h SLAs, US$ 500k+ saved) while authoring formal, diplomatic client RCA reports for Brazil’s largest banks and telecoms.',
    engineeringFeat: lang === 'PT'
      ? 'Projetou e estabilizou pipelines de ingestão para +100.000 registros diários de voz e desenvolveu esteiras ETL em T-SQL que reduziram auditorias manuais de 1 semana para 10 segundos.'
      : 'Discovered systemic incident patterns across 100,000+ daily records to build resolution playbooks, automated remediation scripts (cutting audits from 1 week to 10s & reporting by 99.8%), and drove external vendor tickets to official fixes/patches.',
    architecturalSolution: lang === 'PT'
      ? 'Gerenciou tráfego massivo de voz e dados em topologias heterogêneas 24/7 (Windows/Linux, LAN/WAN, SIP/VoIP, CTI) integradas a procedures T-SQL otimizadas.'
      : 'Enforced strict evidence-based fault isolation—proving root-cause ownership across Development, Networks, Firewall, Windows/Linux OS, Databases, or vendors prior to cross-team escalation.',
    technologies: Array.from(new Set(atentoNodes.flatMap((n) => n.technologies))),
  }] : [];

  const experiences = [...nonAtento, ...summerhillConsolidated, ...atentoConsolidated].map((n: any) => {
    const c = n.id ? getNodeContent(n, lang) : n;
    const progLine = n.progression ? `*${n.progression}*\n\n` : '';
    return `### ${n.company} — ${c.role}
*${n.period} | ${n.location}*

${progLine}- **${t(lang, 'resume.businessRoi')}** ${c.businessValue}
- **${t(lang, 'resume.engineeringFeat')}** ${c.engineeringFeat}
- **${t(lang, 'resume.solution')}** ${c.architecturalSolution}
- **Stack:** \`${n.technologies.join('`, `')}\`
`;
  }).join('\n');

  const degrees = PROFILE_DATA.academicDegrees.map((d) => {
    const name = lang === 'PT' ? d.degreeName : d.degreeNameEN;
    const focus = lang === 'PT' ? d.focus : d.focusEN;
    const wesLabel = lang === 'PT' 
      ? 'Equivalência WES Canadá' 
      : lang === 'FR' 
      ? 'Équivalence WES Canada' 
      : lang === 'ES' 
      ? 'Equivalencia WES Canadá' 
      : 'WES Canadian Equivalency';
    const wes = d.internationalEquivalency ? `\n  - ${wesLabel}: ${d.internationalEquivalency.canadianEquivalency}` : '';
    return `- **${name}** (${d.period}) — *${d.institution}*${wes}\n  ${focus}`;
  }).join('\n');

  const credentials = PROFILE_DATA.verifiedCredentials.map((c) => {
    const title = lang === 'PT' ? c.title : c.titleEN;
    return `- **${title}** (${c.workloadHours}h) — *${c.institution}*\n  ${lang === 'PT' ? 'Hash Oficial' : lang === 'FR' ? 'Hash Officiel' : lang === 'ES' ? 'Hash Oficial' : 'Official Hash'}: [${c.verificationUrl}](${c.verificationUrl})`;
  }).join('\n');

  const hardSkills = PROFILE_DATA.hardSkillsDomains.map((d) => {
    const cat = lang === 'PT' ? d.categoryPT : d.categoryEN;
    return `- **${cat}:** ${d.skills.join(', ')}`;
  }).join('\n');

  const softSkills = PROFILE_DATA.softSkillsCompetencies.map((s) => {
    const title = lang === 'PT' ? s.titlePT : s.titleEN;
    const desc = lang === 'PT' ? s.descriptionPT : s.descriptionEN;
    return `- **${title}:** ${desc}`;
  }).join('\n');

  const languagesList = PROFILE_DATA.languages.map((l) => {
    const prof = lang === 'PT' ? l.proficiencyPT : l.proficiencyEN;
    return `- **${l.language}:** ${prof} (${l.cefrLevel})`;
  }).join('\n');

const protectedNotice =
    lang === 'PT'
      ? '[Protegido - Autenticação Necessária]'
      : lang === 'ES'
      ? '[Protegido - Requiere Autenticación]'
      : lang === 'FR'
      ? '[Protégé - Authentification Requise]'
      : '[Protected - Sign-In Required]';

  return `# Thales Everardo
**${getProfileTitle(lang)}**

📍 ${getProfileLocation(lang)}
📧 ${isAuthenticated ? email : protectedNotice} | 📱 ${isAuthenticated ? phone : protectedNotice}
🔗 [LinkedIn](https://linkedin.com/in/thaleseverardo) | 💻 [GitHub](https://github.com/thaleseverardo) | 🌐 [Portfólio](https://thaleseverardo.github.io/thales-everardo-cv/)
🌐 ${getLanguagesLabel(lang)}: ${getLanguagesSummary(lang)}

---

## ${t(lang, 'resume.executiveSummary')}
${getProfileSummary(lang)}

---

## ${t(lang, 'resume.coreExperience')}
${experiences}

---

## ${t(lang, 'academic.formalDegreesTitle')}
${degrees}

---

## ${t(lang, 'academic.verifiedCredentialsTitle')} (1.660h)
${credentials}

---

## ${t(lang, 'skills.hardSkillsTitle')}
${hardSkills}

---

## ${t(lang, 'skills.softSkillsTitle')}
${softSkills}

---

## ${t(lang, 'academic.languagesTitle')}
${languagesList}
`;
}

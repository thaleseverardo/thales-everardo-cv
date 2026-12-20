import { AppLanguage } from '../types';
import { CURRICULUM_NODES, PROFILE_DATA } from '../data/curriculumData';
import { t, getNodeContent } from '../i18n/translations';

export function getProfileTitle(lang: AppLanguage): string {
  if (lang === 'PT') return 'Especialista em Suporte Técnico Sênior & Integrações | Hardware, Redes, Bancos de Dados & APIs REST';
  if (lang === 'ES') return 'Especialista en Soporte Técnico Senior e Integraciones | Hardware, Redes, Bases de Datos y APIs REST';
  if (lang === 'FR') return 'Spécialiste Support Technique Senior & Intégrations | Matériel, Réseaux, Bases de Données & APIs REST';
  return 'Senior Technical Support & Integration Specialist | Hardware, Networks, Databases & REST APIs';
}

export function getProfileLocation(lang: AppLanguage): string {
  if (lang === 'PT') return 'São Paulo, SP, Brasil (Remoto — Fuso Horário US Eastern Time | Compatível Qui–Seg)';
  if (lang === 'FR') return 'São Paulo, SP, Brésil (Télétravail — Fuseau US Eastern Time | Compatible Jeu–Lun)';
  if (lang === 'ES') return 'São Paulo, SP, Brasil (Remoto — Zona Horaria US Eastern Time | Compatible Jue–Lun)';
  return 'São Paulo, SP, Brazil (Remote — US Eastern Time | Thu–Mon Schedule Compatible)';
}

export function getLanguagesSummary(lang: AppLanguage): string {
  if (lang === 'PT') return 'Inglês (Fluente — CEFR C1, 3,5+ Anos no Canadá) | Português (Nativo — C2) | Espanhol (A2) | Francês (A2)';
  if (lang === 'FR') return 'Anglais (Courant — CEFR C1, 3,5+ Ans au Canada) | Portugais (Natif — C2) | Espagnol (A2) | Français (A2)';
  if (lang === 'ES') return 'Inglés (Fluido — CEFR C1, 3,5+ Años en Canadá) | Portugués (Nativo — C2) | Español (A2) | Francés (A2)';
  return 'English (Fluent — CEFR C1, 3.5+ Yrs Canadian Work Experience) | Portuguese (Native — C2) | Spanish (A2) | French (A2)';
}

export function getLanguagesLabel(lang: AppLanguage): string {
  if (lang === 'PT') return 'Idiomas';
  if (lang === 'FR') return 'Langues';
  if (lang === 'ES') return 'Idiomas';
  return 'Languages';
}

export function getProfileSummary(lang: AppLanguage): string {
  if (lang === 'PT') {
    return 'Especialista prático em Suporte Técnico Sênior e Operações de TI com **mais de 15 anos de experiência corporativa**—incluindo **8+ anos conduzindo incidentes Tier-2/Tier-3 sob SLAs inferiores a 1 hora** e **3,5+ anos no Canadá**. Histórico comprovado isolando falhas multicamadas em APIs cloud/REST (AWS CloudWatch, correlação de logs com trace_id, Postman, curl), redes (TCP/IP, Firewalls, VPNs, Wireshark), dispositivos físicos/periféricos (PDV/POS, etiquetas eletrônicas, telefonia CTI/VoIP) e bancos de dados (MS SQL Server, Sybase, Oracle, PostgreSQL). Igualmente confortável resolvendo escalonamentos diários de linha de frente/Tier-3 e construindo SOPs, playbooks e bases de conhecimento—tendo **estruturado um departamento de TI do zero (de DBA Fundador a Líder de TI)** enquanto mentorava equipes e atuava com comunicação calma junto a áreas não técnicas e times de engenharia.';
  }
  if (lang === 'ES') {
    return 'Especialista práctico en Soporte Técnico Senior y Operaciones de TI con **más de 15 años de experiencia corporativa**—incluyendo **8+ años gestionando incidentes Tier-2/Tier-3 bajo SLAs inferiores a 1 hora** y **3,5+ años en Canadá**. Trayectoria comprobada aislando fallos multicapa en APIs cloud/REST (AWS CloudWatch, correlación de logs con trace_id, Postman, curl), redes (TCP/IP, Firewalls, VPNs, Wireshark), dispositivos físicos/periféricos (POS, etiquetas electrónicas, telefonía CTI/VoIP) y bases de datos (MS SQL Server, Sybase, Oracle, PostgreSQL). Igualmente cómodo resolviendo escalaciones diarias de primera línea/Tier-3 y creando SOPs, playbooks y bases de conocimiento—habiendo **creado un departamento de TI desde cero (de DBA Fundador a Líder de TI)** mientras mentoraba equipos y colaboraba con calma con stakeholders no técnicos e ingeniería.';
  }
  if (lang === 'FR') {
    return "Spécialiste terrain en Support Technique Senior et Opérations IT avec **plus de 15 ans d'expérience en entreprise**—dont **8+ ans en pilotage d'incidents Tier-2/Tier-3 sous SLA <1 heure** et **3,5+ ans au Canada**. Expertise démontrée dans l'isolation de pannes multicouches sur APIs cloud/REST (AWS CloudWatch, corrélation de logs trace_id, Postman, curl), réseaux (TCP/IP, Pare-feux, VPN, Wireshark), équipements physiques/périphériques (POS, étiquettes électroniques, téléphonie CTI/VoIP) et bases de données (MS SQL Server, Sybase, Oracle, PostgreSQL). À l'aise autant dans la résolution quotidienne d'escalades Tier-3 que dans la rédaction de SOP, playbooks et bases de connaissances—ayant **bâti un département IT de zéro (DBA Fondateur à Responsable IT)** tout en accompagnant les équipes et les parties prenantes non techniques.";
  }
  return 'Hands-on Senior Technical Support and IT Operations Specialist with **15+ years of enterprise experience**—including **8+ years owning Tier-2/Tier-3 incidents under <1-hour SLAs** and **3.5+ years in Canada**. Proven track record isolating multi-layer faults across cloud/REST APIs (AWS CloudWatch, trace_id log correlation, Postman, curl), networks (TCP/IP, Firewalls, VPNs, Wireshark), physical devices/peripherals (POS, electronic shelf tags, CTI/VoIP telephony), and databases (MS SQL Server, Sybase, Oracle, PostgreSQL). Equally comfortable resolving daily frontline/Tier-3 escalations directly and building SOPs, playbooks, and knowledge bases—having **established an IT department from scratch (Founding DBA to IT Lead)** while mentoring staff and partnering calmly with non-technical stakeholders and engineering teams.';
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

  const contactEmail = isAuthenticated && email ? email : t(lang, 'resume.protectedNotice');
  const contactPhone = isAuthenticated && phone ? phone : t(lang, 'resume.protectedNotice');

  if (lang === 'PT') {
    return `# THALES EVERARDO ALBUQUERQUE REIS
**${getProfileTitle('PT')}**
${getProfileLocation('PT')}
Email: ${contactEmail} | Telefone: ${contactPhone}
LinkedIn: [linkedin.com/in/thaleseverardo](https://linkedin.com/in/thaleseverardo) | GitHub: [github.com/thaleseverardo](https://github.com/thaleseverardo) | Portfólio: [thaleseverardo.github.io/thales-everardo-cv](https://thaleseverardo.github.io/thales-everardo-cv)

---

## RESUMO PROFISSIONAL

${getProfileSummary('PT')}

---

## EXPERIÊNCIA PROFISSIONAL

**Nexa Platform — Engenheiro Líder de Soluções & Integração**
Fev 2024 – Atual | São Paulo, Brasil (Remoto)
* Realizou suporte e troubleshooting de uma **plataforma multi-tenant de integração** abrangendo webhooks de parceiros em tempo real, APIs REST seguras e widget cliente JavaScript incorporável.
* Analisou logs JSON estruturados e diagnósticos no **AWS CloudWatch** usando **correlação ponta a ponta por trace_id** para isolar erros de integração do lado do parceiro de falhas da plataforma e guiar desenvolvedores externos até a solução.
* Validou payloads de API, entregas de webhooks (**HMAC-SHA256**) e fluxos de credenciais com **AWS KMS (AES-256-GCM)** utilizando suítes diagnósticas em **Postman e curl**.
* **Tecnologias:** REST APIs, AWS KMS, AWS CloudWatch, trace_id Logging, Webhooks, Postman, curl, TypeScript, Node.js, React

**Summerhill Market — Líder de TI & DBA Fundador**
Jul 2020 – Fev 2024 | Toronto, ON, Canadá
*Progressão de Carreira: Promovido de Operações de Loja para estruturar o departamento de TI do zero (DBA Fundador → Líder de TI: Desenvolvedor, DBA & Estagiário de TI)*
* **Estruturou a área de TI do zero** e liderou uma equipe multidisciplinar (Desenvolvedor, DBA, Estagiário de TI) em **5 lojas (500 mil+ transações/mês, 30 mil SKUs)**, criando SOPs e runbooks de troubleshooting para equipes não técnicas.
* Conduziu triagem, roteamento e controle de SLA no **Jira e Asana**; suportou **APIs REST com PDVs distribuídos** (resiliência WAN/failover offline), GS1 e etiquetas eletrônicas, **espelhamento MS SQL Server/Sybase** e **DR/BCP restaurando 1 mês de dados em 24 horas**.
* Isolou falhas multicamadas em redes físicas/lógicas, **Firewalls, VPNs**, hardware/periféricos e APIs com **Wireshark, Postman, curl** e SQL/scripts.
* **Tecnologias:** Jira, Asana, Distributed POS & Peripherals, Electronic Shelf Tags, GS1 Workflows, REST APIs, Firewalls, VPNs, Wireshark, MS SQL Server, Sybase, Postman, curl, SQL, Scripting, DR/BCP

**Altitude Software & Grupo Ultra — Analista Desenvolvedor & Desenvolvedor de Software**
Jan 2017 – Jun 2019 | São Paulo, Brasil (Contrato)
* **Recuperou 11 Terabytes de espaço em disco** em bancos de produção a **99% de capacidade** sem downtime e com **zero falhas de rollback transacional**.
* Formulou estratégia auditada de arquivamento/expurgo em lotes, engenharia reversa de e-commerce legado, **refatorou consultas não-SARGable** e **reconstruiu índices clusterizados**.
* **Tecnologias:** Jira, MS SQL Server, Sybase, Oracle DB, T-SQL Tuning, Index Defragmentation, C#, .NET Framework

**Atento — Especialista de Suporte Tier-3 (CTI & Telecom)**
Out 2007 – Dez 2016 | São Paulo, Brasil
*Progressão de Carreira: Analista de Suporte (2007) → Eng. I (2011) → Eng. II (2014) → Eng. III (2015–2016) → Coordenador Técnico Interino*
* Assumiu **incidentes Tier-3 ponta a ponta** em CTI, URA, discadores (**Avaya**) e gravadores (**Nice Perform**) para **40.000+ estações (99,98% uptime, SLAs <1h, US$ 500 mil+ economizados)** com relatórios diplomáticos de RCA.
* Automatizou correções (**-99,8% tempo de relatórios**; **auditorias de 1 semana para 10s**), playbooks e tickets com fabricantes até patches oficiais.
* Operou **fluxos ITSM/ticketing** com **isolamento baseado em evidências** entre Dev, Redes (LAN/WAN, SIP/VoIP), Firewalls, Windows/Linux, Active Directory, Bancos ou fornecedores.
* **Tecnologias:** Enterprise ITSM / Ticketing Workflows, Tier-3 Support, CTI / IVR / Dialers (Avaya, Nice Perform), Active Directory, TCP/IP & Routing, SIP / VoIP, Windows & Linux OS, Firewalls, Bash / Batch Scripting, T-SQL Automation, RCA Reports

---

## COMPETÊNCIAS TÉCNICAS & OPERACIONAIS
* **Liderança de Suporte & ITSM:** Tier-2 / Tier-3, Triagem, RCA, SLA (<1h), Playbooks/SOPs, Mentoria, Jira, Asana, Enterprise ITSM.
* **Hardware, Periféricos & Redes:** TCP/IP, LAN/WAN, Firewalls, VPNs, Wireshark, Windows/Linux, Active Directory, POS, GS1, CTI/IVR/SIP & VoIP.
* **APIs, Cloud & Observabilidade:** RESTful APIs, Postman, curl, AWS (CloudWatch, KMS, API Gateway, Lambda), trace_id, Webhooks.
* **Bancos de Dados & Engenharia:** MS SQL Server, Sybase, Oracle DB, PostgreSQL, C# (.NET Core), TypeScript, Node.js, React, Python, T-SQL, Bash, Docker, DR/BCP.

---

## FORMAÇÃO ACADÊMICA & CREDENCIAIS
**Bacharelado em Ciência da Computação** — Universidade Estácio de Sá (Estácio) | 2023 – Nov 2026 (Concluído)
**Tecnólogo em Jogos Digitais & Arquitetura de Software** — Universidade Cruzeiro do Sul (UNICSUL) | 2013 – 2014 (WES: Canadian Two-Year Post-Secondary Diploma)

---

## CERTIFICAÇÕES & CURSOS ESPECIALIZADOS
* **Certificação Especialista Linux** — 4Linux
* **Redes & Infraestrutura** — Impacta Tecnologia · **Hardware** — SENAI
* **Telecomunicações Críticas & CTI** — Avaya (Nice Perform) & ddCom Systems
* **SQL Tuning (MSSQL/Oracle)** · **GoF & Clean Architecture em C#** · **GitFlow & CI**
* **Extensão Unity 3D** — PUC-SP (48h, 2016)

---

## IDIOMAS
${getLanguagesSummary('PT')}
`;
  }

  if (lang === 'ES') {
    return `# THALES EVERARDO ALBUQUERQUE REIS
**${getProfileTitle('ES')}**
${getProfileLocation('ES')}
Email: ${contactEmail} | Teléfono: ${contactPhone}
LinkedIn: [linkedin.com/in/thaleseverardo](https://linkedin.com/in/thaleseverardo) | GitHub: [github.com/thaleseverardo](https://github.com/thaleseverardo) | Portafolio: [thaleseverardo.github.io/thales-everardo-cv](https://thaleseverardo.github.io/thales-everardo-cv)

---

## RESUMEN PROFESIONAL

${getProfileSummary('ES')}

---

## EXPERIENCIA PROFESIONAL

**Nexa Platform — Ingeniero Líder de Soluciones e Integración**
Feb 2024 – Actualidad | São Paulo, Brasil (Remoto)
* Realizó soporte y troubleshooting de una **plataforma multi-tenant de integración** con webhooks en tiempo real, APIs REST seguras y widget cliente JavaScript embebible.
* Analizó logs JSON estructurados y **AWS CloudWatch** mediante **correlación trace_id** para aislar errores de integración de socios y guiar a desarrolladores externos.
* Validó payloads API, webhooks (**HMAC-SHA256**) y credenciales **AWS KMS (AES-256-GCM)** con **Postman y curl**.
* **Tecnologías:** REST APIs, AWS KMS, AWS CloudWatch, trace_id Logging, Webhooks, Postman, curl, TypeScript, Node.js, React

**Summerhill Market — Líder de TI y DBA Fundador**
Jul 2020 – Feb 2024 | Toronto, ON, Canadá
*Progresión de Carrera: Promovido desde Operaciones de Tienda (DBA Fundador → Líder de TI: Desarrollador, DBA y Becario de TI)*
* **Construyó el área de TI desde cero** y lideró equipo multidisciplinario en **5 tiendas (500k+ transacciones/mes, 30k SKUs)** con SOPs y runbooks para personal no técnico.
* Gestionó triaje, enrutamiento y SLA en **Jira y Asana**; **APIs REST con POS distribuidos** (WAN/offline failover), GS1, etiquetas electrónicas, **replicación MS SQL Server/Sybase** y **DR/BCP (1 mes restaurado en 24h)**.
* Aisló fallos multicapa en redes, **Firewalls, VPNs**, hardware/periféricos y APIs con **Wireshark, Postman, curl** y SQL/scripting.
* **Tecnologías:** Jira, Asana, Distributed POS & Peripherals, Electronic Shelf Tags, GS1 Workflows, REST APIs, Firewalls, VPNs, Wireshark, MS SQL Server, Sybase, Postman, curl, SQL, Scripting, DR/BCP

**Altitude Software & Grupo Ultra — Analista Desarrollador y Desarrollador de Software**
Ene 2017 – Jun 2019 | São Paulo, Brasil (Contrato)
* **Recuperó 11 Terabytes de disco** en bases de producción al **99% de capacidad** sin inactividad y con **cero fallos de rollback transaccional**.
* Archivó y depuró por lotes con rollback seguro; **refactorizó consultas no-SARGable** y **reconstruyó índices agrupados**.
* **Tecnologías:** Jira, MS SQL Server, Sybase, Oracle DB, T-SQL Tuning, Index Defragmentation, C#, .NET Framework

**Atento — Especialista de Soporte Tier-3 (CTI y Telecom)**
Oct 2007 – Dic 2016 | São Paulo, Brasil
*Progresión: Analista (2007) → Ing. I (2011) → Ing. II (2014) → Ing. III (2015–2016) → Coordinador Técnico Interino*
* Gestionó **incidentes Tier-3** en CTI, IVR, **Avaya** y **Nice Perform** para **40.000+ estaciones (99,98% uptime, SLAs <1h, US$ 500k+ ahorrados)** con informes RCA formales.
* Automatizó correcciones (**-99,8% tiempo de reportes**; **auditorías de 1 semana a 10s**) y gestionó parches con fabricantes.
* Operó **flujos ITSM** con **aislamiento basado en evidencias** entre Dev, Redes, Firewalls, Windows/Linux, Active Directory, BD o proveedores.
* **Tecnologías:** Enterprise ITSM / Ticketing Workflows, Tier-3 Support, CTI / IVR / Dialers (Avaya, Nice Perform), Active Directory, TCP/IP & Routing, SIP / VoIP, Windows & Linux OS, Firewalls, Bash / Batch Scripting, T-SQL Automation, RCA Reports

---

## COMPETENCIAS TÉCNICAS
* **Liderazgo de Soporte e ITSM:** Tier-2/Tier-3, Triaje, RCA, SLA (<1h), SOPs, Mentoría, Jira, Asana, Enterprise ITSM.
* **Hardware, Periféricos y Redes:** TCP/IP, LAN/WAN, Firewalls, VPNs, Wireshark, Windows/Linux, Active Directory, POS, GS1, CTI/IVR/SIP & VoIP.
* **APIs, Cloud y Observabilidad:** RESTful APIs, Postman, curl, AWS (CloudWatch, KMS, API Gateway, Lambda), trace_id, Webhooks.
* **Bases de Datos e Ingeniería:** MS SQL Server, Sybase, Oracle DB, PostgreSQL, C# (.NET Core), TypeScript, Node.js, React, Python, T-SQL, Bash, Docker, DR/BCP.

---

## EDUCACIÓN Y CREDENCIALES
**Grado en Ciencias de la Computación** — Universidade Estácio de Sá (Estácio) | 2023 – Nov 2026 (Graduado)
**Tecnólogo en Desarrollo de Juegos y Arquitectura de Software** — Universidade Cruzeiro do Sul (UNICSUL) | 2013 – 2014 (WES: Canadian Two-Year Post-Secondary Diploma)

---

## CERTIFICACIONES Y CURSOS ESPECIALIZADOS
* **Especialista Linux** — 4Linux · **Redes** — Impacta Tecnologia · **Hardware** — SENAI · **CTI** — Avaya (Nice Perform) & ddCom Systems
* **SQL Tuning (MSSQL/Oracle)** · **GoF & Clean Architecture in C#** · **GitFlow & CI** · **Unity 3D** — PUC-SP (48h, 2016)

---

## IDIOMAS
${getLanguagesSummary('ES')}
`;
  }

  if (lang === 'FR') {
    return `# THALES EVERARDO ALBUQUERQUE REIS
**${getProfileTitle('FR')}**
${getProfileLocation('FR')}
Email: ${contactEmail} | Téléphone: ${contactPhone}
LinkedIn: [linkedin.com/in/thaleseverardo](https://linkedin.com/in/thaleseverardo) | GitHub: [github.com/thaleseverardo](https://github.com/thaleseverardo) | Portfolio: [thaleseverardo.github.io/thales-everardo-cv](https://thaleseverardo.github.io/thales-everardo-cv)

---

## RÉSUMÉ PROFESSIONNEL

${getProfileSummary('FR')}

---

## EXPÉRIENCE PROFESSIONNELLE

**Nexa Platform — Ingénieur Principal Solutions & Intégration**
Fév 2024 – Présent | São Paulo, Brésil (Télétravail)
* Support et diagnostic d'une **plateforme multi-tenant** (webhooks temps réel, APIs REST sécurisées, widget JS intégrable).
* Analyse de logs JSON et **AWS CloudWatch** via **corrélation trace_id** pour isoler les erreurs partenaires.
* Validation de payloads API, webhooks (**HMAC-SHA256**) et **AWS KMS (AES-256-GCM)** avec **Postman et curl**.
* **Technologies:** REST APIs, AWS KMS, AWS CloudWatch, trace_id Logging, Webhooks, Postman, curl, TypeScript, Node.js, React

**Summerhill Market — Responsable IT & DBA Fondateur**
Juil 2020 – Fév 2024 | Toronto, ON, Canada
*Progression : DBA Fondateur → Responsable IT (Développeur, DBA & Stagiaire IT)*
* **Créé la fonction IT de zéro** sur **5 magasins (500k+ transactions/mois, 30k SKUs)** avec SOP et runbooks pour personnel non technique.
* Triage, routage et SLA sous **Jira et Asana** ; **APIs REST / POS distribués** (bascule WAN/hors-ligne), GS1, étiquettes électroniques, **réplication MS SQL Server/Sybase** et **DR/BCP (1 mois restauré en 24h)**.
* Isolation de pannes multicouches (réseaux, **Pare-feux, VPN**, matériel, APIs) avec **Wireshark, Postman, curl** et SQL/scripts.
* **Technologies:** Jira, Asana, Distributed POS & Peripherals, Electronic Shelf Tags, GS1 Workflows, REST APIs, Firewalls, VPNs, Wireshark, MS SQL Server, Sybase, Postman, curl, SQL, Scripting, DR/BCP

**Altitude Software & Grupo Ultra — Analyste Développeur & Développeur Logiciel**
Jan 2017 – Juin 2019 | São Paulo, Brésil (Contrat)
* **Récupéré 11 To d'espace disque** sur des bases saturées à **99%** sans arrêt et avec **zéro échec de rollback**.
* Archivage/purge par lots avec rollback garanti ; **refactorisation non-SARGable** et **reconstruction d'index clusterisés**.
* **Technologies:** Jira, MS SQL Server, Sybase, Oracle DB, T-SQL Tuning, Index Defragmentation, C#, .NET Framework

**Atento — Spécialiste Support Tier-3 (CTI & Télécoms)**
Oct 2007 – Déc 2016 | São Paulo, Brésil
*Progression : Analyste (2007) → Ing. I (2011) → Ing. II (2014) → Ing. III (2015–2016) → Coordinateur Technique par intérim*
* Piloté les **incidents Tier-3** sur CTI, IVR, **Avaya** et **Nice Perform** pour **40 000+ postes (99,98% disponibilité, SLA <1h, 500k+ $US économisés)** avec rapports RCA formels.
* Automatisation (**-99,8% temps de reporting** ; **audits d'1 semaine à 10s**) et suivi de correctifs éditeurs.
* **Workflows ITSM** avec **isolation basée sur les preuves** (Dev, Réseaux, Pare-feux, Windows/Linux, AD, BD, fournisseurs).
* **Technologies:** Enterprise ITSM / Ticketing Workflows, Tier-3 Support, CTI / IVR / Dialers (Avaya, Nice Perform), Active Directory, TCP/IP & Routing, SIP / VoIP, Windows & Linux OS, Firewalls, Bash / Batch Scripting, T-SQL Automation, RCA Reports

---

## COMPÉTENCES TECHNIQUES
* **Leadership Support & ITSM:** Tier-2/Tier-3, Triage, RCA, SLA (<1h), SOP, Mentorat, Jira, Asana, Enterprise ITSM.
* **Matériel, Périphériques & Réseaux:** TCP/IP, LAN/WAN, Pare-feux, VPN, Wireshark, Windows/Linux, Active Directory, POS, GS1, CTI/IVR/SIP & VoIP.
* **APIs, Cloud & Observabilité:** RESTful APIs, Postman, curl, AWS (CloudWatch, KMS, API Gateway, Lambda), trace_id, Webhooks.
* **Bases de Données & Ingénierie:** MS SQL Server, Sybase, Oracle DB, PostgreSQL, C# (.NET Core), TypeScript, Node.js, React, Python, T-SQL, Bash, Docker, DR/BCP.

---

## FORMATION & DIPLÔMES
**Licence (B.Sc.) en Informatique** — Universidade Estácio de Sá (Estácio) | 2023 – Nov 2026 (Diplômé)
**Diplôme Technologique en Développement de Jeux & Architecture Logicielle** — Universidade Cruzeiro do Sul (UNICSUL) | 2013 – 2014 (WES: Canadian Two-Year Post-Secondary Diploma)

---

## CERTIFICATIONS & FORMATIONS SPÉCIALISÉES
* **Spécialiste Linux** — 4Linux · **Réseaux** — Impacta Tecnologia · **Matériel** — SENAI · **CTI** — Avaya (Nice Perform) & ddCom Systems
* **SQL Tuning (MSSQL/Oracle)** · **GoF & Clean Architecture in C#** · **GitFlow & CI** · **Unity 3D** — PUC-SP (48h, 2016)

---

## LANGUES
${getLanguagesSummary('FR')}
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

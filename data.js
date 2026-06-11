/* ============================================================
   GRC Revision Guide — flashcard deck data
   Each deck is an array of {q, a} pairs.
   ============================================================ */

window.FLASHCARD_DECKS = {

  "cia-triad": [
    { q: "What does the CIA Triad stand for?", a: "Confidentiality, Integrity, Availability — the three core properties information security aims to protect." },
    { q: "Define Confidentiality.", a: "Ensuring information is accessible only to those authorised to have access (preventing unauthorised disclosure)." },
    { q: "Define Integrity.", a: "Safeguarding the accuracy and completeness of information and processing methods — preventing unauthorised alteration." },
    { q: "Define Availability.", a: "Ensuring authorised users have access to information and associated assets when required." },
    { q: "What is the 'DAD' triad and why does it matter?", a: "Disclosure, Alteration, Destruction — the inverse of CIA. Every threat/risk can be framed as a DAD outcome, helping you map a risk back to which CIA property it threatens." },
    { q: "Give two example controls for Confidentiality.", a: "Encryption (at rest/in transit), access control / least privilege, NDAs, data classification." },
    { q: "Give two example controls for Integrity.", a: "Hashing/checksums, digital signatures, version control, change management, input validation." },
    { q: "Give two example controls for Availability.", a: "Redundancy/failover, backups, DDoS protection, business continuity & disaster recovery (BCDR) planning." },
    { q: "What is the Parkerian Hexad?", a: "An extension of the CIA Triad adding three more properties: Possession/Control, Authenticity, and Utility — giving a more complete model of information security." },
    { q: "What is non-repudiation, and which CIA property is it closest to?", a: "Assurance that a party cannot deny having performed an action (e.g. sending a message or signing a document) — closely tied to Integrity and Authenticity." },
    { q: "Why might Availability be the priority for a hospital's patient monitoring system over Confidentiality?", a: "If the system goes down, patients could be harmed immediately — so uptime/availability may be prioritised, while confidentiality controls must still meet legal minimums (e.g. HIPAA/UK GDPR)." },
  ],

  "iso27001-clauses": [
    { q: "What does ISO/IEC 27001 specify?", a: "Requirements for establishing, implementing, maintaining and continually improving an Information Security Management System (ISMS)." },
    { q: "What management cycle underpins ISO 27001?", a: "Plan-Do-Check-Act (PDCA) — plan the ISMS, implement it, monitor/review it, and improve it continually." },
    { q: "What does Clause 4 (Context of the organization) require?", a: "Understanding internal/external issues, interested parties' needs and expectations, and defining the scope of the ISMS." },
    { q: "What does Clause 5 (Leadership) require?", a: "Top management commitment, an information security policy, and clearly assigned roles, responsibilities and authorities." },
    { q: "What does Clause 6 (Planning) cover?", a: "Risk assessment and risk treatment processes, information security objectives, and planning to achieve them (incl. the Statement of Applicability)." },
    { q: "What does Clause 7 (Support) cover?", a: "Resources, competence, awareness, communication, and control of documented information." },
    { q: "What does Clause 8 (Operation) cover?", a: "Operational planning and control — implementing the risk treatment plan, and managing planned changes and outsourced processes." },
    { q: "What does Clause 9 (Performance evaluation) cover?", a: "Monitoring, measurement, analysis and evaluation; internal audit; and management review of the ISMS." },
    { q: "What does Clause 10 (Improvement) cover?", a: "Handling nonconformities and corrective actions, and driving continual improvement of the ISMS." },
    { q: "What is the Statement of Applicability (SoA)?", a: "A mandatory document listing all Annex A controls, stating whether each is applicable, why, and its implementation status — the bridge between your risk assessment and your controls." },
    { q: "Name the four risk treatment options ('the 4 Ts').", a: "Treat (mitigate), Tolerate (accept), Transfer (e.g. insurance/outsourcing), Terminate (avoid by stopping the activity)." },
    { q: "How many control themes are in Annex A (2022 revision), and what are they?", a: "Four themes: Organizational (37 controls), People (8), Physical (14), Technological (34) — 93 controls total, down from 114 in the 2013 version." },
    { q: "What happens at Stage 1 vs Stage 2 of an ISO 27001 certification audit?", a: "Stage 1 is a documentation review (is the ISMS designed correctly?). Stage 2 assesses whether the ISMS is effectively implemented and operating in practice." },
    { q: "How often must a certified ISMS be audited after initial certification?", a: "Annual surveillance audits, with full recertification audits every 3 years." },
    { q: "What is the difference between ISO 27001 and ISO 27002?", a: "27001 is the certifiable standard with requirements for the ISMS; 27002 is a supporting code of practice giving implementation guidance for the Annex A controls (not certifiable itself)." },
  ],

  "iso27001-annexa": [
    { q: "Which Annex A theme covers policies, roles, supplier relationships and incident management?", a: "Organizational controls (37 controls, A.5.x)." },
    { q: "Which Annex A theme covers screening, terms of employment, and security awareness training?", a: "People controls (8 controls, A.6.x)." },
    { q: "Which Annex A theme covers secure areas, equipment and clear desk/screen?", a: "Physical controls (14 controls, A.7.x)." },
    { q: "Which Annex A theme covers access management, malware protection, logging and secure coding?", a: "Technological controls (34 controls, A.8.x)." },
    { q: "What is A.5.1?", a: "Policies for information security — top-level policy approved by management, communicated and reviewed regularly." },
    { q: "What new control addresses gathering information about emerging threats?", a: "A.5.7 Threat intelligence — collecting and analysing information about threats to inform mitigation." },
    { q: "Which controls govern relationships with suppliers and cloud service providers?", a: "A.5.19 (supplier relationships policy), A.5.20 (security in supplier agreements), A.5.21 (ICT supply chain), A.5.22 (monitoring/review of supplier services), A.5.23 (security for cloud services)." },
    { q: "Which controls cover the incident management lifecycle?", a: "A.5.24–5.28: planning & preparation, assessment/decision, response, learning from incidents, and evidence collection." },
    { q: "What does A.5.30 cover?", a: "ICT readiness for business continuity — ensuring ICT can be restored within required timeframes during disruption." },
    { q: "What does A.6.3 require?", a: "Information security awareness, education and training appropriate to job roles, kept up to date." },
    { q: "What does A.8.8 require?", a: "Management of technical vulnerabilities — timely identification and remediation of vulnerabilities in systems." },
    { q: "What does A.8.12 cover?", a: "Data leakage prevention — measures applied to systems/networks to prevent unauthorised disclosure of sensitive data." },
    { q: "What does A.8.28 cover?", a: "Secure coding — applying secure coding principles to software development." },
  ],

  "nist-csf": [
    { q: "What does NIST CSF stand for and what is it for?", a: "NIST Cybersecurity Framework — a voluntary, risk-based framework (from the US National Institute of Standards and Technology) for managing and reducing cybersecurity risk." },
    { q: "Name the six Functions of NIST CSF 2.0.", a: "Govern, Identify, Protect, Detect, Respond, Recover." },
    { q: "What is new about the 'Govern' function in CSF 2.0?", a: "It's a new, central function covering organisational context, risk management strategy, roles/responsibilities, policy and oversight of cybersecurity risk — applies across all the other functions." },
    { q: "What does the 'Identify' function cover?", a: "Understanding the organisation's assets, environment, governance, risk assessment and risk management strategy to manage cybersecurity risk." },
    { q: "What does the 'Protect' function cover?", a: "Safeguards to ensure delivery of critical services — access control, awareness & training, data security, platform security, resilience." },
    { q: "What does the 'Detect' function cover?", a: "Activities to identify the occurrence of a cybersecurity event in a timely manner — continuous monitoring and detection processes." },
    { q: "What does the 'Respond' function cover?", a: "Actions taken once an incident is detected — response planning, communications, analysis, mitigation." },
    { q: "What does the 'Recover' function cover?", a: "Restoring capabilities/services impaired by an incident, and improving resilience — recovery planning and communications." },
    { q: "What are CSF 'Tiers' and what do they range from?", a: "Tiers describe the rigour of an organisation's cyber risk governance/management practices, from Tier 1 (Partial) to Tier 4 (Adaptive). They are not maturity 'levels' to certify against, but a self-assessment lens." },
    { q: "What is a CSF 'Profile'?", a: "A Profile describes an organisation's current or target alignment with the CSF outcomes — used to identify gaps between Current Profile and Target Profile and prioritise improvement." },
    { q: "Is NIST CSF certifiable like ISO 27001?", a: "No — CSF is a voluntary framework of outcomes/best practices, not a certification scheme. ISO 27001 is a certifiable management-system standard." },
    { q: "How might NIST CSF and ISO 27001 be used together?", a: "CSF can be used to communicate risk posture and prioritise at a strategic level (mapped to business outcomes), while ISO 27001's Annex A controls and ISMS provide the certifiable, auditable implementation detail." },
  ],

  "data-protection-principles": [
    { q: "List the seven UK GDPR principles (Article 5).", a: "1) Lawfulness, fairness & transparency, 2) Purpose limitation, 3) Data minimisation, 4) Accuracy, 5) Storage limitation, 6) Integrity & confidentiality (security), 7) Accountability." },
    { q: "What does 'purpose limitation' mean?", a: "Personal data must be collected for specified, explicit and legitimate purposes and not further processed in a way incompatible with those purposes." },
    { q: "What does 'data minimisation' mean?", a: "Personal data must be adequate, relevant and limited to what is necessary for the purposes for which it is processed." },
    { q: "What does the 'accountability' principle require?", a: "The organisation must be able to demonstrate compliance with the other principles — e.g. through policies, records of processing (ROPA), DPIAs and training." },
    { q: "Name the six lawful bases for processing under Article 6.", a: "Consent, Contract, Legal obligation, Vital interests, Public task, Legitimate interests." },
    { q: "When would 'legitimate interests' NOT be an appropriate lawful basis?", a: "When the organisation is a public authority processing in the performance of its tasks, or when the individual's interests/rights override the legitimate interest (failing the balancing test)." },
    { q: "What is 'special category data' and how must it be handled?", a: "Data revealing racial/ethnic origin, political opinions, religious beliefs, trade union membership, genetic/biometric data, health, or sex life/orientation — requires both an Article 6 lawful basis AND an Article 9 condition (e.g. explicit consent, employment law obligation)." },
    { q: "When is a DPIA (Data Protection Impact Assessment) required?", a: "When processing is 'likely to result in a high risk' to individuals' rights and freedoms — e.g. large-scale special category data processing, systematic monitoring, or new technologies (Article 35)." },
    { q: "What is the timeframe for notifying the ICO of a personal data breach?", a: "Without undue delay and, where feasible, within 72 hours of becoming aware of it (unless unlikely to result in a risk to individuals)." },
    { q: "Differentiate a Data Controller from a Data Processor.", a: "A Controller determines the purposes and means of processing; a Processor processes personal data on behalf of, and under instruction from, the Controller." },
    { q: "When must an organisation appoint a Data Protection Officer (DPO)?", a: "When it's a public authority, or its core activities involve large-scale regular/systematic monitoring of individuals, or large-scale processing of special category/criminal offence data." },
    { q: "What mechanisms allow international transfers of personal data outside the UK/EEA?", a: "Adequacy decisions, Standard Contractual Clauses (SCCs) / UK International Data Transfer Agreement (IDTA), Binding Corporate Rules (BCRs), or specific derogations (Article 49)." },
  ],

  "data-subject-rights": [
    { q: "List the eight UK GDPR data subject rights.", a: "Right to be informed; Right of access; Right to rectification; Right to erasure; Right to restrict processing; Right to data portability; Right to object; Rights related to automated decision-making and profiling." },
    { q: "What is a Subject Access Request (SAR) and what is the response timeframe?", a: "A request by an individual for a copy of their personal data and supplementary information. Organisations must respond within one month (extendable by two further months for complex/numerous requests)." },
    { q: "What is the 'right to erasure' commonly known as, and when does it apply?", a: "The 'right to be forgotten' — applies e.g. when data is no longer necessary, consent is withdrawn, the individual objects and there's no overriding legitimate ground, or processing was unlawful." },
    { q: "What is the right to data portability, and when does it apply?", a: "The right to receive personal data in a structured, commonly used, machine-readable format and have it transmitted to another controller — applies where processing is based on consent or contract AND carried out by automated means." },
    { q: "When can an individual exercise the 'right to object'?", a: "To processing based on legitimate interests or public task (including profiling), and absolutely to direct marketing at any time." },
    { q: "What protection exists around solely automated decision-making?", a: "Individuals have the right not to be subject to a decision based solely on automated processing (incl. profiling) that produces legal or similarly significant effects, with exceptions (e.g. necessary for a contract, authorised by law, explicit consent) and safeguards like human review." },
  ],

  "vendor-management": [
    { q: "What are the typical stages of the Third-Party Risk Management (TPRM) lifecycle?", a: "1) Planning & risk identification, 2) Due diligence & selection, 3) Contracting, 4) Onboarding, 5) Ongoing monitoring, 6) Offboarding/termination." },
    { q: "Why do organisations 'risk-tier' vendors?", a: "To focus due diligence and monitoring effort proportionately — e.g. Critical/High/Medium/Low based on data sensitivity, system access, business criticality and regulatory impact." },
    { q: "What should due diligence check before onboarding a vendor?", a: "Security certifications (e.g. ISO 27001, SOC 2), financial stability, insurance, past incident history, references, sub-processor/fourth-party arrangements, and data handling practices." },
    { q: "What must a UK GDPR-compliant Data Processing Agreement (DPA) include (Article 28)?", a: "Subject matter & duration of processing, nature/purpose, types of data and categories of data subjects, the processor's obligations (act only on instructions, confidentiality, sub-processor approval, assist with data subject rights and breaches, return/delete data on termination, allow audits)." },
    { q: "What is 'fourth-party risk'?", a: "Risk arising from a vendor's own suppliers/subcontractors (sub-processors) — your vendor's vendors. Requires visibility and approval rights over sub-processing arrangements." },
    { q: "Name three things ongoing vendor monitoring should include.", a: "Periodic reassessment / re-questionnaires, SLA & KPI performance reviews, monitoring for security incidents/breaches affecting the vendor, and tracking changes in the vendor's risk profile (e.g. M&A, certification lapses)." },
    { q: "What is 'concentration risk' in vendor management?", a: "The risk of over-reliance on a single vendor (or a small number) for a critical service, increasing impact if that vendor fails or is compromised — important for operational resilience (e.g. for cloud providers)." },
    { q: "What should happen during vendor offboarding?", a: "Secure return or certified destruction of data, revocation of access/credentials, transition/exit assistance, and confirmation of contractual obligations (e.g. confidentiality survives termination)." },
    { q: "Which Annex A (ISO 27001:2022) controls map most directly to supplier/vendor management?", a: "A.5.19 (policy for supplier relationships), A.5.20 (security requirements in agreements), A.5.21 (ICT supply chain), A.5.22 (monitoring & review of supplier services), A.5.23 (security for cloud services)." },
    { q: "What is a 'right to audit' clause and why is it useful?", a: "A contractual clause allowing the customer (or an appointed third party) to audit the vendor's controls/compliance — gives assurance beyond self-attestation, especially for critical/high-risk vendors." },
  ],

  "interview-bank": [
    { q: "Name the five Cyber Essentials controls (FUSAM).", a: "Firewalls, User access control, Secure configuration, Anti-malware, Managed updates (patching)." },
    { q: "Under Cyber Essentials, how quickly should critical/high-risk patches be applied?", a: "Within 14 days of release." },
    { q: "Interview: 'What do you do when a system hasn't been patched?'", a: "Patching is the M in FUSAM (14-day rule). In governance: track patch compliance, flag overdue systems, escalate to the system owner — and if it can't be remediated, put it on the risk register with an owner, a documented decision and compensating controls." },
    { q: "Interview: 'How is AI used in GRC?' — side one: AI as a tool.", a: "Continuous control monitoring, anomaly detection, automating compliance checks and evidence collection, and analysing large volumes of risk data — shifting GRC from periodic audits towards continuous assurance." },
    { q: "Interview: 'How is AI used in GRC?' — side two: governing AI itself.", a: "AI needs the same discipline as any other risk: an AI inventory, risk assessment, defined ownership and human oversight. Emerging standards: EU AI Act (risk-tiered), NIST AI RMF, ISO/IEC 42001." },
    { q: "What is ISO/IEC 42001?", a: "The AI management system standard — essentially the 'ISO 27001 of AI'. It defines requirements for governing AI responsibly within an organisation." },
    { q: "Interview: 'What is the Statement of Applicability?' — the 30-second answer.", a: "The bridge between risk assessment and controls: all 93 Annex A controls (ISO 27001:2022), each marked applicable or not, implemented or not, with justification for inclusion/exclusion. First document an auditor goes to. Each applicable control has an assigned owner — that's the accountability piece." },
    { q: "Which document does an ISO 27001 auditor usually go to first?", a: "The Statement of Applicability — it's the map of the whole ISMS; auditors select controls from it and ask for evidence." },
    { q: "Interview: 'What's the difference between risk and compliance?'", a: "Compliance is meeting a defined requirement — binary, met or not. Risk is managing uncertainty toward objectives — a spectrum requiring judgement. Compliance gaps are inputs to the risk register, not the whole picture." },
    { q: "What does STAR stand for (behavioural answers)?", a: "Situation, Task, Action, Result — and stop after the result. Keep each answer under 2.5 minutes." },
    { q: "What does DACE stand for (knowledge answers)?", a: "Define, Apply, Connect to the role, Example — a structure for framework/definition questions so you don't ramble." },
    { q: "The shape for any 'what do you do when X isn't compliant?' question.", a: "Control → timeframe → track → escalate → risk register. Name the control and its requirement, explain how you'd monitor compliance, escalate to the owner, and record unresolved risk with compensating controls." },
  ],

};

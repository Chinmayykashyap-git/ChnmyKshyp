export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  monogram: string;
  period: string;
  location: string;
  entryType:
    | 'Internship'
    | 'Open Source Contribution'
    | 'Cloud Training'
    | 'Cloud Facilitation'
    | 'Developer Community'
    | 'Training Program';
  current?: boolean;
  badgeText?: string;
  summary: string;
  metadata?: { label: string; value: string }[];
  links?: { label: string; url: string }[];
  highlights: string[];
  stack: string[];
  accentColor: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  projectType: 'Product' | 'Systems Engineering' | 'Applied ML' | 'Research Prototype' | 'Cloud Infrastructure';
  tier: 'primary' | 'secondary';
  problemStatement: string;
  description: string;
  impactStatement: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  architectureSteps?: string[];
  hasCaseStudy?: boolean;
}

export interface SkillGroup {
  id: string;
  category: string;
  code: string;
  description: string;
  items: {
    name: string;
    context: string;
    highlight?: boolean;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  year: string;
  credentialId?: string;
  credentialUrl?: string;
  detail: string;
}

export const PORTFOLIO_DATA = {
  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Selected Work', href: '#work' },
    { label: 'Case Study', href: '#case-study' },
    { label: 'Patents & Research', href: '#research' },
    { label: 'Skills', href: '#skills' },
    { label: 'Recognition', href: '#credentials' },
    { label: 'Contact', href: '#contact' },
  ],

  personal: {
    name: 'Chinmay Kashyap',
    shortName: 'CK',
    conceptTagline: 'CLOUD INFRASTRUCTURE · DISTRIBUTED SYSTEMS · APPLIED AI',
    roleTitle: 'Software Engineer — Cloud Infrastructure, Distributed Systems & Applied AI',
    location: 'Jaipur, India',
    university: 'Manipal University Jaipur',
    degree: 'B.Tech in Computer & Communication Engineering',
    graduationWindow: 'Manipal University Jaipur',
    availability: 'Backend Systems · Cloud Infrastructure · Upstream Open Source',
    heroHeadline: 'Cloud infrastructure, distributed systems, and applied AI.',
    heroSubheadline:
      'Software Engineer focused on building, testing, deploying, and operating reliable backend systems, AWS and GCP cloud infrastructure, CI/CD orchestration plugins, and evaluated ML and forensic engines—backed by merged upstream open-source work and enterprise platform engineering.',
    resumeUrl: '/Chinmay_Kashyap_Resume.pdf',
    email: 'wrkchinmay@gmail.com',
    links: {
      github: 'https://github.com/Chinmayykashyap-git',
      linkedin: 'https://www.linkedin.com/in/chinmay-kashyap-216108307/',
      leetcode: 'https://leetcode.com/u/chinmayykashyap/',
      hackerrank: 'https://www.hackerrank.com/profile/wrkchinmay',
      awsArticle:
        'https://builder.aws.com/content/3JaJZVcbQwoIAtnaVW7Ao3NN8RS/finsight-risk-engine-predicting-corporate-bankruptcy-before-it-happens',
    },
  },

  heroCards: [
    {
      id: 'razor-recon',
      label: 'REPRODUCIBLE BENCHMARK',
      value: '84 ms',
      detail: '100,000 in-memory records reconciled in Razor Recon (Java / Spring Boot)',
    },
    {
      id: 'upstream-oss',
      label: 'UPSTREAM OPEN SOURCE',
      value: 'Kestra · Jenkins',
      detail: 'plugin-looker PR #2 merged · koji-scm-plugin allowEmptyCheckout',
    },
    {
      id: 'patent-status',
      label: 'INDIAN PATENT PUBLISHED',
      value: '202611122283 A',
      detail: 'FinPath AI · Published Dec 4, 2026 (IPO Journal Issue 49/2026)',
    },
  ],

  proofStrip: [
    {
      label: 'AWS & GCP',
      sublabel: 'GKE · Cloud Build · Cloud Deploy · Docker',
      icon: 'cloud',
    },
    {
      label: 'Backend & Systems',
      sublabel: 'Java · Spring Boot · FastAPI · C++ / x86',
      icon: 'layers',
    },
    {
      label: 'Upstream Open Source',
      sublabel: 'Kestra PR #2 Merged · Jenkins SCM',
      icon: 'git-branch',
    },
    {
      label: 'Patent Published',
      sublabel: 'Indian Patent App. 202611122283 A',
      icon: 'shield',
    },
    {
      label: 'Applied AI & Forensics',
      sublabel: 'D.O.O.M. (1st Place) · FinPath AI',
      icon: 'cpu',
    },
  ],

  about: {
    eyebrow: '01 / ABOUT',
    headline: 'Building, testing, and operating reliable backend systems and cloud infrastructure.',
    paragraphs: [
      'I build backend services, CI/CD orchestration plugins, cloud infrastructure across AWS and GCP, and evaluated machine learning and forensic engines. My engineering approach prioritizes deterministic correctness, explicit trust boundaries, reproducible benchmarks, and automated verification.',
      'In upstream open source, I contributed the Looker plugin to Kestra (kestra-io/plugin-looker, PR #2 merged with 30+ WireMock integration tests), added timezone utility tests to Kestra core (#19963), and implemented allowEmptyCheckout support for Jenkins (jenkinsci/koji-scm-plugin). In enterprise software engineering, I automated IT service management workflows and state-transition validation at ServiceNow.',
      'Across independent systems work, I built Razor Recon for deterministic three-way financial reconciliation, TRITON as a 32-bit x86 operating system kernel from scratch, D.O.O.M. for manifest anomaly forensics (1st Place at IEEE CIS TECHIDEATE 2026), and FinPath AI for transaction traceability and failure root-cause reporting (Indian Patent Application No. 202611122283 A, published December 4, 2026).',
    ],
    quickFacts: [
      { label: 'Location', value: 'Jaipur, India' },
      { label: 'Education', value: 'B.Tech in Computer & Communication Engineering, Manipal University Jaipur' },
      { label: 'Upstream Open Source', value: 'Kestra (plugin-looker PR #2 merged, #19963) · Jenkins (koji-scm-plugin)' },
      { label: 'Enterprise Engineering', value: 'Software Engineering Intern, ServiceNow (Apr – Jun 2026)' },
      { label: 'Published Patent', value: 'Indian Patent App. 202611122283 A (IPO Journal 49/2026)' },
      { label: 'Recognition', value: "Dean's Excellence Award (MUJ) · 1st Place TECHIDEATE 2026" },
    ],
  },

  experience: [
    {
      id: 'kestra',
      role: 'Open-Source Contributor',
      organization: 'Kestra',
      monogram: 'KS',
      period: 'Oct 2026 – Present',
      location: 'Upstream Workflow Orchestration',
      entryType: 'Open Source Contribution',
      current: true,
      badgeText: 'plugin-looker PR #2 Merged · Core #19963',
      summary:
        'Implemented upstream Looker plugin tasks and triggers with WireMock test coverage and contributed core UI unit tests to Kestra.',
      metadata: [
        {
          label: 'Plugin PR',
          value: 'kestra-io/plugin-looker · PR #2 merged (Nov 2026)',
        },
        {
          label: 'Plugin Namespace',
          value: 'io.kestra.plugin.looker',
        },
        {
          label: 'CI / QA Validation',
          value: '30+ WireMock tests (no live Looker needed)',
        },
        {
          label: 'Core UI Tests',
          value: 'kestra-io/kestra #19963 · commit 9c2dc0ab3',
        },
      ],
      links: [
        {
          label: 'kestra-io/plugin-looker',
          url: 'https://github.com/kestra-io/plugin-looker',
        },
        {
          label: 'Kestra Core Issue #19963',
          url: 'https://github.com/kestra-io/kestra/issues/19963',
        },
        {
          label: 'Commit 9c2dc0ab3',
          url: 'https://github.com/Chinmayykashyap-git/kestra/commit/9c2dc0ab3',
        },
      ],
      highlights: [
        'Built Looker plugin tasks for inline and SQL Runner queries, saved Looks, and PDF/PNG dashboard rendering, plus schedule triggers with namespace KV state watermarking (kestra-io/plugin-looker, PR #2 merged Nov 2026).',
        'Authored 30+ WireMock integration tests validating plugin tasks and triggers in CI/QA without requiring a live Looker instance.',
        'Added unit tests for Kestra core timeZones utility (issue #19963, branch fix/19963-timezones-tests, commit 9c2dc0ab3) covering Intl.supportedValuesOf("timeZone") behavior and runtime fallbacks.',
      ],
      stack: [
        'Java',
        'Gradle',
        'WireMock',
        'REST APIs',
        'JavaScript',
        'CI/CD',
      ],
      accentColor: '#A855F7',
    },
    {
      id: 'servicenow',
      role: 'Software Engineering Intern',
      organization: 'ServiceNow',
      monogram: 'SN',
      period: 'Apr 2026 – Jun 2026',
      location: 'Enterprise Platform Engineering · Remote',
      entryType: 'Internship',
      badgeText: 'Workflow Automation & REST APIs',
      summary:
        'Built enterprise workflow automation, JavaScript and REST API integrations, and state-transition validation within the software development lifecycle.',
      highlights: [
        'Developed automated workflow scripts using JavaScript and REST APIs on the ServiceNow platform to reduce manual operational steps.',
        'Implemented state-transition validation and modular script logic inside structured enterprise SDLC workflows.',
        'Participated in peer code reviews and cross-functional ITSM system design.',
      ],
      stack: ['JavaScript', 'REST APIs', 'ServiceNow', 'Workflow Automation', 'Git'],
      accentColor: '#62D84E',
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      id: 'razor-recon',
      number: '01',
      title: 'Razor Recon',
      projectType: 'Systems Engineering',
      tier: 'primary',
      problemStatement:
        'Multi-party payment streams across gateways, bank settlements, and merchant ledgers drift due to timing delays, fee deductions, and partial references; pure ML matching breaks financial auditability while rigid exact matching misses ambiguous fuzzy records.',
      description:
        'Deterministic three-way financial reconciliation engine built with Java, Spring Boot, PostgreSQL, Flyway, and JPA. Exact and tolerance-based reconciliation rules run deterministically for full auditability, while ML confidence scoring is isolated strictly to ambiguous fuzzy records that fail deterministic passes.',
      impactStatement:
        'Reproducible benchmark processes 100,000 in-memory records in 84 ms while keeping deterministic rule matching auditable and decoupled from fuzzy ML scoring.',
      metrics: [
        { label: 'In-Memory Benchmark', value: '100k recs / 84 ms' },
        { label: 'Matching Design', value: '3-Way Deterministic' },
        { label: 'Fuzzy Escalation', value: 'ML Confidence Score' },
        { label: 'Schema Migrations', value: 'PostgreSQL + Flyway' },
      ],
      stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Flyway', 'JPA', 'REST APIs', 'ML Confidence Scoring'],
      githubUrl: 'https://github.com/Chinmayykashyap-git/RazorRecon',
      architectureSteps: [
        'Ingests payment gateway, settlement, and merchant ledger streams through Spring Boot REST endpoints backed by PostgreSQL and Flyway migrations.',
        'Runs deterministic exact and tolerance matching rules first so cleared records maintain a fully auditable trail.',
        'Routes only unresolved, ambiguous records to an isolated ML confidence-scoring stage for operator review.',
        'Benchmarked in memory at 100,000 records in 84 ms with reproducible local verification.',
      ],
    },
    {
      id: 'kestra-jenkins-oss',
      number: '02',
      title: 'Kestra & Jenkins Upstream Plugins',
      projectType: 'Cloud Infrastructure',
      tier: 'primary',
      problemStatement:
        'Workflow orchestrators and CI servers require reliable third-party integrations that handle state watermarking, empty SCM checkouts, and offline CI verification without depending on live external SaaS instances.',
      description:
        'Upstream open-source plugin engineering across Kestra and Jenkins. For Kestra (kestra-io/plugin-looker, PR #2 merged Nov 2026), built tasks for inline/SQL Runner queries, saved Looks, PDF/PNG dashboard rendering, schedule triggers with namespace KV state watermarking, and 30+ WireMock tests, plus core UI tests (#19963). For Jenkins (jenkinsci/koji-scm-plugin), implemented allowEmptyCheckout support (+283/-11 LOC) and contributed to lockable-resources-plugin.',
      impactStatement:
        'Merged upstream in kestra-io/plugin-looker (PR #2) with 30+ WireMock integration tests passing CI/QA offline, alongside allowEmptyCheckout (+283/-11 LOC) for Jenkins Koji/Brew SCM triggers.',
      metrics: [
        { label: 'Kestra Looker Plugin', value: 'PR #2 Merged' },
        { label: 'Offline CI Suite', value: '30+ WireMock Tests' },
        { label: 'Jenkins Koji SCM', value: '+283 / -11 LOC' },
        { label: 'Kestra Core UI', value: 'Issue #19963' },
      ],
      stack: ['Java', 'Gradle', 'Maven', 'WireMock', 'REST APIs', 'CI/CD'],
      githubUrl: 'https://github.com/kestra-io/plugin-looker',
      liveUrl: 'https://github.com/jenkinsci/koji-scm-plugin',
      liveLabel: 'Jenkins Koji SCM Repo',
      architectureSteps: [
        'Kestra plugin-looker (io.kestra.plugin.looker): Implemented SQL Runner, saved Look, and PDF/PNG rendering tasks plus KV-watermarked schedule triggers.',
        'Stubbed Looker REST endpoints with 30+ WireMock integration tests so CI/QA passes deterministically without a live Looker tenant.',
        'Kestra core (#19963): Added unit tests for timeZones utility covering Intl.supportedValuesOf and fallback edge cases.',
        'Jenkins koji-scm-plugin: Added allowEmptyCheckout option (+283/-11 LOC) for Koji/Brew SCM triggers alongside lockable-resources-plugin work.',
      ],
    },
    {
      id: 'triton-kernel',
      number: '03',
      title: 'TRITON — 32-Bit x86 OS Kernel',
      projectType: 'Systems Engineering',
      tier: 'primary',
      problemStatement:
        'Cloud and container runtimes abstract away hardware execution; building a freestanding kernel from scratch exposes the exact boot, memory segmentation, interrupt, and bus-enumeration contracts underneath.',
      description:
        'Modular 32-bit x86 operating system kernel built from scratch in C++, C, and x86 Assembly without a standard C++ runtime. Implements Multiboot bootloading, custom linker script layout, Global Descriptor Table (GDT), Interrupt Descriptor Table (IDT), hardware interrupt handling, port I/O, keyboard/mouse drivers, and PCI device enumeration. Active systems work in progress, tested under QEMU and GDB.',
      impactStatement:
        'Boots cleanly in QEMU with Multiboot, GDT/IDT interrupt dispatch, port I/O input drivers, and PCI bus enumeration (active systems work in progress).',
      metrics: [
        { label: 'Target Architecture', value: '32-Bit x86' },
        { label: 'Runtime Environment', value: 'Freestanding (No STL)' },
        { label: 'Hardware Bus', value: 'PCI Enumeration' },
        { label: 'Status', value: 'Active WIP · QEMU/GDB' },
      ],
      stack: ['C++', 'C', 'x86 Assembly', 'Multiboot', 'Linker Script', 'QEMU', 'GDB'],
      githubUrl: 'https://github.com/Chinmayykashyap-git/TRITON',
      architectureSteps: [
        'Multiboot-compliant assembly entry and custom linker script defining freestanding kernel memory sections.',
        'Initializes Global Descriptor Table (GDT) and Interrupt Descriptor Table (IDT) for protected-mode execution and IRQ dispatch.',
        'Low-level port I/O abstractions powering PS/2 keyboard and mouse hardware interrupt drivers.',
        'PCI configuration-space bus enumeration validated interactively with QEMU and GDB.',
      ],
    },
    {
      id: 'doom-forensics',
      number: '04',
      title: 'D.O.O.M.',
      projectType: 'Systems Engineering',
      tier: 'secondary',
      problemStatement:
        'Anomaly detectors evaluated on synthetic tampering often leak ground-truth labels from the injection harness into detection logic, invalidating forensic evaluation.',
      description:
        'Detection, Observation & Operational Manifest Reconstruction (D.O.O.M.) enforces a strict security trust boundary using isolated dual databases that separate the anomaly detector from the injection oracle. Built with Python, FastAPI, and React to detect manifest tampering and reconstruct corrupted fields from independent witness records.',
      impactStatement:
        '1.0000 F1 on Synthetic Benchmark (isolated detector/oracle DBs) · 1st Place at IEEE CIS TECHIDEATE 2026, Manipal University Jaipur.',
      metrics: [
        { label: 'Synthetic Benchmark', value: '1.0000 F1' },
        { label: 'Trust Boundary', value: 'Dual-DB Isolation' },
        { label: 'Recognition', value: '1st Place TECHIDEATE' },
      ],
      stack: ['Python', 'FastAPI', 'React', 'Dual-Database Architecture'],
      githubUrl: 'https://github.com/Chinmayykashyap-git/D.O.O.M',
    },
    {
      id: 'finpath-ai',
      number: '05',
      title: 'FinPath AI',
      projectType: 'Applied ML',
      tier: 'secondary',
      hasCaseStudy: true,
      problemStatement:
        'Failed financial transactions frequently lack end-to-end correlation across user, server, and receiving-bank hops, slowing failure triage and root-cause isolation.',
      description:
        'Node-level transaction traceability and failure root-cause system using a hidden traceability identifier (FinPath ID) across user, server, and receiving-bank hops, paired with Scikit-learn failure classification and root-cause reporting. Published as Indian Patent Application No. 202611122283 A (IPO Journal Issue 49/2026, Dec 4, 2026). Evaluated honestly with class-imbalance metrics rather than uncalibrated accuracy.',
      impactStatement:
        'Published Indian Patent Application No. 202611122283 A (Dec 4, 2026) with hop-level FinPath ID tracing and evaluated failure classification.',
      metrics: [
        { label: 'Indian Patent App.', value: '202611122283 A' },
        { label: 'IPO Journal Issue', value: '49/2026 (Dec 4, 2026)' },
        { label: 'Tracing Scope', value: 'User · Server · Bank' },
      ],
      stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'],
    },
    {
      id: 'cloud-devops-companyq',
      number: '06',
      title: 'GCP CI/CD Pipelines & CompanyQ',
      projectType: 'Cloud Infrastructure',
      tier: 'secondary',
      problemStatement:
        'Container releases require repeatable build, scanning, and deployment steps, while static engineering tools need explicit data-provenance boundaries instead of mixing verified facts with estimates.',
      description:
        'Automated container build, vulnerability scanning, and multi-target release pipelines on GCP using Cloud Build, Artifact Registry, Cloud Deploy, GKE, Cloud Run, and Document AI IAM/service accounts. Paired with CompanyQ, a static recruitment intelligence app that classifies employer data into explicit Verified, Representative, and Estimated evidence tiers.',
      impactStatement:
        'Automated GKE/Cloud Run release pipelines on GCP alongside CompanyQ’s strict three-tier evidence provenance model.',
      metrics: [
        { label: 'GCP Delivery', value: 'Cloud Build + Deploy' },
        { label: 'Targets', value: 'GKE & Cloud Run' },
        { label: 'Data Integrity', value: '3 Evidence Tiers' },
      ],
      stack: ['GCP', 'Kubernetes (GKE)', 'Docker', 'CI/CD', 'JavaScript'],
      githubUrl: 'https://github.com/Chinmayykashyap-git/CompanyQ',
      liveUrl: 'https://chinmayykashyap-git.github.io/CompanyQ/',
      liveLabel: 'CompanyQ App',
    },
  ] satisfies ProjectItem[],

  caseStudy: {
    eyebrow: 'TECHNICAL EVALUATION CASE STUDY',
    title: 'Imbalanced Financial Risk & Failure Modeling',
    subtitle:
      'Evaluation discipline from synthetic rule verification (5 core indicators) to imbalanced empirical corporate distress data (6,819 companies, 95 indicators), class-imbalance recall trade-offs, and feature attribution.',
    stages: [
      {
        step: '01',
        name: 'Problem',
        title: 'Why uncalibrated accuracy fails on imbalanced financial data',
        summary:
          'Financial failure and distress datasets are heavily skewed toward normal outcomes. Optimizing raw accuracy hides missed minority-class failures and prevents engineers from auditing which indicator triggered a flag.',
      },
      {
        step: '02',
        name: 'Data',
        title: 'Synthetic verification testbed + empirical distress benchmark',
        summary:
          'Stage A verifies threshold recovery on a seeded 10,000-row synthetic dataset across 5 indicators (Revenue, ProfitMargin, DebtRatio, CurrentRatio, CashFlow). Stage B evaluates the Taiwan Economic Journal dataset (6,819 companies, 95 ratios: 6,599 solvent vs 220 bankrupt, 3.23% positive rate).',
      },
      {
        step: '03',
        name: 'Feature Engineering',
        title: 'Leverage, liquidity, and profitability signals',
        summary:
          'In the 5-feature testbed, explicit thresholds govern risk tiers. In the 95-feature empirical dataset, Pearson correlation analysis against bankruptcy highlights Debt ratio % (r = +0.250), Current Liability to Assets (r = +0.194), Borrowing dependency (r = +0.177), and Liability to Equity (r = +0.167).',
      },
      {
        step: '04',
        name: 'Model',
        title: 'Tree ensembles and SMOTE on training folds only',
        summary:
          'Uses a stratified 80/20 split (5,455 train / 1,364 test with 44 bankruptcies) comparing Logistic Regression, 300-tree Random Forest, 300-tree XGBoost, and Random Forest with SMOTE applied strictly to training folds to avoid data leakage.',
      },
      {
        step: '05',
        name: 'Explainability',
        title: 'Gini importance and SHAP TreeExplainer attributions',
        summary:
          'Combines global tree impurity rankings with local SHAP TreeExplainer waterfall plots so every prediction exposes the specific ratios pushing risk above or below the base rate.',
      },
      {
        step: '06',
        name: 'Evaluation',
        title: 'Tracking precision, recall, F1, and ROC-AUC under 3.23% prevalence',
        summary:
          'A trivial all-solvent baseline scores 96.77% accuracy with 0% recall. Uncalibrated XGBoost reached 97% accuracy and 0.961 ROC-AUC but caught only 34% of bankruptcies (15/44). Random Forest + SMOTE traded 2 points of accuracy (96% → 94%) to lift bankruptcy recall from 57% to 77% (34/44) at 0.950 ROC-AUC.',
      },
      {
        step: '07',
        name: 'Result',
        title: 'Honest metric reporting and FinPath AI traceability',
        summary:
          'Separating deterministic rules from probabilistic scoring—and reporting precision/recall trade-offs rather than headline accuracy—directly informs both Razor Recon and FinPath AI (Indian Patent App. 202611122283 A).',
      },
    ],
    evaluationTable: [
      {
        model: 'Logistic Regression (Balanced)',
        accuracy: '88.0%',
        rocAuc: '0.917',
        bankruptcyPrecision: '0.19',
        bankruptcyRecall: '82.0% (36/44)',
        bankruptcyF1: '0.30',
        note: 'High recall but high false-positive rate.',
      },
      {
        model: 'XGBoost (300 trees, depth 6)',
        accuracy: '97.0%',
        rocAuc: '0.961',
        bankruptcyPrecision: '0.65',
        bankruptcyRecall: '34.0% (15/44)',
        bankruptcyF1: '0.45',
        note: 'Highest accuracy & AUC, but misses 66% of bankruptcies.',
      },
      {
        model: 'Random Forest (300 trees, balanced)',
        accuracy: '96.0%',
        rocAuc: '0.944',
        bankruptcyPrecision: '0.41',
        bankruptcyRecall: '57.0% (25/44)',
        bankruptcyF1: '0.48',
        note: 'Strong F1 baseline prior to SMOTE oversampling.',
      },
      {
        model: 'Random Forest + SMOTE (Selected)',
        accuracy: '94.0%',
        rocAuc: '0.950',
        bankruptcyPrecision: '0.33',
        bankruptcyRecall: '77.0% (34/44)',
        bankruptcyF1: '0.46',
        note: '+20 percentage point recall gain at 0.950 ROC-AUC.',
      },
    ],
    syntheticReport: {
      testSize: 2000,
      supportLow: 798,
      supportMedium: 991,
      supportHigh: 211,
      accuracy: '100.0% (Synthetic Rule Recovery)',
    },
    featureVisualizationNote:
      'Methodological note: Exact verified Pearson correlations (df.corr()["Bankrupt?"]) are shown from the 95-feature empirical notebook alongside the illustrative 5-feature Gini impurity split share from the synthetic testbed.',
    empiricalCorrelations: [
      { feature: 'Debt ratio %', correlation: 0.2502, direction: 'Positive distress driver' },
      { feature: 'Current Liability to Assets', correlation: 0.1945, direction: 'Positive distress driver' },
      { feature: 'Borrowing dependency', correlation: 0.1765, direction: 'Positive distress driver' },
      { feature: 'Current Liability to Current Assets', correlation: 0.1713, direction: 'Positive distress driver' },
      { feature: 'Liability to Equity', correlation: 0.1668, direction: 'Positive distress driver' },
      { feature: 'Current Liabilities / Equity', correlation: 0.1538, direction: 'Positive distress driver' },
    ],
    illustrativeGiniFeatures: [
      {
        name: 'Debt Ratio',
        key: 'debtRatio',
        share: 54.0,
        thresholdNote: 'Primary split threshold at DebtRatio > 0.80 and > 1.30',
      },
      {
        name: 'Profit Margin',
        key: 'profitMargin',
        share: 34.0,
        thresholdNote: 'Secondary split threshold at ProfitMargin < 5.0% for High Risk',
      },
      {
        name: 'Current Ratio',
        key: 'currentRatio',
        share: 4.5,
        thresholdNote: 'Liquidity ratio (0.2 – 5.0×); leaf-level refinement in synthetic benchmark',
      },
      {
        name: 'Cash Flow',
        key: 'cashFlow',
        share: 4.0,
        thresholdNote: 'Operating cash flow (-$0.5M to $5.0M); leaf-level refinement',
      },
      {
        name: 'Revenue',
        key: 'revenue',
        share: 3.5,
        thresholdNote: 'Enterprise revenue scale ($0.1M to $10.0M); leaf-level refinement',
      },
    ],
  },

  researchAndIp: {
    eyebrow: '04 / PATENTS & TECHNICAL PUBLICATIONS',
    headline: 'Published intellectual property and reproducible technical writing.',
    lead: 'Verifiable patent publication records and technical engineering articles.',
    items: [
      {
        id: 'patent',
        type: 'INDIAN PATENT PUBLISHED',
        status: 'Published · Dec 4, 2026',
        statusTone: 'amber',
        title:
          'FinPath AI: Intelligent Transaction Monitoring & Failure Detection System with Hidden Traceability Identifier (FinPath ID) and Machine-Learning-Based Root Cause Analysis',
        inventors: 'Applicant: Manipal University Jaipur · Application No. 202611122283 A',
        domain: 'Indian Patent Office Journal · Issue No. 49/2026',
        summary:
          'Specifies a node-level transaction monitoring and failure detection architecture using a hidden traceability identifier (FinPath ID) across user, server, and receiving-bank hops, combined with machine-learning-based failure classification and root-cause reporting.',
        pillars: [
          'Hidden FinPath ID propagation across user, server, and receiving-bank transaction hops',
          'Machine-learning-based failure classification and root-cause isolation',
          'Published in Indian Patent Office Journal Issue No. 49/2026 on December 4, 2026',
        ],
      },
      {
        id: 'paper',
        type: 'RESEARCH MANUSCRIPT',
        status: 'Under review',
        statusTone: 'periwinkle',
        title: 'Financial Risk Modeling and Transaction System Design',
        inventors: 'Chinmay Kashyap',
        domain: 'Applied Machine Learning · Transaction Systems',
        summary:
          'Examines ensemble classification, class-imbalance correction via SMOTE on training folds, and post-hoc feature attribution for financial distress modeling, focusing on precision/recall trade-offs over uncalibrated accuracy.',
        pillars: [
          'Evaluation of precision, recall, F1, and ROC-AUC under 3.23% minority-class prevalence',
          'Comparison of Logistic Regression, Random Forest, XGBoost, and SMOTE-balanced ensembles',
          'Architecture linking traceable failure signals with auditable risk classification',
        ],
      },
    ],
    publication: {
      type: 'TECHNICAL ARTICLE · AWS BUILDER CENTER',
      status: 'Published',
      title: 'FinSight Risk Engine: Predicting Corporate Bankruptcy Before It Happens',
      url: 'https://builder.aws.com/content/3JaJZVcbQwoIAtnaVW7Ao3NN8RS/finsight-risk-engine-predicting-corporate-bankruptcy-before-it-happens',
      summary:
        'Technical walkthrough on AWS Builder Center covering the 6,819-company Taiwan Economic Journal dataset, SMOTE class-imbalance handling, and SHAP waterfall attributions.',
    },
  },

  skills: [
    {
      id: 'languages',
      category: 'Languages',
      code: '01',
      description: 'Core languages backed by shipped backend engines, upstream plugins, and bare-metal systems code.',
      items: [
        { name: 'Java', context: 'Razor Recon, Kestra plugin-looker, Jenkins plugins', highlight: true },
        { name: 'C / C++', context: 'TRITON 32-bit x86 operating system kernel', highlight: true },
        { name: 'Python', context: 'D.O.O.M. FastAPI backend, FinPath AI & ML pipelines', highlight: true },
        { name: 'JavaScript', context: 'ServiceNow workflows, Kestra core tests & CompanyQ', highlight: true },
        { name: 'x86 Assembly', context: 'Multiboot entry, GDT/IDT & port I/O in TRITON', highlight: true },
      ],
    },
    {
      id: 'backend-systems',
      category: 'Backend & Systems',
      code: '02',
      description: 'Server frameworks, relational persistence, API contracts, and Linux tooling.',
      items: [
        { name: 'Spring Boot', context: 'Razor Recon deterministic reconciliation engine', highlight: true },
        { name: 'FastAPI', context: 'D.O.O.M. forensics backend & dual-DB API layer', highlight: true },
        { name: 'PostgreSQL', context: 'Relational ledger storage & Flyway migrations in Razor Recon', highlight: true },
        { name: 'REST APIs', context: 'ServiceNow, Kestra Looker plugin, Razor Recon & D.O.O.M.', highlight: true },
        { name: 'Linux', context: 'Systems tooling, QEMU/GDB debugging & container runtimes', highlight: true },
      ],
    },
    {
      id: 'cloud-devops',
      category: 'Cloud & DevOps',
      code: '03',
      description: 'Containerization, Kubernetes orchestration, cloud platforms, and automated CI/CD.',
      items: [
        { name: 'Docker', context: 'Immutable microservice container builds', highlight: true },
        { name: 'Kubernetes (GKE)', context: 'Cluster deployments, rolling updates & kubectl operations', highlight: true },
        { name: 'GCP', context: 'GKE, Cloud Build, Cloud Deploy, Artifact Registry, Cloud Run, Document AI', highlight: true },
        { name: 'AWS', context: 'Bedrock, SageMaker, Lambda & AWS Builder Center', highlight: true },
        { name: 'CI/CD (GitHub Actions, Cloud Build/Deploy)', context: 'Automated test suites, artifact scanning & multi-target releases', highlight: true },
      ],
    },
  ] satisfies SkillGroup[],

  certifications: [
    {
      id: 'deans-excellence',
      title: "Dean's Excellence Award",
      issuer: 'Manipal University Jaipur',
      category: 'Academic Recognition',
      year: '2026',
      detail: 'Awarded for academic and technical performance in Computer & Communication Engineering at Manipal University Jaipur.',
    },
    {
      id: 'techideate-2026',
      title: '1st Place, Code of the Seas (TECHIDEATE 2026)',
      issuer: 'IEEE CIS, Manipal University Jaipur',
      category: 'Engineering Competition',
      year: '2026',
      detail: 'Awarded 1st Place for D.O.O.M., a dual-database cargo-manifest anomaly detection and reconstruction engine.',
    },
    {
      id: 'google-networking',
      title: 'The Bits and Bytes of Computer Networking',
      issuer: 'Google',
      category: 'Verified Credential',
      year: 'Dec 2026',
      credentialId: '8BK0SPH0Q8FR',
      detail: 'Covers TCP/IP, routing, DNS, DHCP, troubleshooting, and cloud networking fundamentals.',
    },
    {
      id: 'gcp-genai-academy',
      title: 'Google Cloud Gen AI Academy',
      issuer: 'Google Cloud',
      category: 'Cloud & DevOps Tracks',
      year: '2026',
      detail: 'Completed Cloud Operations and DevOps tracks covering GKE, Cloud Build, Artifact Registry, and Cloud Deploy.',
    },
    {
      id: 'mckinsey-forward',
      title: 'McKinsey Forward Program',
      issuer: 'McKinsey & Company',
      category: 'Core Skills & Network Level',
      year: '2025',
      detail: 'Completed Core Skills and Network Level tracks focused on structured technical and business problem solving.',
    },
  ] satisfies CertificationItem[],
} as const;

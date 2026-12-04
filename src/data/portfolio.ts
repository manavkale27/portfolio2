export type MatrixCategory = 'All Systems' | 'AI & ML' | 'Database & SQL' | 'Python & C++';

export interface HeroStat {
  value: string;
  label: string;
}

export interface HeroFocusCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  tags: string[];
  accent: 'red' | 'blue';
  href: string;
}

export interface PhilosophyPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: 'cpu' | 'database' | 'mic';
}

export interface ArchitectureTab {
  id: string;
  code: string;
  label: string;
  heading: string;
  summary: string;
  specs: string[];
  snippetTitle: string;
  snippetLines: string[];
}

export interface FlagshipMetric {
  value: string;
  label: string;
}

export interface SecondaryFlagship {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface MatrixProject {
  id: string;
  code: string;
  category: Exclude<MatrixCategory, 'All Systems'>;
  title: string;
  description: string;
  stack: string[];
}

export const PROFILE = {
  initials: 'MK',
  navName: 'MANAV KALE',
  fullName: 'Manav Kale',
  heroGreeting: "Hello, I'm",
  heroName: 'MANAV',
  statusBadge: 'AI DIPLOMA • 2026',
  heroEyebrow: 'AI SYSTEMS & DATA ENGINEERING',
  heroBio:
    '2nd-year Artificial Intelligence diploma student at G.H. Raisoni Polytechnic & TECH-STORM forum anchor. Building Python & NumPy ML workflows, Oracle SQL/PL/SQL databases, and C++ systems.',
  portraitCaption: 'MANAV KALE • GHR POLYTECHNIC',
  techTags: ['Python', 'NumPy', 'Oracle SQL', 'PL/SQL', 'C++', 'Machine Learning'],
  /**
   * Drop your photo at public/portrait.jpg and set portraitSrc to '/portrait.jpg'
   * to display your portrait over the crimson offset frame.
   */
  portraitSrc: '',
  email: 'manavkale.ai@gmail.com',
  githubUrl: 'https://github.com/',
  linkedinUrl: 'https://www.linkedin.com/',
  institution: 'G.H. Raisoni Polytechnic',
  forumRole: 'TECH-STORM Anchor',
};

export const NAV_LINKS = [
  { label: 'Intro', href: '#intro' },
  { label: 'About', href: '#about' },
  { label: 'Flagships', href: '#flagships' },
  { label: 'Matrix', href: '#matrix' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_STATS: HeroStat[] = [
  { value: '4+', label: 'Core Stacks' },
  { value: 'SQL/PLSQL', label: 'DB Systems' },
  { value: 'Python/ML', label: 'AI & Data' },
  { value: 'TECH-STORM', label: 'Forum Anchor' },
];

export const HERO_FOCUS_CARDS: HeroFocusCard[] = [
  {
    id: 'ml-pipelines',
    eyebrow: 'FOCUS // 01',
    title: 'Autonomous & ML Pipelines',
    description:
      'Vectorized NumPy data preprocessing, statistical modeling, and reproducible Python Machine Learning suites.',
    tags: ['Python', 'NumPy', 'ML'],
    accent: 'red',
    href: '#flagships',
  },
  {
    id: 'relational-db',
    eyebrow: 'FOCUS // 02',
    title: 'Relational Database Systems',
    description:
      'Oracle SQL normalized schemas, PL/SQL stored procedures, triggers, and ACID-safe relational architectures.',
    tags: ['SQL', 'PL/SQL', 'Oracle'],
    accent: 'blue',
    href: '#flagships',
  },
];

export const ABOUT_PARAGRAPHS: string[] = [
  'As a 2nd-year Artificial Intelligence diploma student at G.H. Raisoni Polytechnic, I build software from first principles—understanding how structured storage schemas feed directly into numerical computation and machine learning inference.',
  'My hands-on engineering spans Python, NumPy, Oracle SQL, PL/SQL, C++, and Machine Learning. Whether normalizing multi-table schemas with server-side triggers or vectorizing statistical pipelines, I prioritize deterministic behavior and clean code.',
  'Beyond development, I serve as the college forum anchor for TECH-STORM—hosting technical dialogues, breaking down applied AI architectures for peers, and fostering collaborative campus engineering.',
];

export const ABOUT_QUOTE =
  'Great intelligence systems are never accidental—they stand on normalized schemas, deterministic algorithms, and clear technical communication.';

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    id: 'logic',
    title: 'First-Principles Logic',
    subtitle: 'ALGORITHMIC RIGOR',
    description:
      'Designing deterministic C++ and Python structures with explicit time-space complexity bounds before scaling abstractions.',
    icon: 'cpu',
  },
  {
    id: 'data',
    title: 'Data-Driven Systems',
    subtitle: 'SCHEMA TO INFERENCE',
    description:
      'Pairing strict SQL/PL/SQL relational integrity with vectorized NumPy transformations so models train on verified inputs.',
    icon: 'database',
  },
  {
    id: 'communication',
    title: 'Clear Technical Communication',
    subtitle: 'TECH-STORM ANCHOR',
    description:
      'Anchoring TECH-STORM forum sessions to turn complex AI concepts into practical, collaborative engineering clarity.',
    icon: 'mic',
  },
];

export const FEATURED_FLAGSHIP = {
  badge: 'CORE SYSTEM',
  version: 'SYS.ARCH // v2.4',
  title: 'Unified AI Telemetry & Relational Pipeline',
  description:
    'An integrated systems blueprint uniting Oracle SQL/PL/SQL relational storage with vectorized Python & NumPy feature pipelines and C++ algorithmic benchmarks—designed for transparent data lineage from row ingestion to ML prediction.',
  metrics: [
    { value: '4+', label: 'Engines' },
    { value: '100%', label: 'Relational Integrity' },
    { value: '3rd Sem', label: 'AI Track' },
    { value: '24/7', label: 'Local Runtime' },
  ] as FlagshipMetric[],
  tags: ['Python', 'NumPy', 'SQL', 'PL/SQL', 'C++', 'Machine Learning'],
};

export const ARCHITECTURE_TABS: ArchitectureTab[] = [
  {
    id: 'data-layer',
    code: 'L1',
    label: 'L1 Data Layer',
    heading: 'Normalized Relational Storage & PL/SQL Guards',
    summary:
      'Structured Oracle SQL tables enforcing foreign-key constraints, row-level PL/SQL audit triggers, and indexed query plans prior to ML feature extraction.',
    specs: [
      '3NF schema partitioning for entities, logs, and transaction states',
      'PL/SQL triggers automatically validating state mutations before commit',
      'Composite B-Tree indexes tuned for fast analytical joins',
    ],
    snippetTitle: 'schema_guard.sql',
    snippetLines: [
      'CREATE OR REPLACE TRIGGER trg_telemetry_audit',
      'BEFORE INSERT OR UPDATE ON system_events',
      'FOR EACH ROW',
      'BEGIN',
      '  IF :NEW.payload_score < 0 THEN',
      "    RAISE_APPLICATION_ERROR(-20010, 'Invalid vector bound');",
      '  END IF;',
      'END;',
    ],
  },
  {
    id: 'logic-engine',
    code: 'L2',
    label: 'L2 Logic Engine',
    heading: 'Deterministic Algorithmic Processing Core',
    summary:
      'High-predictability state routing and graph/tree traversal modules written across C++ OOP and Python to eliminate redundant computation overhead.',
    specs: [
      'Graph & priority-queue dispatchers verifying dependency DAG ordering',
      'Explicit boundary contracts and clean object-oriented encapsulation',
      'Empirical runtime benchmarking across C++ STL and Python structures',
    ],
    snippetTitle: 'pipeline_dag.cpp',
    snippetLines: [
      'std::vector<int> topoOrder(int nodes, const AdjList& graph) {',
      '  std::vector<int> indegree(nodes, 0), order;',
      '  for (const auto& edges : graph)',
      '    for (int v : edges) ++indegree[v];',
      '  // Deterministic Kahn queue execution',
      '  return order;',
      '}',
    ],
  },
  {
    id: 'ml-models',
    code: 'L3',
    label: 'L3 ML Models',
    heading: 'Vectorized Feature Scaling & Predictive Training',
    summary:
      'NumPy-powered preprocessing pipelines executing z-score normalization, covariance diagnostics, and regression/classification baselines cleanly.',
    specs: [
      'Contiguous NumPy ndarray slicing for zero-loop matrix normalization',
      'Stratified train/validation splits preventing target leakage',
      'Baseline regression & classification evaluators with tracked RMSE/F1',
    ],
    snippetTitle: 'feature_pipe.py',
    snippetLines: [
      'import numpy as np',
      '',
      'def standardize_matrix(X: np.ndarray) -> np.ndarray:',
      '    mean = np.mean(X, axis=0, keepdims=True)',
      '    scale = np.std(X, axis=0, keepdims=True)',
      '    std = np.where(scale == 0, 1.0, scale)',
      '    return (X - mean) / std',
    ],
  },
  {
    id: 'analytics',
    code: 'L4',
    label: 'L4 Analytics',
    heading: 'Diagnostic Telemetry & Evaluation Reporting',
    summary:
      'Consolidated SQL analytical views paired with Python residual diagnostics to audit model health, query latency, and stability.',
    specs: [
      'Window-function SQL aggregations for rolling accuracy & latency metrics',
      'Residual error profiling flagging outlier feature variance',
      'Structured CLI diagnostic reports built for fast local iteration',
    ],
    snippetTitle: 'telemetry_view.sql',
    snippetLines: [
      'SELECT model_tag,',
      '       COUNT(*) AS total_runs,',
      '       ROUND(AVG(rmse_score), 4) AS mean_rmse,',
      '       MAX(exec_ms) AS p100_latency_ms',
      'FROM inference_metrics',
      'GROUP BY model_tag;',
    ],
  },
];

export const SECONDARY_FLAGSHIPS: SecondaryFlagship[] = [
  {
    id: 'vehicle-management',
    eyebrow: 'ORACLE SQL & PL/SQL',
    title: 'Vehicle Management System',
    summary:
      'Relational fleet and service management database built with Oracle SQL & PL/SQL stored procedures, triggers, and normalized schemas.',
    highlights: [
      'Normalized 3NF relational schema linking vehicles, owners & service logs',
      'PL/SQL stored procedures, cursors & automated maintenance triggers',
      'ACID transaction integrity with indexed registration lookup queries',
    ],
    tags: ['Oracle SQL', 'PL/SQL', 'Triggers', '3NF Schema'],
  },
  {
    id: 'ml-prediction-suite',
    eyebrow: 'PYTHON & NUMPY ML',
    title: 'Statistical & ML Prediction Suite',
    summary:
      'Modular Python & NumPy suite implementing vectorized preprocessing, linear/logistic regression, and classification pipelines.',
    highlights: [
      'Vectorized NumPy normalization, encoding & covariance matrices',
      'Regression & classification workflows with gradient descent baselines',
      'Structured error diagnostics across RMSE, MAE & confusion matrices',
    ],
    tags: ['Python', 'NumPy', 'Regression', 'Classification'],
  },
  {
    id: 'dsa-engine',
    eyebrow: 'PYTHON & C++ OOP',
    title: 'Data Structures & Algorithms Engine',
    summary:
      'Object-oriented Python & C++ algorithmic library implementing core data structures alongside empirical complexity benchmarks.',
    highlights: [
      'C++ & Python OOP structures for trees, heaps, graphs & sorting',
      'Side-by-side runtime & memory complexity benchmark suite',
      'Clean, modular interfaces designed for core systems workloads',
    ],
    tags: ['C++', 'Python', 'OOP', 'Benchmarks'],
  },
];

export const MATRIX_FILTERS: MatrixCategory[] = [
  'All Systems',
  'AI & ML',
  'Database & SQL',
  'Python & C++',
];

export const MATRIX_PROJECTS: MatrixProject[] = [
  {
    id: 'm-01',
    code: 'LAB-01',
    category: 'AI & ML',
    title: 'NumPy Matrix & Linear Algebra Kernel',
    description:
      'Vectorized matrix projections, cosine similarity batching, and variance diagnostics built directly in NumPy.',
    stack: ['Python', 'NumPy', 'Linear Algebra'],
  },
  {
    id: 'm-02',
    code: 'LAB-02',
    category: 'Database & SQL',
    title: 'PL/SQL Trigger & Audit Vault',
    description:
      'Oracle PL/SQL server-side trigger suite enforcing validation rules, row audit logs, and exception handling.',
    stack: ['PL/SQL', 'Oracle SQL', 'Triggers'],
  },
  {
    id: 'm-03',
    code: 'LAB-03',
    category: 'Python & C++',
    title: 'C++ Graph & Pathfinding Bench',
    description:
      'Deterministic BFS, DFS, Dijkstra, and union-find implementations benchmarked across graph densities.',
    stack: ['C++', 'OOP', 'Algorithms'],
  },
  {
    id: 'm-04',
    code: 'LAB-04',
    category: 'AI & ML',
    title: 'Academic Outcome Regression Model',
    description:
      'Supervised regression & classification pipeline cleaning student tabular records and ranking feature importance.',
    stack: ['Python', 'ML', 'Regression'],
  },
  {
    id: 'm-05',
    code: 'LAB-05',
    category: 'Database & SQL',
    title: 'Relational Schema & Indexing Suite',
    description:
      'B-tree index comparisons, composite multi-table joins, and SQL analytical window views.',
    stack: ['SQL', 'Indexing', '3NF'],
  },
  {
    id: 'm-06',
    code: 'LAB-06',
    category: 'AI & ML',
    title: 'Tabular Dataset Sanitizer',
    description:
      'Automated preprocessing module handling null imputation, outlier clipping, and NumPy feature scaling.',
    stack: ['Python', 'NumPy', 'Data Prep'],
  },
  {
    id: 'm-07',
    code: 'LAB-07',
    category: 'Python & C++',
    title: 'CLI Log & Telemetry Analyzer',
    description:
      'Lightweight Python parser transforming raw execution traces into concise runtime summaries.',
    stack: ['Python', 'CLI', 'Parsing'],
  },
  {
    id: 'm-08',
    code: 'LAB-08',
    category: 'Python & C++',
    title: 'TECH-STORM Forum Demo Kit',
    description:
      'Interactive coding walkthroughs and AI fundamentals authored for TECH-STORM forum engineering sessions.',
    stack: ['TECH-STORM', 'Python', 'C++'],
  },
];

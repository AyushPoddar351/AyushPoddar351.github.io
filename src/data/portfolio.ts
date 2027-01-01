import type {
  DestinationMeta,
  ExperienceItem,
  FoundationCluster,
  ProjectItem,
  PublicationItem,
  RoboticsDomain,
  RoboticsPhase,
} from '../types/journey';

export const IDENTITY = {
  name: 'Ayush Poddar',
  fullName: 'Ayush Kumar Poddar',
  headline: "HELLO, I'M AYUSH PODDAR",
  tagline: 'Building intelligent systems. Exploring what comes next.',
  statusLine: 'Jr. Associate Engineer (Data Engineering) at Wipro · Bengaluru',
  roles: [
    'Jr. Associate Engineer — Wipro',
    'AI & Data Systems Engineer',
    'Backend & Automation Developer',
    'Specialising Toward Robotics & Embodied AI',
  ],
  philosophy:
    'I enjoy turning ideas into working systems. I want to build intelligent machines and software that can understand, reason, interact, and eventually act in the real world.',
  aboutSummary:
    'AI/ML and Data Engineering professional (B.E. AI & ML, 2026) building scalable systems across agentic AI, Model Context Protocol (MCP) integrations, cloud-native AWS data platforms, and retrieval-augmented applications — while developing next toward robotics and embodied AI.',
  location: 'Bengaluru, India',
  email: 'ayushpoddar351@gmail.com',
  linkedin: 'https://linkedin.com/in/ayushpoddar351',
  github: 'https://github.com/AyushPoddar351',
  roboticsRepo: 'https://github.com/AyushPoddar351/robotics-embodied-ai-journey',
};

export const DESTINATIONS: DestinationMeta[] = [
  {
    id: 'intro',
    index: 0,
    code: '01',
    label: 'Introduction',
    shortLabel: 'Intro',
    subtitle: 'Arrival Core & Philosophy',
    cameraPos: [0, 1.2, 11.5],
    cameraTarget: [0, 0, 0],
    mapPos: { x: 14, y: 50 },
  },
  {
    id: 'foundations',
    index: 1,
    code: '02',
    label: 'Foundations',
    shortLabel: 'Foundations',
    subtitle: 'Degree, Domains & Engineering Mindset',
    cameraPos: [-16, 4.2, 11],
    cameraTarget: [-16, 1.2, -4],
    mapPos: { x: 27, y: 28 },
  },
  {
    id: 'projects',
    index: 2,
    code: '03',
    label: 'Projects Laboratory',
    shortLabel: 'Projects',
    subtitle: 'Six Interactive System Architectures',
    cameraPos: [0, 3.6, -15],
    cameraTarget: [0, 0.4, -27],
    mapPos: { x: 42, y: 66 },
  },
  {
    id: 'experience',
    index: 3,
    code: '04',
    label: 'Professional Experience',
    shortLabel: 'Experience',
    subtitle: 'Full-Time Data Engineering & AI Internships',
    cameraPos: [18, 3.2, -10],
    cameraTarget: [20, 0.5, -22],
    mapPos: { x: 56, y: 28 },
  },
  {
    id: 'research',
    index: 4,
    code: '05',
    label: 'Research Zone',
    shortLabel: 'Research',
    subtitle: 'Publications & Academic Contributions',
    cameraPos: [19, 4.5, 13],
    cameraTarget: [19, 1, 2],
    mapPos: { x: 68, y: 66 },
  },
  {
    id: 'robotics',
    index: 5,
    code: '06',
    label: 'Robotics & Embodied AI',
    shortLabel: 'Future',
    subtitle: 'Next Specialisation & Research Lab',
    cameraPos: [0, 5.2, 34],
    cameraTarget: [0, 0.2, 22],
    mapPos: { x: 80, y: 34 },
  },
  {
    id: 'connect',
    index: 6,
    code: '07',
    label: 'Connect',
    shortLabel: 'Connect',
    subtitle: 'Open Channels & Collaborations',
    cameraPos: [-15, 2.2, 30],
    cameraTarget: [-15, 0.2, 20],
    mapPos: { x: 90, y: 54 },
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Engineering (B.E.) in Artificial Intelligence and Machine Learning',
  institution: 'Dayananda Sagar Academy of Technology and Management, Bengaluru',
  period: 'Graduated: 2026',
  score: 'CGPA: 8.5',
  prior: [
    {
      level: 'Class XII — PCMC (CBSE)',
      school: 'Delhi Public School, Ranchi',
      period: '2022',
      score: '85.8%',
    },
    {
      level: 'Class X — ICSE',
      school: 'St. Thomas School, Ranchi',
      period: '2020',
      score: '94%',
    },
  ],
};

export const FOUNDATION_CLUSTERS: FoundationCluster[] = [
  {
    id: 'agentic-ai',
    title: 'Agentic AI & LLMs',
    category: 'INTELLIGENCE LAYER',
    summary:
      'Building multi-agent workflows, retrieval-augmented generation pipelines, and tool-using AI systems grounded by structured context.',
    items: ['LangChain', 'LangGraph', 'RAG', 'Model Context Protocol (MCP)', 'PyTorch', 'TensorFlow', 'Scikit-Learn'],
    accent: '#22d3ee',
  },
  {
    id: 'backend-apis',
    title: 'Backend & Automation',
    category: 'EXECUTION LAYER',
    summary:
      'Turning AI prototypes into maintainable REST services, asynchronous workflows, and automated developer tooling with Python.',
    items: ['Python', 'FastAPI', 'Flask', 'REST APIs', 'SQLAlchemy', 'Streamlit', 'Docker'],
    accent: '#38bdf8',
  },
  {
    id: 'data-cloud',
    title: 'Cloud & Data Systems',
    category: 'INFRASTRUCTURE LAYER',
    summary:
      'Designing event-driven pipelines, ETL orchestration, and containerized deployments across AWS services.',
    items: [
      'AWS (S3, Glue, Athena, EMR)',
      'Lambda & EventBridge',
      'EKS & ECS Fargate',
      'CloudWatch',
      'Apache Airflow',
      'MLflow',
    ],
    accent: '#14b8a6',
  },
  {
    id: 'memory-vectors',
    title: 'Databases & Vector Search',
    category: 'MEMORY LAYER',
    summary:
      'Combining relational state persistence with dense vector indexes for semantic retrieval and agent memory.',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'ChromaDB', 'Qdrant', 'FAISS', 'AstraDB'],
    accent: '#60a5fa',
  },
  {
    id: 'vision-core',
    title: 'Vision & Foundations',
    category: 'PERCEPTION & CORE',
    summary:
      'Engineering foundation in computer vision, image processing, and core programming — now expanding into C++ and robotics mathematics.',
    items: ['OpenCLIP', 'OpenCV', 'ResNet / VGG19', 'C', 'Java', 'SQL', 'C++', 'Git'],
    accent: '#2dd4bf',
  },
];

export const ENGINEERING_APPROACH = [
  {
    step: '01',
    title: 'Frame the System',
    description:
      'Break ambiguous problems into clear inputs, memory, tools, policies, and failure modes before writing model code.',
  },
  {
    step: '02',
    title: 'Ground Models in Real Tools',
    description:
      'Connect LLMs to vector stores, APIs, databases, and deterministic workflows so reasoning produces verifiable actions.',
  },
  {
    step: '03',
    title: 'Engineer for Reliability',
    description:
      'Containerize services, log structured events, enforce access boundaries, and iterate from real execution outcomes.',
  },
];

export const CERTIFICATIONS = [
  'Agentic AI: From Learner to Builder — IBM SkillsBuild (2025)',
  'Cloud Computing — AWS Educate (2025)',
  'Generative AI with LangChain & HuggingFace — Udemy (2025)',
  'MLOps Bootcamp — Udemy (2025)',
  'Machine Learning in Production — DeepLearning.ai (2024)',
  'Generative AI with Large Language Models — DeepLearning.ai (2024)',
  'MATLAB and Image Processing — MathWorks (2024)',
  'Deep Learning with Generative AI for Computer Vision — E&ICT Academy (2024)',
  'Artificial Intelligence & Robotics — Tech Radiance (2022)',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'shopbuddy',
    title: 'ShopBuddy',
    shortTitle: 'ShopBuddy',
    year: '2025',
    category: 'Agentic RAG · MCP · Cloud',
    tagline: 'Agentic e-commerce assistant with hybrid vector + web retrieval and MCP tool integration.',
    overview:
      'ShopBuddy is an AI-powered e-commerce assistant built with Agentic RAG architecture, Model Context Protocol (MCP) integration, and hybrid search for product recommendations, price comparisons, and customer queries through natural language.',
    problem:
      'Static product search struggles with nuanced shopping intent, outdated catalog listings, and multi-criteria comparisons across specs and pricing.',
    implementation: [
      'Self-routing LangGraph Agentic RAG workflow with document relevance grading and automatic query rewriting.',
      'Hybrid retrieval combining AstraDB vector search with DuckDuckGo live web search fallback.',
      'Model Context Protocol (MCP) tool integration and RAGAS evaluation setup for context precision checks.',
      'Automated Flipkart data scraping pipeline with Selenium and structured JSON logging.',
      'Containerized FastAPI backend supporting multiple LLMs (Gemini, GPT-4o, Groq) with AWS EKS deployment configuration.',
    ],
    technologies: ['Python', 'LangGraph', 'FastAPI', 'MCP', 'AstraDB', 'RAGAS', 'Docker', 'AWS EKS', 'Selenium'],
    githubUrl: 'https://github.com/AyushPoddar351/E-Commerce-Assistant',
    orbitAngle: 0,
    geometryType: 'octahedron',
    diagram: {
      width: 640,
      height: 210,
      nodes: [
        { id: 'q', label: 'User Query', sublabel: 'FastAPI', x: 18, y: 80, tone: 'neutral' },
        { id: 'r', label: 'LangGraph Router', sublabel: 'Agentic RAG + MCP', x: 155, y: 80, tone: 'cyan' },
        { id: 'v', label: 'AstraDB Vector', sublabel: 'Product Index', x: 325, y: 26, tone: 'teal' },
        { id: 'w', label: 'Web Search', sublabel: 'DuckDuckGo Fallback', x: 325, y: 132, tone: 'blue' },
        { id: 'g', label: 'Document Grader', sublabel: 'Rewrite / Filter', x: 482, y: 26, tone: 'cyan' },
        { id: 'o', label: 'LLM Response', sublabel: 'Gemini / GPT-4o / Groq', x: 482, y: 132, tone: 'teal' },
      ],
      edges: [
        { from: 'q', to: 'r' },
        { from: 'r', to: 'v', label: 'product' },
        { from: 'r', to: 'w', label: 'fallback', dashed: true },
        { from: 'v', to: 'g' },
        { from: 'g', to: 'w', label: 'rewrite', dashed: true },
        { from: 'g', to: 'o' },
        { from: 'w', to: 'o' },
      ],
    },
  },
  {
    id: 'semantic-image-search',
    title: 'Semantic Image Search',
    shortTitle: 'Semantic Search',
    year: '2025',
    category: 'Multimodal CV · Vector Search',
    tagline: 'Text-to-image and image-to-image retrieval powered by OpenCLIP embeddings and Qdrant.',
    overview:
      'A multimodal semantic image search engine that maps both natural-language descriptions and reference images into a shared 512-dimensional embedding space for similarity retrieval.',
    problem:
      'Filename and manual tag searches break down when users want to query image collections by visual concepts, scenes, or natural descriptions.',
    implementation: [
      'OpenCLIP (ViT-B-32) with PyTorch generates 512-dimensional embeddings for both text and images.',
      'Qdrant vector database performs cosine similarity search with a batch indexing pipeline.',
      'LangChain + Google Gemini query translation refines natural-language prompts prior to retrieval.',
      'Modular FastAPI + Uvicorn REST backend paired with a Streamlit interactive UI and structlog JSON observability.',
    ],
    technologies: ['Python', 'OpenCLIP', 'PyTorch', 'Qdrant', 'LangChain', 'Gemini', 'FastAPI', 'Streamlit', 'structlog'],
    githubUrl: 'https://github.com/AyushPoddar351/Semantic-Image-Search',
    orbitAngle: Math.PI / 3,
    geometryType: 'icosahedron',
    diagram: {
      width: 640,
      height: 190,
      nodes: [
        { id: 't', label: 'Text Query', sublabel: 'Natural Language', x: 18, y: 26, tone: 'neutral' },
        { id: 'i', label: 'Ref Image', sublabel: 'Visual Upload', x: 18, y: 120, tone: 'neutral' },
        { id: 'llm', label: 'Query Translator', sublabel: 'LangChain + Gemini', x: 170, y: 26, tone: 'blue' },
        { id: 'clip', label: 'OpenCLIP Encoder', sublabel: 'ViT-B-32 · 512-d', x: 325, y: 74, tone: 'cyan' },
        { id: 'qd', label: 'Qdrant Index', sublabel: 'Cosine Similarity', x: 482, y: 74, tone: 'teal' },
      ],
      edges: [
        { from: 't', to: 'llm' },
        { from: 'llm', to: 'clip' },
        { from: 'i', to: 'clip' },
        { from: 'clip', to: 'qd', label: '512-d vector' },
      ],
    },
  },
  {
    id: 'ai-document-portal',
    title: 'AI Document Portal',
    shortTitle: 'Doc Portal',
    year: '2025',
    category: 'Document Intelligence · RAG',
    tagline: 'Multi-format document analysis, comparison, and conversational RAG deployed on AWS ECS Fargate.',
    overview:
      'A document intelligence platform enabling metadata extraction, structured summarization, page-by-page diff comparison, and conversational RAG across PDF, DOCX, and TXT files.',
    problem:
      'Reviewing, comparing, and querying long multi-format documents manually is slow and error-prone across engineering and business workflows.',
    implementation: [
      'Three unified workflows: single-document analysis, side-by-side comparison, and conversational RAG chat.',
      'FAISS vector database with hybrid vector similarity and metadata filtering plus session-based memory.',
      'Multi-LLM routing via Groq and Gemini behind a FastAPI REST backend.',
      'Docker containerization with AWS ECS Fargate deployment and CI/CD pipelines via GitHub Actions.',
    ],
    technologies: ['Python', 'LangChain', 'LangGraph', 'FAISS', 'FastAPI', 'Groq', 'Gemini', 'Docker', 'AWS ECS Fargate'],
    githubUrl: 'https://github.com/AyushPoddar351/AI-Document-Portal',
    orbitAngle: (2 * Math.PI) / 3,
    geometryType: 'box',
    diagram: {
      width: 640,
      height: 190,
      nodes: [
        { id: 'doc', label: 'Documents', sublabel: 'PDF · DOCX · TXT', x: 18, y: 74, tone: 'neutral' },
        { id: 'api', label: 'FastAPI Service', sublabel: 'Analysis / Diff / Chat', x: 170, y: 74, tone: 'cyan' },
        { id: 'faiss', label: 'FAISS Store', sublabel: 'Vector + Metadata', x: 332, y: 26, tone: 'teal' },
        { id: 'mem', label: 'Session Memory', sublabel: 'Multi-Doc Context', x: 332, y: 122, tone: 'blue' },
        { id: 'llm', label: 'Multi-LLM Layer', sublabel: 'Groq / Gemini · ECS', x: 486, y: 74, tone: 'cyan' },
      ],
      edges: [
        { from: 'doc', to: 'api' },
        { from: 'api', to: 'faiss' },
        { from: 'api', to: 'mem' },
        { from: 'faiss', to: 'llm' },
        { from: 'mem', to: 'llm' },
      ],
    },
  },
  {
    id: 'research-report-generator',
    title: 'Research Report Generator',
    shortTitle: 'Report Gen',
    year: '2025',
    category: 'Multi-Agent · LangGraph',
    tagline: 'Dual-graph multi-agent system with human-in-the-loop analyst reviews and PDF/DOCX synthesis.',
    overview:
      'An autonomous multi-agent research assistant that spawns specialized analyst personas, conducts parallel web-based interviews, incorporates human feedback, and exports structured reports.',
    problem:
      'Single-prompt LLM summaries miss multi-perspective depth, lack live web grounding, and offer little human control before drafting.',
    implementation: [
      'Dual LangGraph architecture pairing a main report orchestration graph with parallel interview sub-graphs.',
      'Human-in-the-loop interrupt checkpoint allowing review and adjustment of analyst personas before execution.',
      'Real-time web research via Tavily API and dynamic prompt rendering via Jinja2 templates.',
      'FastAPI backend with SQLAlchemy user auth, bcrypt password hashing, thread-isolated MemorySaver state, and ReportLab PDF/DOCX export.',
    ],
    technologies: ['Python', 'LangGraph', 'FastAPI', 'Tavily API', 'SQLAlchemy', 'Jinja2', 'ReportLab', 'Docker'],
    githubUrl: 'https://github.com/AyushPoddar351/Research-Report-Generator',
    orbitAngle: Math.PI,
    geometryType: 'dodecahedron',
    diagram: {
      width: 640,
      height: 205,
      nodes: [
        { id: 't', label: 'Topic & Auth', sublabel: 'FastAPI + SQLAlchemy', x: 18, y: 78, tone: 'neutral' },
        { id: 'a', label: 'Analyst Personas', sublabel: 'Main LangGraph', x: 165, y: 26, tone: 'cyan' },
        { id: 'h', label: 'Human Review', sublabel: 'MemorySaver Interrupt', x: 165, y: 132, tone: 'amber' },
        { id: 'sub', label: 'Interview Sub-Graph', sublabel: 'Parallel Tavily Search', x: 332, y: 78, tone: 'teal' },
        { id: 'out', label: 'Report Export', sublabel: 'DOCX & ReportLab PDF', x: 486, y: 78, tone: 'blue' },
      ],
      edges: [
        { from: 't', to: 'a' },
        { from: 'a', to: 'h', label: 'pause' },
        { from: 'h', to: 'a', label: 'feedback', dashed: true },
        { from: 'a', to: 'sub' },
        { from: 'sub', to: 'out' },
      ],
    },
  },
  {
    id: 'roborag',
    title: 'RoboRAG',
    shortTitle: 'RoboRAG',
    year: '2026',
    category: 'Robotics · ROS 2 · RAG',
    tagline: 'RAG-powered robot task planning with a continuous experience feedback loop in ROS 2 and Gazebo.',
    overview:
      'RoboRAG bridges retrieval-augmented generation and simulated robotics. Given a natural-language instruction, it retrieves similar past robot experiences from ChromaDB, generates a structured JSON action plan with an Ollama LLM, executes it on a simulated TurtleBot3 Burger in Gazebo via ROS 2, and writes outcomes back into memory.',
    problem:
      'Zero-shot LLM task planners lack grounded memory of prior robot execution successes and failures in a specific environment.',
    implementation: [
      'Persistent ChromaDB knowledge base seeded with task experiences using all-MiniLM-L6-v2 embeddings.',
      'Semantic retrieval feeds the top-2 similar past experiences as context to a local Ollama LLM (Gemma4).',
      'ROS 2 Jazzy (rclpy) executor node parses JSON action plans and publishes TwistStamped commands to /cmd_vel.',
      'Outcome logger records user-confirmed success or failure back into ChromaDB to close the continuous learning loop.',
      'Evaluated against a zero-shot baseline across 10 simulated benchmark tasks.',
    ],
    technologies: ['Python', 'ROS 2 Jazzy', 'Gazebo', 'TurtleBot3', 'ChromaDB', 'Ollama', 'all-MiniLM-L6-v2'],
    githubUrl: 'https://github.com/AyushPoddar351/RoboRAG',
    orbitAngle: (4 * Math.PI) / 3,
    geometryType: 'torus',
    diagram: {
      width: 640,
      height: 215,
      nodes: [
        { id: 'u', label: 'Natural Language', sublabel: 'Task Instruction', x: 18, y: 40, tone: 'neutral' },
        { id: 'db', label: 'ChromaDB Memory', sublabel: 'Top-2 Past Experiences', x: 168, y: 40, tone: 'teal' },
        { id: 'llm', label: 'Ollama LLM', sublabel: 'JSON Action Plan', x: 328, y: 40, tone: 'cyan' },
        { id: 'ros', label: 'ROS 2 Executor', sublabel: '/cmd_vel · Gazebo', x: 486, y: 40, tone: 'blue' },
        { id: 'log', label: 'Outcome Logger', sublabel: 'Write Back to Memory', x: 328, y: 145, tone: 'amber' },
      ],
      edges: [
        { from: 'u', to: 'db' },
        { from: 'db', to: 'llm', label: 'context' },
        { from: 'llm', to: 'ros', label: 'actions' },
        { from: 'ros', to: 'log', label: 'result' },
        { from: 'log', to: 'db', label: 'feedback loop', dashed: true },
      ],
    },
  },
  {
    id: 'nasa-apod-pipeline',
    title: 'NASA APOD Data Pipeline',
    shortTitle: 'NASA APOD',
    year: '2025',
    category: 'Data Engineering · Airflow',
    tagline: 'Containerized Apache Airflow ETL pipeline ingesting daily NASA APOD records into PostgreSQL.',
    overview:
      'An automated ETL pipeline orchestrated with Apache Airflow on Astronomer Runtime that extracts daily Astronomy Picture of the Day data from NASA’s public API, transforms JSON responses, and loads structured records into PostgreSQL.',
    problem:
      'Reliable daily ingestion from external APIs requires schema initialization, retry-based fault tolerance, scheduling, and clean observability.',
    implementation: [
      'Four-stage TaskFlow API DAG: create PostgreSQL table, extract NASA APOD JSON, transform/validate fields, and load records.',
      'Uses XCom for inter-task payload passing and Airflow PostgreSQL Hook for managed database connections.',
      'Containerized with Docker and Astronomer Runtime with 3-retry error handling and DAG integrity testing.',
    ],
    technologies: ['Python', 'Apache Airflow', 'Docker', 'Astronomer', 'PostgreSQL', 'NASA APOD API', 'TaskFlow API'],
    githubUrl: 'https://github.com/AyushPoddar351/AirFlow-ETL-with-Postgres-and-API-',
    orbitAngle: (5 * Math.PI) / 3,
    geometryType: 'cone',
    diagram: {
      width: 640,
      height: 170,
      nodes: [
        { id: 'api', label: 'NASA APOD API', sublabel: 'Daily JSON Fetch', x: 18, y: 62, tone: 'neutral' },
        { id: 'ext', label: 'Extract Task', sublabel: 'Airflow TaskFlow', x: 170, y: 62, tone: 'cyan' },
        { id: 'tr', label: 'Transform & Check', sublabel: 'XCom Payload', x: 326, y: 62, tone: 'blue' },
        { id: 'pg', label: 'PostgreSQL', sublabel: 'Hook · 3-Retry DAG', x: 482, y: 62, tone: 'teal' },
      ],
      edges: [
        { from: 'api', to: 'ext' },
        { from: 'ext', to: 'tr' },
        { from: 'tr', to: 'pg' },
      ],
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'wipro-ft',
    company: 'Wipro Limited',
    role: 'Jr. Associate Engineer (Data Engineering)',
    period: 'August 2026 – Present',
    mode: 'Full-time · Hybrid',
    summary:
      'Continuing to contribute to data engineering and AI initiatives at Wipro, building on my internship work across cloud-native data platforms, agentic AI systems, and enterprise automation.',
    highlights: [
      'Transitioned from Data Engineering Intern to full-time Jr. Associate Engineer following my January–June 2026 internship.',
      'Continue contributing to data engineering and AI initiatives spanning cloud-native data platforms, agentic AI systems, and enterprise automation.',
    ],
    technologies: [
      'Data Engineering',
      'Agentic AI',
      'MCP',
      'AWS',
      'Cloud-Native Pipelines',
      'Enterprise Automation',
      'Python',
    ],
  },
  {
    id: 'wipro-intern',
    company: 'Wipro Limited',
    role: 'Data Engineering Intern',
    period: 'January 2026 – June 2026',
    mode: 'Internship · Hybrid',
    summary:
      'Developed cloud-agnostic Model Context Protocol (MCP) infrastructure, event-driven multi-agent AWS data workflows, and LangGraph metadata governance agents.',
    highlights: [
      'Developed an MCP-based integration platform using FastMCP and FastAPI, implementing a plugin-based architecture with 35 tools across AWS S3, Glue, Athena, CloudWatch, EMR Serverless, and PostgreSQL, integrated with 9 specialized data engineering agents and a three-layer RBAC mechanism.',
      'Contributed to an event-driven multi-agent platform using AWS EventBridge, Lambda, and S3, routing cloud events to specialized agents for schema discovery, data quality assessment, feature drift detection, and data freshness monitoring.',
      'Developed a metadata governance agent using LangGraph with human-in-the-loop workflows supporting Critical Data Element (CDE) registration, ownership assignment, data lineage tracking, and 15-day recertification cycles backed by PostgreSQL.',
    ],
    technologies: [
      'FastMCP / MCP SDK',
      'FastAPI',
      'LangGraph',
      'AWS S3 / Glue / Athena',
      'EMR Serverless',
      'EventBridge & Lambda',
      'CloudWatch',
      'PostgreSQL',
      'RBAC',
    ],
    subsystems: [
      {
        id: 'mcp-core',
        label: 'MCP Server Core',
        badge: '35 Tools · Plugins',
        summary:
          'Cloud-agnostic Model Context Protocol server built with FastMCP and the MCP SDK, decoupling agent reasoning from vendor-specific cloud SDKs.',
        details: [
          'Plugin-based connectors across AWS S3, Glue, Athena, CloudWatch, EMR Serverless, and PostgreSQL.',
          'FastAPI REST interface providing uniform tool discovery and execution for 9 specialized data engineering agents.',
        ],
        accent: 'cyan',
      },
      {
        id: 'rbac-layer',
        label: '3-Layer RBAC Policy',
        badge: 'Access Control',
        summary:
          'Policy enforcement layered around tool execution so autonomous agents operate strictly within governed data access boundaries.',
        details: [
          'Separates agent roles, tool permissions, and target data service constraints.',
          'Standardizes auditable execution across shared enterprise data workflows.',
        ],
        accent: 'blue',
      },
      {
        id: 'event-broadcaster',
        label: 'Event-Driven Broadcaster',
        badge: 'AWS EventBridge',
        summary:
          'Subscriber-based AWS event router connecting cloud storage and pipeline events directly to specialized monitoring agents.',
        details: [
          'Built with EventBridge, Lambda, and S3 event triggers.',
          'Routes live events to schema discovery, data quality, feature drift, and freshness monitoring agents.',
        ],
        accent: 'teal',
      },
      {
        id: 'governance-agent',
        label: 'Governance Agent',
        badge: 'LangGraph · HITL',
        summary:
          'Stateful LangGraph workflow keeping metadata ownership, lineage, and critical data element (CDE) registers continuously reviewed.',
        details: [
          'Human-in-the-loop review checkpoints before publishing governance updates.',
          '15-day cadence-based recertification cycle persisted in PostgreSQL.',
        ],
        accent: 'amber',
      },
    ],
    diagram: {
      title: 'Cloud-Agnostic MCP & Event-Driven Agent Platform',
      width: 660,
      height: 235,
      nodes: [
        { id: 'ev', label: 'AWS Events', sublabel: 'S3 · EventBridge', x: 18, y: 24, tone: 'neutral' },
        { id: 'br', label: 'Lambda Broadcaster', sublabel: 'Subscriber Routing', x: 182, y: 24, tone: 'blue' },
        { id: 'ag', label: 'Monitoring Agents', sublabel: 'Schema · Quality · Drift', x: 358, y: 24, tone: 'teal' },
        { id: 'gov', label: 'Governance Agent', sublabel: 'LangGraph · HITL · CDE', x: 18, y: 132, tone: 'amber' },
        { id: 'mcp', label: 'Cloud-Agnostic MCP', sublabel: '35 Tools · 3-Layer RBAC', x: 358, y: 132, tone: 'cyan' },
        { id: 'aws', label: 'Data Services', sublabel: 'Glue · Athena · EMR · PG', x: 518, y: 78, tone: 'cyan' },
      ],
      edges: [
        { from: 'ev', to: 'br' },
        { from: 'br', to: 'ag' },
        { from: 'ag', to: 'mcp', label: 'FastAPI' },
        { from: 'gov', to: 'mcp', label: 'recertification', dashed: true },
        { from: 'mcp', to: 'aws', label: 'plugins' },
        { from: 'ag', to: 'aws', dashed: true },
      ],
    },
  },
  {
    id: 'personifwy',
    company: 'Personifwy',
    role: 'Artificial Intelligence Intern',
    period: 'June 2023 – August 2023',
    mode: 'Remote',
    summary:
      'Hands-on NLP and computer vision engineering across multi-format document classification and transfer-learned vision models.',
    highlights: [
      'Built a text classification model using TensorFlow Hub and Google News embeddings for sentiment and intent detection across diverse document formats (Word, PDFs, webpages).',
      'Designed ResNet-based pet face recognition and VGG19-based landmark detection systems, fine-tuned on annotated Google datasets with advanced data augmentation.',
    ],
    technologies: [
      'Python',
      'TensorFlow Hub',
      'Google News Embeddings',
      'ResNet',
      'VGG19',
      'NLP',
      'Computer Vision',
      'Data Augmentation',
    ],
    diagram: {
      title: 'NLP & Computer Vision Pipelines',
      width: 660,
      height: 180,
      nodes: [
        { id: 'doc', label: 'Multi-Format Docs', sublabel: 'Word · PDF · Web', x: 20, y: 20, tone: 'neutral' },
        { id: 'emb', label: 'TF Hub Embeddings', sublabel: 'Google News Vectors', x: 230, y: 20, tone: 'cyan' },
        { id: 'cls', label: 'Intent / Sentiment', sublabel: 'Text Classifier', x: 455, y: 20, tone: 'teal' },
        { id: 'img', label: 'Annotated Images', sublabel: 'Augmentation Pipeline', x: 20, y: 108, tone: 'neutral' },
        { id: 'cv', label: 'ResNet & VGG19', sublabel: 'Fine-Tuned Backbones', x: 230, y: 108, tone: 'blue' },
        { id: 'out', label: 'Recognition Output', sublabel: 'Pet Faces · Landmarks', x: 455, y: 108, tone: 'teal' },
      ],
      edges: [
        { from: 'doc', to: 'emb' },
        { from: 'emb', to: 'cls' },
        { from: 'img', to: 'cv' },
        { from: 'cv', to: 'out' },
      ],
    },
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'amise-multi-agent',
    title: 'Orchestrated Multi-Agent Investment System',
    venue: 'AMISE 5.0',
    fullVenue:
      'International Conference on Advanced Multidisciplinary Innovations in Science & Engineering for Industry (AMISE 5.0)',
    year: '2026',
    award: 'Best Paper Presentation Award',
    summary:
      'Proposed a multi-agent system for intelligent investment decision-making, leveraging coordinated AI agents for market analysis, strategy formulation, and risk assessment.',
    topics: ['Multi-Agent Systems', 'Orchestration', 'Decision Systems'],
    githubUrl: 'https://github.com/AyushPoddar351/Orchestrated-Multi-Agent-Investment-System',
  },
  {
    id: 'cvmi-signature',
    title: 'Signature Recognition and Forgery Detection Using Image Processing Techniques',
    venue: 'IEEE CVMI',
    fullVenue:
      '4th IEEE International Conference on Computer Vision and Machine Intelligence (CVMI 2025), NIT Rourkela',
    year: '2025',
    summary:
      'A lightweight, image-processing-based signature verification and forgery detection system combining multiple similarity metrics (SSIM, MSE, histogram comparison, and template matching) with adaptive thresholding to distinguish genuine and forged signatures.',
    topics: ['Computer Vision', 'Image Processing', 'Verification'],
  },
  {
    id: 'cises-distributed-ai',
    title: 'A Survey on Distributed AI Systems: Architectures, Strategies, and Applications',
    venue: 'IEEE CISES',
    fullVenue: 'IEEE International Conference on Intelligent and Secure Engineering Solutions (CISES 2025)',
    year: '2025',
    summary:
      'A comprehensive literature review on distributed AI architectures, strategies, and applications, covering frameworks like Ray, federated learning, and real-world deployments in energy, healthcare, and autonomous systems.',
    topics: ['Distributed AI', 'Federated Learning', 'Autonomous Systems'],
  },
  {
    id: 'iarjset-signature-survey',
    title: 'A Survey of Signature Recognition Systems: Comparative Analysis of Methods and Techniques',
    venue: 'IARJSET',
    fullVenue: 'International Advanced Research Journal in Science, Engineering and Technology (IARJSET 2024)',
    year: '2024',
    summary:
      'A comparative survey of signature recognition systems examining offline and online verification, feature extraction techniques, CNNs, HMMs, and hybrid classification approaches.',
    topics: ['Survey', 'CNNs & HMMs', 'Pattern Recognition'],
  },
];

export const ROBOTICS_PROGRESS = {
  totalWeeks: 28,
  completedWeeks: 3,
  activeWeek: 4,
  activeWeekLabel: 'Week 4 — Calculus for Robotics',
  summary: '3 / 28 weeks completed · Week 4 in progress',
  environment: 'WSL2 · Ubuntu 24.04 · ROS 2 Jazzy · Gazebo',
};

export const ROBOTICS_PHASES: RoboticsPhase[] = [
  {
    phase: 1,
    weeks: 'Weeks 1–6',
    title: 'Robotics Mathematics & C++',
    status: 'in_progress',
    detail:
      'Weeks 1–3 completed and GitHub-reviewed (2D transforms, 3D coordinate chains, kinematics); Week 4 (Calculus for Robotics) currently in progress.',
    topics: ['2D/3D Coordinate Transforms', 'Kinematics', 'Calculus & Probability', 'C++ & PID'],
  },
  {
    phase: 2,
    weeks: 'Weeks 7–12',
    title: 'ROS 2 & Simulation',
    status: 'upcoming',
    detail: 'Robot middleware, simulation worlds, and sensor/actuator loops in ROS 2 Jazzy and Gazebo.',
    topics: ['ROS 2 Jazzy', 'Gazebo', 'RViz2', 'URDF / TF'],
  },
  {
    phase: 3,
    weeks: 'Weeks 13–18',
    title: 'Computer Vision, SLAM & Navigation',
    status: 'upcoming',
    detail: 'Perception pipelines, mapping, localization, and autonomous path planning.',
    topics: ['OpenCV', 'SLAM Toolbox', 'Nav2', 'Sensor Fusion'],
  },
  {
    phase: 4,
    weeks: 'Weeks 19–24',
    title: 'Embodied AI',
    status: 'upcoming',
    detail: 'Connecting perception, language grounding, and agentic reasoning to physical action spaces.',
    topics: ['Embodied Agents', 'Vision-Language-Action', 'PyTorch', 'Policy Grounding'],
  },
  {
    phase: 5,
    weeks: 'Weeks 25–28',
    title: 'Flagship: Autonomous Vision-Language Rover',
    status: 'upcoming',
    detail:
      'Planned simulated mobile robot interpreting natural-language instructions, detecting objects, mapping, and navigating.',
    topics: ['Integration', 'Perception + Language', 'Autonomous Navigation'],
  },
];

export const ROBOTICS_DOMAINS: RoboticsDomain[] = [
  {
    id: 'robotics-math',
    title: 'Robotics & Kinematics',
    status: 'building',
    description: 'Building coordinate transformation, kinematics, and C++ fundamentals week by week.',
  },
  {
    id: 'perception',
    title: 'Computer Vision & Perception',
    status: 'building',
    description: 'Extending prior ResNet, VGG19, OpenCV, and OpenCLIP experience toward real-time robot perception.',
  },
  {
    id: 'simulation',
    title: 'Simulation & Middleware',
    status: 'exploring',
    description: 'Simulation-first workflow using WSL2 Ubuntu 24.04, ROS 2 Jazzy, Gazebo, and RViz2.',
  },
  {
    id: 'intelligent-agents',
    title: 'Intelligent Agents in Physical Loops',
    status: 'building',
    description: 'Bringing LangGraph, MCP, and RAG experience into grounded feedback loops like RoboRAG.',
  },
  {
    id: 'hri',
    title: 'Human-Robot Interaction',
    status: 'target',
    description: 'Designing natural-language interfaces so humans can guide, verify, and collaborate with autonomous systems.',
  },
  {
    id: 'embodied-ai',
    title: 'Embodied AI & VLA',
    status: 'target',
    description: 'Long-term research direction toward machines that understand, reason, and act reliably in the physical world.',
  },
];

export const COLLABORATION_TOPICS = [
  'Engineering Opportunities',
  'AI & Agentic Development',
  'Freelance Collaborations',
  'Research Discussions',
  'Robotics & Intelligent Systems',
];

export const EXTRA_INFO = {
  community:
    'Coordinator of Volunteers at Way For Life NGO — contributed to tree-planting initiatives for environmental sustainability.',
};

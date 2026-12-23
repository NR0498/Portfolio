/**
 * PORTFOLIO CONTENT
 * --------------------------------------------------------------------------
 * Master content synced from ASSETS/Nayan_Portfolio_Profile_Updated.md.
 * Accuracy rule: only verified built/deployed items appear as finished work;
 * planned hardware/learning items are explicitly marked PLANNED / ONGOING.
 */
import jobConnectImg from '../../ASSETS/JobConnect.png';
import sentinelImg from '../../ASSETS/sentinelci.png';
import aquadocImg from '../../ASSETS/aquadoc.png';
import coralSpotterImg from '../../ASSETS/CoralSpotter.png';
import type { PlaceholderScene } from './components/portfolio/ProjectPlaceholder';

export type Accent = 'a-or' | 'a-cy' | 'a-am' | 'a-te';

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  icon: string;
}

export interface LatestPost {
  title: string;
  summary: string;
  date: string;
  readingTime: string;
  url: string;
}

export interface ActivityItem {
  icon: string;
  text: string;
  time: string;
}

export interface WorkbenchItem {
  title: string;
  status: 'ONGOING' | 'PLANNED';
  desc: string;
  accent: Accent;
}

export interface ProjectItem {
  title: string;
  glyph: string;
  cat: string;
  accent: Accent;
  image: string;
  scene?: PlaceholderScene;
  desc: string;
  tech: string[];
  github: string;
  live: string;
}

const icon = (slug: string, color: string) => `https://cdn.simpleicons.org/${slug}/${color}`;

export const portfolio = {
  name: 'NAYAN RAJ',
  shortName: 'NAYAN.RAJ',
  role: 'COMPUTER VISION · PHYSICAL AI · FULL-STACK',
  tagline:
    'I build AI that can see, reason and interact with the real world — and the software systems that make it useful.',
  status: "B.TECH CSE '27 · SRM · SDE INTERN @ SPRITLE SOFTWARE",
  // Drop your photo in ASSETS/ and import it here, e.g. import photo from '../../ASSETS/photo.jpg'
  photo: '' as string,

  about: {
    paragraphs: [
      'I am a 2027 B.Tech Computer Science and Engineering student at SRM Institute of Science and Technology and a Software Development Engineer Intern at Spritle Software in Chennai. My work sits at the intersection of computer vision, Physical AI and practical software engineering — turning images and RGB-D depth data into 3D coordinates, optimizing segmentation models, exploring vision-language-action robotics, and shipping AI beyond notebooks into usable products.',
      'Beyond one niche, I build across offline document intelligence and RAG, LLM agent orchestration, Sentinel-2 satellite analytics, spatio-temporal anomaly detection, distributed data pipelines, DevSecOps automation, full-stack platforms, embedded systems and autonomous surface-vehicle telemetry. I care about the complete engineering loop: inspect the data, build, measure rigorously, debug failure cases and deploy reproducibly.',
      'Outside core software and AI work, I am building a broad hands-on toolkit across robotics simulation, electronics and tangible hardware prototypes — including a planned custom e-reader and an ESP-based butterfly build — alongside music, reading and drawing.',
    ],
    highlights: [
      { icon: '⚙', text: 'SpatialSense: cut 3D localization error from 55.05 cm to 1.44 cm & raised pick-and-place to 96.4% (27/28)' },
      { icon: '◉', text: 'CoralSpotter: 39-class reef segmentation — 33.8% official test mIoU (24.0% val), 80.9% coral recall, 44.2 MB ONNX' },
      { icon: '◇', text: 'AquaDoc: 45 curated lakes + global Sentinel-2 pipeline with a 10-MLP GLORIA ensemble over 5,761 spectra' },
      { icon: '◈', text: 'Spatio-temporal climate anomaly detector: 0.79 F1 vs 0.40 Isolation Forest baseline (p < 0.001)' },
    ],
  },

  workbench: [
    {
      title: 'SO-101 & OpenArm Manipulation',
      status: 'ONGOING',
      desc: 'LeRobot dataset recording, ACT & SmolVLA evaluation, VLM-to-VLA pipelines and sim-to-real RGB-D calibration.',
      accent: 'a-or',
    },
    {
      title: 'Developer & Systems Tooling',
      status: 'ONGOING',
      desc: 'Exploring Claude API / Claude Code / MCP servers, evaluation workflows, MongoDB and resilient distributed queues.',
      accent: 'a-cy',
    },
    {
      title: 'Custom E-Reader Hardware Build',
      status: 'PLANNED',
      desc: 'Exploring e-paper display refresh, compact microcontroller selection, battery management and distraction-free EPUB/PDF reading.',
      accent: 'a-te',
    },
    {
      title: 'ESP Butterfly Electronics Build',
      status: 'PLANNED',
      desc: 'Compact ESP-family physical interaction prototype exploring low-power firmware, actuation and enclosure design.',
      accent: 'a-am',
    },
  ] as WorkbenchItem[],

  // DOMAINS — engineering focus areas and the skills backing each one.
  classes: [
    {
      short: 'COMPUTER VISION', icon: '◉', cls: '3D PERCEPTION', title: 'COMPUTER VISION & PERCEPTION', accent: 'a-cy' as Accent, hex: '80E8FF',
      desc: 'Open-vocabulary RGB-D perception, 39-class semantic segmentation, geometric 3D localization and fast ONNX deployment.',
      skills: ['Grounding DINO', 'SAM', 'Depth Anything V2', 'DeepLabV3 / MobileNetV3', 'RGB-D 3D localization', 'OpenCV', 'ONNX Runtime', 'EasyOCR', 'Sentinel-2 / NDWI'],
      logos: [['opencv', 'OpenCV'], ['pytorch', 'PyTorch'], ['onnx', 'ONNX'], ['python', 'Python']],
    },
    {
      short: 'ROBOTICS', icon: '⚙', cls: 'PHYSICAL AI', title: 'ROBOTICS & PHYSICAL AI', accent: 'a-te' as Accent, hex: '80FFE8',
      desc: 'Language-conditioned manipulation on SO-ARM101 / SO-101 and OpenArm with hand-eye calibration, 5-DOF IK, PyBullet simulation and VLA policies.',
      skills: ['LeRobot', 'Steer-a-Robot', 'SO-ARM101 / SO-101', 'OpenArm', 'ACT & SmolVLA', 'PyBullet', 'Deptrum Aurora930', 'Tsai hand-eye calib', '5-DOF IK', 'ROS 2 / Web Serial'],
      logos: [['python', 'Python'], ['huggingface', 'LeRobot'], ['arduino', 'Arduino'], ['qt', 'PyQt5']],
    },
    {
      short: 'ML / AI', icon: '✦', cls: 'MULTIMODAL AI', title: 'APPLIED ML & MULTIMODAL AI', accent: 'a-or' as Accent, hex: 'FFB366',
      desc: 'Multimodal VLM/VLA workflows, offline RAG systems, self-healing LLM agents and statistically validated ML benchmarks.',
      skills: ['PyTorch', 'Qwen2.5-VL', 'Gemini 2.5 Flash', 'RAG / FAISS + BM25', 'Ollama local LLMs', 'Sentence Transformers', 'scikit-learn', 'Anomaly detection', 'Model evaluation'],
      logos: [['pytorch', 'PyTorch'], ['huggingface', 'Hugging Face'], ['ollama', 'Ollama'], ['scikitlearn', 'scikit-learn']],
    },
    {
      short: 'DATA & GEO', icon: '▤', cls: 'DATA & GEOSPATIAL', title: 'DATA & GEOSPATIAL SYSTEMS', accent: 'a-am' as Accent, hex: 'FFE380',
      desc: 'Multispectral satellite raster pipelines, distributed PySpark processing, time-series drift tracking and spatial databases.',
      skills: ['NumPy & Pandas', 'PySpark', 'rasterio / GDAL', 'Shapely', 'GeoTIFF / UTM', 'Apache Solr', 'PostgreSQL / Neon', 'Streamlit & Plotly', 'Statistical testing'],
      logos: [['pandas', 'Pandas'], ['apachespark', 'PySpark'], ['postgresql', 'PostgreSQL'], ['streamlit', 'Streamlit']],
    },
    {
      short: 'FULL-STACK', icon: '⌘', cls: 'WEB & EMBEDDED', title: 'FULL-STACK, DEVOPS & EMBEDDED', accent: 'a-or' as Accent, hex: 'FFB366',
      desc: 'Production React / Next.js + FastAPI applications, DevSecOps CI/CD pipelines, plus Raspberry Pi Pico, Arduino and GPS/NMEA hardware.',
      skills: ['React & Next.js', 'TypeScript', 'Tailwind CSS', 'FastAPI & Node.js', 'Supabase & Clerk', 'Docker & GH Actions', 'MapLibre GL', 'pytest', 'Raspberry Pi Pico / GPS'],
      logos: [['react', 'React'], ['typescript', 'TypeScript'], ['fastapi', 'FastAPI'], ['docker', 'Docker']],
    },
  ],

  experience: {
    current: {
      when: 'OCT 2026 — PRESENT',
      title: 'SOFTWARE DEVELOPMENT ENGINEER INTERN',
      focus: 'PHYSICAL AI · 3D PERCEPTION · MULTIMODAL ROBOTICS',
      org: 'SPRITLE SOFTWARE · CHENNAI',
      bullets: [
        'Developed modular Python perception workflows integrating Grounding DINO, SAM and Depth Anything V2 for open-vocabulary detection, segmentation and monocular depth estimation.',
        'Built RGB-D pipelines converting detections and depth into spatial measurements and 3D grasp coordinates, with depth benchmarking and output diagnostics.',
        'Contributed to OpenCV hand-eye calibration, coordinate transforms, inverse kinematics and SO-101 manipulation, integrating the Deptrum Aurora930 RGB-D camera.',
        'Evaluated ACT and SmolVLA policies, explored LeRobot / Steer-a-Robot workflows, and recorded teleoperated leader-follower datasets on SO-ARM101 and OpenArm.',
      ],
      tags: ['PYTHON', 'PYTORCH', 'GROUNDING DINO', 'SAM', 'DEPTH ANYTHING V2', 'ACT', 'SMOLVLA', 'LEROBOT', 'SO-101', 'AURORA930', 'PYBULLET'],
    },
    previous: {
      // Add verified NIOT internship dates when confirmed from records.
      when: '',
      title: 'ENGINEERING INTERN',
      focus: 'COMPUTER VISION · OCEAN ELECTRONICS · EMBEDDED SYSTEMS',
      org: 'NIOT — NATIONAL INSTITUTE OF OCEAN TECHNOLOGY · CHENNAI',
      bullets: [
        'Built a 39-category underwater coral-reef semantic segmentation workflow on the Coralscapes dataset (2,075 images across 35 disjoint dive sites).',
        'Improved validation mIoU from 10.3% to 24.0%, reaching 33.8% mIoU, 71.0% pixel accuracy and 80.9% coral recall on the one-time official test evaluation.',
        'Exported a 44.2 MB ONNX model with 100% same-resolution PyTorch label agreement for ~1.1 s CPU inference via FastAPI and browser-side ONNX Runtime Web.',
        'Integrated Quectel GPS modules over serial communication, parsed NMEA telemetry into geographic coordinates and built real-time map visualization for ASV monitoring.',
      ],
      tags: ['PYTHON', 'PYTORCH', 'DEEPLABV3', 'ONNX RUNTIME', 'FASTAPI', 'OPENCV', 'GPS/NMEA', 'QUECTEL', 'SERIAL'],
    },
  },

  projects: [
    {
      title: 'CoralSpotter — Coral Reef Semantic Segmentation',
      glyph: '◉',
      cat: 'FEATURED · VISION',
      accent: 'a-cy',
      image: coralSpotterImg,
      desc: 'Full-stack 39-class underwater reef segmentation platform built on 2,075 Coralscapes images across 35 dive sites. Improved val mIoU from 10.3% to 24.0% (33.8% official test mIoU, 80.9% coral recall), exported a 44.2 MB ONNX model (~1.1 s CPU + browser inference), with a 7-stage visualizer, Clerk auth, Supabase RLS and 67 pytest tests.',
      tech: ['PYTORCH', 'DEEPLABV3', 'ONNX', 'FASTAPI', 'SUPABASE', 'CLERK', 'PYTEST'],
      github: 'https://github.com/NR0498/CoralSpotter',
      live: 'https://coralspotter.vercel.app/#home',
    },
    {
      title: 'AquaDoc — Satellite Water-Quality Observatory',
      glyph: '◇',
      cat: 'FEATURED · GEO AI',
      accent: 'a-te',
      image: aquadocImg,
      desc: 'Transforms live Sentinel-2 L2A imagery into water-quality maps across 45 curated lakes and global coordinates. Aligns 10 spectral bands on a 20 m UTM grid with cloud/shadow/glint masking and a pure-NumPy 10-MLP ensemble trained on 5,761 GLORIA spectra (506 out-of-sample matchups across 107 unseen sites), streaming a 7-stage pipeline to Next.js + MapLibre GL.',
      tech: ['SENTINEL-2', 'RASTERIO', 'GDAL', 'NUMPY', 'FASTAPI', 'NEXT.JS', 'MAPLIBRE'],
      github: 'https://github.com/NR0498/AQUADOCV2',
      live: 'https://aquadoc-ivory.vercel.app/',
    },
    {
      title: 'SpatialSense Studio — Zero-Shot 3D Vision & Robotics',
      glyph: '⚙',
      cat: 'FEATURED · PHYSICAL AI',
      accent: 'a-or',
      image: '',
      scene: 'spatialsense',
      desc: 'Connects natural-language prompts to 3D tabletop perception and multi-robot manipulation using Grounding DINO, Box-Sanity Gate, SAM, aligned RGB-D depth, Tsai hand-eye calibration and 5-DOF IK. Cut 3D error from 55.05 cm to 1.44 cm, raised pick-and-place from 60.7% to 96.4% (27/28), and reached 97.89% grasp accuracy over 1,128 PyBullet samples.',
      tech: ['GROUNDING DINO', 'SAM', 'DEPTH ANYTHING V2', 'QWEN2.5-VL', 'PYBULLET', 'SO-101', 'FASTAPI'],
      github: 'https://github.com/NR0498/SpatialSense',
      live: 'https://spatialsense-studio.vercel.app/',
    },
    {
      title: 'Offline-Doc-POC — Local RAG Document Intelligence',
      glyph: '✦',
      cat: 'AI / RAG',
      accent: 'a-or',
      image: '',
      scene: 'rag',
      desc: 'Local-first document question-answering workflow combining OCR/OpenCV preprocessing, Sentence Transformers embeddings, FAISS + BM25 hybrid retrieval and Ollama local LLMs behind FastAPI with zero cloud dependency.',
      tech: ['PYTHON', 'FASTAPI', 'EASYOCR', 'OPENCV', 'FAISS', 'BM25', 'OLLAMA', 'RAG'],
      github: 'https://github.com/NR0498/offline-doc-poc',
      live: '',
    },
    {
      title: 'AgentPulse — Agentic Distributed Task Orchestration',
      glyph: '⚡',
      cat: 'AI AGENTS',
      accent: 'a-te',
      image: '',
      scene: 'agents',
      desc: 'LLM-powered self-healing orchestrator that classifies distributed-worker failures (timeouts, invalid inputs, resource errors) and selects retry, reassignment or escalation via Celery/Redis workers, SQS-compatible queues and a live decision dashboard.',
      tech: ['PYTHON', 'LLMS', 'AI AGENTS', 'FASTAPI', 'CELERY', 'REDIS', 'SQS', 'LOCALSTACK'],
      github: 'https://github.com/NR0498/AgentPulse',
      live: 'https://agentpulse-blush.vercel.app',
    },
    {
      title: 'Spatio-Temporal Climate Anomaly Detection',
      glyph: '◈',
      cat: 'RESEARCH',
      accent: 'a-am',
      image: '',
      scene: 'anomaly',
      desc: 'Co-developed a hybrid geospatial IoT anomaly detector combining temporal deviation, KNN spatial correlation and rate-of-change over 800K+ readings — reaching 0.79 F1 vs 0.40 for Isolation Forest (ablation studies & t-test, p < 0.001) with a Streamlit monitoring dashboard.',
      tech: ['PYTHON', 'PANDAS', 'SCIKIT-LEARN', 'KNN', 'ISOLATION FOREST', 'LOF', 'STREAMLIT'],
      github: '',
      live: '',
    },
    {
      title: 'SkillDrift — Real-Time Tech Skill Demand Tracker',
      glyph: '▤',
      cat: 'DATA PIPELINE',
      accent: 'a-cy',
      image: '',
      scene: 'skilldrift',
      desc: 'Distributed PySpark pipeline ingesting job postings and tracking per-skill demand drift across time-series snapshots (25+ skills, 100K+ data points), backed by Apache Solr full-text search, LocalStack S3 storage and a FastAPI trend dashboard.',
      tech: ['PYTHON', 'PYSPARK', 'APACHE SOLR', 'AWS S3', 'LOCALSTACK', 'FASTAPI'],
      github: 'https://github.com/NR0498/skilldrift',
      live: 'https://skilldrift.vercel.app',
    },
    {
      title: 'SentinelCI — DevSecOps Automation Pipeline',
      glyph: '▣',
      cat: 'DEVSECOPS',
      accent: 'a-or',
      image: sentinelImg,
      desc: 'Automated CI/CD security pipeline integrating build/test stages, SAST/DAST-style checks, dependency and container scanning (Trivy, pip-audit), threshold-based failure gates, LocalStack S3/SNS archival and a FastAPI + React findings dashboard.',
      tech: ['PYTHON', 'DOCKER', 'GH ACTIONS', 'TRIVY', 'PIP-AUDIT', 'K8S', 'PROMETHEUS', 'GRAFANA'],
      github: 'https://github.com/NR0498/sentinelci',
      live: 'https://sentinelci-dashboard.vercel.app',
    },
    {
      title: 'JobConnect — Full-Stack Jobs & Internship Platform',
      glyph: '◎',
      cat: 'FULL-STACK',
      accent: 'a-cy',
      image: jobConnectImg,
      desc: 'India-focused job and internship discovery platform with secure authentication, PostgreSQL/Drizzle listings, skill-based discovery, relevance scoring and scheduled aggregation from The Muse, Remotive and Jobicy APIs.',
      tech: ['REACT', 'TYPESCRIPT', 'TAILWIND', 'REDUX', 'NODE.JS', 'EXPRESS', 'POSTGRESQL', 'DRIZZLE'],
      github: 'https://github.com/NR0498/jobconnect',
      live: 'https://jobconnect-olive.vercel.app',
    },
    {
      title: 'FLYDEMAND — AI Airline Demand Analysis Dashboard',
      glyph: '↗',
      cat: 'DATA + AI',
      accent: 'a-am',
      image: '',
      scene: 'flight',
      desc: 'Airline demand analytics dashboard combining AviationStack and OpenFlights data with interactive Streamlit/Plotly visuals and GPT-4o-mini insights; API caching cut external API load 40% and improved processing efficiency 35%.',
      tech: ['PYTHON', 'STREAMLIT', 'PLOTLY', 'GPT-4O-MINI', 'PANDAS'],
      github: '',
      live: '',
    },
    {
      title: 'Smart Classroom Occupancy & Environment Control',
      glyph: '⊞',
      cat: 'EMBEDDED · PROTOTYPE',
      accent: 'a-te',
      image: '',
      scene: 'embedded',
      desc: 'Raspberry Pi Pico MicroPython software & Wokwi simulation prototype for automated classroom occupancy sensing and light/HVAC control, verified with 31 passing software checks (hardware deployment pending).',
      tech: ['RASPBERRY PI PICO', 'MICROPYTHON', 'WOKWI', 'EMBEDDED', 'SENSORS'],
      github: '',
      live: '',
    },
    {
      title: 'CubeSat Onboard Computing — SRMSAT Avionics Study',
      glyph: '◎',
      cat: 'DESIGN STUDY',
      accent: 'a-cy',
      image: '',
      scene: 'cubesat',
      desc: 'Avionics architecture and design study evaluating ARM Cortex-M onboard controller options, RTOS task scheduling and telemetry/command interfaces between OBC and attitude-control subsystems.',
      tech: ['ARM CORTEX-M', 'RTOS', 'C/C++', 'CUBESAT AVIONICS', 'EMBEDDED'],
      github: '',
      live: '',
    },
  ] as ProjectItem[],

  // Only verified earned credentials belong here; planned credentials stay out until completed.
  certificates: [] as CertificateItem[],

  // Add a live post / activity updates here when ready; section stays hidden while empty.
  latestPost: null as LatestPost | null,
  activities: [] as ActivityItem[],

  contact: {
    email: 'nayanraj083@gmail.com',
    phone: '+91 93892 71756',
    phoneHref: 'tel:+919389271756',
    location: 'Chennai, India',
    availability: 'Open to opportunities in Computer Vision, Applied AI/ML, Robotics/Perception and Software Engineering.',
    github: 'https://github.com/NR0498',
    // Add your verified LinkedIn profile URL when ready; button stays hidden while empty.
    linkedin: '',
  },
};

export const logoRows = {
  ai: [
    ['python', 'PYTHON'], ['pytorch', 'PYTORCH'], ['huggingface', 'HUGGING FACE'], ['opencv', 'OPENCV'], ['onnx', 'ONNX'],
    ['scikitlearn', 'SCIKIT-LEARN'], ['pandas', 'PANDAS'], ['numpy', 'NUMPY'], ['ollama', 'OLLAMA'], ['fastapi', 'FASTAPI'],
    ['apachespark', 'PYSPARK'], ['streamlit', 'STREAMLIT'], ['arduino', 'ARDUINO'], ['raspberrypi', 'PI PICO'],
  ].map(([slug, name]) => ({ src: icon(slug, 'FFB366'), name })),
  web: [
    ['react', 'REACT'], ['nextdotjs', 'NEXT.JS'], ['typescript', 'TYPESCRIPT'], ['nodedotjs', 'NODE.JS'], ['tailwindcss', 'TAILWIND'],
    ['postgresql', 'POSTGRESQL'], ['supabase', 'SUPABASE'], ['redis', 'REDIS'], ['celery', 'CELERY'], ['docker', 'DOCKER'],
    ['kubernetes', 'KUBERNETES'], ['githubactions', 'GH ACTIONS'], ['prometheus', 'PROMETHEUS'], ['vercel', 'VERCEL'],
  ].map(([slug, name]) => ({ src: icon(slug, '80E8FF'), name })),
};

export const classLogo = (slug: string, hex: string) => icon(slug, hex);

// NAVIGATION — ids must match section ids in App.tsx.
export const navigationItems = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'contact', label: 'CONTACT' },
];

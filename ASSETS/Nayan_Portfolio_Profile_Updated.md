# Nayan Raj — Portfolio Content & Project Inventory

> **Purpose:** Master content source for my personal portfolio website, project cards, About section, experience, skills, certifications, highlights and current side activities.  
> **Last updated:** 24 December 2026  
> **Accuracy rule:** Items marked **Completed / Built** are work I have described as implemented. Items marked **Exploring** are experiments or ongoing learning. Items marked **Planned** must never be presented as finished projects or earned credentials.

---

## 1. Identity

- **Name:** Nayan Raj
- **Professional headline:** Computer Vision & Applied AI Engineer | Physical AI, Multimodal Systems and Full-Stack Engineering
- **Education:** B.Tech, Computer Science and Engineering, SRM Institute of Science and Technology
- **Graduation:** Expected May 2027
- **Current role:** Software Development Engineer Intern — Physical AI, 3D Perception & Multimodal Robotics, Spritle Software, Chennai
- **GitHub:** https://github.com/NR0498
- **Portfolio:** https://vercel.com/nayanraj083-2851s-projects/nayanraj
- **Email:** nayanraj083@gmail.com
- **Phone:** +91 9389271756
- **LinkedIn:** Add the correct LinkedIn profile URL before publishing. The previous source accidentally repeated the GitHub URL here.
- **Profile photo:** Add a selected image under `ASSETS/` and replace this note with its filename.

## 2. Short introduction

I'm a 2027 Computer Science student and hands-on software/AI engineer who enjoys turning ambitious ideas into working systems. I build across computer vision, applied machine learning, multimodal AI, robotics, distributed systems, developer infrastructure and full-stack products — from training and evaluating models to wiring sensors, building APIs and deploying interactive applications.

## 3. About me

I'm a B.Tech Computer Science and Engineering student at SRM Institute of Science and Technology (2027), currently working as a Software Development Engineer Intern at Spritle Software in Chennai. My work sits at the intersection of **computer vision, Physical AI and practical software engineering**. I've built perception pipelines that turn images and depth data into 3D coordinates, trained and optimized segmentation and prediction models, explored vision-language-action systems for robotic manipulation, and developed applications that take AI models beyond a notebook and into usable products.

My interests stretch well beyond one AI niche. I've worked on offline document intelligence and RAG, LLM-powered agent orchestration, geospatial and satellite analytics, anomaly detection over large sensor datasets, distributed data pipelines, DevSecOps automation, full-stack platforms, embedded systems and autonomous surface-vehicle telemetry. I like the complete engineering loop: understand the problem, inspect the data, build the model or system, measure whether it works, investigate failure cases, and make the result reproducible and deployable. Python, Linux, APIs, model evaluation, debugging and system integration are recurring parts of how I work.

Outside the immediate project list, I'm deliberately building a broad engineering toolkit: robotics and simulation, embedded/IoT hardware, databases, cloud deployment, developer tools and electronics. I'm also interested in making small, tangible devices — including a custom e-reader and an ESP-based butterfly project — alongside continuing to learn music, read, draw and explore ideas across disciplines. The common thread is curiosity backed by building: I would rather prototype, test and improve something than leave it as an idea.

### Short bio alternatives

**One-line:** Computer Science student building practical systems across computer vision, multimodal AI, robotics, distributed software and embedded hardware.

**Portfolio hero:** I build AI that can see, reason and interact with the real world — and the software systems that make it useful.

**More playful:** Part computer-vision engineer, part robotics tinkerer, part systems builder. I like ambitious ideas, measurable results and projects that escape the notebook.

## 4. Current status and availability

- B.Tech CSE student at SRM Institute of Science and Technology, expected to graduate in May 2027.
- Software Development Engineer Intern at Spritle Software, Chennai; started October 2026.
- Current technical focus: computer vision, 3D perception, multimodal AI, VLM/VLA systems, robotic manipulation, model evaluation and deployment.
- Interested in opportunities across Computer Vision, Applied AI/ML, Robotics/Perception, Software Engineering and AI application development.
- **Availability wording:** Confirm internship/full-time availability and notice period before publishing.

---

# 5. Professional experience

## Spritle Software — Software Development Engineer Intern
**Physical AI, 3D Perception, Computer Vision & Multimodal Robotics**  
Chennai, India | October 2026 – Present

Work across practical AI perception, model evaluation, robotics integration and multimodal learning:

- Developed modular Python perception workflows integrating **Grounding DINO**, **Segment Anything Model (SAM)** and **Depth Anything V2** for open-vocabulary object detection, segmentation and monocular depth estimation.
- Built RGB-D processing workflows that transform visual detections and depth information into spatial measurements and 3D grasp coordinates; worked on depth benchmarking, diagnostics and model-output validation.
- Contributed to robotic vision integration involving **OpenCV hand-eye calibration**, coordinate transformations, inverse kinematics and SO-101 manipulation.
- Evaluated vision-language-action approaches including **ACT and SmolVLA**, and explored Hugging Face **Steer-a-Robot** / LeRobot workflows for instruction-conditioned manipulation.
- Generated teleoperated demonstrations for multiple manipulation tasks using **SO-ARM101 / SO-101** and **OpenArm**; worked on leader-follower workflows, dataset recording, validation and imitation-learning preparation.
- Integrated the **Deptrum Aurora930 RGB-D camera** into perception/data-collection workflows, including synchronized RGB and depth streams.

### SpatialSense engineering results developed alongside this work

Use these as project results and cross-reference them with SpatialSense; do not imply every platform feature was a production deliverable for Spritle.

- Reduced tabletop 3D localization error from **55.05 cm to 1.44 cm** using a pipeline combining detection, segmentation, aligned RGB-D depth, hand-eye calibration and 5-DOF inverse kinematics.
- Improved paired four-shape pick-and-place success from **60.7% (17/28) to 96.4% (27/28)**.
- Generated **1,128 PyBullet simulation samples** and trained multi-task PyTorch models, reaching **97.89% held-out grasp prediction accuracy** and reducing held-out monocular depth error by **64.8%**.
- Built VLM-enabled vision workflows using **Qwen2.5-VL** and **Gemini 2.5 Flash**, plus a four-robot simulator and safety-gated hardware console.

**Technologies:** Python, PyTorch, Grounding DINO, SAM, Depth Anything V2, OpenCV, NumPy, Qwen2.5-VL, Gemini 2.5 Flash, ACT, SmolVLA, LeRobot, Steer-a-Robot, SO-ARM101/SO-101, OpenArm, Deptrum Aurora930 RGB-D SDK, PyBullet, FastAPI, REST APIs, SQLite, Supabase, Vercel.

## National Institute of Ocean Technology (NIOT) — Engineering Intern
**Computer Vision, Ocean Electronics & Embedded Systems**  
Chennai, India | Add exact dates from original resume/records

### Underwater image analysis and coral-reef segmentation

- Worked on applied computer vision for underwater reef imagery, developing a **39-category semantic segmentation** workflow using the Coralscapes dataset: **2,075 images across 35 disjoint dive sites**.
- Improved validation mIoU from **10.3% to 24.0%**; the one-time official test evaluation reached **33.8% mIoU**, **71.0% pixel accuracy** and **80.9% coral recall**.
- Exported a **44.2 MB ONNX model** with **100% same-resolution label agreement** against PyTorch, enabling approximately **1.1-second CPU inference** through FastAPI and browser-side inference through ONNX Runtime Web.

### Autonomous Surface Vehicle (ASV) mission-control and telemetry

- Integrated Quectel GPS modules over serial communication, parsed NMEA messages and converted telemetry into geographic coordinates.
- Worked on real-time location tracking and map-based visualization for autonomous surface-vehicle monitoring.

**Technologies:** Python, PyTorch, Torchvision, DeepLabV3-MobileNetV3, ONNX Runtime, FastAPI, OpenCV, JavaScript, HTML/CSS, Canvas, Chart.js, SQLite, Supabase/PostgreSQL, Vercel, pytest, GPS, NMEA, serial communication, Quectel modules.

---

# 6. Featured projects

Use these three as the primary visual project cards on the portfolio. Keep project descriptions concise on the homepage and provide the full technical breakdown on each project page.

## 6.1 CoralSpotter — Full-Stack Coral Reef Semantic Segmentation Platform

**Status:** Built and deployed  
**GitHub:** https://github.com/NR0498/CoralSpotter  
**Live demo:** https://coralspotter.vercel.app/#home

CoralSpotter turns underwater survey photographs into pixel-level reef annotations. Its 39-class segmentation model identifies coral, algae, sand, fish and other reef categories, then exposes the model's inference process through an interactive web experience.

**Highlights**
- Rebuilt a 39-class segmentation pipeline on **2,075 Coralscapes images across 35 disjoint dive sites**, adding dataset integrity/leakage audits, verified shuffling, resumable atomic checkpoints, polynomial learning-rate scheduling, inverse-square-root class weighting and flip test-time augmentation.
- Improved validation mIoU from **10.3% to 24.0%**; one-time official test evaluation: **33.8% mIoU**, **71.0% pixel accuracy**, **80.9% coral recall**, with all 39 classes detected.
- Exported a **44.2 MB ONNX** model with **100% same-resolution label agreement** with PyTorch; approximately **1.1-second CPU inference** through FastAPI and browser-side inference through ONNX Runtime Web.
- Built a seven-stage inference visualizer, model-comparison dashboard and human-in-the-loop dataset workflow with duplicate detection, mask correction and reviewer-gated export.
- Added Clerk authentication, Supabase Postgres Row-Level Security/private storage and **67 automated tests across 19 pytest suites**.

**Technologies:** Python, PyTorch, Torchvision, DeepLabV3-MobileNetV3, ONNX Runtime (Python/Web), FastAPI, JavaScript, HTML, CSS, Canvas, Chart.js, SQLite, Supabase, PostgreSQL, Clerk, Vercel, pytest.

**Interview note:** Be transparent that the official test evaluation was a one-time evaluation and included the dataset's known single duplicate pair. Keep validation and test metrics clearly separated.

## 6.2 AquaDoc — Satellite Water-Quality Observatory

**Status:** Built and deployed  
**GitHub:** https://github.com/NR0498/AQUADOCV2  
**Live demo:** https://aquadoc-ivory.vercel.app/

AquaDoc transforms Sentinel-2 satellite imagery into interactive water-quality observations. It combines multispectral raster processing, geospatial masking and machine-learning models to estimate water-quality indicators for lakes and arbitrary global coordinates.

**Highlights**
- Supports **45 curated lakes** — 35 in India and 10 global — plus arbitrary global coordinates through a seven-stage streaming pipeline.
- Fetches live Sentinel-2 L2A Cloud Optimized GeoTIFFs and OpenStreetMap outlines; aligns ten spectral bands plus scene-classification data on a shared **20 m UTM grid**.
- Implements cloud, solar-projected shadow, shoreline (up to 100 m buffer), glint and scum masking, with ten interactive map layers.
- Trained a NumPy-only **10-MLP ensemble** on **5,761 GLORIA in-situ spectra**, 745 spatial groups and 44 datasets; evaluated **506 out-of-sample matchups across 107 unseen sites**.
- Reduced median symmetric error (MdSA) for chlorophyll-a from **93.6% to 77.7%**, TSS from **102.7% to 76.5%**, and turbidity from **67.2% to 58.0%**; achieved **43.2% MdSA** for Secchi depth.
- Built nine FastAPI endpoints with Pydantic validation, 24-hour caching, rate limiting and SQLite/Neon PostgreSQL persistence. Used pure-NumPy inference and addressed a GDAL Linux serverless compatibility issue.

**Technologies:** Python 3.12, NumPy, rasterio, GDAL, Shapely, scikit-learn, FastAPI, PostgreSQL, Neon, SQLite, Next.js 16, React 19, TypeScript, Tailwind CSS 4, MapLibre GL, Vercel.

## 6.3 SpatialSense Studio — Zero-Shot 3D Vision, VLM & Multi-Robot Manipulation Platform

**Status:** Built; interactive platform and hardware workflows developed  
**GitHub:** https://github.com/NR0498/SpatialSense  
**Live demo:** https://spatialsense-studio.vercel.app/

SpatialSense connects natural-language object understanding to 3D tabletop perception and robotic manipulation. It combines open-vocabulary detection, segmentation, RGB-D geometry, calibration and inverse kinematics, with simulation and multi-robot tooling.

**Highlights**
- Engineered a language-to-3D perception and manipulation pipeline using Grounding DINO, a geometric Box-Sanity Gate, SAM, aligned RGB-D metric depth, OpenCV Tsai hand-eye calibration and compound-jaw 5-DOF inverse kinematics.
- Reduced 3D localization error from **55.05 cm to 1.44 cm** and improved paired four-shape pick-and-place success from **60.7% (17/28) to 96.4% (27/28)**.
- Generated **1,128 PyBullet** reachability, clutter-occlusion and sensor-noise samples; trained GraspReachabilityNet and DepthCalibrationNet v2, reaching **97.89% held-out grasp prediction accuracy** and reducing monocular depth error by **64.8%**.
- Built a full-stack robotics studio with a five-stage Vision Studio, optional Qwen2.5-VL/Gemini 2.5 Flash VLM inference, a four-robot 3D tabletop simulator and a safety-gated hardware console.
- Hardware validation included Deptrum Aurora930 Pro RGB-D, AprilTag PnP residual of **0.169 px**, **5,358 zero-fault 60 Hz SO-101 bus telemetry reads** with **1.21 ms mean latency**, and eight SHA-256 hardware safety gates.

**Technologies:** Python, PyTorch, Grounding DINO, SAM, Depth Anything V2, OpenCV, NumPy, Qwen2.5-VL, Gemini 2.5 Flash, PyBullet, LeRobot, SO-101, Deptrum Aurora930, FastAPI, Node.js, REST, SQLite, Supabase, HTML Canvas, JavaScript, CSS, Vercel, ROS 2/rosbridge, URScript, Web Serial API.

---

# 7. Additional projects

These projects broaden the portfolio beyond the three featured projects. Show selected ones in a secondary project grid or archive. Verify repository status and links before publishing.

## 7.1 Offline-Doc-POC — Offline AI Document Intelligence / Local RAG

**GitHub:** https://github.com/NR0498/offline-doc-poc  
**Status:** Project described as built; verify current repository implementation before publishing exact performance claims.

Built a local-first document question-answering workflow that combines OCR and image preprocessing, text extraction, semantic embeddings and hybrid retrieval, then uses a locally hosted LLM to answer questions without requiring cloud inference.

**Reported results in existing portfolio draft:** OCR/text extraction improved from approximately 40% to 75%; irrelevant responses reduced by approximately 30%; inference latency below 1.5 seconds. Revalidate these numbers against current benchmark scripts before publishing.

**Technologies recorded:** Python, FastAPI, EasyOCR, OpenCV, NumPy, Sentence Transformers, FAISS, BM25, Ollama, RAG.

## 7.2 AgentPulse — Agentic Distributed Task Orchestration

**GitHub:** https://github.com/NR0498/AgentPulse  
**Live demo:** https://agentpulse-blush.vercel.app  
**Status:** Project described as built; verify current deployed functionality and repository before publishing.

An LLM-powered distributed task orchestration system designed to classify worker failures — such as timeouts, invalid inputs and resource errors — and select recovery actions such as retry, reassignment or escalation. Includes worker orchestration, decision queues, APIs and a dashboard for agent decisions/confidence.

**Technologies recorded:** Python, LLMs, AI agents, FastAPI, Celery, Redis, SQS-compatible queues, LocalStack, REST APIs. Confirm exact provider/model and implementation details from the repository.

## 7.3 Spatio-Temporal Climate Anomaly Detection

**Status:** Research project; paper described as accepted in the original portfolio source. Confirm paper title, venue and publication link before displaying the acceptance claim.

Co-developed a geospatial IoT anomaly detector over **800K+ sensor readings**, combining temporal deviation, KNN-based spatial correlation and rate-of-change signals. Benchmarked against Isolation Forest, LOF and One-Class SVM; reported **0.79 F1** versus **0.40** for an Isolation Forest baseline. Used ablation/sensitivity studies and a two-sample t-test (**p < 0.001**) with an interactive monitoring dashboard.

**Technologies:** Python, NumPy, Pandas, scikit-learn, KNN, Isolation Forest, LOF, One-Class SVM, Streamlit, statistical testing, IoT data.

## 7.4 SkillDrift — Real-Time Tech Skill Demand Tracker

**GitHub:** https://github.com/NR0498/skilldrift  
**Live demo:** https://skilldrift.vercel.app  
**Status:** Built; verify live service availability.

A distributed data pipeline that ingests job postings and tracks changes in technology-skill demand over time. The original project description reports **25+ skills** and **100K+ data points**, PySpark processing, Apache Solr full-text search and S3-compatible storage through LocalStack.

**Technologies:** Python, PySpark, Apache Solr, AWS S3-compatible storage, LocalStack, FastAPI, time-series analysis.

## 7.5 SentinelCI — DevSecOps Automation Pipeline

**GitHub:** https://github.com/NR0498/sentinelci  
**Live demo:** https://sentinelci-dashboard.vercel.app  
**Status:** Built; verify current deployment and feature availability.

An automated CI/CD security workflow integrating build/test stages, static and dynamic security checks, dependency scanning and container scanning. Includes threshold-based build failure logic, report archival/notifications through AWS-style LocalStack services and a dashboard for build history and findings.

**Technologies:** Python, Bash, Docker, GitHub Actions, FastAPI, React, Trivy, pip-audit, S3/SNS-compatible LocalStack, Kubernetes/Minikube, Prometheus, Grafana.

## 7.6 JobConnect — Full-Stack Jobs & Internship Platform

**GitHub:** https://github.com/NR0498/jobconnect  
**Live demo:** https://jobconnect-olive.vercel.app  
**Status:** Project described as built; verify current deployment.

An India-focused job and internship discovery platform with authentication, database-backed opportunities, filters, skill-based discovery and relevance scoring. The original project description includes aggregation from The Muse, Remotive and Jobicy.

**Technologies:** React, TypeScript, Tailwind CSS, Vite, Redux, Node.js, Express.js, PostgreSQL, Drizzle ORM, CI/CD, serverless database.

## 7.7 FLYDEMAND — AI-Powered Airline Demand Analysis Dashboard

**Status:** Project described as built; repository/demo link not supplied in source.

An airline-demand analytics dashboard combining aviation data with interactive visualizations and LLM-assisted insights. The original project description reports API caching that reduced API load by **40%** and improved processing efficiency by **35%**.

**Technologies:** Python, Streamlit, Plotly, GPT-4o-mini, AviationStack API, OpenFlights API, Pandas, caching and optimization.

## 7.8 Autonomous Surface Vehicle Mission-Control System

**Status:** NIOT internship work; keep under NIOT experience rather than duplicating as a featured project unless a separate portfolio case study is useful.

A mission-control and telemetry workflow for an Autonomous Surface Vehicle, involving GPS/NMEA parsing, geographic coordinate conversion, real-time location tracking and map visualization. The earlier project inventory also mentions PyQt5, waypoint control, sensor visualization, mission logging, Arduino/LoRa and post-mission analytics; confirm which of these were personally implemented before publishing.

**Technologies recorded across the project notes:** Python, PyQt5, GPS/NMEA, serial communication, Quectel GPS, Arduino, LoRa, JavaScript, Leaflet, HTML, Bash.

## 7.9 Waste Detection in Water Bodies Using Satellite Images

**Status:** Earlier academic/project work; verify the exact implementation and dataset before presenting as a completed detection model.

Explored satellite-image preprocessing and feature extraction for identifying potential waste/pollution clusters in water bodies, including NDWI-based analysis and classification approaches.

**Technologies:** Python, OpenCV, Google Earth Engine, NDWI, image processing, classification.

## 7.10 CubeSat Onboard Computing — SRMSAT Avionics Design Study

**Status:** Design/architecture study, not a claimed flight-qualified implementation.

Studied CubeSat onboard-computing architecture, including ARM Cortex-M controller options, RTOS scheduling and interfaces between the onboard computer, telemetry/command and attitude-control subsystems.

**Technologies:** ARM Cortex-M, RTOS, embedded systems, C/C++, CubeSat avionics, telemetry/command interfaces.

## 7.11 Smart Classroom Occupancy & Environment Control System

**Status:** Software/design prototype completed; physical hardware testing was still pending in the earlier project record.

Designed a Raspberry Pi Pico-based classroom occupancy and environment-control concept. Work included MicroPython code, wiring and system flowcharts, a project report and Wokwi simulation assets. The previous record noted 31 passing software checks; do not claim physical deployment unless subsequently completed.

**Technologies:** Raspberry Pi Pico, MicroPython, Wokwi, embedded systems, sensors, automation.

---

# 8. Current side activities and build queue

These are personal build plans and active learning directions. Display them in a section such as **Workbench**, **Currently Exploring** or **Next Builds**, not as completed projects.

## 8.1 Custom E-reader — Planned hardware build

Design and build a personal e-reader, exploring the intersection of embedded development, display technology and reading-focused product design.

Potential portfolio angles:
- E-paper display integration and refresh behavior.
- Microcontroller or single-board-computer selection.
- EPUB/PDF/document rendering and library management.
- Physical controls, battery life and power management.
- A minimal, distraction-free reading interface.

**Status:** Planned. Components, architecture and implementation are not yet confirmed.

## 8.2 ESP Butterfly — Planned embedded/electronics build

A small ESP-based butterfly project exploring embedded electronics and physical interaction.

Potential portfolio angles:
- ESP-family microcontroller and sensor/actuator integration.
- Compact enclosure and low-power design.
- Wireless interaction or telemetry, if included in the eventual design.
- Prototyping, circuit design and firmware.

**Status:** Planned. Do not invent the exact ESP board, sensors, movement mechanism or feature set until selected.

## 8.3 Robotics and Physical AI experiments — Ongoing

Continue experimenting with:
- SO-ARM101/SO-101 and OpenArm manipulation.
- LeRobot dataset recording and imitation learning.
- ACT and SmolVLA evaluation.
- VLM-to-VLA pipelines and language-conditioned manipulation.
- RGB-D perception, calibration, 3D localization and simulation-to-real validation.

## 8.4 Developer and systems learning — Ongoing

- Claude/Anthropic developer tooling, Claude API, Claude Code, MCP servers and evaluation workflows.
- Database engineering and MongoDB.
- Distributed systems, queues, observability and resilient services.
- Model deployment, inference optimization and reproducible ML evaluation.

## 8.5 Creative interests

Reading, drawing, music and learning electric guitar from fundamentals. Interested in exploring ideas across disciplines and building a broad, practical engineering skill set.

---

# 9. Skills inventory

Use these as a master skills pool. The portfolio should visually prioritize the skills most relevant to each project rather than displaying every keyword at equal weight.

## Programming and systems
- Python, C++, SQL, JavaScript, TypeScript
- Linux, Bash, Git, GitHub
- Data structures, debugging, API integration

## Computer vision and image processing
- OpenCV
- Grounding DINO
- Segment Anything Model (SAM)
- Depth Anything V2
- DeepLabV3 / MobileNetV3
- Semantic segmentation, object detection
- RGB-D processing, depth estimation
- Image preprocessing, geometric vision
- 3D localization and coordinate transformations
- ONNX and ONNX Runtime

## Machine learning and data science
- PyTorch, Torchvision, scikit-learn, NumPy, Pandas
- CNNs, MLPs, model training and evaluation
- Feature engineering, class weighting, augmentation
- Benchmarking, ablation studies, statistical testing
- Anomaly detection, time-series analysis
- Model export and inference optimization

## Multimodal and generative AI
- LLM, VLM and VLA integration
- Qwen2.5-VL, Gemini 2.5 Flash
- ACT, SmolVLA
- RAG, embeddings, semantic retrieval, hybrid search
- Prompt engineering and agent workflows
- Ollama, Sentence Transformers, FAISS, BM25
- Claude/Anthropic tooling — learning/exploration; distinguish from production experience

## Robotics and simulation
- LeRobot, Steer-a-Robot
- SO-ARM101 / SO-101, OpenArm
- PyBullet
- Deptrum Aurora930 RGB-D
- Hand-eye calibration, Tsai calibration
- Inverse kinematics and grasp reachability
- Teleoperation, demonstration collection, imitation learning
- ROS 2 / rosbridge, URScript, Web Serial API where applicable

## Data engineering and geospatial
- PySpark
- Apache Solr
- rasterio, GDAL, Shapely
- Sentinel-2, GeoTIFF, UTM grids
- Multispectral and spectral analysis
- PostgreSQL, Neon, SQLite, Supabase

## Backend, frontend and deployment
- FastAPI, REST APIs, Node.js
- React, Next.js, TypeScript, Tailwind CSS
- Streamlit, PyQt5
- Vercel, LocalStack, AWS-compatible S3/SQS/SNS workflows
- Docker, GitHub Actions
- pytest, Prometheus, Grafana
- Clerk authentication and Supabase Row-Level Security

## Embedded and hardware
- Raspberry Pi Pico, MicroPython
- Arduino, LoRa
- GPS/NMEA and serial communication
- ESP-family projects — planned exploration
- ARM Cortex-M and RTOS architecture study

---

# 10. Certifications and learning credentials

**Important:** The previous source file did not contain a populated, verifiable list of earned certificates. Prior conversations discussed several credentials, but did not establish that they had been completed. Do not display planned credentials in a section titled "Certifications" as if earned.

## Planned / targeted credentials

| Credential | Status | Notes |
|---|---|---|
| GitHub Foundations (GH-900) | Planned / completion unconfirmed | Previously discussed as a target credential. |
| OpenCV Academy credential 1 | Exact title and status to verify | Preserve the exact title from the existing certificate. |
| OpenCV Academy credential 2 | Exact title and status to verify | Preserve the exact title from the existing certificate. |
| MongoDB Associate Developer | Planned | Targeting database and application-development skills; exam completion not confirmed. |
| Anthropic / Claude developer learning | Planned / exploring | Focus areas discussed: Claude Platform 101, Building with the Claude API, Claude Code 101, Build an MCP Server and Introduction to Evals. |
| Anthropic Developer Toolkit Professional Certificate | Planned / verify availability | Do not list as earned unless completed and credential can be verified. |
| Claude Certified Developer — Foundations | Investigate availability/eligibility | Do not claim certification until official availability and completion are confirmed. |

Other credentials previously explored as possible learning targets include Oracle AI Foundations, Oracle Agentic AI Foundations, Databricks GenAI Fundamentals, IBM RAG-related learning, OCI Foundations, Kaggle ML/Deep Learning/Computer Vision and NVIDIA learning credentials. These are **not confirmed as earned**.

### Publishing rule

Maintain two separate website lists:
1. **Certifications** — only credentials actually earned, with issuer, date and verification link.
2. **Currently learning / planned** — courses and exams being pursued, clearly marked as in progress or planned.

Before publishing, obtain the actual certificates or credential URLs for both OpenCV Academy items and any other completed credentials.

---

# 11. Portfolio highlights / homepage metrics

These are good candidates for compact metric cards. Always retain the metric's context.

- **39 classes** — CoralSpotter underwater semantic segmentation.
- **33.8% test mIoU** — CoralSpotter one-time official test evaluation; validation mIoU was 24.0%.
- **44.2 MB** — CoralSpotter ONNX model bundle.
- **100% label agreement** — same-resolution PyTorch vs ONNX output agreement.
- **45 lakes** — AquaDoc curated lake coverage.
- **5,761 spectra** — AquaDoc GLORIA training/validation dataset.
- **107 unseen sites** — AquaDoc out-of-sample evaluation locations.
- **1.44 cm** — SpatialSense 3D localization error, down from 55.05 cm.
- **96.4%** — SpatialSense paired pick-and-place success, 27/28 trials.
- **97.89%** — SpatialSense held-out grasp prediction accuracy.
- **1,128 samples** — SpatialSense PyBullet-generated simulation samples.
- **800K+ readings** — spatio-temporal anomaly detection research dataset.
- **25+ skills / 100K+ data points** — SkillDrift project description; verify source before using as a homepage metric.

Do not combine unrelated metrics into a single claim or imply all are from the same project.

---

# 12. Portfolio information architecture and design suggestions

Build the portfolio around a clear identity: **an engineer who builds intelligent systems from perception to deployment**.

Suggested sections:

1. **Hero**
   - Name and concise positioning statement.
   - Short bio.
   - Buttons: View Projects, GitHub, Contact, Download Resume.
   - Small status indicator: "SDE Intern @ Spritle | B.Tech CSE '27".

2. **About**
   - Use the three-paragraph About Me above.
   - Include a compact "What I build" strip: Vision & Perception / Multimodal AI / Robotics / Data & Distributed Systems / Embedded Hardware.

3. **Featured Work**
   - CoralSpotter.
   - AquaDoc.
   - SpatialSense Studio.
   - Use real project screenshots, model outputs, architecture diagrams or demos where available.

4. **Experience**
   - Spritle Software.
   - NIOT.
   - Show technical scope and selected measurable outcomes.

5. **Other Experiments**
   - Offline-Doc-POC.
   - AgentPulse.
   - Spatio-Temporal Climate Anomaly Detection.
   - SkillDrift.
   - SentinelCI.
   - JobConnect.
   - FLYDEMAND.
   - Other academic/embedded work.

6. **Workbench / Currently Exploring**
   - SO-101 and OpenArm robotics experiments.
   - E-reader build — planned.
   - ESP Butterfly — planned.
   - Claude/Anthropic developer tooling.
   - MongoDB Associate preparation, when started.

7. **Skills**
   - Organize by actual engineering domains rather than a wall of logos.

8. **Certifications**
   - Earned credentials only.
   - Separate in-progress and planned credentials.

9. **Contact**
   - Email, GitHub, correct LinkedIn, portfolio and resume.

### Visual direction

- Technical, clean and editorial rather than a generic template.
- Use a restrained palette and strong typography.
- Make project screenshots and technical visuals the main visual content.
- Use subtle motion only where it helps explain a model, pipeline or robot.
- Add clear labels for **Built**, **Research**, **Experiment** and **Planned**.
- Make mobile layouts readable and fast.
- Avoid fake terminal output, fabricated screenshots, invented customer logos or unverified claims.

---

# 13. Links inventory

| Resource | URL |
|---|---|
| GitHub profile | https://github.com/NR0498 |
| Portfolio | https://vercel.com/nayanraj083-2851s-projects/nayanraj |
| SpatialSense GitHub | https://github.com/NR0498/SpatialSense |
| SpatialSense demo | https://spatialsense-studio.vercel.app |
| CoralSpotter GitHub | https://github.com/NR0498/CoralSpotter |
| CoralSpotter demo | https://coralspotter.vercel.app/#home |
| AquaDoc GitHub | https://github.com/NR0498/AQUADOCV2 |
| AquaDoc demo | https://aquadoc-ivory.vercel.app/ |
| AgentPulse GitHub | https://github.com/NR0498/AgentPulse |
| AgentPulse demo | https://agentpulse-blush.vercel.app |
| Offline-Doc-POC GitHub | https://github.com/NR0498/offline-doc-poc |
| SkillDrift GitHub | https://github.com/NR0498/skilldrift |
| SkillDrift demo | https://skilldrift.vercel.app |
| SentinelCI GitHub | https://github.com/NR0498/sentinelci |
| SentinelCI demo | https://sentinelci-dashboard.vercel.app |
| JobConnect GitHub | https://github.com/NR0498/jobconnect |
| JobConnect demo | https://jobconnect-olive.vercel.app |

---

# 14. Items to verify before publishing

- [ ] Add the correct LinkedIn URL; the original file incorrectly used the GitHub URL.
- [ ] Confirm NIOT internship dates.
- [ ] Confirm exact Spritle title and employment dates.
- [ ] Add profile photo filename under `ASSETS/`.
- [ ] Add actual earned certification titles, dates and credential URLs.
- [ ] Confirm the exact names of both OpenCV Academy credentials.
- [ ] Update GitHub/live URLs for AgentPulse, Offline-Doc-POC and projects without links.
- [ ] Revalidate Offline-Doc-POC performance metrics against current tests.
- [ ] Confirm the research-paper title, venue and acceptance/publication status for the anomaly-detection project.
- [ ] Confirm which ASV features (PyQt5, waypoint control, Arduino/LoRa, mission logging, analytics) were personally implemented.
- [ ] Confirm current live deployment status for every demo.
- [ ] Add exact architecture/components only after selecting them for the e-reader and ESP Butterfly.
- [ ] Move planned credentials to earned certifications only after passing/completion and verification.


export type ProgramArea = "ai" | "robotics" | "quantum";
export type ProgramLevel = "foundational" | "intermediate" | "advanced" | "expert";
export type ProgramStatus = "open" | "coming_soon" | "closed";

export interface ProgramModule {
  title_es: string;
  title_en: string;
  description_es: string;
  description_en: string;
  duration_es: string;
  duration_en: string;
}

export interface Program {
  id: string;
  slug: string;
  title_es: string;
  title_en: string;
  area: ProgramArea;
  description_es: string;
  description_en: string;
  duration_es: string;
  duration_en: string;
  modality_es: string;
  modality_en: string;
  level: ProgramLevel;
  status: ProgramStatus;
  price: string;
  enrollmentDate: string;
  startDate: string;
  modules: ProgramModule[];
  prerequisites_es: string[];
  prerequisites_en: string[];
  outcomes_es: string[];
  outcomes_en: string[];
  methodology_es: string;
  methodology_en: string;
  idealStudent_es: string;
  idealStudent_en: string;
  professorIds: string[];
  image: string;
  featured: boolean;
  isAIRoute?: boolean;
  totalHours?: number;
  totalCourses?: number;
  routeSlug_es?: string;
  routeSlug_en?: string;
}

export const programs: Program[] = [
  {
    id: "ruta-ia",
    slug: "ruta-ia",
    title_es: "Ruta Curricular de IA",
    title_en: "AI Curriculum Route",
    area: "ai",
    description_es:
      "La Ruta Curricular de Inteligencia Artificial es nuestro programa insignia que ofrece una formación integral y profunda en todas las disciplinas de la IA moderna. Diseñada para transformar profesionales en expertos de clase mundial, esta ruta abarca desde los fundamentos matemáticos del aprendizaje automático hasta las técnicas más avanzadas de deep learning, procesamiento de lenguaje natural y visión por computador. A lo largo de 16 cursos cuidadosamente secuenciados, los estudiantes desarrollarán proyectos reales con datos de la industria, construirán un portafolio profesional y recibirán mentoría personalizada de investigadores líderes en el campo.",
    description_en:
      "The AI Curriculum Route is our flagship program offering comprehensive and in-depth training across all disciplines of modern AI. Designed to transform professionals into world-class experts, this route spans from the mathematical foundations of machine learning to the most advanced techniques in deep learning, natural language processing, and computer vision. Across 16 carefully sequenced courses, students will develop real-world projects with industry data, build a professional portfolio, and receive personalized mentorship from leading researchers in the field.",
    duration_es: "18 meses (672 horas)",
    duration_en: "18 months (672 hours)",
    modality_es: "Presencial y Online",
    modality_en: "On-site and Online",
    level: "expert",
    status: "open",
    price: "$12,500 USD",
    enrollmentDate: "2026-04-15",
    startDate: "2026-06-01",
    modules: [
      {
        title_es: "Fundamentos Matemáticos para IA",
        title_en: "Mathematical Foundations for AI",
        description_es:
          "Álgebra lineal, cálculo multivariable, probabilidad y estadística aplicados al aprendizaje automático. Incluye optimización convexa y teoría de la información.",
        description_en:
          "Linear algebra, multivariable calculus, probability and statistics applied to machine learning. Includes convex optimization and information theory.",
        duration_es: "8 semanas",
        duration_en: "8 weeks",
      },
      {
        title_es: "Machine Learning Clásico y Avanzado",
        title_en: "Classic and Advanced Machine Learning",
        description_es:
          "Regresión, clasificación, clustering, métodos de ensamble, SVM, y técnicas de reducción de dimensionalidad. Validación cruzada y selección de modelos.",
        description_en:
          "Regression, classification, clustering, ensemble methods, SVM, and dimensionality reduction techniques. Cross-validation and model selection.",
        duration_es: "10 semanas",
        duration_en: "10 weeks",
      },
      {
        title_es: "Deep Learning y Redes Neuronales",
        title_en: "Deep Learning and Neural Networks",
        description_es:
          "Arquitecturas CNN, RNN, Transformers, GANs y autoencoders. Entrenamiento distribuido, técnicas de regularización y optimización avanzada.",
        description_en:
          "CNN, RNN, Transformer, GAN and autoencoder architectures. Distributed training, regularization techniques and advanced optimization.",
        duration_es: "12 semanas",
        duration_en: "12 weeks",
      },
      {
        title_es: "NLP y Modelos de Lenguaje",
        title_en: "NLP and Language Models",
        description_es:
          "Procesamiento de texto, embeddings, atención, modelos generativos de lenguaje, fine-tuning de LLMs y técnicas de prompting avanzado.",
        description_en:
          "Text processing, embeddings, attention mechanisms, generative language models, LLM fine-tuning and advanced prompting techniques.",
        duration_es: "10 semanas",
        duration_en: "10 weeks",
      },
      {
        title_es: "Visión por Computador",
        title_en: "Computer Vision",
        description_es:
          "Detección de objetos, segmentación semántica, generación de imágenes, modelos de difusión y aplicaciones en tiempo real con edge computing.",
        description_en:
          "Object detection, semantic segmentation, image generation, diffusion models and real-time applications with edge computing.",
        duration_es: "10 semanas",
        duration_en: "10 weeks",
      },
      {
        title_es: "Proyecto Capstone y MLOps",
        title_en: "Capstone Project and MLOps",
        description_es:
          "Desarrollo de un proyecto integral de IA de extremo a extremo. Despliegue en producción, monitoreo de modelos, CI/CD para ML y presentación ante panel de expertos de la industria.",
        description_en:
          "Development of a comprehensive end-to-end AI project. Production deployment, model monitoring, CI/CD for ML and presentation before an industry expert panel.",
        duration_es: "12 semanas",
        duration_en: "12 weeks",
      },
    ],
    prerequisites_es: [
      "Título universitario en ingeniería, ciencias de la computación, matemáticas o campo relacionado",
      "Conocimientos de programación en Python (nivel intermedio)",
      "Fundamentos de álgebra lineal y cálculo",
      "Inglés técnico de lectura (nivel B2 o superior)",
    ],
    prerequisites_en: [
      "University degree in engineering, computer science, mathematics, or related field",
      "Python programming knowledge (intermediate level)",
      "Fundamentals of linear algebra and calculus",
      "Technical reading English (B2 level or higher)",
    ],
    outcomes_es: [
      "Diseñar e implementar soluciones completas de IA para problemas empresariales reales",
      "Dominar frameworks de deep learning como PyTorch y TensorFlow a nivel avanzado",
      "Desarrollar y desplegar modelos de NLP y visión por computador en producción",
      "Gestionar el ciclo de vida completo de modelos de ML con prácticas de MLOps",
      "Liderar equipos técnicos de IA y comunicar resultados a stakeholders no técnicos",
    ],
    outcomes_en: [
      "Design and implement complete AI solutions for real business problems",
      "Master deep learning frameworks such as PyTorch and TensorFlow at an advanced level",
      "Develop and deploy NLP and computer vision models in production",
      "Manage the complete ML model lifecycle with MLOps practices",
      "Lead technical AI teams and communicate results to non-technical stakeholders",
    ],
    methodology_es:
      "Metodología basada en proyectos con datasets reales de la industria. Cada módulo combina clases magistrales, laboratorios prácticos, sesiones de mentoría grupal y revisiones de código entre pares. Los estudiantes trabajan en equipos multidisciplinarios simulando entornos profesionales reales.",
    methodology_en:
      "Project-based methodology with real industry datasets. Each module combines masterclasses, hands-on labs, group mentorship sessions, and peer code reviews. Students work in multidisciplinary teams simulating real professional environments.",
    idealStudent_es:
      "Profesionales con formación técnica que buscan una transformación completa hacia roles de liderazgo en IA, incluyendo ingenieros de software, científicos de datos junior, investigadores y emprendedores tecnológicos que desean dominar todas las facetas de la inteligencia artificial moderna.",
    idealStudent_en:
      "Technically trained professionals seeking a complete transformation into AI leadership roles, including software engineers, junior data scientists, researchers, and tech entrepreneurs who want to master all facets of modern artificial intelligence.",
    professorIds: [
      "prof-elena-vasquez",
      "prof-ricardo-tanaka",
      "prof-kwame-asante",
      "prof-priya-sharma",
      "prof-lars-eriksson",
    ],
    image: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
    featured: true,
    isAIRoute: true,
    totalHours: 672,
    totalCourses: 16,
    routeSlug_es: "ruta-ia",
    routeSlug_en: "ai-route",
  },
  {
    id: "fundamentos-ml",
    slug: "fundamentos-ml",
    title_es: "Fundamentos de Machine Learning",
    title_en: "Machine Learning Fundamentals",
    area: "ai",
    description_es:
      "Un programa introductorio riguroso que establece las bases teóricas y prácticas del aprendizaje automático. Los estudiantes explorarán los algoritmos fundamentales de ML, desde regresión lineal hasta métodos de ensamble, comprendiendo la intuición matemática detrás de cada técnica. El curso enfatiza la implementación práctica en Python con scikit-learn y la evaluación rigurosa de modelos, preparando a los participantes para abordar problemas reales de clasificación, regresión y clustering en diversos dominios de aplicación.",
    description_en:
      "A rigorous introductory program that establishes the theoretical and practical foundations of machine learning. Students will explore fundamental ML algorithms, from linear regression to ensemble methods, understanding the mathematical intuition behind each technique. The course emphasizes practical implementation in Python with scikit-learn and rigorous model evaluation, preparing participants to tackle real classification, regression, and clustering problems across diverse application domains.",
    duration_es: "12 semanas (96 horas)",
    duration_en: "12 weeks (96 hours)",
    modality_es: "Presencial y Online",
    modality_en: "On-site and Online",
    level: "foundational",
    status: "open",
    price: "$2,200 USD",
    enrollmentDate: "2026-03-20",
    startDate: "2026-05-04",
    modules: [
      {
        title_es: "Introducción y Preprocesamiento de Datos",
        title_en: "Introduction and Data Preprocessing",
        description_es:
          "Conceptos fundamentales de ML, tipos de aprendizaje, pipeline de datos, limpieza, normalización, encoding y manejo de datos faltantes.",
        description_en:
          "Fundamental ML concepts, learning types, data pipeline, cleaning, normalization, encoding and missing data handling.",
        duration_es: "3 semanas",
        duration_en: "3 weeks",
      },
      {
        title_es: "Modelos de Regresión y Clasificación",
        title_en: "Regression and Classification Models",
        description_es:
          "Regresión lineal y logística, árboles de decisión, KNN, SVM. Funciones de costo, gradiente descendente y regularización L1/L2.",
        description_en:
          "Linear and logistic regression, decision trees, KNN, SVM. Cost functions, gradient descent and L1/L2 regularization.",
        duration_es: "3 semanas",
        duration_en: "3 weeks",
      },
      {
        title_es: "Métodos de Ensamble y Clustering",
        title_en: "Ensemble Methods and Clustering",
        description_es:
          "Random Forest, Gradient Boosting, XGBoost. K-Means, DBSCAN, clustering jerárquico. Reducción de dimensionalidad con PCA y t-SNE.",
        description_en:
          "Random Forest, Gradient Boosting, XGBoost. K-Means, DBSCAN, hierarchical clustering. Dimensionality reduction with PCA and t-SNE.",
        duration_es: "3 semanas",
        duration_en: "3 weeks",
      },
      {
        title_es: "Evaluación, Selección y Despliegue de Modelos",
        title_en: "Model Evaluation, Selection, and Deployment",
        description_es:
          "Validación cruzada, métricas de evaluación, curvas ROC/AUC, selección de hiperparámetros, introducción al despliegue con Flask y Docker.",
        description_en:
          "Cross-validation, evaluation metrics, ROC/AUC curves, hyperparameter selection, introduction to deployment with Flask and Docker.",
        duration_es: "3 semanas",
        duration_en: "3 weeks",
      },
    ],
    prerequisites_es: [
      "Conocimientos básicos de programación (preferiblemente Python)",
      "Matemáticas de nivel universitario (álgebra y estadística básica)",
      "No se requiere experiencia previa en machine learning",
    ],
    prerequisites_en: [
      "Basic programming knowledge (preferably Python)",
      "University-level mathematics (basic algebra and statistics)",
      "No prior machine learning experience required",
    ],
    outcomes_es: [
      "Implementar algoritmos de ML supervisado y no supervisado desde cero y con scikit-learn",
      "Realizar preprocesamiento de datos y feature engineering de forma efectiva",
      "Evaluar y comparar modelos utilizando métricas apropiadas",
      "Desplegar modelos básicos en entornos de producción",
    ],
    outcomes_en: [
      "Implement supervised and unsupervised ML algorithms from scratch and with scikit-learn",
      "Perform data preprocessing and feature engineering effectively",
      "Evaluate and compare models using appropriate metrics",
      "Deploy basic models in production environments",
    ],
    methodology_es:
      "Aprendizaje basado en casos de estudio con datasets públicos y privados. Cada sesión combina teoría con laboratorios guiados en Jupyter Notebooks. Se realizan quizzes semanales y un proyecto final integrador.",
    methodology_en:
      "Case-study-based learning with public and private datasets. Each session combines theory with guided Jupyter Notebook labs. Weekly quizzes and a final integrative project are included.",
    idealStudent_es:
      "Desarrolladores de software, analistas de datos, estudiantes de ingeniería y profesionales técnicos que desean iniciar su carrera en machine learning con una base sólida y aplicable.",
    idealStudent_en:
      "Software developers, data analysts, engineering students and technical professionals who want to start their machine learning career with a solid and applicable foundation.",
    professorIds: ["prof-elena-vasquez", "prof-kwame-asante", "prof-lars-eriksson"],
    image: "linear-gradient(135deg, #11998e, #38ef7d)",
    featured: false,
  },
  {
    id: "deep-learning-aplicado",
    slug: "deep-learning-aplicado",
    title_es: "Deep Learning Aplicado",
    title_en: "Applied Deep Learning",
    area: "ai",
    description_es:
      "Programa avanzado que profundiza en las arquitecturas de redes neuronales más utilizadas en la industria y la investigación. Los participantes dominarán el diseño, entrenamiento y optimización de modelos profundos con PyTorch, desde redes convolucionales y recurrentes hasta Transformers y modelos generativos. El programa incluye proyectos aplicados en visión por computador, procesamiento de señales y generación de contenido, con acceso a infraestructura GPU de alto rendimiento para entrenamientos a escala.",
    description_en:
      "Advanced program that delves into the most widely used neural network architectures in industry and research. Participants will master the design, training and optimization of deep models with PyTorch, from convolutional and recurrent networks to Transformers and generative models. The program includes applied projects in computer vision, signal processing and content generation, with access to high-performance GPU infrastructure for large-scale training.",
    duration_es: "14 semanas (140 horas)",
    duration_en: "14 weeks (140 hours)",
    modality_es: "Presencial y Online",
    modality_en: "On-site and Online",
    level: "advanced",
    status: "open",
    price: "$4,800 USD",
    enrollmentDate: "2026-04-01",
    startDate: "2026-05-18",
    modules: [
      {
        title_es: "Redes Neuronales Profundas: Fundamentos y Práctica",
        title_en: "Deep Neural Networks: Foundations and Practice",
        description_es:
          "Perceptrón multicapa, funciones de activación, backpropagation, inicialización de pesos, batch normalization y técnicas de regularización avanzadas.",
        description_en:
          "Multilayer perceptron, activation functions, backpropagation, weight initialization, batch normalization and advanced regularization techniques.",
        duration_es: "3 semanas",
        duration_en: "3 weeks",
      },
      {
        title_es: "Redes Convolucionales y Visión",
        title_en: "Convolutional Networks and Vision",
        description_es:
          "Arquitecturas ResNet, EfficientNet, Vision Transformers. Transfer learning, data augmentation y detección de objetos con YOLO y Faster R-CNN.",
        description_en:
          "ResNet, EfficientNet, Vision Transformer architectures. Transfer learning, data augmentation and object detection with YOLO and Faster R-CNN.",
        duration_es: "3 semanas",
        duration_en: "3 weeks",
      },
      {
        title_es: "Modelos Secuenciales y Transformers",
        title_en: "Sequential Models and Transformers",
        description_es:
          "LSTM, GRU, mecanismos de atención, arquitectura Transformer, BERT, GPT. Fine-tuning de modelos preentrenados para tareas específicas.",
        description_en:
          "LSTM, GRU, attention mechanisms, Transformer architecture, BERT, GPT. Fine-tuning pretrained models for specific tasks.",
        duration_es: "4 semanas",
        duration_en: "4 weeks",
      },
      {
        title_es: "Modelos Generativos y Fronteras del Deep Learning",
        title_en: "Generative Models and Deep Learning Frontiers",
        description_es:
          "GANs, VAEs, modelos de difusión, aprendizaje por refuerzo profundo. Ética en IA generativa y tendencias emergentes en investigación.",
        description_en:
          "GANs, VAEs, diffusion models, deep reinforcement learning. Ethics in generative AI and emerging research trends.",
        duration_es: "4 semanas",
        duration_en: "4 weeks",
      },
    ],
    prerequisites_es: [
      "Completar 'Fundamentos de Machine Learning' o conocimientos equivalentes",
      "Experiencia práctica con Python y NumPy",
      "Conocimientos de álgebra lineal y cálculo diferencial",
      "Familiaridad con conceptos básicos de redes neuronales",
    ],
    prerequisites_en: [
      "Complete 'Machine Learning Fundamentals' or equivalent knowledge",
      "Practical experience with Python and NumPy",
      "Knowledge of linear algebra and differential calculus",
      "Familiarity with basic neural network concepts",
    ],
    outcomes_es: [
      "Diseñar y entrenar arquitecturas profundas personalizadas con PyTorch",
      "Aplicar transfer learning y fine-tuning a problemas específicos del dominio",
      "Implementar modelos generativos incluyendo GANs y modelos de difusión",
      "Optimizar el rendimiento de modelos utilizando técnicas avanzadas de entrenamiento",
      "Desplegar modelos profundos en entornos de producción con optimización de inferencia",
    ],
    outcomes_en: [
      "Design and train custom deep architectures with PyTorch",
      "Apply transfer learning and fine-tuning to domain-specific problems",
      "Implement generative models including GANs and diffusion models",
      "Optimize model performance using advanced training techniques",
      "Deploy deep models in production environments with inference optimization",
    ],
    methodology_es:
      "Aprendizaje intensivo basado en implementación. Cada semana incluye una sesión teórica, un laboratorio práctico con GPU y una sesión de revisión de código. Los estudiantes implementan papers recientes de conferencias top (NeurIPS, ICML, ICLR) como ejercicios semanales.",
    methodology_en:
      "Intensive implementation-based learning. Each week includes a theory session, a hands-on GPU lab, and a code review session. Students implement recent papers from top conferences (NeurIPS, ICML, ICLR) as weekly exercises.",
    idealStudent_es:
      "Científicos de datos e ingenieros de ML con experiencia en machine learning clásico que buscan especializarse en deep learning para aplicaciones industriales y de investigación.",
    idealStudent_en:
      "Data scientists and ML engineers with classic machine learning experience looking to specialize in deep learning for industrial and research applications.",
    professorIds: ["prof-elena-vasquez", "prof-priya-sharma", "prof-sofia-mueller"],
    image: "linear-gradient(135deg, #667eea, #764ba2)",
    featured: true,
  },
  {
    id: "robotica-autonoma",
    slug: "robotica-autonoma",
    title_es: "Robótica Autónoma",
    title_en: "Autonomous Robotics",
    area: "robotics",
    description_es:
      "Programa avanzado de robótica que integra inteligencia artificial, percepción sensorial y control de movimiento para el desarrollo de sistemas robóticos autónomos. Los estudiantes trabajarán con plataformas robóticas reales y simuladores de última generación para diseñar robots capaces de navegar, manipular objetos y tomar decisiones en entornos dinámicos. El programa cubre desde la cinemática y dinámica de robots hasta la planificación de trayectorias con aprendizaje por refuerzo, incluyendo prácticas con ROS 2 y hardware robótico industrial.",
    description_en:
      "Advanced robotics program that integrates artificial intelligence, sensory perception and motion control for the development of autonomous robotic systems. Students will work with real robotic platforms and state-of-the-art simulators to design robots capable of navigating, manipulating objects and making decisions in dynamic environments. The program covers from robot kinematics and dynamics to trajectory planning with reinforcement learning, including hands-on practice with ROS 2 and industrial robotic hardware.",
    duration_es: "16 semanas (160 horas)",
    duration_en: "16 weeks (160 hours)",
    modality_es: "Presencial y Online",
    modality_en: "On-site and Online",
    level: "advanced",
    status: "coming_soon",
    price: "$5,500 USD",
    enrollmentDate: "2026-06-01",
    startDate: "2026-08-15",
    modules: [
      {
        title_es: "Cinemática, Dinámica y Control de Robots",
        title_en: "Robot Kinematics, Dynamics and Control",
        description_es:
          "Cadenas cinemáticas, transformaciones homogéneas, dinámica de Lagrange, controladores PID y control de impedancia para manipuladores robóticos.",
        description_en:
          "Kinematic chains, homogeneous transformations, Lagrangian dynamics, PID controllers and impedance control for robotic manipulators.",
        duration_es: "4 semanas",
        duration_en: "4 weeks",
      },
      {
        title_es: "Percepción y Sensores para Robótica",
        title_en: "Perception and Sensors for Robotics",
        description_es:
          "Sensores LiDAR, cámaras de profundidad, fusión sensorial, SLAM (Simultaneous Localization and Mapping) y procesamiento de nubes de puntos 3D.",
        description_en:
          "LiDAR sensors, depth cameras, sensor fusion, SLAM (Simultaneous Localization and Mapping) and 3D point cloud processing.",
        duration_es: "4 semanas",
        duration_en: "4 weeks",
      },
      {
        title_es: "Navegación Autónoma y Planificación",
        title_en: "Autonomous Navigation and Planning",
        description_es:
          "Algoritmos de planificación de rutas (A*, RRT, PRM), navegación reactiva, mapeo semántico y navegación en entornos dinámicos con ROS 2 Nav2.",
        description_en:
          "Path planning algorithms (A*, RRT, PRM), reactive navigation, semantic mapping and navigation in dynamic environments with ROS 2 Nav2.",
        duration_es: "4 semanas",
        duration_en: "4 weeks",
      },
      {
        title_es: "IA para Robótica: Aprendizaje y Decisión",
        title_en: "AI for Robotics: Learning and Decision-Making",
        description_es:
          "Aprendizaje por refuerzo para control robótico, aprendizaje por imitación, sim-to-real transfer y sistemas de toma de decisiones multi-agente.",
        description_en:
          "Reinforcement learning for robotic control, imitation learning, sim-to-real transfer and multi-agent decision-making systems.",
        duration_es: "4 semanas",
        duration_en: "4 weeks",
      },
    ],
    prerequisites_es: [
      "Conocimientos de programación en Python y C++",
      "Fundamentos de álgebra lineal y cálculo",
      "Experiencia básica con Linux y línea de comandos",
      "Conocimientos de machine learning son recomendables pero no obligatorios",
    ],
    prerequisites_en: [
      "Programming knowledge in Python and C++",
      "Fundamentals of linear algebra and calculus",
      "Basic experience with Linux and command line",
      "Machine learning knowledge is recommended but not required",
    ],
    outcomes_es: [
      "Desarrollar sistemas de percepción robótica con sensores LiDAR y cámaras de profundidad",
      "Implementar algoritmos de SLAM y navegación autónoma con ROS 2",
      "Diseñar controladores para manipuladores robóticos industriales",
      "Aplicar aprendizaje por refuerzo a tareas de control robótico",
      "Integrar subsistemas robóticos en plataformas autónomas funcionales",
    ],
    outcomes_en: [
      "Develop robotic perception systems with LiDAR sensors and depth cameras",
      "Implement SLAM and autonomous navigation algorithms with ROS 2",
      "Design controllers for industrial robotic manipulators",
      "Apply reinforcement learning to robotic control tasks",
      "Integrate robotic subsystems into functional autonomous platforms",
    ],
    methodology_es:
      "Enfoque práctico con acceso a laboratorio de robótica equipado con brazos robóticos, drones y robots móviles. Los estudiantes completan proyectos en simulación (Gazebo, Isaac Sim) antes de transferir a hardware real. Incluye competencia final de robótica entre equipos.",
    methodology_en:
      "Hands-on approach with access to a robotics lab equipped with robotic arms, drones and mobile robots. Students complete projects in simulation (Gazebo, Isaac Sim) before transferring to real hardware. Includes a final inter-team robotics competition.",
    idealStudent_es:
      "Ingenieros mecánicos, electrónicos o de software interesados en la robótica autónoma. Ideal para profesionales que trabajan en manufactura, logística o investigación y desean incorporar inteligencia artificial en sistemas robóticos.",
    idealStudent_en:
      "Mechanical, electronics or software engineers interested in autonomous robotics. Ideal for professionals working in manufacturing, logistics or research who want to incorporate artificial intelligence into robotic systems.",
    professorIds: ["prof-amara-okafor", "prof-carlos-mendoza"],
    image: "linear-gradient(135deg, #f093fb, #f5576c)",
    featured: true,
  },
  {
    id: "computacion-cuantica",
    slug: "computacion-cuantica",
    title_es: "Computación Cuántica",
    title_en: "Quantum Computing",
    area: "quantum",
    description_es:
      "Programa integral que introduce a los estudiantes en el fascinante mundo de la computación cuántica, desde los principios de la mecánica cuántica hasta la programación de circuitos cuánticos en procesadores reales. Los participantes aprenderán a utilizar frameworks como Qiskit y Cirq para desarrollar algoritmos cuánticos, entenderán las ventajas computacionales de la supremacía cuántica y explorarán aplicaciones prácticas en optimización, criptografía y simulación molecular. El programa incluye acceso remoto a procesadores cuánticos de IBM para ejecutar experimentos reales.",
    description_en:
      "Comprehensive program that introduces students to the fascinating world of quantum computing, from quantum mechanics principles to programming quantum circuits on real processors. Participants will learn to use frameworks like Qiskit and Cirq to develop quantum algorithms, understand the computational advantages of quantum supremacy, and explore practical applications in optimization, cryptography, and molecular simulation. The program includes remote access to IBM quantum processors for running real experiments.",
    duration_es: "14 semanas (112 horas)",
    duration_en: "14 weeks (112 hours)",
    modality_es: "Presencial y Online",
    modality_en: "On-site and Online",
    level: "intermediate",
    status: "open",
    price: "$4,200 USD",
    enrollmentDate: "2026-04-10",
    startDate: "2026-06-08",
    modules: [
      {
        title_es: "Mecánica Cuántica para Computación",
        title_en: "Quantum Mechanics for Computing",
        description_es:
          "Qubits, superposición, entrelazamiento, puertas cuánticas fundamentales, notación de Dirac y representación en la esfera de Bloch.",
        description_en:
          "Qubits, superposition, entanglement, fundamental quantum gates, Dirac notation and Bloch sphere representation.",
        duration_es: "3 semanas",
        duration_en: "3 weeks",
      },
      {
        title_es: "Circuitos Cuánticos y Programación",
        title_en: "Quantum Circuits and Programming",
        description_es:
          "Diseño de circuitos cuánticos, programación con Qiskit y Cirq, simulación de circuitos y ejecución en hardware cuántico real de IBM.",
        description_en:
          "Quantum circuit design, programming with Qiskit and Cirq, circuit simulation and execution on real IBM quantum hardware.",
        duration_es: "4 semanas",
        duration_en: "4 weeks",
      },
      {
        title_es: "Algoritmos Cuánticos Fundamentales",
        title_en: "Fundamental Quantum Algorithms",
        description_es:
          "Algoritmos de Deutsch-Jozsa, Bernstein-Vazirani, Simon, Grover y transformada cuántica de Fourier. Análisis de complejidad cuántica.",
        description_en:
          "Deutsch-Jozsa, Bernstein-Vazirani, Simon, Grover algorithms and quantum Fourier transform. Quantum complexity analysis.",
        duration_es: "4 semanas",
        duration_en: "4 weeks",
      },
      {
        title_es: "Aplicaciones y Futuro de la Computación Cuántica",
        title_en: "Applications and Future of Quantum Computing",
        description_es:
          "Criptografía cuántica, optimización cuántica (QAOA, VQE), machine learning cuántico, corrección de errores y el camino hacia la ventaja cuántica práctica.",
        description_en:
          "Quantum cryptography, quantum optimization (QAOA, VQE), quantum machine learning, error correction and the path towards practical quantum advantage.",
        duration_es: "3 semanas",
        duration_en: "3 weeks",
      },
    ],
    prerequisites_es: [
      "Conocimientos de álgebra lineal (espacios vectoriales, matrices, valores propios)",
      "Programación en Python a nivel básico-intermedio",
      "Nociones básicas de probabilidad y números complejos",
      "No se requiere experiencia previa en física cuántica",
    ],
    prerequisites_en: [
      "Knowledge of linear algebra (vector spaces, matrices, eigenvalues)",
      "Basic-intermediate Python programming",
      "Basic notions of probability and complex numbers",
      "No prior quantum physics experience required",
    ],
    outcomes_es: [
      "Comprender los principios fundamentales de la mecánica cuántica aplicados a la computación",
      "Diseñar y ejecutar circuitos cuánticos en simuladores y hardware real",
      "Implementar algoritmos cuánticos clásicos como Grover y Shor",
      "Evaluar el potencial de la computación cuántica para problemas específicos",
    ],
    outcomes_en: [
      "Understand the fundamental principles of quantum mechanics applied to computing",
      "Design and execute quantum circuits on simulators and real hardware",
      "Implement classic quantum algorithms such as Grover and Shor",
      "Evaluate the potential of quantum computing for specific problems",
    ],
    methodology_es:
      "Clases teóricas complementadas con laboratorios de programación cuántica semanales. Los estudiantes tienen acceso a procesadores cuánticos de IBM a través de la nube para ejecutar experimentos reales. Incluye seminarios con investigadores invitados de la industria cuántica.",
    methodology_en:
      "Theoretical classes complemented with weekly quantum programming labs. Students have access to IBM quantum processors via the cloud for running real experiments. Includes seminars with guest researchers from the quantum industry.",
    idealStudent_es:
      "Físicos, matemáticos, ingenieros y científicos de la computación interesados en comprender y aplicar la computación cuántica. Adecuado para profesionales que buscan entender cómo esta tecnología transformará su campo.",
    idealStudent_en:
      "Physicists, mathematicians, engineers and computer scientists interested in understanding and applying quantum computing. Suitable for professionals looking to understand how this technology will transform their field.",
    professorIds: ["prof-james-chen", "prof-yuki-nakamura"],
    image: "linear-gradient(135deg, #4facfe, #00f2fe)",
    featured: true,
  },
  {
    id: "procesamiento-lenguaje-natural",
    slug: "procesamiento-lenguaje-natural",
    title_es: "Procesamiento de Lenguaje Natural",
    title_en: "Natural Language Processing",
    area: "ai",
    description_es:
      "Programa intermedio que cubre las técnicas fundamentales y avanzadas del procesamiento de lenguaje natural en la era de los grandes modelos de lenguaje. Desde los fundamentos lingüísticos y representaciones vectoriales hasta el fine-tuning de modelos preentrenados y técnicas de prompting avanzado, los estudiantes desarrollarán competencias prácticas para construir aplicaciones de NLP de nivel profesional. El programa incluye proyectos con chatbots, análisis de sentimiento, extracción de información y sistemas de búsqueda semántica.",
    description_en:
      "Intermediate program covering fundamental and advanced natural language processing techniques in the era of large language models. From linguistic fundamentals and vector representations to fine-tuning pretrained models and advanced prompting techniques, students will develop practical skills to build professional-grade NLP applications. The program includes projects with chatbots, sentiment analysis, information extraction and semantic search systems.",
    duration_es: "12 semanas (108 horas)",
    duration_en: "12 weeks (108 hours)",
    modality_es: "Presencial y Online",
    modality_en: "On-site and Online",
    level: "intermediate",
    status: "open",
    price: "$3,600 USD",
    enrollmentDate: "2026-04-05",
    startDate: "2026-05-25",
    modules: [
      {
        title_es: "Fundamentos Lingüísticos y Representación de Texto",
        title_en: "Linguistic Fundamentals and Text Representation",
        description_es:
          "Tokenización, stemming, lematización, modelos de bolsa de palabras, TF-IDF, Word2Vec, GloVe y embeddings contextuales.",
        description_en:
          "Tokenization, stemming, lemmatization, bag-of-words models, TF-IDF, Word2Vec, GloVe and contextual embeddings.",
        duration_es: "3 semanas",
        duration_en: "3 weeks",
      },
      {
        title_es: "Modelos de Secuencia y Atención",
        title_en: "Sequence Models and Attention",
        description_es:
          "Redes recurrentes para NLP, mecanismos de atención, arquitectura Transformer en profundidad, positional encoding y multi-head attention.",
        description_en:
          "Recurrent networks for NLP, attention mechanisms, in-depth Transformer architecture, positional encoding and multi-head attention.",
        duration_es: "3 semanas",
        duration_en: "3 weeks",
      },
      {
        title_es: "Grandes Modelos de Lenguaje (LLMs)",
        title_en: "Large Language Models (LLMs)",
        description_es:
          "BERT, GPT, T5 y modelos open-source. Fine-tuning eficiente con LoRA y QLoRA, RLHF, evaluación de modelos y técnicas de prompting avanzado.",
        description_en:
          "BERT, GPT, T5 and open-source models. Efficient fine-tuning with LoRA and QLoRA, RLHF, model evaluation and advanced prompting techniques.",
        duration_es: "3 semanas",
        duration_en: "3 weeks",
      },
      {
        title_es: "Aplicaciones de NLP en Producción",
        title_en: "NLP Applications in Production",
        description_es:
          "Chatbots y asistentes virtuales, RAG (Retrieval Augmented Generation), búsqueda semántica con bases vectoriales, análisis de sentimiento y clasificación de texto a escala.",
        description_en:
          "Chatbots and virtual assistants, RAG (Retrieval Augmented Generation), semantic search with vector databases, sentiment analysis and text classification at scale.",
        duration_es: "3 semanas",
        duration_en: "3 weeks",
      },
    ],
    prerequisites_es: [
      "Conocimientos de machine learning básico (regresión, clasificación)",
      "Programación en Python a nivel intermedio",
      "Familiaridad con NumPy y pandas",
      "Conocimientos básicos de redes neuronales son recomendables",
    ],
    prerequisites_en: [
      "Basic machine learning knowledge (regression, classification)",
      "Intermediate-level Python programming",
      "Familiarity with NumPy and pandas",
      "Basic neural network knowledge is recommended",
    ],
    outcomes_es: [
      "Construir pipelines de NLP completos desde preprocesamiento hasta despliegue",
      "Realizar fine-tuning de modelos de lenguaje preentrenados para tareas específicas",
      "Desarrollar sistemas de búsqueda semántica y RAG con bases de datos vectoriales",
      "Implementar chatbots inteligentes y sistemas de análisis de texto automatizado",
    ],
    outcomes_en: [
      "Build complete NLP pipelines from preprocessing to deployment",
      "Fine-tune pretrained language models for specific tasks",
      "Develop semantic search and RAG systems with vector databases",
      "Implement intelligent chatbots and automated text analysis systems",
    ],
    methodology_es:
      "Estructura de taller práctico con implementación semanal de componentes de NLP. Los estudiantes construyen incrementalmente un sistema de NLP completo a lo largo del curso. Incluye sesiones de análisis de papers recientes y presentaciones de investigación.",
    methodology_en:
      "Practical workshop structure with weekly NLP component implementation. Students incrementally build a complete NLP system throughout the course. Includes recent paper analysis sessions and research presentations.",
    idealStudent_es:
      "Desarrolladores y científicos de datos con conocimientos de machine learning que desean especializarse en procesamiento de lenguaje natural y aplicaciones basadas en modelos de lenguaje.",
    idealStudent_en:
      "Developers and data scientists with machine learning knowledge who want to specialize in natural language processing and language model-based applications.",
    professorIds: ["prof-ricardo-tanaka", "prof-lars-eriksson"],
    image: "linear-gradient(135deg, #a18cd1, #fbc2eb)",
    featured: false,
  },
  {
    id: "vision-computador-ia",
    slug: "vision-computador-ia",
    title_es: "Visión por Computador e IA",
    title_en: "Computer Vision and AI",
    area: "ai",
    description_es:
      "Programa avanzado que explora las técnicas de vanguardia en visión por computador potenciadas por inteligencia artificial. Los estudiantes dominarán la detección y segmentación de objetos, estimación de pose, generación de imágenes con modelos de difusión y el desarrollo de sistemas de visión en tiempo real. El programa combina la teoría de las arquitecturas visuales más recientes con proyectos aplicados en vehículos autónomos, control de calidad industrial, realidad aumentada y análisis de imágenes médicas.",
    description_en:
      "Advanced program exploring cutting-edge computer vision techniques powered by artificial intelligence. Students will master object detection and segmentation, pose estimation, image generation with diffusion models, and real-time vision system development. The program combines theory of the latest visual architectures with applied projects in autonomous vehicles, industrial quality control, augmented reality, and medical image analysis.",
    duration_es: "14 semanas (126 horas)",
    duration_en: "14 weeks (126 hours)",
    modality_es: "Presencial y Online",
    modality_en: "On-site and Online",
    level: "advanced",
    status: "coming_soon",
    price: "$4,600 USD",
    enrollmentDate: "2026-07-01",
    startDate: "2026-09-01",
    modules: [
      {
        title_es: "Fundamentos de Procesamiento de Imágenes",
        title_en: "Image Processing Fundamentals",
        description_es:
          "Filtrado, transformaciones geométricas, detección de bordes, descriptores de características (SIFT, ORB), calibración de cámaras y geometría epipolar.",
        description_en:
          "Filtering, geometric transformations, edge detection, feature descriptors (SIFT, ORB), camera calibration and epipolar geometry.",
        duration_es: "3 semanas",
        duration_en: "3 weeks",
      },
      {
        title_es: "Detección y Segmentación con Deep Learning",
        title_en: "Detection and Segmentation with Deep Learning",
        description_es:
          "YOLO v8+, Faster R-CNN, Mask R-CNN, SAM (Segment Anything Model). Entrenamiento con datasets personalizados y evaluación con métricas mAP.",
        description_en:
          "YOLO v8+, Faster R-CNN, Mask R-CNN, SAM (Segment Anything Model). Training with custom datasets and evaluation with mAP metrics.",
        duration_es: "4 semanas",
        duration_en: "4 weeks",
      },
      {
        title_es: "Visión 3D y Estimación de Pose",
        title_en: "3D Vision and Pose Estimation",
        description_es:
          "Reconstrucción 3D, NeRFs, estimación de pose humana, seguimiento de objetos (MOT) y nubes de puntos con PointNet.",
        description_en:
          "3D reconstruction, NeRFs, human pose estimation, object tracking (MOT) and point clouds with PointNet.",
        duration_es: "4 semanas",
        duration_en: "4 weeks",
      },
      {
        title_es: "Generación Visual y Despliegue en Edge",
        title_en: "Visual Generation and Edge Deployment",
        description_es:
          "Stable Diffusion, ControlNet, inpainting. Optimización de modelos para inferencia en dispositivos edge con TensorRT, ONNX y cuantización.",
        description_en:
          "Stable Diffusion, ControlNet, inpainting. Model optimization for edge device inference with TensorRT, ONNX and quantization.",
        duration_es: "3 semanas",
        duration_en: "3 weeks",
      },
    ],
    prerequisites_es: [
      "Conocimientos sólidos de deep learning (CNNs, transfer learning)",
      "Experiencia con PyTorch o TensorFlow",
      "Programación en Python a nivel avanzado",
      "Álgebra lineal y geometría analítica",
    ],
    prerequisites_en: [
      "Solid deep learning knowledge (CNNs, transfer learning)",
      "Experience with PyTorch or TensorFlow",
      "Advanced-level Python programming",
      "Linear algebra and analytical geometry",
    ],
    outcomes_es: [
      "Entrenar modelos de detección y segmentación de objetos con datasets personalizados",
      "Implementar sistemas de visión 3D y estimación de pose para aplicaciones reales",
      "Desarrollar aplicaciones de generación de imágenes con modelos de difusión",
      "Optimizar y desplegar modelos de visión en dispositivos edge y en la nube",
    ],
    outcomes_en: [
      "Train object detection and segmentation models with custom datasets",
      "Implement 3D vision and pose estimation systems for real applications",
      "Develop image generation applications with diffusion models",
      "Optimize and deploy vision models on edge devices and in the cloud",
    ],
    methodology_es:
      "Laboratorios semanales con datasets de visión por computador reales y acceso a GPUs dedicadas. Los proyectos incluyen colaboración con empresas del sector automotriz y médico. Competencia final de detección de objetos en tiempo real.",
    methodology_en:
      "Weekly labs with real computer vision datasets and access to dedicated GPUs. Projects include collaboration with automotive and medical industry companies. Final real-time object detection competition.",
    idealStudent_es:
      "Ingenieros de deep learning y desarrolladores de software con experiencia en redes neuronales que desean especializarse en visión por computador para aplicaciones industriales, médicas o de vehículos autónomos.",
    idealStudent_en:
      "Deep learning engineers and software developers with neural network experience who want to specialize in computer vision for industrial, medical or autonomous vehicle applications.",
    professorIds: ["prof-sofia-mueller", "prof-priya-sharma"],
    image: "linear-gradient(135deg, #fa709a, #fee140)",
    featured: false,
  },
  {
    id: "algoritmos-cuanticos",
    slug: "algoritmos-cuanticos",
    title_es: "Algoritmos Cuánticos",
    title_en: "Quantum Algorithms",
    area: "quantum",
    description_es:
      "Programa avanzado que profundiza en el diseño, análisis e implementación de algoritmos cuánticos de última generación. Más allá de los algoritmos clásicos de Grover y Shor, los estudiantes explorarán algoritmos variacionales (VQE, QAOA), algoritmos de machine learning cuántico, simulación cuántica de sistemas físicos y las técnicas más recientes en corrección de errores cuánticos. El programa prepara a los participantes para contribuir a la investigación en computación cuántica y desarrollar aplicaciones cuánticas para problemas industriales de optimización y simulación.",
    description_en:
      "Advanced program that delves into the design, analysis and implementation of state-of-the-art quantum algorithms. Beyond the classic Grover and Shor algorithms, students will explore variational algorithms (VQE, QAOA), quantum machine learning algorithms, quantum simulation of physical systems, and the latest techniques in quantum error correction. The program prepares participants to contribute to quantum computing research and develop quantum applications for industrial optimization and simulation problems.",
    duration_es: "12 semanas (108 horas)",
    duration_en: "12 weeks (108 hours)",
    modality_es: "Presencial y Online",
    modality_en: "On-site and Online",
    level: "advanced",
    status: "coming_soon",
    price: "$5,000 USD",
    enrollmentDate: "2026-08-01",
    startDate: "2026-10-05",
    modules: [
      {
        title_es: "Algoritmos Cuánticos Canónicos",
        title_en: "Canonical Quantum Algorithms",
        description_es:
          "Análisis profundo de los algoritmos de Shor, Grover, HHL y quantum phase estimation. Complejidad computacional cuántica y límites teóricos.",
        description_en:
          "In-depth analysis of Shor, Grover, HHL and quantum phase estimation algorithms. Quantum computational complexity and theoretical limits.",
        duration_es: "3 semanas",
        duration_en: "3 weeks",
      },
      {
        title_es: "Algoritmos Variacionales y NISQ",
        title_en: "Variational and NISQ Algorithms",
        description_es:
          "VQE para química cuántica, QAOA para optimización combinatoria, circuitos parametrizados y estrategias de mitigación de errores en hardware NISQ.",
        description_en:
          "VQE for quantum chemistry, QAOA for combinatorial optimization, parameterized circuits and error mitigation strategies on NISQ hardware.",
        duration_es: "3 semanas",
        duration_en: "3 weeks",
      },
      {
        title_es: "Machine Learning Cuántico",
        title_en: "Quantum Machine Learning",
        description_es:
          "Clasificadores cuánticos, quantum kernel methods, redes neuronales cuánticas, quantum GANs y ventajas teóricas del aprendizaje cuántico.",
        description_en:
          "Quantum classifiers, quantum kernel methods, quantum neural networks, quantum GANs and theoretical advantages of quantum learning.",
        duration_es: "3 semanas",
        duration_en: "3 weeks",
      },
      {
        title_es: "Corrección de Errores y Computación Cuántica Tolerante a Fallos",
        title_en: "Error Correction and Fault-Tolerant Quantum Computing",
        description_es:
          "Códigos de corrección de errores cuánticos (surface codes, color codes), umbrales de tolerancia a fallos, compilación de circuitos tolerante a fallos y perspectivas hacia la computación cuántica a gran escala.",
        description_en:
          "Quantum error correction codes (surface codes, color codes), fault tolerance thresholds, fault-tolerant circuit compilation and perspectives toward large-scale quantum computing.",
        duration_es: "3 semanas",
        duration_en: "3 weeks",
      },
    ],
    prerequisites_es: [
      "Completar el programa 'Computación Cuántica' o conocimientos equivalentes",
      "Sólidos conocimientos de álgebra lineal y mecánica cuántica básica",
      "Experiencia con Qiskit o Cirq",
      "Programación en Python a nivel avanzado",
    ],
    prerequisites_en: [
      "Complete the 'Quantum Computing' program or equivalent knowledge",
      "Solid linear algebra and basic quantum mechanics knowledge",
      "Experience with Qiskit or Cirq",
      "Advanced-level Python programming",
    ],
    outcomes_es: [
      "Diseñar e implementar algoritmos cuánticos avanzados para problemas de optimización",
      "Desarrollar aplicaciones de machine learning cuántico en hardware real",
      "Aplicar técnicas de mitigación y corrección de errores cuánticos",
      "Evaluar la viabilidad de soluciones cuánticas frente a alternativas clásicas",
      "Contribuir a proyectos de investigación en computación cuántica",
    ],
    outcomes_en: [
      "Design and implement advanced quantum algorithms for optimization problems",
      "Develop quantum machine learning applications on real hardware",
      "Apply quantum error mitigation and correction techniques",
      "Evaluate the feasibility of quantum solutions versus classical alternatives",
      "Contribute to quantum computing research projects",
    ],
    methodology_es:
      "Seminario avanzado con formato de lectura de papers y discusión. Los estudiantes implementan algoritmos cuánticos de papers recientes y presentan resultados en formato de conferencia. Acceso a hardware cuántico de IBM y Amazon Braket para experimentos.",
    methodology_en:
      "Advanced seminar with paper reading and discussion format. Students implement quantum algorithms from recent papers and present results in conference format. Access to IBM and Amazon Braket quantum hardware for experiments.",
    idealStudent_es:
      "Físicos, matemáticos e ingenieros con conocimientos previos de computación cuántica que desean profundizar en el diseño de algoritmos cuánticos y contribuir a la investigación en este campo emergente.",
    idealStudent_en:
      "Physicists, mathematicians and engineers with prior quantum computing knowledge who want to deepen their understanding of quantum algorithm design and contribute to research in this emerging field.",
    professorIds: ["prof-james-chen", "prof-yuki-nakamura"],
    image: "linear-gradient(135deg, #13547a, #80d0c7)",
    featured: false,
  },
];

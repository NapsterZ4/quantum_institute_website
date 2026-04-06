export interface DiagnosticCompetency {
  id: string;
  name_es: string;
  name_en: string;
  evaluates_es: string;
  evaluates_en: string;
}

export interface DiagnosticResult {
  profile_es: string;
  profile_en: string;
  route_es: string;
  route_en: string;
}

export interface Admissions {
  diagnosticTest: {
    description_es: string;
    description_en: string;
    competencies: DiagnosticCompetency[];
    results: DiagnosticResult[];
  };
}

export interface Course {
  code: string;
  name_es: string;
  name_en: string;
  hours: number;
  prerequisites: string[];
  description_es: string;
  description_en: string;
  topics_es: string[];
  topics_en: string[];
  deliverables_es: string[];
  deliverables_en: string[];
  block: "nivelatorio" | "semestre1" | "semestre2" | "seminario";
  color: string;
}

export interface PrerequisiteGraph {
  nodes: {
    id: string;
    label: string;
    block: string;
    position: { x: number; y: number };
  }[];
  edges: {
    from: string;
    to: string;
  }[];
}

export interface ResearchPhase {
  phase: number;
  name_es: string;
  name_en: string;
  semester: number;
  activities_es: string[];
  activities_en: string[];
}

export interface ResearchProject {
  phases: ResearchPhase[];
  finalDeliverables_es: string[];
  finalDeliverables_en: string[];
  suggestedResearchLines_es: string[];
  suggestedResearchLines_en: string[];
}

export interface AICurriculumSummary {
  totalCoursesWithNivelatorio: number;
  totalCoursesWithout: number;
  totalHoursWithNivelatorio: number;
  totalHoursWithout: number;
  nivelatorioCourses: number;
  nivelatoryHours: number;
  semester1Courses: number;
  semester1Hours: number;
  semester2Courses: number;
  semester2Hours: number;
  seminarCourses: number;
  seminarHours: number;
  methodology: string;
  mainLanguage: string;
  mainFramework: string;
  ecosystem: string[];
}

export interface AICurriculum {
  admissions: Admissions;
  courses: Course[];
  prerequisiteGraph: PrerequisiteGraph;
  researchProject: ResearchProject;
  summary: AICurriculumSummary;
}

export const aiCurriculum: AICurriculum = {
  admissions: {
    diagnosticTest: {
      description_es:
        "Evaluación diagnóstica para determinar el nivel de ingreso y la ruta académica personalizada de cada aspirante.",
      description_en:
        "Diagnostic assessment to determine each applicant's entry level and personalized academic route.",
      competencies: [
        {
          id: "comp-logic",
          name_es: "Pensamiento lógico-algorítmico",
          name_en: "Logical-algorithmic thinking",
          evaluates_es:
            "Capacidad para descomponer problemas y diseñar soluciones paso a paso.",
          evaluates_en:
            "Ability to decompose problems and design step-by-step solutions.",
        },
        {
          id: "comp-math",
          name_es: "Fundamentos matemáticos",
          name_en: "Mathematical foundations",
          evaluates_es:
            "Conocimiento de álgebra, cálculo básico y estadística elemental.",
          evaluates_en:
            "Knowledge of algebra, basic calculus, and elementary statistics.",
        },
        {
          id: "comp-programming",
          name_es: "Programación básica",
          name_en: "Basic programming",
          evaluates_es:
            "Experiencia previa con algún lenguaje de programación (Python preferente).",
          evaluates_en:
            "Prior experience with a programming language (Python preferred).",
        },
        {
          id: "comp-data",
          name_es: "Manejo de datos",
          name_en: "Data handling",
          evaluates_es:
            "Familiaridad con hojas de cálculo, CSV o bases de datos básicas.",
          evaluates_en:
            "Familiarity with spreadsheets, CSV, or basic databases.",
        },
      ],
      results: [
        {
          profile_es: "Principiante — sin experiencia previa en programación ni matemáticas avanzadas",
          profile_en: "Beginner — no prior experience in programming or advanced mathematics",
          route_es: "Ruta completa: Bloque Nivelatorio + Semestre I + Semestre II + Seminarios",
          route_en: "Full route: Leveling Block + Semester I + Semester II + Seminars",
        },
        {
          profile_es: "Intermedio — conocimientos básicos de programación y/o matemáticas",
          profile_en: "Intermediate — basic knowledge of programming and/or mathematics",
          route_es: "Ruta estándar: Semestre I + Semestre II + Seminarios (nivelatorio parcial opcional)",
          route_en: "Standard route: Semester I + Semester II + Seminars (optional partial leveling)",
        },
        {
          profile_es: "Avanzado — experiencia sólida en programación y fundamentos matemáticos",
          profile_en: "Advanced — solid experience in programming and mathematical foundations",
          route_es: "Ruta acelerada: Semestre I (parcial) + Semestre II + Seminarios",
          route_en: "Accelerated route: Semester I (partial) + Semester II + Seminars",
        },
      ],
    },
  },

  courses: [
    // ==================== NIVELATORIO BLOCK ====================
    {
      code: "NIV-01",
      name_es: "Fundamentos de Programación en Python",
      name_en: "Python Programming Fundamentals",
      hours: 48,
      prerequisites: [],
      description_es:
        "Curso introductorio que cubre los fundamentos de la programación en Python, desde variables y estructuras de control hasta programación orientada a objetos y manejo de archivos.",
      description_en:
        "Introductory course covering Python programming fundamentals, from variables and control structures to object-oriented programming and file handling.",
      topics_es: [
        "Variables, tipos de datos y operadores",
        "Estructuras de control (if/elif/else, for, while)",
        "Funciones (definición, parámetros, retorno, scope)",
        "Estructuras de datos (listas, tuplas, diccionarios, sets)",
        "Programación Orientada a Objetos básica (clases, herencia, encapsulamiento)",
        "Manejo de archivos CSV y JSON",
        "Manejo de errores con try/except",
        "Librerías estándar de Python (os, sys, datetime, collections)",
        "Módulos y paquetes",
        "Estilo de código PEP 8",
      ],
      topics_en: [
        "Variables, data types, and operators",
        "Control structures (if/elif/else, for, while)",
        "Functions (definition, parameters, return, scope)",
        "Data structures (lists, tuples, dictionaries, sets)",
        "Basic Object-Oriented Programming (classes, inheritance, encapsulation)",
        "CSV and JSON file handling",
        "Error handling with try/except",
        "Python standard libraries (os, sys, datetime, collections)",
        "Modules and packages",
        "PEP 8 code style",
      ],
      deliverables_es: [
        "Mini-proyecto de análisis de datos con CSV",
        "Ejercicios semanales de algoritmos",
      ],
      deliverables_en: [
        "Mini-project: CSV data analysis",
        "Weekly algorithm exercises",
      ],
      block: "nivelatorio",
      color: "#f59e0b",
    },
    {
      code: "NIV-02",
      name_es: "Matemáticas para IA",
      name_en: "Mathematics for AI",
      hours: 48,
      prerequisites: [],
      description_es:
        "Curso de nivelación en las matemáticas esenciales para la inteligencia artificial: álgebra lineal, cálculo, optimización, probabilidad y estadística.",
      description_en:
        "Leveling course in essential mathematics for artificial intelligence: linear algebra, calculus, optimization, probability, and statistics.",
      topics_es: [
        "Álgebra lineal: vectores y matrices",
        "Transformaciones lineales",
        "Sistemas de ecuaciones lineales",
        "Eigenvalores y eigenvectores",
        "Cálculo diferencial: derivadas parciales y regla de la cadena",
        "Cálculo integral",
        "Gradientes y optimización",
        "Introducción a optimización convexa",
        "Probabilidad y Teorema de Bayes",
        "Distribuciones (normal, binomial, Poisson, uniforme)",
        "Estadística descriptiva",
        "Estadística inferencial",
      ],
      topics_en: [
        "Linear algebra: vectors and matrices",
        "Linear transformations",
        "Systems of linear equations",
        "Eigenvalues and eigenvectors",
        "Differential calculus: partial derivatives and chain rule",
        "Integral calculus",
        "Gradients and optimization",
        "Introduction to convex optimization",
        "Probability and Bayes' Theorem",
        "Distributions (normal, binomial, Poisson, uniform)",
        "Descriptive statistics",
        "Inferential statistics",
      ],
      deliverables_es: [
        "Ejercicios prácticos con NumPy",
        "Taller de visualización con Matplotlib",
      ],
      deliverables_en: [
        "Hands-on exercises with NumPy",
        "Matplotlib visualization workshop",
      ],
      block: "nivelatorio",
      color: "#f59e0b",
    },

    // ==================== SEMESTRE I ====================
    {
      code: "IA-101",
      name_es: "Python Avanzado para Ciencia de Datos",
      name_en: "Advanced Python for Data Science",
      hours: 36,
      prerequisites: ["NIV-01"],
      description_es:
        "Curso avanzado de Python enfocado en el ecosistema de ciencia de datos: manipulación, limpieza, visualización de datos y herramientas profesionales de desarrollo.",
      description_en:
        "Advanced Python course focused on the data science ecosystem: data manipulation, cleaning, visualization, and professional development tools.",
      topics_es: [
        "NumPy avanzado (broadcasting, indexación avanzada, operaciones vectorizadas)",
        "Pandas avanzado (merge, groupby, pivot, ventanas temporales)",
        "Limpieza de datos (valores faltantes, outliers, duplicados)",
        "Visualización con Matplotlib, Seaborn y Plotly",
        "Introducción a Scikit-learn",
        "Pipelines de datos",
        "Manejo de datasets grandes (chunking, Dask intro)",
        "Entornos virtuales (venv, conda)",
        "Git y GitHub para proyectos de datos",
        "Jupyter Notebooks vs scripts Python",
        "Introducción a pytest",
      ],
      topics_en: [
        "Advanced NumPy (broadcasting, advanced indexing, vectorized operations)",
        "Advanced Pandas (merge, groupby, pivot, time windows)",
        "Data cleaning (missing values, outliers, duplicates)",
        "Visualization with Matplotlib, Seaborn, and Plotly",
        "Introduction to Scikit-learn",
        "Data pipelines",
        "Handling large datasets (chunking, Dask intro)",
        "Virtual environments (venv, conda)",
        "Git and GitHub for data projects",
        "Jupyter Notebooks vs Python scripts",
        "Introduction to pytest",
      ],
      deliverables_es: [
        "Proyecto de Análisis Exploratorio de Datos (EDA) completo",
        "Pipeline de limpieza de datos reproducible",
      ],
      deliverables_en: [
        "Complete Exploratory Data Analysis (EDA) project",
        "Reproducible data cleaning pipeline",
      ],
      block: "semestre1",
      color: "#3b82f6",
    },
    {
      code: "IA-102",
      name_es: "Álgebra Lineal y Optimización Aplicada",
      name_en: "Applied Linear Algebra and Optimization",
      hours: 36,
      prerequisites: ["NIV-02"],
      description_es:
        "Profundización en álgebra lineal y técnicas de optimización aplicadas a problemas de inteligencia artificial y aprendizaje automático.",
      description_en:
        "Deep dive into linear algebra and optimization techniques applied to artificial intelligence and machine learning problems.",
      topics_es: [
        "Espacios vectoriales",
        "Normas L1, L2 e infinito",
        "Descomposición en valores singulares (SVD)",
        "Eigendescomposición y PCA",
        "Matrices definidas positivas",
        "Gradiente descendente",
        "Variantes de gradiente descendente: SGD, mini-batch, momentum",
        "Optimización convexa vs no convexa",
        "Funciones de costo",
        "Regularización L1, L2 y ElasticNet",
        "Multiplicadores de Lagrange e introducción a KKT",
      ],
      topics_en: [
        "Vector spaces",
        "L1, L2, and infinity norms",
        "Singular Value Decomposition (SVD)",
        "Eigendecomposition and PCA",
        "Positive definite matrices",
        "Gradient descent",
        "Gradient descent variants: SGD, mini-batch, momentum",
        "Convex vs non-convex optimization",
        "Cost functions",
        "L1, L2, and ElasticNet regularization",
        "Lagrange multipliers and KKT introduction",
      ],
      deliverables_es: [
        "Implementación de gradiente descendente from scratch",
        "Taller de SVD para compresión de imágenes",
      ],
      deliverables_en: [
        "Gradient descent implementation from scratch",
        "SVD workshop for image compression",
      ],
      block: "semestre1",
      color: "#3b82f6",
    },
    {
      code: "IA-103",
      name_es: "Probabilidad y Estadística Computacional",
      name_en: "Computational Probability and Statistics",
      hours: 36,
      prerequisites: ["NIV-02"],
      description_es:
        "Curso de probabilidad y estadística con enfoque computacional, cubriendo desde inferencia bayesiana hasta métodos de simulación Monte Carlo.",
      description_en:
        "Probability and statistics course with a computational focus, covering from Bayesian inference to Monte Carlo simulation methods.",
      topics_es: [
        "Repaso de probabilidad",
        "Teorema de Bayes y Naive Bayes",
        "Distribuciones continuas y discretas",
        "Estimación por máxima verosimilitud (MLE)",
        "Estimación MAP (Maximum A Posteriori)",
        "Inferencia bayesiana",
        "Pruebas de hipótesis",
        "Bootstrap y remuestreo",
        "Simulaciones Monte Carlo",
        "Métricas: AUC-ROC, precision-recall, F1",
        "Entropía de Shannon y divergencia KL",
        "Cadenas de Markov y MCMC",
      ],
      topics_en: [
        "Probability review",
        "Bayes' Theorem and Naive Bayes",
        "Continuous and discrete distributions",
        "Maximum Likelihood Estimation (MLE)",
        "Maximum A Posteriori (MAP) estimation",
        "Bayesian inference",
        "Hypothesis testing",
        "Bootstrap and resampling",
        "Monte Carlo simulations",
        "Metrics: AUC-ROC, precision-recall, F1",
        "Shannon entropy and KL divergence",
        "Markov Chains and MCMC",
      ],
      deliverables_es: [
        "Simulaciones Monte Carlo aplicadas",
        "Implementación de Naive Bayes from scratch",
      ],
      deliverables_en: [
        "Applied Monte Carlo simulations",
        "Naive Bayes implementation from scratch",
      ],
      block: "semestre1",
      color: "#3b82f6",
    },
    {
      code: "IA-104",
      name_es: "Machine Learning I — Fundamentos",
      name_en: "Machine Learning I — Fundamentals",
      hours: 48,
      prerequisites: ["IA-101", "IA-102", "IA-103"],
      description_es:
        "Curso fundamental de Machine Learning que abarca algoritmos supervisados y no supervisados, técnicas de evaluación y selección de modelos.",
      description_en:
        "Foundational Machine Learning course covering supervised and unsupervised algorithms, evaluation techniques, and model selection.",
      topics_es: [
        "Taxonomía del Machine Learning (supervisado, no supervisado, semi-supervisado, por refuerzo)",
        "Regresión lineal",
        "Regresión logística",
        "Árboles de decisión",
        "K-Nearest Neighbors (KNN)",
        "Support Vector Machines (SVM)",
        "Clustering: K-Means, DBSCAN, jerárquico",
        "Reducción de dimensionalidad: PCA, t-SNE, UMAP",
        "Validación cruzada (k-fold, stratified, leave-one-out)",
        "Métricas de evaluación (accuracy, precision, recall, F1, MSE, MAE, R²)",
        "Bias-variance tradeoff",
        "Feature scaling (normalización, estandarización)",
        "Selección de modelos: grid search y random search",
      ],
      topics_en: [
        "Machine Learning taxonomy (supervised, unsupervised, semi-supervised, reinforcement)",
        "Linear regression",
        "Logistic regression",
        "Decision trees",
        "K-Nearest Neighbors (KNN)",
        "Support Vector Machines (SVM)",
        "Clustering: K-Means, DBSCAN, hierarchical",
        "Dimensionality reduction: PCA, t-SNE, UMAP",
        "Cross-validation (k-fold, stratified, leave-one-out)",
        "Evaluation metrics (accuracy, precision, recall, F1, MSE, MAE, R²)",
        "Bias-variance tradeoff",
        "Feature scaling (normalization, standardization)",
        "Model selection: grid search and random search",
      ],
      deliverables_es: [
        "Proyecto de clasificación end-to-end",
        "Reporte comparativo de modelos",
      ],
      deliverables_en: [
        "End-to-end classification project",
        "Comparative model report",
      ],
      block: "semestre1",
      color: "#3b82f6",
    },
    {
      code: "IA-105",
      name_es: "Machine Learning II — Modelos Avanzados",
      name_en: "Machine Learning II — Advanced Models",
      hours: 48,
      prerequisites: ["IA-104"],
      description_es:
        "Curso avanzado de Machine Learning enfocado en modelos de ensemble, ingeniería de features, interpretabilidad, series temporales y prácticas de reproducibilidad.",
      description_en:
        "Advanced Machine Learning course focused on ensemble models, feature engineering, interpretability, time series, and reproducibility practices.",
      topics_es: [
        "Bagging: Random Forest, Extra Trees",
        "Boosting: AdaBoost, XGBoost, LightGBM, CatBoost",
        "Stacking y blending",
        "Feature engineering",
        "Feature selection (mutual information, importancia, RFE)",
        "Pipelines de Scikit-learn",
        "AutoML (Auto-sklearn, TPOT)",
        "Interpretabilidad: SHAP y LIME",
        "Series temporales: ARIMA y Prophet",
        "Detección de anomalías",
        "Manejo de clases desbalanceadas: SMOTE y técnicas de re-muestreo",
        "Reproducibilidad con MLflow",
      ],
      topics_en: [
        "Bagging: Random Forest, Extra Trees",
        "Boosting: AdaBoost, XGBoost, LightGBM, CatBoost",
        "Stacking and blending",
        "Feature engineering",
        "Feature selection (mutual information, importance, RFE)",
        "Scikit-learn pipelines",
        "AutoML (Auto-sklearn, TPOT)",
        "Interpretability: SHAP and LIME",
        "Time series: ARIMA and Prophet",
        "Anomaly detection",
        "Handling imbalanced classes: SMOTE and resampling techniques",
        "Reproducibility with MLflow",
      ],
      deliverables_es: [
        "Competencia estilo Kaggle",
        "Reporte de interpretabilidad con SHAP",
      ],
      deliverables_en: [
        "Kaggle-style competition",
        "Interpretability report with SHAP",
      ],
      block: "semestre1",
      color: "#3b82f6",
    },
    {
      code: "IA-106",
      name_es: "Introducción al Deep Learning",
      name_en: "Introduction to Deep Learning",
      hours: 48,
      prerequisites: ["IA-104"],
      description_es:
        "Curso introductorio de Deep Learning que cubre desde el perceptrón hasta redes convolucionales, incluyendo fundamentos teóricos y frameworks modernos.",
      description_en:
        "Introductory Deep Learning course covering from the perceptron to convolutional networks, including theoretical foundations and modern frameworks.",
      topics_es: [
        "Perceptrón",
        "Perceptrón multicapa (MLP)",
        "Funciones de activación (ReLU, sigmoid, tanh, softmax, GELU)",
        "Backpropagation",
        "Funciones de pérdida (cross-entropy, MSE, MAE)",
        "Optimizadores: SGD, Adam, AdamW",
        "Regularización: Dropout y Batch Normalization",
        "Inicialización de pesos: Xavier y He",
        "CNN: introducción a convolución y pooling",
        "Arquitecturas CNN: LeNet, AlexNet, VGG",
        "PyTorch: tensores, autograd, nn.Module",
        "Introducción a TensorFlow y Keras",
        "GPU y CUDA para entrenamiento",
        "Overfitting: early stopping y data augmentation",
      ],
      topics_en: [
        "Perceptron",
        "Multi-Layer Perceptron (MLP)",
        "Activation functions (ReLU, sigmoid, tanh, softmax, GELU)",
        "Backpropagation",
        "Loss functions (cross-entropy, MSE, MAE)",
        "Optimizers: SGD, Adam, AdamW",
        "Regularization: Dropout and Batch Normalization",
        "Weight initialization: Xavier and He",
        "CNN: introduction to convolution and pooling",
        "CNN architectures: LeNet, AlexNet, VGG",
        "PyTorch: tensors, autograd, nn.Module",
        "Introduction to TensorFlow and Keras",
        "GPU and CUDA for training",
        "Overfitting: early stopping and data augmentation",
      ],
      deliverables_es: [
        "Red neuronal implementada from scratch con NumPy",
        "Proyecto de CNN con PyTorch",
      ],
      deliverables_en: [
        "Neural network implemented from scratch with NumPy",
        "CNN project with PyTorch",
      ],
      block: "semestre1",
      color: "#3b82f6",
    },

    // ==================== SEMESTRE II ====================
    {
      code: "IA-201",
      name_es: "Deep Learning Avanzado",
      name_en: "Advanced Deep Learning",
      hours: 48,
      prerequisites: ["IA-106"],
      description_es:
        "Curso avanzado de Deep Learning que abarca arquitecturas modernas, mecanismos de atención, Transformers, técnicas de fine-tuning eficiente y entrenamiento distribuido.",
      description_en:
        "Advanced Deep Learning course covering modern architectures, attention mechanisms, Transformers, efficient fine-tuning techniques, and distributed training.",
      topics_es: [
        "Arquitecturas modernas: ResNet, DenseNet, EfficientNet",
        "U-Net y arquitecturas encoder-decoder",
        "Self-attention y multi-head attention",
        "Transformer from scratch",
        "Positional encoding",
        "Transfer learning",
        "Fine-tuning eficiente: LoRA, QLoRA, adapters",
        "Mixed precision: FP16 y BF16",
        "Entrenamiento distribuido: DeepSpeed y FSDP",
        "Label smoothing, mixup y cutmix",
        "Knowledge distillation",
        "Cuantización: INT8, INT4, GPTQ, AWQ",
      ],
      topics_en: [
        "Modern architectures: ResNet, DenseNet, EfficientNet",
        "U-Net and encoder-decoder architectures",
        "Self-attention and multi-head attention",
        "Transformer from scratch",
        "Positional encoding",
        "Transfer learning",
        "Efficient fine-tuning: LoRA, QLoRA, adapters",
        "Mixed precision: FP16 and BF16",
        "Distributed training: DeepSpeed and FSDP",
        "Label smoothing, mixup, and cutmix",
        "Knowledge distillation",
        "Quantization: INT8, INT4, GPTQ, AWQ",
      ],
      deliverables_es: [
        "Implementación de Transformer from scratch en PyTorch",
        "Proyecto de fine-tuning con técnicas eficientes",
      ],
      deliverables_en: [
        "Transformer implementation from scratch in PyTorch",
        "Fine-tuning project with efficient techniques",
      ],
      block: "semestre2",
      color: "#8b5cf6",
    },
    {
      code: "IA-202",
      name_es: "Visión por Computador",
      name_en: "Computer Vision",
      hours: 48,
      prerequisites: ["IA-106"],
      description_es:
        "Curso completo de visión por computador que cubre detección de objetos, segmentación, tracking, estimación de poses, OCR, Vision Transformers y modelos generativos de imagen.",
      description_en:
        "Comprehensive computer vision course covering object detection, segmentation, tracking, pose estimation, OCR, Vision Transformers, and generative image models.",
      topics_es: [
        "Detección de objetos: YOLO, Faster R-CNN, SSD",
        "Segmentación: FCN, DeepLab, Mask R-CNN",
        "Segmentación panóptica",
        "Object tracking: SORT y DeepSORT",
        "Estimación de pose: OpenPose y MediaPipe",
        "OCR: Tesseract y PaddleOCR",
        "Vision Transformers (ViT)",
        "Modelos multimodales: CLIP y ALIGN",
        "Pipeline de Stable Diffusion",
        "Data augmentation con Albumentations",
        "Inferencia en tiempo real: TensorRT y ONNX",
        "Datasets estándar: COCO e ImageNet",
      ],
      topics_en: [
        "Object detection: YOLO, Faster R-CNN, SSD",
        "Segmentation: FCN, DeepLab, Mask R-CNN",
        "Panoptic segmentation",
        "Object tracking: SORT and DeepSORT",
        "Pose estimation: OpenPose and MediaPipe",
        "OCR: Tesseract and PaddleOCR",
        "Vision Transformers (ViT)",
        "Multimodal models: CLIP and ALIGN",
        "Stable Diffusion pipeline",
        "Data augmentation with Albumentations",
        "Real-time inference: TensorRT and ONNX",
        "Standard datasets: COCO and ImageNet",
      ],
      deliverables_es: [
        "Sistema de detección de objetos con dataset custom",
        "Sistema de visión por computador en tiempo real",
      ],
      deliverables_en: [
        "Object detection system with custom dataset",
        "Real-time computer vision system",
      ],
      block: "semestre2",
      color: "#8b5cf6",
    },
    {
      code: "IA-203",
      name_es: "Procesamiento de Lenguaje Natural",
      name_en: "Natural Language Processing",
      hours: 48,
      prerequisites: ["IA-106"],
      description_es:
        "Curso de Procesamiento de Lenguaje Natural que abarca desde técnicas clásicas de representación textual hasta modelos Transformer pre-entrenados y tareas avanzadas de NLP.",
      description_en:
        "Natural Language Processing course spanning from classical text representation techniques to pre-trained Transformer models and advanced NLP tasks.",
      topics_es: [
        "Tokenización, stemming y lemmatización",
        "Bag of Words (BoW) y TF-IDF",
        "Word embeddings: Word2Vec, GloVe, FastText",
        "Redes recurrentes: RNN, LSTM, GRU",
        "Mecanismos de atención: Bahdanau y Luong",
        "Arquitectura Transformer para NLP",
        "BERT: pre-training y fine-tuning",
        "Variantes de BERT: RoBERTa, DistilBERT, DeBERTa",
        "GPT y modelos autoregresivos",
        "Tareas NLP: NER, análisis de sentimiento, QA, resumen automático",
        "Métricas: BLEU, ROUGE, perplexity",
        "Hugging Face Transformers",
        "Datasets estándar: SQuAD y GLUE",
      ],
      topics_en: [
        "Tokenization, stemming, and lemmatization",
        "Bag of Words (BoW) and TF-IDF",
        "Word embeddings: Word2Vec, GloVe, FastText",
        "Recurrent networks: RNN, LSTM, GRU",
        "Attention mechanisms: Bahdanau and Luong",
        "Transformer architecture for NLP",
        "BERT: pre-training and fine-tuning",
        "BERT variants: RoBERTa, DistilBERT, DeBERTa",
        "GPT and autoregressive models",
        "NLP tasks: NER, sentiment analysis, QA, summarization",
        "Metrics: BLEU, ROUGE, perplexity",
        "Hugging Face Transformers",
        "Standard datasets: SQuAD and GLUE",
      ],
      deliverables_es: [
        "Fine-tuning de BERT para clasificación de texto en español",
        "Sistema de Question Answering sobre documentos",
      ],
      deliverables_en: [
        "BERT fine-tuning for Spanish text classification",
        "Document Question Answering system",
      ],
      block: "semestre2",
      color: "#8b5cf6",
    },
    {
      code: "IA-204",
      name_es: "Large Language Models",
      name_en: "Large Language Models",
      hours: 48,
      prerequisites: ["IA-203"],
      description_es:
        "Curso especializado en Large Language Models que cubre evolución, arquitectura, alineamiento, prompt engineering, RAG, agentes y evaluación de LLMs.",
      description_en:
        "Specialized course in Large Language Models covering evolution, architecture, alignment, prompt engineering, RAG, agents, and LLM evaluation.",
      topics_es: [
        "Evolución de LLMs: GPT-2 → GPT-4, LLaMA, Mistral, Claude",
        "Arquitectura: scaling laws y tokenización BPE",
        "Pre-entrenamiento de LLMs",
        "Supervised Fine-Tuning (SFT) e instruction following",
        "Alineamiento: RLHF, PPO, DPO",
        "Prompt engineering: zero-shot, few-shot, Chain-of-Thought (CoT)",
        "Prompt avanzado: system prompts y JSON mode",
        "RAG: embeddings, vector stores, chunking strategies",
        "Bases de datos vectoriales: Pinecone, ChromaDB, FAISS",
        "Agentes: ReAct y tool use",
        "Frameworks: LangChain y LlamaIndex",
        "Evaluación de LLMs: MMLU, HellaSwag y benchmarks",
        "Ética: alucinaciones y sesgo en LLMs",
        "APIs: OpenAI, Anthropic y modelos open source",
      ],
      topics_en: [
        "LLM evolution: GPT-2 → GPT-4, LLaMA, Mistral, Claude",
        "Architecture: scaling laws and BPE tokenization",
        "LLM pre-training",
        "Supervised Fine-Tuning (SFT) and instruction following",
        "Alignment: RLHF, PPO, DPO",
        "Prompt engineering: zero-shot, few-shot, Chain-of-Thought (CoT)",
        "Advanced prompting: system prompts and JSON mode",
        "RAG: embeddings, vector stores, chunking strategies",
        "Vector databases: Pinecone, ChromaDB, FAISS",
        "Agents: ReAct and tool use",
        "Frameworks: LangChain and LlamaIndex",
        "LLM evaluation: MMLU, HellaSwag, and benchmarks",
        "Ethics: hallucinations and bias in LLMs",
        "APIs: OpenAI, Anthropic, and open source models",
      ],
      deliverables_es: [
        "Sistema RAG completo",
        "Agente con tool use",
        "Evaluación comparativa de 3+ LLMs",
      ],
      deliverables_en: [
        "Complete RAG system",
        "Agent with tool use",
        "Comparative evaluation of 3+ LLMs",
      ],
      block: "semestre2",
      color: "#8b5cf6",
    },
    {
      code: "IA-205",
      name_es: "IA Generativa",
      name_en: "Generative AI",
      hours: 48,
      prerequisites: ["IA-201", "IA-204"],
      description_es:
        "Curso integral de IA Generativa que abarca modelos generativos clásicos y modernos: VAEs, GANs, modelos de difusión, generación multimodal, y consideraciones éticas y regulatorias.",
      description_en:
        "Comprehensive Generative AI course covering classical and modern generative models: VAEs, GANs, diffusion models, multimodal generation, and ethical and regulatory considerations.",
      topics_es: [
        "Fundamentos de modelos generativos",
        "Autoencoders Variacionales (VAE) y ELBO",
        "Redes Generativas Adversarias: DCGAN y WGAN",
        "Arquitecturas GAN avanzadas: StyleGAN, CycleGAN, Pix2Pix",
        "Modelos de difusión: DDPM",
        "Stable Diffusion: U-Net, CLIP, VAE",
        "ControlNet, IP-Adapter y LoRA para generación de imagen",
        "Generación de texto: estrategias de decoding",
        "Generación de audio: TTS y generación musical",
        "Generación de video",
        "Modelos multimodales: GPT-4V y Gemini",
        "Ética: deepfakes y watermarking",
        "Regulación y propiedad intelectual",
        "Aplicaciones comerciales de IA generativa",
      ],
      topics_en: [
        "Generative model fundamentals",
        "Variational Autoencoders (VAE) and ELBO",
        "Generative Adversarial Networks: DCGAN and WGAN",
        "Advanced GAN architectures: StyleGAN, CycleGAN, Pix2Pix",
        "Diffusion models: DDPM",
        "Stable Diffusion: U-Net, CLIP, VAE",
        "ControlNet, IP-Adapter, and LoRA for image generation",
        "Text generation: decoding strategies",
        "Audio generation: TTS and music generation",
        "Video generation",
        "Multimodal models: GPT-4V and Gemini",
        "Ethics: deepfakes and watermarking",
        "Regulation and intellectual property",
        "Commercial applications of generative AI",
      ],
      deliverables_es: [
        "Implementación de VAE y GAN from scratch",
        "Pipeline de Stable Diffusion con ControlNet",
        "Proyecto aplicado de IA generativa",
      ],
      deliverables_en: [
        "VAE and GAN implementation from scratch",
        "Stable Diffusion pipeline with ControlNet",
        "Applied generative AI project",
      ],
      block: "semestre2",
      color: "#8b5cf6",
    },
    {
      code: "IA-206",
      name_es: "MLOps y Despliegue",
      name_en: "MLOps and Deployment",
      hours: 36,
      prerequisites: ["IA-105", "IA-106"],
      description_es:
        "Curso práctico de MLOps que cubre el ciclo de vida completo de modelos ML en producción: versionado, experimentación, despliegue, monitoreo y escalabilidad.",
      description_en:
        "Hands-on MLOps course covering the complete ML model lifecycle in production: versioning, experimentation, deployment, monitoring, and scalability.",
      topics_es: [
        "Ciclo de vida de ML en producción",
        "Versionado de datos con DVC",
        "Seguimiento de experimentos con MLflow y Weights & Biases",
        "Serialización de modelos: pickle, ONNX, TorchScript",
        "APIs con FastAPI y Flask",
        "Docker para proyectos de ML",
        "Cloud: AWS SageMaker, GCP Vertex AI, Azure ML",
        "Serverless: Lambda y Cloud Functions",
        "CI/CD con GitHub Actions",
        "Monitoreo de drift en producción",
        "Feature stores con Feast",
        "Escalabilidad y auto-scaling",
        "Gestión de costos: GPU y spot instances",
        "Seguridad de APIs",
      ],
      topics_en: [
        "ML lifecycle in production",
        "Data versioning with DVC",
        "Experiment tracking with MLflow and Weights & Biases",
        "Model serialization: pickle, ONNX, TorchScript",
        "APIs with FastAPI and Flask",
        "Docker for ML projects",
        "Cloud: AWS SageMaker, GCP Vertex AI, Azure ML",
        "Serverless: Lambda and Cloud Functions",
        "CI/CD with GitHub Actions",
        "Production drift monitoring",
        "Feature stores with Feast",
        "Scalability and auto-scaling",
        "Cost management: GPU and spot instances",
        "API security",
      ],
      deliverables_es: [
        "API desplegada con Docker y FastAPI",
        "Pipeline de CI/CD completo",
        "Dashboard de monitoreo de modelo",
      ],
      deliverables_en: [
        "Deployed API with Docker and FastAPI",
        "Complete CI/CD pipeline",
        "Model monitoring dashboard",
      ],
      block: "semestre2",
      color: "#8b5cf6",
    },

    // ==================== SEMINARIOS ====================
    {
      code: "SEM-01",
      name_es: "Seminario de Investigación I",
      name_en: "Research Seminar I",
      hours: 24,
      prerequisites: [],
      description_es:
        "Primer seminario de investigación enfocado en metodología científica, revisión de literatura, formulación de preguntas de investigación y diseño de anteproyectos.",
      description_en:
        "First research seminar focused on scientific methodology, literature review, research question formulation, and pre-project design.",
      topics_es: [
        "Investigación básica vs investigación aplicada",
        "Metodología y diseño experimental",
        "Revisión de literatura: Google Scholar y arXiv",
        "Lectura crítica de papers: formato IMRaD",
        "Formulación de preguntas de investigación",
        "Estado del arte",
        "Gestores bibliográficos: Zotero y Mendeley",
        "Ética: plagio y autoría",
        "Escritura académica",
        "Pitch de investigación",
      ],
      topics_en: [
        "Basic vs applied research",
        "Methodology and experimental design",
        "Literature review: Google Scholar and arXiv",
        "Critical reading of papers: IMRaD format",
        "Research question formulation",
        "State of the art",
        "Reference managers: Zotero and Mendeley",
        "Ethics: plagiarism and authorship",
        "Academic writing",
        "Research pitch",
      ],
      deliverables_es: [
        "Revisión de literatura con 15+ papers",
        "Anteproyecto de investigación completo",
        "Presentación oral del anteproyecto",
      ],
      deliverables_en: [
        "Literature review with 15+ papers",
        "Complete research pre-project",
        "Oral pre-project presentation",
      ],
      block: "seminario",
      color: "#10b981",
    },
    {
      code: "SEM-02",
      name_es: "Seminario de Investigación II",
      name_en: "Research Seminar II",
      hours: 24,
      prerequisites: ["SEM-01"],
      description_es:
        "Segundo seminario de investigación enfocado en la ejecución del proyecto: implementación, experimentación, redacción del artículo científico y defensa ante jurado.",
      description_en:
        "Second research seminar focused on project execution: implementation, experimentation, scientific paper writing, and jury defense.",
      topics_es: [
        "Diseño experimental y ablation studies",
        "Implementación de código de investigación",
        "Gestión de experimentos y reproducibilidad",
        "Análisis de resultados y significancia estadística",
        "Escritura de paper completo",
        "LaTeX y Overleaf: formatos IEEE y ACM",
        "Visualización científica",
        "Peer review simulado",
        "Storytelling científico",
        "Defensa ante jurado",
      ],
      topics_en: [
        "Experimental design and ablation studies",
        "Research code implementation",
        "Experiment management and reproducibility",
        "Results analysis and statistical significance",
        "Complete paper writing",
        "LaTeX and Overleaf: IEEE and ACM formats",
        "Scientific visualization",
        "Simulated peer review",
        "Scientific storytelling",
        "Jury defense",
      ],
      deliverables_es: [
        "Repositorio de código documentado",
        "Artículo científico en formato IEEE/ACM",
        "Presentación oral y defensa ante jurado",
        "Poster científico",
      ],
      deliverables_en: [
        "Documented code repository",
        "Scientific paper in IEEE/ACM format",
        "Oral presentation and jury defense",
        "Scientific poster",
      ],
      block: "seminario",
      color: "#10b981",
    },
  ],

  prerequisiteGraph: {
    nodes: [
      // Nivelatorio
      { id: "NIV-01", label: "Fundamentos Python", block: "nivelatorio", position: { x: 200, y: 0 } },
      { id: "NIV-02", label: "Matemáticas para IA", block: "nivelatorio", position: { x: 500, y: 0 } },
      // Semestre I
      { id: "IA-101", label: "Python Avanzado", block: "semestre1", position: { x: 100, y: 150 } },
      { id: "IA-102", label: "Álgebra y Optimización", block: "semestre1", position: { x: 350, y: 150 } },
      { id: "IA-103", label: "Probabilidad y Estadística", block: "semestre1", position: { x: 600, y: 150 } },
      { id: "IA-104", label: "ML I — Fundamentos", block: "semestre1", position: { x: 350, y: 300 } },
      { id: "IA-105", label: "ML II — Avanzado", block: "semestre1", position: { x: 200, y: 450 } },
      { id: "IA-106", label: "Intro Deep Learning", block: "semestre1", position: { x: 500, y: 450 } },
      // Semestre II
      { id: "IA-201", label: "Deep Learning Avanzado", block: "semestre2", position: { x: 100, y: 600 } },
      { id: "IA-202", label: "Visión por Computador", block: "semestre2", position: { x: 350, y: 600 } },
      { id: "IA-203", label: "NLP", block: "semestre2", position: { x: 600, y: 600 } },
      { id: "IA-206", label: "MLOps y Despliegue", block: "semestre2", position: { x: 800, y: 600 } },
      { id: "IA-204", label: "Large Language Models", block: "semestre2", position: { x: 600, y: 750 } },
      { id: "IA-205", label: "IA Generativa", block: "semestre2", position: { x: 350, y: 900 } },
      // Seminarios
      { id: "SEM-01", label: "Seminario Investigación I", block: "seminario", position: { x: 900, y: 0 } },
      { id: "SEM-02", label: "Seminario Investigación II", block: "seminario", position: { x: 900, y: 150 } },
    ],
    edges: [
      { from: "NIV-01", to: "IA-101" },
      { from: "NIV-02", to: "IA-102" },
      { from: "NIV-02", to: "IA-103" },
      { from: "IA-101", to: "IA-104" },
      { from: "IA-102", to: "IA-104" },
      { from: "IA-103", to: "IA-104" },
      { from: "IA-104", to: "IA-105" },
      { from: "IA-104", to: "IA-106" },
      { from: "IA-106", to: "IA-201" },
      { from: "IA-106", to: "IA-202" },
      { from: "IA-106", to: "IA-203" },
      { from: "IA-105", to: "IA-206" },
      { from: "IA-106", to: "IA-206" },
      { from: "IA-203", to: "IA-204" },
      { from: "IA-201", to: "IA-205" },
      { from: "IA-204", to: "IA-205" },
      { from: "SEM-01", to: "SEM-02" },
    ],
  },

  researchProject: {
    phases: [
      {
        phase: 1,
        name_es: "Exploración",
        name_en: "Exploration",
        semester: 1,
        activities_es: [
          "Selección de línea de investigación",
          "Revisión de literatura",
          "Formulación de pregunta de investigación",
          "Diseño metodológico",
          "Presentación del anteproyecto",
        ],
        activities_en: [
          "Research line selection",
          "Literature review",
          "Research question formulation",
          "Methodological design",
          "Pre-project presentation",
        ],
      },
      {
        phase: 2,
        name_es: "Desarrollo",
        name_en: "Development",
        semester: 2,
        activities_es: [
          "Implementación del modelo o sistema",
          "Experimentación e iteración",
          "Análisis de resultados",
          "Redacción del artículo",
        ],
        activities_en: [
          "Model or system implementation",
          "Experimentation and iteration",
          "Results analysis",
          "Paper writing",
        ],
      },
      {
        phase: 3,
        name_es: "Difusión",
        name_en: "Dissemination",
        semester: 2,
        activities_es: [
          "Preparación de presentación final",
          "Defensa ante jurado evaluador",
          "Publicación en repositorio institucional",
        ],
        activities_en: [
          "Final presentation preparation",
          "Defense before evaluation jury",
          "Publication in institutional repository",
        ],
      },
    ],
    finalDeliverables_es: [
      "Repositorio de código documentado",
      "Artículo técnico en formato IEEE/ACM",
      "Presentación oral y defensa",
      "Poster científico",
    ],
    finalDeliverables_en: [
      "Documented code repository",
      "Technical paper in IEEE/ACM format",
      "Oral presentation and defense",
      "Scientific poster",
    ],
    suggestedResearchLines_es: [
      "LLMs para dominios específicos (legal, médico, educativo)",
      "Visión por computador aplicada a la industria",
      "IA generativa responsable",
      "Edge computing e IA en dispositivos embebidos",
      "Sistemas multiagentes con LLMs",
      "Fairness y explicabilidad en modelos de IA",
      "IA aplicada a problemas locales y regionales",
    ],
    suggestedResearchLines_en: [
      "LLMs for specific domains (legal, medical, educational)",
      "Computer vision applied to industry",
      "Responsible generative AI",
      "Edge computing and AI on embedded devices",
      "Multi-agent systems with LLMs",
      "Fairness and explainability in AI models",
      "AI applied to local and regional problems",
    ],
  },

  summary: {
    totalCoursesWithNivelatorio: 16,
    totalCoursesWithout: 14,
    totalHoursWithNivelatorio: 696,
    totalHoursWithout: 600,
    nivelatorioCourses: 2,
    nivelatoryHours: 96,
    semester1Courses: 6,
    semester1Hours: 252,
    semester2Courses: 6,
    semester2Hours: 276,
    seminarCourses: 2,
    seminarHours: 48,
    methodology: "Aprendizaje basado en proyectos (PBL) con enfoque práctico",
    mainLanguage: "Python",
    mainFramework: "PyTorch",
    ecosystem: [
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "PyTorch",
      "TensorFlow",
      "Hugging Face Transformers",
      "LangChain",
      "FastAPI",
      "Docker",
      "MLflow",
      "Git/GitHub",
    ],
  },
};

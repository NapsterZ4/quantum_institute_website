export type Area = "ai" | "robotics" | "quantum";
export type Degree = "PhD" | "MSc";

export interface ProfessorLinks {
  linkedin?: string;
  googleScholar?: string;
  researchGate?: string;
  orcid?: string;
  website?: string;
}

export interface Professor {
  id: string;
  name: string;
  degree: Degree;
  role_es: string;
  role_en: string;
  area: Area;
  university: string;
  bio_es: string;
  bio_en: string;
  specialization_es: string;
  specialization_en: string;
  publications: number;
  yearsResearch: number;
  badges: string[];
  links: ProfessorLinks;
  image: string;
  programs: string[];
}

export const professors: Professor[] = [
  {
    id: "prof-elena-vasquez",
    name: "Dra. Elena Vásquez",
    degree: "PhD",
    role_es: "Directora del Departamento de Inteligencia Artificial",
    role_en: "Director of the Artificial Intelligence Department",
    area: "ai",
    university: "Massachusetts Institute of Technology (MIT)",
    bio_es:
      "Investigadora líder en aprendizaje profundo y redes neuronales con más de 18 años de experiencia en el campo. Ha publicado más de 140 artículos en conferencias y revistas de primer nivel como NeurIPS, ICML y Nature Machine Intelligence. Previamente fue investigadora senior en Google DeepMind.",
    bio_en:
      "Leading researcher in deep learning and neural networks with over 18 years of experience in the field. She has published more than 140 papers in top-tier conferences and journals such as NeurIPS, ICML, and Nature Machine Intelligence. Previously a senior researcher at Google DeepMind.",
    specialization_es: "Aprendizaje Profundo y Redes Neuronales Generativas",
    specialization_en: "Deep Learning and Generative Neural Networks",
    publications: 142,
    yearsResearch: 18,
    badges: ["PhD MIT", "18+ yrs research", "142 publications", "Ex-Google DeepMind"],
    links: {
      linkedin: "https://linkedin.com/in/elena-vasquez",
      googleScholar: "https://scholar.google.com/citations?user=evasquez",
      orcid: "https://orcid.org/0000-0001-0001-0001",
      website: "https://evasquez.ai",
    },
    image: "/images/professors/elena-vasquez.webp",
    programs: ["ruta-ia", "deep-learning-aplicado", "fundamentos-ml"],
  },
  {
    id: "prof-james-chen",
    name: "Dr. James Chen",
    degree: "PhD",
    role_es: "Investigador Principal en Computación Cuántica",
    role_en: "Principal Researcher in Quantum Computing",
    area: "quantum",
    university: "Stanford University",
    bio_es:
      "Pionero en algoritmos cuánticos y corrección de errores cuánticos con 15 años de investigación postdoctoral. Ha colaborado con IBM Quantum y el CERN en proyectos de simulación cuántica de partículas subatómicas. Su trabajo en optimización cuántica ha sido citado más de 4.000 veces.",
    bio_en:
      "Pioneer in quantum algorithms and quantum error correction with 15 years of postdoctoral research. He has collaborated with IBM Quantum and CERN on quantum simulation projects for subatomic particles. His work on quantum optimization has been cited over 4,000 times.",
    specialization_es: "Algoritmos Cuánticos y Corrección de Errores",
    specialization_en: "Quantum Algorithms and Error Correction",
    publications: 98,
    yearsResearch: 15,
    badges: ["PhD Stanford", "15+ yrs research", "98 publications", "IBM Quantum Fellow"],
    links: {
      linkedin: "https://linkedin.com/in/james-chen-quantum",
      googleScholar: "https://scholar.google.com/citations?user=jchen",
      researchGate: "https://www.researchgate.net/profile/James-Chen-Quantum",
      orcid: "https://orcid.org/0000-0002-0002-0002",
    },
    image: "/images/professors/james-chen.webp",
    programs: ["computacion-cuantica", "algoritmos-cuanticos"],
  },
  {
    id: "prof-amara-okafor",
    name: "Dra. Amara Okafor",
    degree: "PhD",
    role_es: "Directora del Laboratorio de Robótica Autónoma",
    role_en: "Director of the Autonomous Robotics Laboratory",
    area: "robotics",
    university: "ETH Zurich",
    bio_es:
      "Experta mundial en sistemas robóticos autónomos y navegación inteligente. Ha liderado proyectos de robótica en la Agencia Espacial Europea (ESA) y en el Laboratorio de Robótica de ETH Zurich. Su investigación se centra en la percepción multimodal para robots en entornos no estructurados.",
    bio_en:
      "World expert in autonomous robotic systems and intelligent navigation. She has led robotics projects at the European Space Agency (ESA) and the ETH Zurich Robotics Lab. Her research focuses on multimodal perception for robots in unstructured environments.",
    specialization_es: "Robótica Autónoma y Percepción Multimodal",
    specialization_en: "Autonomous Robotics and Multimodal Perception",
    publications: 87,
    yearsResearch: 14,
    badges: ["PhD ETH Zurich", "14+ yrs research", "87 publications", "Ex-ESA Robotics"],
    links: {
      linkedin: "https://linkedin.com/in/amara-okafor",
      googleScholar: "https://scholar.google.com/citations?user=aokafor",
      researchGate: "https://www.researchgate.net/profile/Amara-Okafor",
      website: "https://amaraokafor.eth",
    },
    image: "/images/professors/amara-okafor.webp",
    programs: ["robotica-autonoma"],
  },
  {
    id: "prof-ricardo-tanaka",
    name: "Dr. Ricardo Tanaka",
    degree: "PhD",
    role_es: "Profesor Titular de Procesamiento de Lenguaje Natural",
    role_en: "Full Professor of Natural Language Processing",
    area: "ai",
    university: "University of Cambridge",
    bio_es:
      "Referente internacional en procesamiento de lenguaje natural y modelos de lenguaje de gran escala. Durante 12 años ha investigado la comprensión semántica y la generación de texto en múltiples idiomas. Fue investigador visitante en OpenAI y ha contribuido a modelos de lenguaje multilingües de código abierto.",
    bio_en:
      "International authority in natural language processing and large language models. For 12 years he has researched semantic understanding and multilingual text generation. He was a visiting researcher at OpenAI and has contributed to open-source multilingual language models.",
    specialization_es: "Procesamiento de Lenguaje Natural y Modelos de Lenguaje",
    specialization_en: "Natural Language Processing and Language Models",
    publications: 76,
    yearsResearch: 12,
    badges: ["PhD Cambridge", "12+ yrs research", "76 publications", "Visiting Researcher OpenAI"],
    links: {
      linkedin: "https://linkedin.com/in/ricardo-tanaka",
      googleScholar: "https://scholar.google.com/citations?user=rtanaka",
      orcid: "https://orcid.org/0000-0003-0003-0003",
    },
    image: "/images/professors/ricardo-tanaka.webp",
    programs: ["ruta-ia", "procesamiento-lenguaje-natural"],
  },
  {
    id: "prof-sofia-mueller",
    name: "Dra. Sofía Müller",
    degree: "PhD",
    role_es: "Investigadora en Visión por Computador",
    role_en: "Computer Vision Researcher",
    area: "ai",
    university: "Max Planck Institute / Technical University of Munich",
    bio_es:
      "Especialista en visión por computador y aprendizaje por refuerzo visual con una trayectoria de 10 años en investigación aplicada. Ha desarrollado sistemas de detección de objetos en tiempo real utilizados en vehículos autónomos. Colabora activamente con BMW y Siemens en proyectos de visión industrial.",
    bio_en:
      "Specialist in computer vision and visual reinforcement learning with a 10-year track record in applied research. She has developed real-time object detection systems used in autonomous vehicles. She actively collaborates with BMW and Siemens on industrial vision projects.",
    specialization_es: "Visión por Computador y Detección de Objetos en Tiempo Real",
    specialization_en: "Computer Vision and Real-Time Object Detection",
    publications: 64,
    yearsResearch: 10,
    badges: ["PhD TU Munich", "10+ yrs research", "64 publications", "Max Planck Fellow"],
    links: {
      linkedin: "https://linkedin.com/in/sofia-mueller-cv",
      googleScholar: "https://scholar.google.com/citations?user=smueller",
      researchGate: "https://www.researchgate.net/profile/Sofia-Mueller",
    },
    image: "/images/professors/sofia-mueller.webp",
    programs: ["vision-computador-ia", "deep-learning-aplicado"],
  },
  {
    id: "prof-kwame-asante",
    name: "Dr. Kwame Asante",
    degree: "PhD",
    role_es: "Profesor de Aprendizaje Automático",
    role_en: "Professor of Machine Learning",
    area: "ai",
    university: "University of Oxford",
    bio_es:
      "Investigador destacado en aprendizaje automático y optimización estadística con enfoque en aplicaciones biomédicas. Ha desarrollado modelos predictivos para diagnóstico temprano de enfermedades adoptados por hospitales en tres continentes. Miembro electo de la Royal Society de Inteligencia Artificial.",
    bio_en:
      "Distinguished researcher in machine learning and statistical optimization with a focus on biomedical applications. He has developed predictive models for early disease diagnosis adopted by hospitals on three continents. Elected member of the Royal Society of Artificial Intelligence.",
    specialization_es: "Aprendizaje Automático Aplicado a Biomedicina",
    specialization_en: "Machine Learning Applied to Biomedicine",
    publications: 91,
    yearsResearch: 13,
    badges: ["PhD Oxford", "13+ yrs research", "91 publications", "Royal Society Member"],
    links: {
      linkedin: "https://linkedin.com/in/kwame-asante",
      googleScholar: "https://scholar.google.com/citations?user=kasante",
      orcid: "https://orcid.org/0000-0004-0004-0004",
      website: "https://kwameasante.ox.ac.uk",
    },
    image: "/images/professors/kwame-asante.webp",
    programs: ["fundamentos-ml", "ruta-ia"],
  },
  {
    id: "prof-yuki-nakamura",
    name: "Dra. Yuki Nakamura",
    degree: "PhD",
    role_es: "Investigadora Senior en Computación Cuántica",
    role_en: "Senior Researcher in Quantum Computing",
    area: "quantum",
    university: "University of Tokyo / Caltech",
    bio_es:
      "Física teórica especializada en información cuántica y criptografía post-cuántica. Ha realizado contribuciones fundamentales a la teoría de la decoherencia cuántica durante 16 años de investigación. Colaboradora del proyecto de computación cuántica de Google y asesora del gobierno japonés en tecnologías cuánticas.",
    bio_en:
      "Theoretical physicist specialized in quantum information and post-quantum cryptography. She has made fundamental contributions to quantum decoherence theory over 16 years of research. Collaborator on Google's quantum computing project and advisor to the Japanese government on quantum technologies.",
    specialization_es: "Información Cuántica y Criptografía Post-Cuántica",
    specialization_en: "Quantum Information and Post-Quantum Cryptography",
    publications: 120,
    yearsResearch: 16,
    badges: ["PhD Caltech", "16+ yrs research", "120 publications", "Google Quantum AI"],
    links: {
      linkedin: "https://linkedin.com/in/yuki-nakamura-quantum",
      googleScholar: "https://scholar.google.com/citations?user=ynakamura",
      researchGate: "https://www.researchgate.net/profile/Yuki-Nakamura",
      orcid: "https://orcid.org/0000-0005-0005-0005",
    },
    image: "/images/professors/yuki-nakamura.webp",
    programs: ["computacion-cuantica", "algoritmos-cuanticos"],
  },
  {
    id: "prof-carlos-mendoza",
    name: "Dr. Carlos Mendoza",
    degree: "PhD",
    role_es: "Coordinador del Programa de Robótica",
    role_en: "Robotics Program Coordinator",
    area: "robotics",
    university: "Carnegie Mellon University",
    bio_es:
      "Ingeniero e investigador en robótica de manipulación y sistemas hápticos con 11 años de experiencia en la industria y la academia. Lideró el equipo de robótica de Boston Dynamics que desarrolló sistemas de agarre adaptativo. Sus prototipos se utilizan en líneas de producción de Tesla y Amazon Robotics.",
    bio_en:
      "Engineer and researcher in manipulation robotics and haptic systems with 11 years of experience in industry and academia. He led the Boston Dynamics robotics team that developed adaptive grasping systems. His prototypes are used in Tesla and Amazon Robotics production lines.",
    specialization_es: "Robótica de Manipulación y Sistemas Hápticos",
    specialization_en: "Manipulation Robotics and Haptic Systems",
    publications: 53,
    yearsResearch: 11,
    badges: ["PhD Carnegie Mellon", "11+ yrs research", "53 publications", "Ex-Boston Dynamics"],
    links: {
      linkedin: "https://linkedin.com/in/carlos-mendoza-robotics",
      googleScholar: "https://scholar.google.com/citations?user=cmendoza",
      website: "https://carlosmendoza.tech",
    },
    image: "/images/professors/carlos-mendoza.webp",
    programs: ["robotica-autonoma"],
  },
  {
    id: "prof-priya-sharma",
    name: "Dra. Priya Sharma",
    degree: "PhD",
    role_es: "Profesora Asociada de Deep Learning",
    role_en: "Associate Professor of Deep Learning",
    area: "ai",
    university: "Indian Institute of Technology Bombay / UC Berkeley",
    bio_es:
      "Investigadora en arquitecturas de redes neuronales profundas y aprendizaje por transferencia con 9 años de experiencia. Ha desarrollado técnicas de compresión de modelos que reducen el tamaño de redes neuronales en un 80% sin pérdida significativa de precisión. Ganadora del premio Best Paper en CVPR 2023.",
    bio_en:
      "Researcher in deep neural network architectures and transfer learning with 9 years of experience. She has developed model compression techniques that reduce neural network size by 80% without significant accuracy loss. Winner of the Best Paper award at CVPR 2023.",
    specialization_es: "Arquitecturas de Deep Learning y Compresión de Modelos",
    specialization_en: "Deep Learning Architectures and Model Compression",
    publications: 58,
    yearsResearch: 9,
    badges: ["PhD UC Berkeley", "9+ yrs research", "58 publications", "CVPR Best Paper"],
    links: {
      linkedin: "https://linkedin.com/in/priya-sharma-dl",
      googleScholar: "https://scholar.google.com/citations?user=psharma",
      researchGate: "https://www.researchgate.net/profile/Priya-Sharma-DL",
      orcid: "https://orcid.org/0000-0006-0006-0006",
    },
    image: "/images/professors/priya-sharma.webp",
    programs: ["deep-learning-aplicado", "ruta-ia", "vision-computador-ia"],
  },
  {
    id: "prof-lars-eriksson",
    name: "Dr. Lars Eriksson",
    degree: "MSc",
    role_es: "Profesor Adjunto y Líder de Laboratorio de IA Aplicada",
    role_en: "Adjunct Professor and Applied AI Lab Leader",
    area: "ai",
    university: "KTH Royal Institute of Technology, Stockholm",
    bio_es:
      "Experto en ingeniería de machine learning y despliegue de modelos en producción con 8 años de experiencia en la industria tecnológica. Fue director técnico de IA en Spotify, donde lideró sistemas de recomendación a escala global. Especialista en MLOps y arquitecturas de datos para inteligencia artificial.",
    bio_en:
      "Expert in machine learning engineering and model deployment in production with 8 years of experience in the tech industry. He was AI technical director at Spotify, leading recommendation systems at global scale. Specialist in MLOps and data architectures for artificial intelligence.",
    specialization_es: "Ingeniería de ML y Despliegue de Modelos en Producción",
    specialization_en: "ML Engineering and Model Deployment in Production",
    publications: 34,
    yearsResearch: 8,
    badges: ["MSc KTH Stockholm", "8+ yrs research", "34 publications", "Ex-Spotify AI Director"],
    links: {
      linkedin: "https://linkedin.com/in/lars-eriksson-ml",
      googleScholar: "https://scholar.google.com/citations?user=leriksson",
      website: "https://larseriksson.dev",
    },
    image: "/images/professors/lars-eriksson.webp",
    programs: ["fundamentos-ml", "ruta-ia", "procesamiento-lenguaje-natural"],
  },
];

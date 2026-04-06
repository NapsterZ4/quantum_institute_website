export type ResearchArea = "ai" | "robotics" | "quantum";
export type ProjectStatus = "active" | "completed";

export interface ResearchLine {
  id: string;
  title_es: string;
  title_en: string;
  description_es: string;
  description_en: string;
  area: ResearchArea;
  icon: string;
}

export interface Publication {
  title: string;
  authors: string;
  journal: string;
  year: number;
  url?: string;
}

export interface ResearchProject {
  id: string;
  title_es: string;
  title_en: string;
  abstract_es: string;
  abstract_en: string;
  area: ResearchArea;
  leadResearcherId: string;
  status: ProjectStatus;
  year: number;
  publications: Publication[];
  image: string;
}

export const researchLines: ResearchLine[] = [
  {
    id: "line-ai",
    title_es: "Inteligencia Artificial Aplicada",
    title_en: "Applied Artificial Intelligence",
    description_es:
      "Investigamos el desarrollo y la aplicación de modelos de inteligencia artificial avanzados para resolver problemas complejos en ciencia, industria y sociedad. Nuestro enfoque abarca desde modelos de lenguaje especializados y aprendizaje profundo hasta sistemas de IA explicable y ética algorítmica.",
    description_en:
      "We research the development and application of advanced artificial intelligence models to solve complex problems in science, industry, and society. Our focus spans from specialized language models and deep learning to explainable AI systems and algorithmic ethics.",
    area: "ai",
    icon: "Brain",
  },
  {
    id: "line-robotics",
    title_es: "Sistemas Autónomos Inteligentes",
    title_en: "Intelligent Autonomous Systems",
    description_es:
      "Desarrollamos sistemas robóticos autónomos capaces de operar en entornos dinámicos y no estructurados. Combinamos percepción multimodal, planificación de movimiento y aprendizaje por refuerzo para crear robots que interactúan de forma segura y eficiente con humanos y su entorno.",
    description_en:
      "We develop autonomous robotic systems capable of operating in dynamic and unstructured environments. We combine multimodal perception, motion planning, and reinforcement learning to create robots that interact safely and efficiently with humans and their surroundings.",
    area: "robotics",
    icon: "Bot",
  },
  {
    id: "line-quantum",
    title_es: "Computación Cuántica y Optimización",
    title_en: "Quantum Computing and Optimization",
    description_es:
      "Exploramos el potencial de la computación cuántica para resolver problemas de optimización intratables con métodos clásicos. Diseñamos algoritmos cuánticos y cuántico-clásicos híbridos con aplicaciones en logística, criptografía, simulación molecular y ciencia de materiales.",
    description_en:
      "We explore the potential of quantum computing to solve optimization problems intractable with classical methods. We design quantum and hybrid quantum-classical algorithms with applications in logistics, cryptography, molecular simulation, and materials science.",
    area: "quantum",
    icon: "Atom",
  },
];

export const researchProjects: ResearchProject[] = [
  {
    id: "project-1",
    title_es:
      "Modelos de Lenguaje Especializados para Descubrimiento Científico",
    title_en: "Specialized Language Models for Scientific Discovery",
    abstract_es:
      "Este proyecto investiga el diseño y entrenamiento de modelos de lenguaje de gran escala ajustados específicamente para dominios científicos, con énfasis en física cuántica y biología molecular. Se busca desarrollar sistemas capaces de asistir en la generación de hipótesis, análisis de literatura y diseño experimental automatizado, superando las limitaciones de los modelos generalistas actuales.",
    abstract_en:
      "This project investigates the design and training of large-scale language models fine-tuned specifically for scientific domains, with emphasis on quantum physics and molecular biology. The goal is to develop systems capable of assisting in hypothesis generation, literature analysis, and automated experimental design, overcoming the limitations of current generalist models.",
    area: "ai",
    leadResearcherId: "prof-elena-vasquez",
    status: "active",
    year: 2025,
    publications: [
      {
        title:
          "Domain-Adaptive Pre-Training for Scientific Language Understanding",
        authors: "Vásquez, E., Chen, J., Sharma, P.",
        journal: "Nature Machine Intelligence",
        year: 2025,
        url: "https://doi.org/10.1038/s42256-025-00123",
      },
      {
        title:
          "SciLLM: A Benchmark for Evaluating Language Models in Scientific Reasoning",
        authors: "Vásquez, E., Okafor, A.",
        journal: "Proceedings of NeurIPS 2025",
        year: 2025,
      },
    ],
    image: "/images/research/llm-cientifico.jpg",
  },
  {
    id: "project-2",
    title_es:
      "Navegación Autónoma en Entornos No Estructurados mediante Aprendizaje por Refuerzo",
    title_en:
      "Autonomous Navigation in Unstructured Environments via Reinforcement Learning",
    abstract_es:
      "Desarrollamos un marco de aprendizaje por refuerzo profundo para la navegación autónoma de robots móviles en entornos industriales no estructurados. El sistema integra percepción visual, sensores LIDAR y retroalimentación táctil para lograr navegación robusta en presencia de obstáculos dinámicos y condiciones de iluminación variables.",
    abstract_en:
      "We develop a deep reinforcement learning framework for autonomous navigation of mobile robots in unstructured industrial environments. The system integrates visual perception, LIDAR sensors, and tactile feedback to achieve robust navigation in the presence of dynamic obstacles and variable lighting conditions.",
    area: "robotics",
    leadResearcherId: "prof-ricardo-tanaka",
    status: "active",
    year: 2024,
    publications: [
      {
        title:
          "Adaptive Reinforcement Learning for Industrial Robot Navigation",
        authors: "Tanaka, R., Asante, K., Nakamura, Y.",
        journal: "IEEE Transactions on Robotics",
        year: 2025,
        url: "https://doi.org/10.1109/TRO.2025.00456",
      },
      {
        title: "Multi-Sensor Fusion for Robust Autonomous Navigation",
        authors: "Tanaka, R., Nakamura, Y.",
        journal: "Robotics and Autonomous Systems",
        year: 2024,
      },
    ],
    image: "/images/research/navegacion-autonoma.jpg",
  },
  {
    id: "project-3",
    title_es:
      "Algoritmos Cuánticos Híbridos para Optimización de Cadenas de Suministro",
    title_en:
      "Hybrid Quantum Algorithms for Supply Chain Optimization",
    abstract_es:
      "Este proyecto diseña e implementa algoritmos cuántico-clásicos híbridos basados en QAOA y VQE para resolver problemas de optimización combinatoria en cadenas de suministro globales. Los resultados demuestran ventajas computacionales prácticas frente a métodos clásicos en instancias de tamaño medio, con evaluación en hardware cuántico real de múltiples plataformas.",
    abstract_en:
      "This project designs and implements hybrid quantum-classical algorithms based on QAOA and VQE to solve combinatorial optimization problems in global supply chains. Results demonstrate practical computational advantages over classical methods on medium-sized instances, with evaluation on real quantum hardware across multiple platforms.",
    area: "quantum",
    leadResearcherId: "prof-lars-eriksson",
    status: "active",
    year: 2024,
    publications: [
      {
        title:
          "Improved QAOA for Supply Chain Optimization on Near-Term Quantum Devices",
        authors: "Eriksson, L., Mendoza, C., Mueller, S.",
        journal: "Physical Review Applied",
        year: 2025,
        url: "https://doi.org/10.1103/PhysRevApplied.21.034012",
      },
      {
        title:
          "Benchmarking Hybrid Quantum-Classical Algorithms for Logistics Optimization",
        authors: "Eriksson, L., Mendoza, C.",
        journal: "Quantum Science and Technology",
        year: 2024,
      },
      {
        title:
          "Noise-Resilient Variational Quantum Eigensolver for Industrial Applications",
        authors: "Eriksson, L., Sharma, P.",
        journal: "npj Quantum Information",
        year: 2024,
        url: "https://doi.org/10.1038/s41534-024-00789",
      },
    ],
    image: "/images/research/quantum-supply-chain.jpg",
  },
  {
    id: "project-4",
    title_es: "IA Explicable para Diagnóstico Médico Asistido",
    title_en: "Explainable AI for Assisted Medical Diagnosis",
    abstract_es:
      "Investigamos métodos de inteligencia artificial explicable (XAI) aplicados a sistemas de diagnóstico médico asistido por computadora. El proyecto desarrolla técnicas de interpretabilidad que permiten a los profesionales de la salud comprender y confiar en las recomendaciones generadas por modelos de aprendizaje profundo en el análisis de imágenes médicas.",
    abstract_en:
      "We investigate explainable artificial intelligence (XAI) methods applied to computer-assisted medical diagnostic systems. The project develops interpretability techniques that enable healthcare professionals to understand and trust recommendations generated by deep learning models in medical image analysis.",
    area: "ai",
    leadResearcherId: "prof-amara-okafor",
    status: "completed",
    year: 2023,
    publications: [
      {
        title:
          "Attention-Based Explainability in Medical Image Classification",
        authors: "Okafor, A., Vásquez, E., Sharma, P.",
        journal: "Medical Image Analysis",
        year: 2024,
        url: "https://doi.org/10.1016/j.media.2024.01234",
      },
      {
        title:
          "Trust and Transparency in AI-Assisted Diagnostics: A Clinical Study",
        authors: "Okafor, A., Chen, J.",
        journal: "The Lancet Digital Health",
        year: 2024,
      },
    ],
    image: "/images/research/xai-diagnostico.jpg",
  },
  {
    id: "project-5",
    title_es:
      "Manipulación Robótica Colaborativa con Aprendizaje por Demostración",
    title_en:
      "Collaborative Robotic Manipulation with Learning from Demonstration",
    abstract_es:
      "Este proyecto completado desarrolló un sistema de aprendizaje por demostración que permite a robots industriales adquirir nuevas habilidades de manipulación observando a operadores humanos. El enfoque combina redes neuronales de grafos con modelos de atención para generalizar movimientos aprendidos a objetos y configuraciones previamente no vistos.",
    abstract_en:
      "This completed project developed a learning-from-demonstration system that enables industrial robots to acquire new manipulation skills by observing human operators. The approach combines graph neural networks with attention models to generalize learned movements to previously unseen objects and configurations.",
    area: "robotics",
    leadResearcherId: "prof-yuki-nakamura",
    status: "completed",
    year: 2023,
    publications: [
      {
        title:
          "Graph Neural Networks for Generalizable Robotic Manipulation",
        authors: "Nakamura, Y., Tanaka, R., Asante, K.",
        journal: "International Journal of Robotics Research",
        year: 2024,
        url: "https://doi.org/10.1177/02783649241234567",
      },
    ],
    image: "/images/research/manipulacion-colaborativa.jpg",
  },
  {
    id: "project-6",
    title_es:
      "Corrección de Errores Cuánticos para Computación Tolerante a Fallos",
    title_en:
      "Quantum Error Correction for Fault-Tolerant Computing",
    abstract_es:
      "Investigamos nuevos códigos de corrección de errores cuánticos que reducen significativamente el número de qubits físicos necesarios para implementar computación cuántica tolerante a fallos. Nuestro enfoque se centra en códigos topológicos adaptados a las arquitecturas de hardware cuántico actuales, con validación experimental en procesadores superconductores.",
    abstract_en:
      "We investigate new quantum error correction codes that significantly reduce the number of physical qubits required to implement fault-tolerant quantum computing. Our approach focuses on topological codes adapted to current quantum hardware architectures, with experimental validation on superconducting processors.",
    area: "quantum",
    leadResearcherId: "prof-carlos-mendoza",
    status: "active",
    year: 2025,
    publications: [
      {
        title:
          "Reduced-Overhead Topological Codes for Near-Term Quantum Processors",
        authors: "Mendoza, C., Eriksson, L.",
        journal: "Physical Review Letters",
        year: 2025,
        url: "https://doi.org/10.1103/PhysRevLett.134.050601",
      },
      {
        title:
          "Experimental Validation of Adaptive Surface Codes on Superconducting Hardware",
        authors: "Mendoza, C., Eriksson, L., Mueller, S.",
        journal: "Nature Physics",
        year: 2025,
      },
    ],
    image: "/images/research/correccion-errores-cuanticos.jpg",
  },
];

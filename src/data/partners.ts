export type PartnerTier = "strategic" | "academic" | "technology";

export interface Partner {
  id: string;
  name: string;
  logo: string;
  url: string;
  tier: PartnerTier;
  description_es: string;
  description_en: string;
}

export const partners: Partner[] = [
  {
    id: "mit",
    name: "MIT",
    logo: "/images/partners/mit-logo.svg",
    url: "https://www.mit.edu",
    tier: "academic",
    description_es:
      "Colaboracion en investigacion de computacion cuantica y algoritmos avanzados con el MIT Computer Science and Artificial Intelligence Laboratory.",
    description_en:
      "Quantum computing and advanced algorithms research collaboration with the MIT Computer Science and Artificial Intelligence Laboratory.",
  },
  {
    id: "stanford",
    name: "Stanford University",
    logo: "/images/partners/stanford-logo.svg",
    url: "https://www.stanford.edu",
    tier: "academic",
    description_es:
      "Programas conjuntos de investigacion en aprendizaje profundo y sistemas autonomos con el Stanford AI Lab.",
    description_en:
      "Joint research programs in deep learning and autonomous systems with the Stanford AI Lab.",
  },
  {
    id: "deepmind",
    name: "DeepMind",
    logo: "/images/partners/deepmind-logo.svg",
    url: "https://deepmind.google",
    tier: "strategic",
    description_es:
      "Alianza estrategica para el desarrollo de modelos de inteligencia artificial general y aprendizaje por refuerzo.",
    description_en:
      "Strategic alliance for the development of artificial general intelligence models and reinforcement learning.",
  },
  {
    id: "cern",
    name: "CERN",
    logo: "/images/partners/cern-logo.svg",
    url: "https://home.cern",
    tier: "strategic",
    description_es:
      "Colaboracion en simulaciones cuanticas aplicadas a fisica de particulas y procesamiento de datos a gran escala.",
    description_en:
      "Collaboration on quantum simulations applied to particle physics and large-scale data processing.",
  },
  {
    id: "max-planck",
    name: "Max Planck Institute",
    logo: "/images/partners/max-planck-logo.svg",
    url: "https://www.mpg.de/en",
    tier: "academic",
    description_es:
      "Intercambio academico e investigacion conjunta en sistemas inteligentes y robotica cognitiva.",
    description_en:
      "Academic exchange and joint research in intelligent systems and cognitive robotics.",
  },
  {
    id: "ibm-research",
    name: "IBM Research",
    logo: "/images/partners/ibm-research-logo.svg",
    url: "https://research.ibm.com",
    tier: "technology",
    description_es:
      "Acceso a infraestructura de computacion cuantica IBM Quantum y desarrollo conjunto de algoritmos cuanticos.",
    description_en:
      "Access to IBM Quantum computing infrastructure and joint development of quantum algorithms.",
  },
  {
    id: "google-ai",
    name: "Google AI",
    logo: "/images/partners/google-ai-logo.svg",
    url: "https://ai.google",
    tier: "technology",
    description_es:
      "Programas de investigacion en modelos de lenguaje de gran escala, vision por computadora y sistemas de IA responsable.",
    description_en:
      "Research programs in large-scale language models, computer vision, and responsible AI systems.",
  },
  {
    id: "microsoft-research",
    name: "Microsoft Research",
    logo: "/images/partners/microsoft-research-logo.svg",
    url: "https://www.microsoft.com/en-us/research",
    tier: "technology",
    description_es:
      "Colaboracion en computacion cuantica topologica, herramientas de desarrollo de IA y Azure Quantum.",
    description_en:
      "Collaboration on topological quantum computing, AI development tools, and Azure Quantum.",
  },
];

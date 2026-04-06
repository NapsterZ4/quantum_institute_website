export interface FounderLink {
  platform: string;
  url: string;
  icon: string;
  label: string;
}

export interface FounderBadge {
  label: string;
  type: "phd" | "award" | "certification";
}

export interface Founder {
  id: string;
  name: string;
  title_es: string;
  title_en: string;
  role_es: string;
  role_en: string;
  image: string;
  bio_es: string;
  bio_en: string;
  badges: FounderBadge[];
  links: FounderLink[];
}

export const founders: Founder[] = [
  {
    id: "alejandro-reyes",
    name: "Dr. Alejandro Reyes Montero",
    title_es: "Co-Fundador & CEO",
    title_en: "Co-Founder & CEO",
    role_es: "Director Ejecutivo",
    role_en: "Chief Executive Officer",
    image: "/images/founders/alejandro-reyes.jpg",
    bio_es:
      "El Dr. Alejandro Reyes Montero es un lider visionario en educacion tecnologica con mas de dos decadas de experiencia en la interseccion de la academia y la industria. Antes de cofundar Quantum Institute, ocupo cargos ejecutivos en Google X y fue Vicepresidente Senior de Innovacion en Siemens Technology, donde lidero iniciativas globales de transformacion digital que impactaron a mas de 40 paises.\n\nSu vision de crear un centro de investigacion de clase mundial en Latinoamerica nacio de su conviccion de que el talento cientifico no tiene fronteras. Bajo su liderazgo, Quantum Institute ha establecido alianzas estrategicas con las instituciones de investigacion mas prestigiosas del mundo y ha formado a mas de 500 profesionales que hoy lideran equipos en empresas como DeepMind, Tesla y IBM.\n\nAlejandro es miembro del consejo asesor del World Economic Forum en tecnologias emergentes, forma parte del directorio de la Fundacion XPRIZE y ha sido reconocido por MIT Technology Review como uno de los 35 innovadores menores de 50 anos en America Latina. Es autor de dos libros sobre el futuro de la educacion en inteligencia artificial.",
    bio_en:
      "Dr. Alejandro Reyes Montero is a visionary leader in technology education with over two decades of experience at the intersection of academia and industry. Before co-founding Quantum Institute, he held executive positions at Google X and served as Senior Vice President of Innovation at Siemens Technology, where he led global digital transformation initiatives impacting more than 40 countries.\n\nHis vision of creating a world-class research center in Latin America was born from his conviction that scientific talent knows no borders. Under his leadership, Quantum Institute has established strategic alliances with the most prestigious research institutions in the world and has trained over 500 professionals who now lead teams at companies such as DeepMind, Tesla, and IBM.\n\nAlejandro serves on the advisory board of the World Economic Forum on emerging technologies, is a board member of the XPRIZE Foundation, and has been recognized by MIT Technology Review as one of the 35 innovators under 50 in Latin America. He is the author of two books on the future of education in artificial intelligence.",
    badges: [],
    links: [
      {
        platform: "linkedin",
        url: "https://www.linkedin.com/in/alejandro-reyes-montero",
        icon: "linkedin",
        label: "LinkedIn",
      },
      {
        platform: "twitter",
        url: "https://x.com/areyesmontero",
        icon: "x-twitter",
        label: "X (Twitter)",
      },
      {
        platform: "email",
        url: "mailto:areyes@quantuminstitute.org",
        icon: "mail",
        label: "Email",
      },
    ],
  },
  {
    id: "isabella-chen-nakamura",
    name: "Dra. Isabella Chen-Nakamura",
    title_es: "Co-Fundadora & Directora de Investigacion",
    title_en: "Co-Founder & Chief Research Officer",
    role_es: "Directora de Investigacion",
    role_en: "Chief Research Officer",
    image: "/images/founders/isabella-chen-nakamura.jpg",
    bio_es:
      "La Dra. Isabella Chen-Nakamura es una cientifica computacional de renombre internacional especializada en neurociencia computacional e inteligencia artificial. Obtuvo su doctorado en Neurociencia Computacional en la Universidad de Cambridge, donde su investigacion doctoral sobre redes neuronales biologicamente inspiradas recibio el premio Turing Award for Outstanding Doctoral Research y fue publicada en Nature Neuroscience.\n\nAntes de cofundar Quantum Institute, Isabella fue Directora de Investigacion en DeepMind durante seis anos, donde lidero el equipo de Neuroscience-Inspired AI que desarrollo arquitecturas de aprendizaje por refuerzo basadas en mecanismos cognitivos humanos. Es autora de mas de 40 publicaciones en revistas de alto impacto como Nature, Science, y NeurIPS, y su trabajo ha acumulado mas de 12,000 citaciones academicas.\n\nIsabella es una defensora apasionada de la diversidad en STEM y ha creado programas de mentoria que han apoyado a mas de 200 mujeres investigadoras en todo el mundo. Actualmente dirige la estrategia de investigacion del instituto, supervisando laboratorios de vanguardia en aprendizaje automatico, robotica cognitiva y algoritmos cuanticos, y mantiene colaboraciones activas con el MIT, Stanford y el Max Planck Institute.",
    bio_en:
      "Dr. Isabella Chen-Nakamura is an internationally renowned computational scientist specializing in computational neuroscience and artificial intelligence. She earned her PhD in Computational Neuroscience from the University of Cambridge, where her doctoral research on biologically inspired neural networks received the Turing Award for Outstanding Doctoral Research and was published in Nature Neuroscience.\n\nBefore co-founding Quantum Institute, Isabella served as Research Director at DeepMind for six years, where she led the Neuroscience-Inspired AI team that developed reinforcement learning architectures based on human cognitive mechanisms. She has authored over 40 publications in high-impact journals including Nature, Science, and NeurIPS, and her work has accumulated more than 12,000 academic citations.\n\nIsabella is a passionate advocate for diversity in STEM and has created mentorship programs that have supported over 200 women researchers worldwide. She currently leads the institute's research strategy, overseeing cutting-edge laboratories in machine learning, cognitive robotics, and quantum algorithms, and maintains active collaborations with MIT, Stanford, and the Max Planck Institute.",
    badges: [
      {
        label: "PhD in Computational Neuroscience",
        type: "phd",
      },
    ],
    links: [
      {
        platform: "linkedin",
        url: "https://www.linkedin.com/in/isabella-chen-nakamura",
        icon: "linkedin",
        label: "LinkedIn",
      },
      {
        platform: "google-scholar",
        url: "https://scholar.google.com/citations?user=placeholder",
        icon: "graduation-cap",
        label: "Google Scholar",
      },
      {
        platform: "researchgate",
        url: "https://www.researchgate.net/profile/Isabella-Chen-Nakamura",
        icon: "flask",
        label: "ResearchGate",
      },
      {
        platform: "orcid",
        url: "https://orcid.org/0000-0000-0000-0000",
        icon: "id-badge",
        label: "ORCID",
      },
    ],
  },
];

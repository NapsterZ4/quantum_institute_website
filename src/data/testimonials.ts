export interface Testimonial {
  id: string;
  name: string;
  role_es: string;
  role_en: string;
  company: string;
  program_es: string;
  program_en: string;
  quote_es: string;
  quote_en: string;
  image: string;
  graduationYear: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Sofia Martinez Delgado",
    role_es: "Ingeniera Senior de Machine Learning",
    role_en: "Senior Machine Learning Engineer",
    company: "DeepMind",
    program_es: "Maestria en Inteligencia Artificial",
    program_en: "Master's in Artificial Intelligence",
    quote_es:
      "Quantum Institute transformo por completo mi perspectiva sobre la inteligencia artificial. La combinacion de rigor academico con proyectos de investigacion aplicada me preparo para enfrentar los desafios mas complejos de la industria. Hoy lidero un equipo de investigacion en DeepMind y cada dia aplico las bases que construi en el instituto.",
    quote_en:
      "Quantum Institute completely transformed my perspective on artificial intelligence. The combination of academic rigor with applied research projects prepared me to face the most complex challenges in the industry. Today I lead a research team at DeepMind and every day I apply the foundations I built at the institute.",
    image: "/images/testimonials/sofia-martinez.jpg",
    graduationYear: 2021,
  },
  {
    id: "testimonial-2",
    name: "James Okonkwo",
    role_es: "Director de Robotica",
    role_en: "Director of Robotics",
    company: "Boston Dynamics",
    program_es: "Especializacion en Robotica Autonoma",
    program_en: "Specialization in Autonomous Robotics",
    quote_es:
      "Lo que distingue a Quantum Institute de otras instituciones es su enfoque en la investigacion colaborativa internacional. Trabaje con companeros de 15 paises diferentes en proyectos reales de robotica autonoma, lo cual me dio una perspectiva global que ha sido invaluable en mi carrera. Los laboratorios del instituto son de nivel mundial.",
    quote_en:
      "What sets Quantum Institute apart from other institutions is its focus on international collaborative research. I worked with peers from 15 different countries on real autonomous robotics projects, which gave me a global perspective that has been invaluable in my career. The institute's laboratories are world-class.",
    image: "/images/testimonials/james-okonkwo.jpg",
    graduationYear: 2020,
  },
  {
    id: "testimonial-3",
    name: "Mei-Lin Zhang",
    role_es: "Investigadora en Computacion Cuantica",
    role_en: "Quantum Computing Researcher",
    company: "IBM Quantum",
    program_es: "Doctorado en Computacion Cuantica",
    program_en: "PhD in Quantum Computing",
    quote_es:
      "Mi experiencia doctoral en Quantum Institute fue extraordinaria. La orientacion de la Dra. Chen-Nakamura y el acceso a hardware cuantico de ultima generacion me permitieron publicar tres articulos en revistas de alto impacto antes de graduarme. El instituto me dio las herramientas para liderar la siguiente revolucion tecnologica.",
    quote_en:
      "My doctoral experience at Quantum Institute was extraordinary. Dr. Chen-Nakamura's mentorship and access to cutting-edge quantum hardware allowed me to publish three papers in high-impact journals before graduating. The institute gave me the tools to lead the next technological revolution.",
    image: "/images/testimonials/mei-lin-zhang.jpg",
    graduationYear: 2022,
  },
  {
    id: "testimonial-4",
    name: "Carlos Eduardo Vasconcelos",
    role_es: "Co-Fundador & CTO",
    role_en: "Co-Founder & CTO",
    company: "NeuroPath AI",
    program_es: "Maestria en Inteligencia Artificial",
    program_en: "Master's in Artificial Intelligence",
    quote_es:
      "Quantum Institute no solo me enseno las habilidades tecnicas que necesitaba, sino que tambien me inspiro a emprender. El ecosistema de innovacion del instituto, junto con su red de mentores y contactos en la industria, me dio la confianza para cofundar mi propia startup de IA aplicada a la salud. Hoy tenemos presencia en seis paises.",
    quote_en:
      "Quantum Institute not only taught me the technical skills I needed but also inspired me to become an entrepreneur. The institute's innovation ecosystem, along with its network of mentors and industry contacts, gave me the confidence to co-found my own AI startup applied to healthcare. Today we have a presence in six countries.",
    image: "/images/testimonials/carlos-vasconcelos.jpg",
    graduationYear: 2019,
  },
  {
    id: "testimonial-5",
    name: "Aisha Patel",
    role_es: "Cientifica de Datos Principal",
    role_en: "Principal Data Scientist",
    company: "Tesla Autonomous",
    program_es: "Especializacion en Robotica Autonoma",
    program_en: "Specialization in Autonomous Robotics",
    quote_es:
      "La calidad de los profesores en Quantum Institute es incomparable. Cada uno de ellos es un lider activo en su campo de investigacion, lo que significa que aprendes directamente de las personas que estan definiendo el futuro de la tecnologia. Las pasantias integradas con empresas como Tesla y Google fueron determinantes en mi trayectoria profesional.",
    quote_en:
      "The quality of professors at Quantum Institute is unmatched. Each one is an active leader in their research field, which means you learn directly from the people who are defining the future of technology. The integrated internships with companies like Tesla and Google were decisive in my professional trajectory.",
    image: "/images/testimonials/aisha-patel.jpg",
    graduationYear: 2023,
  },
  {
    id: "testimonial-6",
    name: "Erik Johansson",
    role_es: "Investigador Postdoctoral",
    role_en: "Postdoctoral Researcher",
    company: "CERN",
    program_es: "Doctorado en Computacion Cuantica",
    program_en: "PhD in Quantum Computing",
    quote_es:
      "Elegir Quantum Institute para mi doctorado fue la mejor decision de mi carrera academica. La colaboracion directa con el CERN y el acceso a recursos computacionales avanzados me permitieron realizar simulaciones cuanticas que habrian sido imposibles en otro lugar. El ambiente multidisciplinario del instituto fomenta una creatividad cientifica unica.",
    quote_en:
      "Choosing Quantum Institute for my PhD was the best decision of my academic career. The direct collaboration with CERN and access to advanced computational resources allowed me to perform quantum simulations that would have been impossible elsewhere. The institute's multidisciplinary environment fosters a unique scientific creativity.",
    image: "/images/testimonials/erik-johansson.jpg",
    graduationYear: 2024,
  },
];

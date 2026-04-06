export type BlogCategory = "ai" | "robotics" | "quantum" | "research" | "news";

export interface BlogAuthor {
  name: string;
  role_es: string;
  role_en: string;
  image: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title_es: string;
  title_en: string;
  excerpt_es: string;
  excerpt_en: string;
  content_es: string;
  content_en: string;
  category: BlogCategory;
  author: BlogAuthor;
  date: string;
  readingTime: number;
  image: string;
  featured: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: "blog-1",
    slug: "futuro-llms-investigacion-cientifica",
    title_es: "El Futuro de los LLMs en la Investigación Científica",
    title_en: "The Future of LLMs in Scientific Research",
    excerpt_es:
      "Exploramos cómo los grandes modelos de lenguaje están revolucionando la forma en que se conduce la investigación científica, desde la revisión de literatura hasta la generación de hipótesis.",
    excerpt_en:
      "We explore how large language models are revolutionizing the way scientific research is conducted, from literature review to hypothesis generation.",
    content_es: `Los grandes modelos de lenguaje (LLMs) han dejado de ser simples herramientas de generación de texto para convertirse en asistentes fundamentales en el proceso de investigación científica. En el Quantum Institute, hemos integrado estas tecnologías en nuestros flujos de trabajo de investigación, observando mejoras significativas en la velocidad y calidad del análisis bibliográfico.

Uno de los avances más prometedores es la capacidad de los LLMs para sintetizar información de miles de artículos científicos en cuestión de minutos. Nuestros investigadores han desarrollado pipelines especializados que combinan modelos de lenguaje con bases de datos de conocimiento cuántico, permitiendo identificar conexiones interdisciplinarias que anteriormente pasaban desapercibidas.

Sin embargo, el uso de LLMs en la ciencia plantea desafíos importantes. La verificabilidad de los resultados, el sesgo en los datos de entrenamiento y la tendencia a generar información plausible pero incorrecta son problemas que requieren protocolos rigurosos de validación. En nuestro laboratorio, hemos establecido un marco de verificación en tres etapas que combina revisión automatizada con supervisión humana experta.

El futuro apunta hacia modelos especializados por dominio científico, entrenados con corpus curados y capaces de razonar sobre principios fundamentales. En el Quantum Institute estamos liderando esta transición, desarrollando LLMs ajustados específicamente para física cuántica y robótica autónoma.`,
    content_en: `Large language models (LLMs) have evolved beyond simple text generation tools to become fundamental assistants in the scientific research process. At Quantum Institute, we have integrated these technologies into our research workflows, observing significant improvements in the speed and quality of bibliographic analysis.

One of the most promising advances is the ability of LLMs to synthesize information from thousands of scientific articles in a matter of minutes. Our researchers have developed specialized pipelines that combine language models with quantum knowledge databases, enabling the identification of interdisciplinary connections that previously went unnoticed.

However, the use of LLMs in science poses significant challenges. The verifiability of results, bias in training data, and the tendency to generate plausible but incorrect information are problems that require rigorous validation protocols. In our laboratory, we have established a three-stage verification framework that combines automated review with expert human oversight.

The future points toward domain-specific scientific models, trained on curated corpora and capable of reasoning about fundamental principles. At Quantum Institute, we are leading this transition, developing LLMs fine-tuned specifically for quantum physics and autonomous robotics.`,
    category: "ai",
    author: {
      name: "Dra. Elena Vásquez",
      role_es: "Directora del Departamento de IA",
      role_en: "Director of the AI Department",
      image: "/images/blog/authors/elena-vasquez.jpg",
    },
    date: "2025-11-15T10:00:00Z",
    readingTime: 8,
    image: "/images/blog/llms-investigacion.jpg",
    featured: true,
  },
  {
    id: "blog-2",
    slug: "robotica-autonoma-laboratorio-industria",
    title_es: "Robótica Autónoma: Del Laboratorio a la Industria",
    title_en: "Autonomous Robotics: From Lab to Industry",
    excerpt_es:
      "Analizamos la transición de los sistemas robóticos autónomos desde entornos de investigación controlados hacia aplicaciones industriales reales y los retos que esto implica.",
    excerpt_en:
      "We analyze the transition of autonomous robotic systems from controlled research environments to real industrial applications and the challenges this entails.",
    content_es: `La robótica autónoma ha alcanzado un punto de inflexión donde los avances logrados en laboratorios de investigación comienzan a traducirse en soluciones industriales viables. En el Quantum Institute, nuestro departamento de robótica ha trabajado durante los últimos tres años en cerrar la brecha entre prototipos experimentales y sistemas desplegables en entornos productivos.

El principal desafío radica en la robustez. Un robot que funciona perfectamente en condiciones de laboratorio controladas puede fallar ante las variables impredecibles de un entorno industrial real: iluminación cambiante, superficies irregulares, interacción con trabajadores humanos y maquinaria en movimiento. Nuestro enfoque de aprendizaje por refuerzo adaptativo ha demostrado resultados excepcionales en pruebas piloto con tres empresas del sector manufacturero.

La integración de sistemas de percepción multimodal, combinando visión por computadora con sensores LIDAR y retroalimentación táctil, ha permitido a nuestros robots alcanzar niveles de autonomía comparables a los operadores humanos en tareas de ensamblaje complejo. Los datos recopilados durante estas pruebas alimentan continuamente nuestros modelos de aprendizaje automático.

Mirando hacia adelante, la convergencia entre robótica autónoma e inteligencia artificial generativa abre posibilidades fascinantes. Robots capaces de entender instrucciones en lenguaje natural y adaptarse a nuevas tareas sin reprogramación explícita representan la próxima frontera, y nuestro equipo ya está trabajando en los primeros prototipos funcionales.`,
    content_en: `Autonomous robotics has reached a tipping point where advances achieved in research laboratories are beginning to translate into viable industrial solutions. At Quantum Institute, our robotics department has worked over the past three years to bridge the gap between experimental prototypes and deployable systems in production environments.

The main challenge lies in robustness. A robot that works perfectly under controlled laboratory conditions can fail when faced with the unpredictable variables of a real industrial environment: changing lighting, irregular surfaces, interaction with human workers, and moving machinery. Our adaptive reinforcement learning approach has demonstrated exceptional results in pilot tests with three manufacturing sector companies.

The integration of multimodal perception systems, combining computer vision with LIDAR sensors and tactile feedback, has enabled our robots to achieve autonomy levels comparable to human operators in complex assembly tasks. The data collected during these tests continuously feeds our machine learning models.

Looking ahead, the convergence between autonomous robotics and generative artificial intelligence opens fascinating possibilities. Robots capable of understanding natural language instructions and adapting to new tasks without explicit reprogramming represent the next frontier, and our team is already working on the first functional prototypes.`,
    category: "robotics",
    author: {
      name: "Dr. Ricardo Tanaka",
      role_es: "Investigador Principal en Robótica",
      role_en: "Lead Robotics Researcher",
      image: "/images/blog/authors/ricardo-tanaka.jpg",
    },
    date: "2025-10-28T14:30:00Z",
    readingTime: 7,
    image: "/images/blog/robotica-industria.jpg",
    featured: false,
  },
  {
    id: "blog-3",
    slug: "avances-computacion-cuantica-2025",
    title_es: "Avances en Computación Cuántica 2025",
    title_en: "Quantum Computing Advances 2025",
    excerpt_es:
      "Un recorrido por los hitos más importantes en computación cuántica alcanzados durante 2025, incluyendo los aportes del Quantum Institute en corrección de errores y algoritmos híbridos.",
    excerpt_en:
      "A tour of the most important milestones in quantum computing achieved during 2025, including Quantum Institute's contributions to error correction and hybrid algorithms.",
    content_es: `El año 2025 ha sido transformador para la computación cuántica. Los avances en corrección de errores cuánticos han acercado significativamente la posibilidad de alcanzar computación cuántica tolerante a fallos, un objetivo que la comunidad científica ha perseguido durante décadas. En el Quantum Institute, nuestro equipo ha contribuido con un nuevo código de corrección de errores que reduce el overhead de qubits físicos en un 40%.

Los algoritmos cuánticos híbridos, que combinan procesamiento cuántico con clásico, han demostrado ventajas computacionales prácticas en problemas de optimización combinatoria aplicados a logística y diseño molecular. Nuestro algoritmo QAOA mejorado ha sido adoptado por dos empresas farmacéuticas para acelerar el descubrimiento de nuevos compuestos terapéuticos.

En el frente del hardware, la competencia entre distintas arquitecturas de qubits se ha intensificado. Los qubits superconductores, de iones atrapados y fotónicos han alcanzado nuevos récords de coherencia y fidelidad de compuertas. Nuestro laboratorio ha establecido colaboraciones con tres fabricantes líderes para evaluar y optimizar estas plataformas para aplicaciones específicas en investigación científica.

La democratización del acceso a recursos cuánticos a través de plataformas en la nube ha permitido que investigadores y estudiantes del Quantum Institute experimenten con hardware cuántico real desde el primer día de sus programas formativos, preparando a la próxima generación de científicos cuánticos.`,
    content_en: `The year 2025 has been transformative for quantum computing. Advances in quantum error correction have significantly brought closer the possibility of achieving fault-tolerant quantum computing, a goal the scientific community has pursued for decades. At Quantum Institute, our team has contributed a new error correction code that reduces the overhead of physical qubits by 40%.

Hybrid quantum algorithms, which combine quantum and classical processing, have demonstrated practical computational advantages in combinatorial optimization problems applied to logistics and molecular design. Our improved QAOA algorithm has been adopted by two pharmaceutical companies to accelerate the discovery of new therapeutic compounds.

On the hardware front, competition between different qubit architectures has intensified. Superconducting, trapped ion, and photonic qubits have all reached new records in coherence and gate fidelity. Our laboratory has established collaborations with three leading manufacturers to evaluate and optimize these platforms for specific scientific research applications.

The democratization of access to quantum resources through cloud platforms has enabled Quantum Institute researchers and students to experiment with real quantum hardware from day one of their training programs, preparing the next generation of quantum scientists.`,
    category: "quantum",
    author: {
      name: "Dr. Lars Eriksson",
      role_es: "Director del Laboratorio de Computación Cuántica",
      role_en: "Director of the Quantum Computing Laboratory",
      image: "/images/blog/authors/lars-eriksson.jpg",
    },
    date: "2025-12-05T09:00:00Z",
    readingTime: 10,
    image: "/images/blog/computacion-cuantica-2025.jpg",
    featured: true,
  },
  {
    id: "blog-4",
    slug: "ia-generativa-transformando-diseno",
    title_es: "Cómo la IA Generativa Está Transformando el Diseño",
    title_en: "How Generative AI is Transforming Design",
    excerpt_es:
      "Desde la arquitectura hasta el diseño de productos, la inteligencia artificial generativa está redefiniendo los procesos creativos y abriendo nuevas posibilidades de innovación.",
    excerpt_en:
      "From architecture to product design, generative artificial intelligence is redefining creative processes and opening new possibilities for innovation.",
    content_es: `La inteligencia artificial generativa ha irrumpido en el mundo del diseño con una fuerza que pocos anticipaban hace apenas unos años. Los modelos de difusión y los transformadores multimodales no solo generan imágenes impresionantes, sino que están transformando fundamentalmente cómo los diseñadores conceptualizan, iteran y materializan sus ideas.

En el Quantum Institute, nuestro grupo de investigación en IA creativa ha desarrollado herramientas que permiten a los diseñadores explorar espacios de soluciones vastamente más amplios que los métodos tradicionales. Utilizando modelos generativos condicionados por restricciones físicas y de fabricación, hemos logrado que el proceso de diseño paramétrico sea accesible para profesionales sin experiencia en programación.

Los resultados en diseño industrial han sido particularmente reveladores. En un estudio colaborativo con una firma de ingeniería, nuestro sistema generó alternativas de diseño estructural que reducían el uso de material en un 25% mientras mantenían o mejoraban las propiedades mecánicas. Estos resultados subrayan el potencial de la IA generativa no solo como herramienta estética sino como motor de innovación funcional.

El debate ético sobre autoría y originalidad en el diseño asistido por IA continúa evolucionando. En el Quantum Institute abordamos esta cuestión desde una perspectiva práctica, desarrollando marcos de trabajo que garantizan transparencia en el proceso creativo y atribución adecuada del rol humano y artificial en cada etapa del diseño.`,
    content_en: `Generative artificial intelligence has burst into the design world with a force that few anticipated just a few years ago. Diffusion models and multimodal transformers are not only generating impressive images but are fundamentally transforming how designers conceptualize, iterate, and materialize their ideas.

At Quantum Institute, our creative AI research group has developed tools that allow designers to explore solution spaces vastly broader than traditional methods permit. Using generative models conditioned by physical and manufacturing constraints, we have made parametric design processes accessible to professionals without programming experience.

The results in industrial design have been particularly revealing. In a collaborative study with an engineering firm, our system generated structural design alternatives that reduced material usage by 25% while maintaining or improving mechanical properties. These results underscore the potential of generative AI not only as an aesthetic tool but as an engine for functional innovation.

The ethical debate about authorship and originality in AI-assisted design continues to evolve. At Quantum Institute, we approach this question from a practical perspective, developing frameworks that ensure transparency in the creative process and proper attribution of human and artificial roles at each stage of design.`,
    category: "ai",
    author: {
      name: "Dra. Sofía Mueller",
      role_es: "Investigadora en IA Creativa",
      role_en: "Creative AI Researcher",
      image: "/images/blog/authors/sofia-mueller.jpg",
    },
    date: "2025-09-18T11:00:00Z",
    readingTime: 6,
    image: "/images/blog/ia-generativa-diseno.jpg",
    featured: false,
  },
  {
    id: "blog-5",
    slug: "quantum-institute-convocatoria-investigacion",
    title_es: "Quantum Institute Abre Convocatoria de Investigación",
    title_en: "Quantum Institute Opens Research Call",
    excerpt_es:
      "Anunciamos la apertura de nuestra convocatoria anual para proyectos de investigación 2026, con financiamiento disponible para propuestas en IA, robótica y computación cuántica.",
    excerpt_en:
      "We announce the opening of our 2026 annual research project call, with funding available for proposals in AI, robotics, and quantum computing.",
    content_es: `El Quantum Institute se complace en anunciar la apertura de su convocatoria anual de investigación para el período 2026. Este año, se dispone de un fondo ampliado para financiar proyectos innovadores en las tres líneas de investigación del instituto: inteligencia artificial aplicada, sistemas autónomos inteligentes y computación cuántica y optimización.

La convocatoria está abierta a investigadores, docentes y estudiantes de posgrado que deseen desarrollar proyectos de investigación alineados con la misión del instituto. Se priorizarán propuestas que demuestren potencial de impacto interdisciplinario, colaboración internacional y aplicabilidad en contextos reales. Los proyectos seleccionados recibirán financiamiento, acceso a infraestructura de laboratorio y mentoría por parte del cuerpo docente senior.

Entre las áreas temáticas de especial interés se encuentran: aprendizaje por refuerzo para robótica colaborativa, algoritmos cuánticos para optimización en cadenas de suministro, modelos de lenguaje especializados para dominios científicos, y sistemas de percepción multimodal para navegación autónoma. También se considerarán propuestas que integren dos o más de estas áreas.

Los interesados pueden enviar sus propuestas a través del portal de investigación del instituto hasta el 28 de febrero de 2026. Los resultados se comunicarán en la primera semana de abril. Para consultas adicionales, pueden contactar a la oficina de investigación del Quantum Institute.`,
    content_en: `Quantum Institute is pleased to announce the opening of its annual research call for the 2026 period. This year, an expanded fund is available to finance innovative projects across the institute's three research lines: applied artificial intelligence, intelligent autonomous systems, and quantum computing and optimization.

The call is open to researchers, faculty, and graduate students who wish to develop research projects aligned with the institute's mission. Proposals demonstrating potential for interdisciplinary impact, international collaboration, and real-world applicability will be prioritized. Selected projects will receive funding, access to laboratory infrastructure, and mentorship from senior faculty.

Among the thematic areas of special interest are: reinforcement learning for collaborative robotics, quantum algorithms for supply chain optimization, specialized language models for scientific domains, and multimodal perception systems for autonomous navigation. Proposals integrating two or more of these areas will also be considered.

Interested parties can submit their proposals through the institute's research portal until February 28, 2026. Results will be communicated in the first week of April. For additional inquiries, please contact the Quantum Institute's research office.`,
    category: "news",
    author: {
      name: "Dr. James Chen",
      role_es: "Director de Investigación",
      role_en: "Director of Research",
      image: "/images/blog/authors/james-chen.jpg",
    },
    date: "2025-12-20T08:00:00Z",
    readingTime: 5,
    image: "/images/blog/convocatoria-investigacion.jpg",
    featured: false,
  },
  {
    id: "blog-6",
    slug: "etica-ia-desafios-responsabilidades",
    title_es: "Ética en IA: Desafíos y Responsabilidades",
    title_en: "AI Ethics: Challenges and Responsibilities",
    excerpt_es:
      "Reflexionamos sobre los dilemas éticos que plantea el desarrollo acelerado de la inteligencia artificial y el papel de las instituciones académicas en la construcción de marcos responsables.",
    excerpt_en:
      "We reflect on the ethical dilemmas posed by the accelerated development of artificial intelligence and the role of academic institutions in building responsible frameworks.",
    content_es: `El desarrollo acelerado de la inteligencia artificial plantea interrogantes éticos que la comunidad científica y la sociedad en general no pueden permitirse ignorar. Desde los sesgos algorítmicos hasta la privacidad de los datos, pasando por el impacto en el empleo y la autonomía de las decisiones automatizadas, los desafíos son tan complejos como urgentes.

En el Quantum Institute, hemos establecido un comité interdisciplinario de ética en IA que reúne a investigadores en ciencias de la computación, filosofía, derecho y ciencias sociales. Este comité no solo revisa los proyectos de investigación internos, sino que también ha desarrollado un marco ético de referencia que ha sido adoptado por varias instituciones colaboradoras en la región.

Uno de los temas más debatidos es la transparencia algorítmica. Los modelos de caja negra, particularmente las redes neuronales profundas, toman decisiones que afectan a millones de personas sin que exista una explicación comprensible de su razonamiento. Nuestro grupo de investigación en IA explicable ha propuesto métodos innovadores que permiten auditar estos sistemas sin comprometer su rendimiento.

La formación ética de los futuros profesionales de IA es otro pilar fundamental de nuestra misión. Todos los programas del Quantum Institute incluyen módulos dedicados a ética tecnológica, donde los estudiantes analizan casos reales, participan en debates estructurados y desarrollan proyectos que integran consideraciones éticas desde la fase de diseño.`,
    content_en: `The accelerated development of artificial intelligence raises ethical questions that the scientific community and society at large cannot afford to ignore. From algorithmic bias to data privacy, through the impact on employment and the autonomy of automated decisions, the challenges are as complex as they are urgent.

At Quantum Institute, we have established an interdisciplinary AI ethics committee that brings together researchers in computer science, philosophy, law, and social sciences. This committee not only reviews internal research projects but has also developed a reference ethical framework that has been adopted by several collaborating institutions in the region.

One of the most debated topics is algorithmic transparency. Black-box models, particularly deep neural networks, make decisions affecting millions of people without a comprehensible explanation of their reasoning. Our explainable AI research group has proposed innovative methods that enable auditing these systems without compromising their performance.

The ethical training of future AI professionals is another fundamental pillar of our mission. All Quantum Institute programs include dedicated modules on technology ethics, where students analyze real cases, participate in structured debates, and develop projects that integrate ethical considerations from the design phase.`,
    category: "research",
    author: {
      name: "Dra. Amara Okafor",
      role_es: "Coordinadora de Ética en IA",
      role_en: "AI Ethics Coordinator",
      image: "/images/blog/authors/amara-okafor.jpg",
    },
    date: "2025-10-10T16:00:00Z",
    readingTime: 9,
    image: "/images/blog/etica-ia.jpg",
    featured: false,
  },
];

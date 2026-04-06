export type FAQCategory = "admissions" | "general" | "programs" | "ai-route";

export interface FAQ {
  id: string;
  question_es: string;
  question_en: string;
  answer_es: string;
  answer_en: string;
  category: FAQCategory;
}

export const faqs: FAQ[] = [
  // ─── Admissions ────────────────────────────────────────────────────
  {
    id: "admissions-1",
    question_es: "¿Cuales son los requisitos de admision para los programas de posgrado?",
    question_en: "What are the admission requirements for graduate programs?",
    answer_es:
      "Los candidatos deben contar con un titulo universitario en ciencias de la computacion, ingenieria, matematicas, fisica o campos afines. Se requiere un promedio minimo de 8.5/10 (o equivalente), dominio del ingles certificado (TOEFL iBT 90+ o IELTS 7.0+), carta de motivacion, dos cartas de recomendacion academica y experiencia demostrable en programacion. Para el doctorado, se requiere adicionalmente una maestria y una propuesta de investigacion preliminar.",
    answer_en:
      "Candidates must hold an undergraduate degree in computer science, engineering, mathematics, physics, or related fields. A minimum GPA of 3.5/4.0 (or equivalent), certified English proficiency (TOEFL iBT 90+ or IELTS 7.0+), a motivation letter, two academic recommendation letters, and demonstrable programming experience are required. For the PhD program, a master's degree and a preliminary research proposal are additionally required.",
    category: "admissions",
  },
  {
    id: "admissions-2",
    question_es: "¿Existen becas disponibles para estudiantes internacionales?",
    question_en: "Are scholarships available for international students?",
    answer_es:
      "Si, Quantum Institute ofrece varios programas de becas para estudiantes internacionales. Las Becas de Excelencia cubren hasta el 100% de la matricula y estan basadas en merito academico. Tambien ofrecemos becas parciales (50-75%) a traves de nuestros convenios con CONACYT, la Fundacion Carolina y el programa Erasmus Mundus. Adicionalmente, los estudiantes de doctorado reciben un estipendio mensual de investigacion. Las solicitudes de beca se realizan junto con la solicitud de admision.",
    answer_en:
      "Yes, Quantum Institute offers several scholarship programs for international students. Excellence Scholarships cover up to 100% of tuition and are based on academic merit. We also offer partial scholarships (50-75%) through our agreements with CONACYT, the Carolina Foundation, and the Erasmus Mundus program. Additionally, PhD students receive a monthly research stipend. Scholarship applications are submitted alongside the admission application.",
    category: "admissions",
  },
  {
    id: "admissions-3",
    question_es: "¿Cual es el proceso de seleccion y cuanto tiempo toma?",
    question_en: "What is the selection process and how long does it take?",
    answer_es:
      "El proceso de seleccion consta de cuatro etapas: (1) revision de documentacion y requisitos academicos, (2) evaluacion tecnica en linea que incluye problemas de programacion y razonamiento logico, (3) entrevista con el comite de admisiones y un investigador del area de interes, y (4) decision final. El proceso completo toma entre 6 y 8 semanas desde la fecha limite de solicitud. Los resultados se comunican por correo electronico y a traves del portal de admisiones.",
    answer_en:
      "The selection process consists of four stages: (1) documentation and academic requirements review, (2) online technical assessment including programming problems and logical reasoning, (3) interview with the admissions committee and a researcher in the area of interest, and (4) final decision. The entire process takes between 6 and 8 weeks from the application deadline. Results are communicated via email and through the admissions portal.",
    category: "admissions",
  },
  {
    id: "admissions-4",
    question_es: "¿Cuales son las fechas limite de solicitud?",
    question_en: "What are the application deadlines?",
    answer_es:
      "Quantum Institute tiene dos periodos de admision al ano. El periodo principal cierra el 15 de marzo para inicio en septiembre, y el periodo secundario cierra el 15 de octubre para inicio en febrero. Recomendamos presentar la solicitud con al menos dos meses de anticipacion a la fecha limite para asegurar la revision completa de documentos. Las becas de excelencia tienen una fecha limite adicional un mes antes del cierre general de admisiones.",
    answer_en:
      "Quantum Institute has two admission periods per year. The main period closes on March 15 for September enrollment, and the secondary period closes on October 15 for February enrollment. We recommend submitting the application at least two months before the deadline to ensure complete document review. Excellence scholarships have an additional deadline one month before the general admissions closing date.",
    category: "admissions",
  },
  // ─── General ───────────────────────────────────────────────────────
  {
    id: "general-1",
    question_es: "¿Que es Quantum Institute y cual es su mision?",
    question_en: "What is Quantum Institute and what is its mission?",
    answer_es:
      "Quantum Institute es una academia de investigacion tecnologica de elite fundada en 2018 con la mision de formar a la proxima generacion de lideres en inteligencia artificial, robotica autonoma y computacion cuantica. Combinamos investigacion de frontera, educacion rigurosa y colaboracion internacional para crear un ecosistema donde el talento global pueda desarrollar soluciones transformadoras para los desafios mas complejos de la humanidad.",
    answer_en:
      "Quantum Institute is an elite technology research academy founded in 2018 with the mission of training the next generation of leaders in artificial intelligence, autonomous robotics, and quantum computing. We combine frontier research, rigorous education, and international collaboration to create an ecosystem where global talent can develop transformative solutions for humanity's most complex challenges.",
    category: "general",
  },
  {
    id: "general-2",
    question_es: "¿Donde se ubican las instalaciones del instituto?",
    question_en: "Where are the institute's facilities located?",
    answer_es:
      "Nuestro campus principal se encuentra en el Parque Tecnologico de la Ciudad de Mexico, con laboratorios de investigacion de ultima generacion equipados con hardware de computacion cuantica, plataformas de robotica avanzada y clusters de GPU para entrenamiento de modelos de IA. Adicionalmente, contamos con espacios satelite en colaboracion con MIT, Stanford y el CERN que permiten a nuestros estudiantes realizar estancias de investigacion internacionales.",
    answer_en:
      "Our main campus is located in the Technology Park of Mexico City, with state-of-the-art research laboratories equipped with quantum computing hardware, advanced robotics platforms, and GPU clusters for AI model training. Additionally, we have satellite spaces in collaboration with MIT, Stanford, and CERN that allow our students to undertake international research stays.",
    category: "general",
  },
  {
    id: "general-3",
    question_es: "¿Que oportunidades de networking ofrece el instituto?",
    question_en: "What networking opportunities does the institute offer?",
    answer_es:
      "Quantum Institute organiza regularmente conferencias internacionales, hackatones y simposios de investigacion que reunen a lideres de la industria, academicos y emprendedores. Nuestra red de exalumnos incluye profesionales en mas de 20 paises trabajando en empresas como Google, DeepMind, Tesla y CERN. Los estudiantes tambien tienen acceso a eventos exclusivos con nuestros socios estrategicos y a un programa de mentoria con ejecutivos de la industria tecnologica.",
    answer_en:
      "Quantum Institute regularly organizes international conferences, hackathons, and research symposia that bring together industry leaders, academics, and entrepreneurs. Our alumni network includes professionals in over 20 countries working at companies like Google, DeepMind, Tesla, and CERN. Students also have access to exclusive events with our strategic partners and a mentorship program with technology industry executives.",
    category: "general",
  },
  {
    id: "general-4",
    question_es: "¿El instituto ofrece modalidades de estudio a distancia o hibridas?",
    question_en: "Does the institute offer remote or hybrid study modalities?",
    answer_es:
      "Nuestros programas de especializacion y algunos modulos de maestria ofrecen una modalidad hibrida que combina sesiones presenciales intensivas con componentes virtuales sincrinos. Sin embargo, los programas de doctorado y las actividades de laboratorio requieren presencia fisica en el campus. Todos los estudiantes tienen acceso a nuestra plataforma virtual con recursos de aprendizaje, simuladores y entornos de computacion en la nube las 24 horas.",
    answer_en:
      "Our specialization programs and some master's modules offer a hybrid modality combining intensive in-person sessions with synchronous virtual components. However, PhD programs and laboratory activities require physical presence on campus. All students have 24/7 access to our virtual platform with learning resources, simulators, and cloud computing environments.",
    category: "general",
  },
  // ─── Programs ──────────────────────────────────────────────────────
  {
    id: "programs-1",
    question_es: "¿Que programas academicos ofrece Quantum Institute?",
    question_en: "What academic programs does Quantum Institute offer?",
    answer_es:
      "Ofrecemos tres rutas principales de formacion: (1) Maestria en Inteligencia Artificial, con especializaciones en aprendizaje profundo, procesamiento de lenguaje natural y vision por computadora; (2) Especializacion en Robotica Autonoma, enfocada en sistemas de percepcion, planificacion de movimiento y robotica cognitiva; y (3) Doctorado en Computacion Cuantica, con lineas de investigacion en algoritmos cuanticos, correccion de errores cuanticos y simulacion cuantica. Cada programa tiene una duracion de 1 a 4 anos segun el nivel.",
    answer_en:
      "We offer three main training tracks: (1) Master's in Artificial Intelligence, with specializations in deep learning, natural language processing, and computer vision; (2) Specialization in Autonomous Robotics, focused on perception systems, motion planning, and cognitive robotics; and (3) PhD in Quantum Computing, with research lines in quantum algorithms, quantum error correction, and quantum simulation. Each program lasts 1 to 4 years depending on the level.",
    category: "programs",
  },
  {
    id: "programs-2",
    question_es: "¿Los programas incluyen experiencia practica en la industria?",
    question_en: "Do programs include practical industry experience?",
    answer_es:
      "Si, todos nuestros programas integran componentes de experiencia practica. Los estudiantes de maestria realizan una pasantia obligatoria de 3 a 6 meses en una de nuestras empresas aliadas, incluyendo DeepMind, Google AI, IBM Research, Tesla y Boston Dynamics. Los doctorandos participan en proyectos de investigacion colaborativa con la industria y tienen la oportunidad de realizar estancias en laboratorios internacionales. Ademas, cada semestre incluye proyectos capstone con problemas reales proporcionados por nuestros socios tecnologicos.",
    answer_en:
      "Yes, all our programs integrate practical experience components. Master's students complete a mandatory 3 to 6-month internship at one of our partner companies, including DeepMind, Google AI, IBM Research, Tesla, and Boston Dynamics. PhD students participate in collaborative research projects with industry and have opportunities for stays at international laboratories. Additionally, each semester includes capstone projects with real-world problems provided by our technology partners.",
    category: "programs",
  },
  {
    id: "programs-3",
    question_es: "¿Cual es la diferencia entre la maestria y la especializacion?",
    question_en: "What is the difference between the master's and the specialization?",
    answer_es:
      "La maestria es un programa de tiempo completo de 2 anos que incluye formacion teorica profunda, investigacion original y una tesis de grado. Esta disenada para quienes buscan una carrera en investigacion o posiciones de liderazgo tecnico. La especializacion es un programa intensivo de 1 ano enfocado en habilidades aplicadas y proyectos practicos, ideal para profesionales en activo que desean actualizar sus competencias o realizar una transicion de carrera hacia la tecnologia de vanguardia.",
    answer_en:
      "The master's is a 2-year full-time program that includes deep theoretical training, original research, and a thesis. It is designed for those seeking a career in research or technical leadership positions. The specialization is an intensive 1-year program focused on applied skills and practical projects, ideal for working professionals looking to update their competencies or transition their career toward cutting-edge technology.",
    category: "programs",
  },
  {
    id: "programs-4",
    question_es: "¿Se requiere experiencia previa en programacion para ingresar?",
    question_en: "Is prior programming experience required for admission?",
    answer_es:
      "Si, se requiere experiencia demostrable en programacion para todos los programas. Para la maestria en IA, se espera dominio de Python y familiaridad con bibliotecas de machine learning como TensorFlow o PyTorch. Para robotica autonoma, se valora experiencia en C++ y ROS. Para computacion cuantica, se requiere solida formacion en algebra lineal y mecanica cuantica. Ofrecemos un curso propedeutico de 4 semanas antes del inicio de clases para nivelar competencias especificas.",
    answer_en:
      "Yes, demonstrable programming experience is required for all programs. For the AI master's, proficiency in Python and familiarity with machine learning libraries like TensorFlow or PyTorch are expected. For autonomous robotics, experience with C++ and ROS is valued. For quantum computing, a solid foundation in linear algebra and quantum mechanics is required. We offer a 4-week preparatory course before classes begin to level specific competencies.",
    category: "programs",
  },
  // ─── AI Route ──────────────────────────────────────────────────────
  {
    id: "ai-route-1",
    question_es:
      "¿Que especializaciones estan disponibles dentro de la ruta de Inteligencia Artificial?",
    question_en:
      "What specializations are available within the Artificial Intelligence track?",
    answer_es:
      "La ruta de IA ofrece cuatro especializaciones: (1) Aprendizaje Profundo y Redes Neuronales, enfocada en arquitecturas avanzadas como transformers, modelos generativos y aprendizaje por refuerzo; (2) Procesamiento de Lenguaje Natural, que cubre modelos de lenguaje de gran escala, comprension semantica y generacion de texto; (3) Vision por Computadora, con enfasis en deteccion de objetos, segmentacion y modelos multimodales; y (4) IA Responsable y Etica, que aborda sesgo algoritmico, explicabilidad e impacto social de los sistemas de IA.",
    answer_en:
      "The AI track offers four specializations: (1) Deep Learning and Neural Networks, focused on advanced architectures such as transformers, generative models, and reinforcement learning; (2) Natural Language Processing, covering large-scale language models, semantic understanding, and text generation; (3) Computer Vision, emphasizing object detection, segmentation, and multimodal models; and (4) Responsible AI and Ethics, addressing algorithmic bias, explainability, and social impact of AI systems.",
    category: "ai-route",
  },
  {
    id: "ai-route-2",
    question_es: "¿Que herramientas y tecnologias se utilizan en los cursos de IA?",
    question_en: "What tools and technologies are used in AI courses?",
    answer_es:
      "Nuestros cursos utilizan un stack tecnologico de vanguardia que incluye Python, PyTorch, TensorFlow, JAX, y Hugging Face Transformers para desarrollo de modelos. Los estudiantes trabajan con clusters de GPU NVIDIA A100 y H100 para entrenamiento a gran escala, y tienen acceso a plataformas cloud como Google Cloud AI Platform, AWS SageMaker y Azure ML. Para MLOps, se utilizan herramientas como Weights & Biases, MLflow y Kubernetes. Todos los proyectos siguen mejores practicas de ingenieria de software con Git, CI/CD y documentacion rigurosa.",
    answer_en:
      "Our courses use a cutting-edge technology stack including Python, PyTorch, TensorFlow, JAX, and Hugging Face Transformers for model development. Students work with NVIDIA A100 and H100 GPU clusters for large-scale training and have access to cloud platforms like Google Cloud AI Platform, AWS SageMaker, and Azure ML. For MLOps, tools like Weights & Biases, MLflow, and Kubernetes are used. All projects follow software engineering best practices with Git, CI/CD, and rigorous documentation.",
    category: "ai-route",
  },
  {
    id: "ai-route-3",
    question_es:
      "¿Cuales son las salidas profesionales para los graduados de la ruta de IA?",
    question_en: "What are the career outcomes for AI track graduates?",
    answer_es:
      "Los graduados de la ruta de IA ocupan posiciones de alto impacto en la industria tecnologica global. Entre las salidas mas comunes se encuentran: ingeniero/a senior de machine learning, cientifico/a de investigacion en IA, lider tecnico de equipos de datos, arquitecto/a de soluciones de IA, y fundador/a de startups de tecnologia. El 95% de nuestros graduados reciben al menos una oferta laboral dentro de los primeros 3 meses. El salario promedio de ingreso es un 40% superior al promedio de la industria para posiciones similares en la region.",
    answer_en:
      "AI track graduates hold high-impact positions in the global technology industry. The most common career outcomes include: senior machine learning engineer, AI research scientist, technical lead for data teams, AI solutions architect, and technology startup founder. 95% of our graduates receive at least one job offer within the first 3 months. The average starting salary is 40% above the industry average for similar positions in the region.",
    category: "ai-route",
  },
  {
    id: "ai-route-4",
    question_es:
      "¿Es posible combinar la ruta de IA con cursos de robotica o computacion cuantica?",
    question_en:
      "Is it possible to combine the AI track with robotics or quantum computing courses?",
    answer_es:
      "Si, Quantum Institute fomenta la formacion interdisciplinaria. Los estudiantes de la ruta de IA pueden tomar hasta tres cursos electivos de las otras rutas como parte de su plan de estudios. Las combinaciones mas populares incluyen IA + Robotica Cognitiva (para quienes se interesan en sistemas autonomos inteligentes) e IA + Algoritmos Cuanticos (para quienes exploran el machine learning cuantico). Ademas, varios proyectos de investigacion del instituto son inherentemente multidisciplinarios y permiten a los estudiantes trabajar en la interseccion de estas areas.",
    answer_en:
      "Yes, Quantum Institute encourages interdisciplinary training. AI track students can take up to three elective courses from other tracks as part of their curriculum. The most popular combinations include AI + Cognitive Robotics (for those interested in intelligent autonomous systems) and AI + Quantum Algorithms (for those exploring quantum machine learning). Additionally, several of the institute's research projects are inherently multidisciplinary and allow students to work at the intersection of these areas.",
    category: "ai-route",
  },
];

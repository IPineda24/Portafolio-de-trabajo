export type Proyecto = {
  slug: string;
  titulo: string;
  tipo: string;
  anio: string;
  resumen: string;
  descripcion: string[];
  logros: string[];
  herramientas: string[];
  etiquetas: string[];
  portada: string;
  imagenes: { src: string; alt: string }[];
  enlace?: { texto: string; url: string };
  nota?: string;
};

export const perfil = {
  usuario: "irvin.pineda",
  nombre: "Irvin Pineda",
  rol: "Analista de Datos · Business Intelligence",
  bio: [
    "Analista de datos que convierte datos en decisiones.",
    "Trabajo con Power BI, SQL y ETL, y estudio Ingeniería Informática en la UCA.",
    "Como docente preparé a más de 100 estudiantes para certificarse en Excel Expert, Python y JavaScript, así que sé explicar los datos con claridad a públicos no técnicos.",
  ],
  ubicacion: "La Libertad, El Salvador",
  correo: "irvin.pineda024@gmail.com",
  linkedin: "https://www.linkedin.com/in/irvin-pineda24",
  github: "https://github.com/IPineda24",
  cv: "/cv-irvin-pineda.pdf",
};

export const categorias = [
  { nombre: "Power BI", descripcion: "Dashboards y modelos de datos en Power BI." },
  { nombre: "ETL", descripcion: "Procesos de extracción, limpieza y carga en Pentaho Data Integration." },
  { nombre: "Proyectos docente", descripcion: "Simuladores y juegos que creé para mis clases y la certificación de Excel Expert." },
];

export const proyectos: Proyecto[] = [
  {
    slug: "datamart-recursos-humanos",
    portada: "/proyectos/rrhh/portada.png",
    titulo: "Data Warehouse y Dashboard de Recursos Humanos",
    tipo: "Proyecto universitario · UCA",
    anio: "2026",
    resumen: "ETL en Pentaho, datamart en PostgreSQL y dashboard en Power BI.",
    descripcion: [
      "Proyecto final de Tecnologías para la Inteligencia de Negocios, hecho en equipo de cinco.",
      "Partimos de un Excel de recursos humanos con 16 hojas. Copiamos cada hoja a PostgreSQL, las limpiamos y armamos un datamart para responder preguntas sobre plantilla, rotación, salarios, desempeño y demografía.",
    ],
    logros: [
      "Proceso ETL completo en Pentaho Data Integration: 3 jobs y 30 transformaciones, configurables por variables.",
      "Modelo dimensional con 7 dimensiones y 7 tablas de hechos.",
      "Reglas de limpieza documentadas: registros fuera del periodo laboral, géneros sin especificar y menores al momento de contratación.",
      "Carga re-ejecutable desde un .bat, con logs y sin duplicar datos.",
      "Dashboard de 6 páginas en Power BI conectado directo al modelo dimensional; permite ver el mes y año con más contrataciones y el área con mayor rotación.",
    ],
    herramientas: ["Pentaho PDI", "PostgreSQL", "SQL", "Power BI", "DAX"],
    etiquetas: ["Power BI"],
    imagenes: [
      { src: "/proyectos/rrhh/1.png", alt: "Página Resumen del dashboard de recursos humanos" },
      { src: "/proyectos/rrhh/2.png", alt: "Página Contrataciones y rotación" },
      { src: "/proyectos/rrhh/3.png", alt: "Página Salarios" },
      { src: "/proyectos/rrhh/4.png", alt: "Página Desempeño" },
      { src: "/proyectos/rrhh/5.png", alt: "Página Demografía" },
      { src: "/proyectos/rrhh/6.png", alt: "Página Recursos extras" },
    ],
  },
  {
    slug: "etl-pentaho-recursos-humanos",
    portada: "/proyectos/etl/portada.png",
    titulo: "Proceso ETL en Pentaho",
    tipo: "Proyecto universitario · UCA",
    anio: "2026",
    resumen: "Jobs y transformaciones que cargan el datamart de recursos humanos.",
    descripcion: [
      "Es la parte de ETL del datamart de recursos humanos. Todo corre desde un job principal que valida la configuración y llama a dos cargas: una que copia el Excel a PostgreSQL y otra que arma el datamart.",
      "Los diagramas están ordenados por filas: preparación, carga y cierre. Cada fila tiene un punto donde se juntan los errores, para saber en qué etapa falló la carga.",
    ],
    logros: [
      "job principal: valida variables, ejecuta la carga de origen y la del datamart, y deja un log de inicio, fin o error.",
      "job_origen: busca el Excel, crea la base y las tablas si no existen y carga las hojas en tres bloques: catálogos, empleados y eventos.",
      "job_dwh: revisa que el origen tenga datos, carga 7 dimensiones y después 7 tablas de hechos; fact_plantilla va al final porque resume a las demás.",
      "Transformaciones con limpieza: quitar duplicados, nulos, textos normalizados, rangos de edad, salario y antigüedad, y búsqueda de llaves en las dimensiones.",
      "Todo usa variables del kettle.properties y se puede correr varias veces sin duplicar datos.",
    ],
    herramientas: ["Pentaho PDI", "PostgreSQL", "SQL"],
    etiquetas: ["ETL"],
    imagenes: [
      { src: "/proyectos/etl/1.png", alt: "Job principal en Spoon" },
      { src: "/proyectos/etl/2.png", alt: "Job de carga de origen en Spoon" },
      { src: "/proyectos/etl/3.png", alt: "Job de carga del datamart en Spoon" },
      { src: "/proyectos/etl/4.png", alt: "Transformación de la tabla de hechos fact_plantilla" },
      { src: "/proyectos/etl/5.png", alt: "Transformación de la dimensión empleado" },
    ],
  },
  {
    slug: "facturacion-historica",
    portada: "/proyectos/facturacion/portada.png",
    titulo: "Dashboard de Facturación Histórica",
    tipo: "Trabajo independiente",
    anio: "2026",
    resumen: "Resumen ejecutivo de 8 años de facturación para una productora audiovisual.",
    descripcion: [
      "Un cliente del sector audiovisual tenía su facturación de 2018 a 2025 repartida en PDF y hojas de cálculo. Centralicé esos datos y armé un resumen ejecutivo para seguir ventas, clientes y crecimiento contra el año anterior.",
    ],
    logros: [
      "Consolidé alrededor de 400 documentos (facturas, créditos fiscales, exportaciones y notas de crédito) en una sola base.",
      "Limpieza en Power Query con reglas generales para nombres de clientes y tipos de documento.",
      "Modelo en estrella con tabla calendario.",
      "Medidas DAX de comparación interanual para ventas, transacciones, ticket promedio y clientes.",
      "Vista histórica por mes o por año, con proyección de ventas.",
    ],
    herramientas: ["Power BI", "Power Query", "DAX", "Excel"],
    etiquetas: ["Power BI"],
    imagenes: [
      { src: "/proyectos/facturacion/1.png", alt: "Resumen ejecutivo de ventas" },
      { src: "/proyectos/facturacion/2.png", alt: "Histórico de ventas con proyección" },
    ],
    nota: "Por confidencialidad del cliente, el dashboard se muestra con datos ficticios.",
  },
  {
    slug: "excel-logic-builder",
    portada: "/proyectos/excel/logic-portada.png",
    titulo: "Excel Logic Builder",
    tipo: "Docencia · Excel Experto",
    anio: "",
    resumen: "Practicar fórmulas de Excel armándolas bloque por bloque.",
    descripcion: [
      "Lo hice para mis estudiantes de la certificación de Excel Experto. En vez de memorizar la sintaxis, arman la fórmula pieza por pieza y entienden qué hace cada parte.",
    ],
    logros: [
      "42 ejercicios de SUMIFS, AVERAGEIFS, COUNTIFS, IF y combinaciones.",
      "Puntos, progreso y pistas por ejercicio.",
      "Bloques por tipo: función, rango, criterio, operador, lógica y valor.",
    ],
    herramientas: ["Excel", "JavaScript", "HTML/CSS"],
    etiquetas: ["Proyectos docente"],
    imagenes: [{ src: "/proyectos/excel/logic.png", alt: "Pantalla de Excel Logic Builder" }],
    enlace: { texto: "Abrir simulador", url: "https://logic-excel-simulator.vercel.app/" },
  },
  {
    slug: "simulador-mo-211",
    portada: "/proyectos/excel/mo211-portada.png",
    titulo: "Simulador Excel MO-211",
    tipo: "Docencia · Excel Experto",
    anio: "",
    resumen: "Simulador del examen de certificación Microsoft Excel Expert.",
    descripcion: [
      "Simulador para preparar el examen MO-211 de Certiport. Mis estudiantes lo usaban para practicar con proyectos parecidos a los del examen real antes de certificarse.",
    ],
    logros: [
      "Modos de práctica, retos y examen.",
      "Proyectos con tablas dinámicas, fórmulas, gráficos, macros y formato.",
      "Exámenes completos en condiciones parecidas a las de Certiport.",
    ],
    herramientas: ["Excel", "JavaScript", "HTML/CSS"],
    etiquetas: ["Proyectos docente"],
    imagenes: [{ src: "/proyectos/excel/mo211.png", alt: "Pantalla de inicio del simulador MO-211" }],
    enlace: { texto: "Abrir simulador", url: "https://simulador-excel-mo-211.vercel.app/" },
  },
  {
    slug: "trivia-excel",
    portada: "/proyectos/excel/trivia-portada.png",
    titulo: "Trivia de Excel",
    tipo: "Docencia · Excel Experto",
    anio: "",
    resumen: "Juego de preguntas para repasar Excel en clase.",
    descripcion: [
      "Un juego de preguntas al estilo de concurso de televisión para repasar conceptos de Excel en clase de forma más dinámica.",
    ],
    logros: [
      "100 preguntas con premio acumulado.",
      "Comodines: 50:50, saltar y eliminar opciones.",
      "Contador de aciertos y preguntas saltadas.",
    ],
    herramientas: ["Excel", "JavaScript", "HTML/CSS"],
    etiquetas: ["Proyectos docente"],
    imagenes: [{ src: "/proyectos/excel/trivia.png", alt: "Pantalla de pregunta de la trivia de Excel" }],
    enlace: { texto: "Abrir juego", url: "https://who-wants-to-be-excel-en-te.vercel.app/" },
  },
];

export const experiencia = [
  {
    lugar: "Centro Supérate Hilasal",
    cargo: "Profesor de TI",
    periodo: "Abr. 2023 – Abr. 2026",
    puntos: [
      "Dashboard de rendimiento académico para más de 100 estudiantes, para detectar patrones de aprendizaje y prevenir la deserción.",
      "Encargado del equipo informático: bases de datos para el inventario, mantenimiento y asignación del laboratorio.",
      "Reportes automáticos de seguimiento operativo e indicadores de certificación en Power BI.",
      "Preparación de más de 100 estudiantes en lógica, Microsoft Excel Expert, Python y JavaScript.",
      "Lideré grupos de estudiantes en proyectos para competencias nacionales e internacionales.",
    ],
  },
  {
    lugar: "Desarrollador y Analista Independiente",
    cargo: "Frontend e integración de datos · Remoto",
    periodo: "May. 2023 – Jul. 2026",
    puntos: [
      "Consumo e integración de APIs REST para mostrar datos en plataformas web.",
      "Centralización de datos de facturación y dashboard de métricas históricas.",
    ],
  },
  {
    lugar: "Code Castle",
    cargo: "Desarrollador Front-end (pasantía)",
    periodo: "Sep. 2020 – Feb. 2021",
    puntos: ["Componentes front-end y gestión de contenidos con OctoberCMS."],
  },
];

export const educacion = [
  { lugar: "Universidad Centroamericana José Simeón Cañas (UCA)", titulo: "Ingeniería Informática", periodo: "2020 – presente" },
  { lugar: "Bitlab Academy", titulo: "Diplomado en Programación Backend (PHP y Laravel)", periodo: "2020" },
  { lugar: "Programa Empresarial ¡Supérate! Hilasal", titulo: "Diplomado en Inglés, Computación y Valores", periodo: "2017 – 2019" },
];

export const certificaciones = [
  { nombre: "Microsoft Office Specialist Expert: Excel 2021", emisor: "Microsoft / Certiport" },
  { nombre: "IT Specialist in Python", emisor: "Certiport" },
  { nombre: "IT Specialist in JavaScript", emisor: "Certiport" },
  { nombre: "Diplomado en Business Intelligence", emisor: "" },
  { nombre: "Diplomado en Generative AI for Project Managers", emisor: "PMI" },
  { nombre: "Introducción a Google Cloud Platform", emisor: "Google Cloud" },
];

export const habilidades = [
  "SQL", "Power BI", "DAX", "Power Query", "Pentaho (ETL)", "Modelado de datos",
  "Excel Experto", "Python", "PostgreSQL", "Git", "GitHub", "JavaScript", "React", "Next.js", "HTML/CSS", "Scrum",
];

export const idiomas = ["Español (nativo)", "Inglés (B1)"];

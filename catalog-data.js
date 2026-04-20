/**
 * Catálogo extraído del folleto comercial Insumos Mana.
 * Para asignar imagen a un producto: agregá la ruta en "image", ej. "catalogo/imagenes/mi-foto.jpg".
 * Dejá "image" vacío ("") para ver el marcador de posición hasta que subas el archivo.
 */
window.CATALOG_META = {
  whatsappPhone: "5492975815516",
  pageTitle: "Catálogo de productos",
  heading: "Nuestro catálogo completo",
  subheading:
    "Todo lo que ves en nuestro folleto, ordenado por rubro. Elegí lo que necesitás y escribinos por WhatsApp para cotización al instante.",
};

window.CATALOG_CATEGORIES = [
  { id: "neumaticos", name: "Neumáticos multimarca", short: "Neumáticos" },
  { id: "epp", name: "EPP — Elementos de protección personal", short: "EPP" },
  { id: "ombu", name: "Indumentaria OMBU", short: "OMBU" },
  { id: "indumentaria", name: "Protección corporal e indumentaria", short: "Indumentaria" },
  { id: "ferreteria", name: "Ferretería industrial", short: "Ferretería" },
  { id: "buloneria", name: "Bulonería y fijaciones", short: "Bulonería" },
  { id: "filtros", name: "Filtros", short: "Filtros" },
  { id: "lamparas", name: "Lámparas e iluminación", short: "Lámparas" },
];

window.CATALOG_PRODUCTS = [
  // Neumáticos
  {
    id: "n-fate",
    categoryId: "neumaticos",
    name: "Neumáticos Fate",
    description:
      "Línea Fate para uso urbano, ruta y trabajo. Asesoramos medida y aplicación para que tu flota ruede con respaldo y durabilidad.",
    price: null,
    image: "img-folleto/neumaticofate.jpg",
  },
  {
    id: "n-bridgestone",
    categoryId: "neumaticos",
    name: "Neumáticos Bridgestone",
    description:
      "Calidad de primer nivel para exigencia diaria. Ideal para quienes buscan rendimiento kilométrico y seguridad en todos los terrenos.",
    price: null,
    image: "img-folleto/neumaticobridgestone.jpg",
  },
  {
    id: "n-kumho",
    categoryId: "neumaticos",
    name: "Neumáticos Kumho Tire",
    description:
      "Excelente relación calidad-precio. Opciones para auto, camioneta y trabajo; te ayudamos a elegir el dibujo adecuado.",
    price: null,
    image: "img-folleto/neumaticokumho.jpg",
  },
  {
    id: "n-triangle",
    categoryId: "neumaticos",
    name: "Neumáticos Triangle",
    description:
      "Solución confiable para operaciones que necesitan volumen y costos competitivos sin renunciar a estándares de uso profesional.",
    price: null,
    image: "img-folleto/neumaticotriangle.jpg",
  },
  {
    id: "n-firestone",
    categoryId: "neumaticos",
    name: "Neumáticos Firestone",
    description:
      "Marca reconocida para tranquilidad en carretera. Consultanos disponibilidad de medidas y envío a tu zona.",
    price: null,
    image: "img-folleto/neumaticofirestone.jpg",
  },

  // EPP — marcas del folleto + barbijos + respiratorio/auditivo + guantes + resto de indumentaria del folleto
  {
    id: "epp-3m",
    categoryId: "epp",
    name: "Línea de EPP 3M",
    description:
      "Respiradores, protección auditiva, visual y más de la marca líder mundial. Te orientamos según normativa y tarea específica.",
    price: null,
    image: "img-folleto/epp3m.jpg",
  },
  {
    id: "epp-msa",
    categoryId: "epp",
    name: "Línea de EPP MSA",
    description:
      "Equipamiento MSA — The Safety Company para entornos industriales exigentes. Cascos, arneses y sistemas de seguridad.",
    price: null,
    image: "img-folleto/eppmsa.jpg",
  },
  {
    id: "epp-steelpro",
    categoryId: "epp",
    name: "Línea de EPP Steelpro Safety",
    description:
      "Protección robusta y ergonómica para obradores y técnicos. Pedinos catálogo y talles según tu equipo.",
    price: null,
    image: "img-folleto/eppstellpro.jpg",
  },
  {
    id: "epp-libus",
    categoryId: "epp",
    name: "Línea de EPP Libus",
    description:
      "Soluciones nacionales en EPP con excelente respaldo. Combinamos precio y entrega para tu empresa.",
    price: null,
    image: "img-folleto/epplibus.jpg",
  },
  {
    id: "ind-tyvek",
    categoryId: "epp",
    name: "Mameluco Tyvek Xpert 500",
    description:
      "Alta performance contra partículas y polvo fino. Liviano y transpirable para jornadas prolongadas.",
    price: null,
    image: "",
  },
  {
    id: "ind-laminado",
    categoryId: "epp",
    name: "Mameluco laminado",
    description:
      "Protección adicional para procesos que requieren barrera frente a líquidos o agentes. Consultanos aplicación recomendada.",
    price: null,
    image: "",
  },
  {
    id: "ind-kit-camisolín",
    categoryId: "epp",
    name: "Kit camisolín SMS + cofia + cubreboca",
    description:
      "Conjunto desechable listo para usar: camisolín 30–45 g, cofia y barbijo. Perfecto para visitas, mantenimiento o cuarto limpio.",
    price: null,
    image: "",
  },
  {
    id: "ind-camisolin-friselina",
    categoryId: "epp",
    name: "Camisolín friselina 20 / 30 / 40 g",
    description:
      "Indumentaria no tejida en distintos gramajes según el nivel de protección y economía que busques.",
    price: null,
    image: "",
  },
  {
    id: "ind-polainas-soldador",
    categoryId: "epp",
    name: "Polainas de descarne para soldador",
    description:
      "Cuero con cierre y costura reforzada con hilo Kevlar. Protegen tobillos y pantorrillas de proyección y calor.",
    price: null,
    image: "",
  },
  {
    id: "ind-delantal-descarne",
    categoryId: "epp",
    name: "Delantal de descarne una pieza",
    description:
      "Amplia cobertura frontal para soldadura y corte. Opcional goma-plomo 0,5 mm para aplicaciones especiales — consultar.",
    price: null,
    image: "",
  },
  {
    id: "ind-delantal-pvc",
    categoryId: "epp",
    name: "Delantal de PVC",
    description:
      "Fácil de limpiar, ideal manipulación de químicos suaves, grasas o procesos húmedos en industria alimentaria y taller.",
    price: null,
    image: "",
  },

  // Barbijos (rubro EPP)
  {
    id: "bar-libus-n95",
    categoryId: "epp",
    name: "Barbijo Libus N95 — Mod. 2130",
    description:
      "Filtración certificada para partículas. Cómodo para uso profesional prolongado. Pedinos caja o volumen.",
    price: null,
    image: "",
  },
  {
    id: "bar-3m-8511",
    categoryId: "epp",
    name: "Barbijo 3M N95 — Mod. 8511",
    description:
      "Referencia clásica 3M con válvula de exhalación. Menor acumulación de calor en turnos largos.",
    price: null,
    image: "",
  },
  {
    id: "bar-h3-airpro",
    categoryId: "epp",
    name: "Barbijo H3 Air Pro",
    description:
      "Disponible con y sin válvula. Certificado IRAM y ANMAT. Excelente para equipos que priorizan trazabilidad y normativa.",
    price: null,
    image: "",
  },
  {
    id: "bar-kn95",
    categoryId: "epp",
    name: "Barbijo KN95 certificado ANMAT",
    description:
      "Alternativa de alto filtrado con certificación local. Ideal compras corporativas y reposición periódica.",
    price: null,
    image: "",
  },
  {
    id: "bar-sms-nasal-anmat",
    categoryId: "epp",
    name: "Barbijo SMS tricapa con ajuste nasal — ANMAT",
    description:
      "Tres capas y clip nasal para mejor sellado. Certificación ANMAT para uso en industria y salud.",
    price: null,
    image: "",
  },
  {
    id: "bar-sms-fda",
    categoryId: "epp",
    name: "Barbijo SMS tricapa — FDA / ANMAT",
    description:
      "Protección tricapa con respaldo internacional y local. Pedí presupuesto por cantidad.",
    price: null,
    image: "",
  },
  {
    id: "bar-algodon-bicapa",
    categoryId: "epp",
    name: "Barbijo de algodón bicapa",
    description:
      "Jersey doble capa, reutilizable. Opción de bordado con logo de tu empresa para identificación del personal.",
    price: null,
    image: "",
  },

  // Máscaras, filtros, auditivo (rubro EPP)
  {
    id: "res-3m-7200",
    categoryId: "epp",
    name: "Máscara facial completa 3M — Serie 7200",
    description:
      "Visión panorámica y acople seguro de filtros. Para ambientes con vapores, gases o partículas según cartucho elegido.",
    price: null,
    image: "",
  },
  {
    id: "res-3m-6800",
    categoryId: "epp",
    name: "Máscara facial completa 3M — Serie 6800",
    description:
      "Estándar industrial de referencia. Compatible con amplia gama de filtros y accesorios 3M.",
    price: null,
    image: "",
  },
  {
    id: "res-3m-6200",
    categoryId: "epp",
    name: "Semimáscara 3M silicona — 6200",
    description:
      "Ligera y durable, sello facial confiable en silicona. La más pedida para taller y obra.",
    price: null,
    image: "",
  },
  {
    id: "res-fravida-m500",
    categoryId: "epp",
    name: "Kit semimáscara Fravida M500",
    description:
      "Kit con máscara y filtros incluidos para arrancar rápido. Consultanos recambios y vida útil.",
    price: null,
    image: "",
  },
  {
    id: "res-filtros-2091",
    categoryId: "epp",
    name: "Filtros 3M — Mod. 2091 / 7",
    description:
      "Filtros particulados P100. Combinables con semimáscaras y máscaras full face compatibles.",
    price: null,
    image: "",
  },
  {
    id: "aud-thunder-t1",
    categoryId: "epp",
    name: "Protector auditivo Thunder T1",
    description:
      "Copas acolchadas y buena atenuación para ruido industrial continuo. Cómodo para turnos extendidos.",
    price: null,
    image: "",
  },
  {
    id: "aud-peltor-h6",
    categoryId: "epp",
    name: "Protector auditivo 3M Peltor H6",
    description:
      "Versión arnés y opción para acoplar a casco. Amarillo alta visibilidad, fácil identificación en planta.",
    price: null,
    image: "",
  },
  {
    id: "aud-libus-340",
    categoryId: "epp",
    name: "Protector auditivo copa Libus 340 NRR",
    description:
      "Diseño robusto con detalles en contraste. Consultá NRR y compatibilidad con tu casco actual.",
    price: null,
    image: "",
  },

  // Guantes (rubro EPP) — hoja 1
  {
    id: "g1-descarne-soldador",
    categoryId: "epp",
    name: "Guante descarne soldador",
    description:
      "Forrado con hilo Kevlar para resistencia térmica y costuras que no ceden ante la soldadura pesada.",
    price: null,
    image: "",
  },
  {
    id: "g1-terry-kevlar",
    categoryId: "epp",
    name: "Guante Terrycloth Kevlar",
    description:
      "Puño de cuero 40 cm y tejido que aísla del calor. Ideal hornos, fundición y tareas con riesgo de corte térmico.",
    price: null,
    image: "",
  },
  {
    id: "g1-corte-n5",
    categoryId: "epp",
    name: "Guante resistente al corte nivel 5",
    description:
      "Máxima protección anticate sin perder demasiada destreza. Para manejo de chapas, vidrio y herramientas filosas.",
    price: null,
    image: "",
  },
  {
    id: "g1-nylon-pu",
    categoryId: "epp",
    name: "Guante nylon recubierto PU",
    description:
      "Agarre fino y buena durabilidad en ensamblado, electrónica y logística. Livianos para trabajo de precisión.",
    price: null,
    image: "",
  },
  {
    id: "g1-nitrilo-latex",
    categoryId: "epp",
    name: "Guante tejido recubierto nitrilo o látex",
    description:
      "Elegí recubrimiento según química o mecánica: nitrilo versátil o látex con excelente elasticidad.",
    price: null,
    image: "",
  },
  {
    id: "g1-poliester-moteado",
    categoryId: "epp",
    name: "Guante poliéster pesado moteado",
    description:
      "Puntos antideslizantes sobre base resistente. Uso general en depósito, construcción y mantenimiento.",
    price: null,
    image: "",
  },
  {
    id: "g1-temp-cook",
    categoryId: "epp",
    name: "Guante Temp Cook 476",
    description:
      "Manipulación segura de piezas calientes en industria alimentaria u hornos industriales.",
    price: null,
    image: "",
  },
  {
    id: "g1-harpon",
    categoryId: "epp",
    name: "Guante Harpón rugoso",
    description:
      "Superficie rugosa para agarre en ambientes húmedos o aceitosos. Color de alta visibilidad.",
    price: null,
    image: "",
  },

  // Guantes — hoja 2
  {
    id: "g2-acrilo-nitrilo",
    categoryId: "epp",
    name: "Guante acrilo nitrilo y nitrilo pesado 33 y 39 cm",
    description:
      "Manga larga para sumergir brazos en tanques o procesos químicos suaves. Consultá espesor y química compatible.",
    price: null,
    image: "",
  },
  {
    id: "g2-latex-albanil",
    categoryId: "epp",
    name: "Guante látex negro albañil flocado",
    description:
      "Textura para mortero y materiales húmedos. Uso intensivo en construcción y limpieza pesada.",
    price: null,
    image: "",
  },
  {
    id: "g2-domestico-afelpado",
    categoryId: "epp",
    name: "Guante doméstico afelpado",
    description:
      "Interior afelpado para confort en tareas frías o húmedas. También útil como capa bajo guante de trabajo.",
    price: null,
    image: "",
  },
  {
    id: "g2-nitrilo-lavanda",
    categoryId: "epp",
    name: "Guante nitrilo lavanda sin polvo",
    description:
      "Examen y manipulación fina sin polvo. Hipoalergénico para industria, estética y laboratorio.",
    price: null,
    image: "",
  },
  {
    id: "g2-pvc-rojo",
    categoryId: "epp",
    name: "Guante PVC rojo semipesado 35 / 40 cm",
    description:
      "Barrera frente a ácidos y bases diluidas, limpieza industrial y tratamiento de superficies.",
    price: null,
    image: "",
  },
  {
    id: "g2-dielectrico",
    categoryId: "epp",
    name: "Guante dieléctrico clase 00 A2",
    description:
      "Protección para trabajo en tensión según clase indicada. Verificá periodicidad de ensayo dielectrico.",
    price: null,
    image: "",
  },
  {
    id: "g2-nitrilo-lona",
    categoryId: "epp",
    name: "Guantes nitrilo puño de lona — baño completo o ventilado",
    description:
      "Agua, aceites y desgarro: recubrimiento nitrilo con puño de lona para ajuste y duración.",
    price: null,
    image: "",
  },
  {
    id: "g2-vaqueta",
    categoryId: "epp",
    name: "Guante vaqueta / descarne",
    description:
      "Clásico de obra y campo. Excelente relación precio-durabilidad para tareas generales.",
    price: null,
    image: "",
  },

  // OMBU
  {
    id: "ombu-camisas",
    categoryId: "ombu",
    name: "Camisas de trabajo OMBU",
    description:
      "Camisas de trabajo manga larga en talles 36 a 54. Consultá colores y stock; te pasamos tabla de medidas del folleto.",
    price: null,
    image: "",
  },
  {
    id: "ombu-pantalones",
    categoryId: "ombu",
    name: "Pantalones clásicos y cargo OMBU",
    description:
      "Pantalón de trabajo clásico y cargo en amplia graduación de talles. Resistentes para jornadas largas en obra o taller.",
    price: null,
    image: "",
  },

  // Indumentaria / protección corporal (solo ítems indicados en folleto)
  {
    id: "ind-mameluco-ignifugo",
    categoryId: "indumentaria",
    name: "Mameluco ignífugo con reflectivos",
    description:
      "Protección frente a chispas y llamas con bandas reflectivas para visibilidad. Indicado para soldadura y entornos con riesgo térmico.",
    price: null,
    image: "",
  },
  {
    id: "ind-tychem",
    categoryId: "indumentaria",
    name: "Mameluco Tychem 2000 C",
    description:
      "Barrera química para manipulación de productos agresivos. Ideal laboratorios, desinfección y tareas con salpicaduras.",
    price: null,
    image: "",
  },

  // Ferretería / Bulonería (categorías del folleto — productos tipo consulta)
  {
    id: "fer-herramientas",
    categoryId: "ferreteria",
    name: "Herramientas manuales industriales",
    description:
      "Martillos, alicates, destornilladores y más de ferretería profesional. Armamos pedido según lista o rubro de tu empresa.",
    price: null,
    image: "",
  },
  {
    id: "fer-medicion",
    categoryId: "ferreteria",
    name: "Medición y trazado",
    description:
      "Cintas, niveles y útiles de marcación para obra y taller. Marcas reconocidas y stock para reposición.",
    price: null,
    image: "",
  },
  {
    id: "fer-pintureria",
    categoryId: "ferreteria",
    name: "Pinturería industrial",
    description:
      "Pinceles, rodillos y complementos para terminaciones y mantenimiento. Consultá marcas y gamas disponibles.",
    price: null,
    image: "",
  },
  {
    id: "fer-abrasivos",
    categoryId: "ferreteria",
    name: "Abrasivos y discos",
    description:
      "Discos de corte y desbaste según máquina y material. Asesoramiento para evitar contratiempos en planta.",
    price: null,
    image: "",
  },

  {
    id: "bul-tornilleria",
    categoryId: "buloneria",
    name: "Bulones, tornillos y studs",
    description:
      "Roscas métricas y estándar, galvanizados y tratamientos especiales. Pedidos por medida y cantidad.",
    price: null,
    image: "",
  },
  {
    id: "bul-tuercas",
    categoryId: "buloneria",
    name: "Tuercas, arandelas y trabas",
    description:
      "Surtido completo para montaje estructural y maquinaria. Te cotizamos kit cerrado o bolsa surtida.",
    price: null,
    image: "",
  },
  {
    id: "bul-especial",
    categoryId: "buloneria",
    name: "Fijaciones especiales",
    description:
      "Anclajes, pernos de alta resistencia y soluciones a pedido según plano o muestra.",
    price: null,
    image: "",
  },
  {
    id: "bul-kits",
    categoryId: "buloneria",
    name: "Kits y surtidos armados",
    description:
      "Ahorrá tiempo con kits listos para obra o mantenimiento. Armamos según tu lista de materiales.",
    price: null,
    image: "",
  },

  // Filtros / Lámparas
  {
    id: "fil-mann",
    categoryId: "filtros",
    name: "Filtros MANN-FILTER",
    description:
      "Aire, aceite y combustible para vehículos y equipos. Originales y referencias cruzadas con asesoramiento.",
    price: null,
    image: "",
  },
  {
    id: "fil-donaldson",
    categoryId: "filtros",
    name: "Filtración Donaldson",
    description:
      "Soluciones para equipos pesados y entornos polvorientos. Ideal camiones, maquinaria vial y plantas.",
    price: null,
    image: "",
  },

  {
    id: "lam-osram-d3s",
    categoryId: "lamparas",
    name: "Lámparas xenón OSRAM D3S Cool Blue",
    description:
      "Iluminación de alta intensidad con estética premium. Consultá compatibilidad con tu vehículo o flota.",
    price: null,
    image: "",
  },
  {
    id: "lam-osram-linea",
    categoryId: "lamparas",
    name: "Iluminación automotriz OSRAM",
    description:
      "Línea completa de lámparas y accesorios para seguridad vial y taller. Pedinos catálogo de reemplazos.",
    price: null,
    image: "",
  },
];

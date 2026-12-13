// ============================================================================
// JESSICAKES · Granada
// De dónde sale cada dato:
//   - Ficha de Google Maps (11/12/2026): dirección, horario, nota, reseñas y teléfono.
//   - Instagram @jessicakes.granada: biografía, horario, tartas vintage, magdalenas y
//     cupcakes de la vitrina, formaciones.
//   - Su formulario de pedidos (Google Forms): tamaños, sabores y tipos de decoración.
//     El armador reproduce ese formulario paso a paso.
// Lo marcado con CONFIRMAR hay que verificarlo con el negocio antes de entregar.
// Las rutas img/… ya están decididas (ver prompts/jessicakes.md).
// ============================================================================

window.NEGOCIO = {
  nombre: "Jessicakes",
  nombreCorto: "Jessicakes",
  firma: "repostería creativa",           // lo que dice su logo
  rubro: "Tartas vintage personalizadas",
  ciudad: "Granada",
  lugar: "Repostería creativa · Granada",
  lema: "Repostería vegana y artesanal en Granada: tartas vintage personalizadas, cupcakes y magdalenas.",

  seo: {
    titulo: "Jessicakes | Tartas vintage personalizadas en Granada",
    descripcion: "Repostería vegana y artesanal en Granada. Tartas vintage personalizadas por encargo: elige forma, tamaño, sabor y decoración. Pide por WhatsApp."
  },

  contacto: {
    whatsapp: "+34 672 99 63 46",       // CONFIRMAR: es el teléfono de Google; comprobar que atiende por WhatsApp
    telefono: "+34 672 99 63 46",
    mensajeWhatsapp: "¡Hola! Quería preguntarte por una tarta.",
    instagram: "jessicakes.granada",
    email: "",
    direccion: "C. Mulhacén, 4, 18005 Granada",
    mapa: "Jessicakes Granada, C. Mulhacén 4, Granada",
    enlaceMapa: "https://www.google.com/maps/place/?q=place_id:ChIJm5nLRk79cQ0REFxXsrt8f-s",
    titulo: "Contacto\nestamos en Granada",
    intro: "Pásate por la tienda de la calle Mulhacén o cuéntame tu idea.\nPara encargar una tarta, lo más rápido es WhatsApp.",
    foto: "img/jessica.webp",
    fotoAlt: "Jessica en su obrador, con una tarta vintage rosa y roja",
    fotoPie: ""                                           // sin texto sobre la foto (pedido del usuario, 12/12/2026)
  },

  logo: "img/logo.png",                  // letras crema con borde rosa, fondo transparente

  valoracion: { nota: 4.9, cantidad: 134 },    // Google Maps, 11/12/2026

  // ---------- Identidad visual (naranja y rosa de su logo, fucsia de la tienda) ----------
  // Punto de partida: se puede afinar con las fotos reales.
  tema: {
    portada: "#FDA25F",      // naranja de su logo y de su perfil de Instagram
    fondo: "#F7F0E8",        // papel crema
    tono: "#EFDDDD",         // rosa empolvado
    superficie: "#FFFDFB",
    tinta: "#3D1630",        // ciruela oscuro (antes #1C0A12, casi negro; cambio a pedido 12/12/2026): 13,7:1 sobre el fondo
    suave: "#5A4250",
    primario: "#F71F6B",     // el rosa exacto de su logo
    sobrePrimario: "#FFFFFF", // texto blanco sobre el rosa (pedido del usuario, 12/12/2026); da 3,9:1, por eso va en negrita
    acento: "#F71F6B",       // el mismo rosa, solo en texto grande, iconos y rellenos (3,6:1 sobre el crema)
    sobreAcento: "#FFFFFF",
    dorado: "#C9A35A",
    oscuro: "#160A10",       // el lado gótico: galería, opiniones y pie
    sobreOscuro: "#F2E6EA",
    radio: "0px"
  },
  tipografias: {
    // Fraunces (la misma de Sweets and Cakes) para los títulos y Fruktur (fraktur con movimiento) para la primera línea de cada título
    titulos: { familia: "Fraunces", google: "Fraunces:ital,opsz,wght,SOFT@0,9..144,300..700,0..100;1,9..144,300..700,0..100", peso: 520, espaciado: "-0.025em", variacion: "\"SOFT\" 100", respaldo: "Georgia, serif" },
    texto:   { familia: "Instrument Sans", google: "Instrument+Sans:wght@400..700" },
    acento:  { familia: "Satisfy", google: "Satisfy", peso: 400, respaldo: "cursive" }   // la caligráfica de Sweets and Cakes
  },

  // ---------- 1. Portada ----------
  portada: {
    titulo: "Tartas vintage\nhechas *a tu gusto*",
    subtitulo: "Repostería vegana y artesanal en Granada.\nElige la forma, el sabor y la decoración y me cuentas el resto.",
    boton: "Encarga tu tarta",
    foto: "img/otonal.webp",
    fotoAlt: "Tarta vintage otoñal en naranja y granate, sobre una bandeja blanca",
    video: "img/v-otonal.mp4",
    videoDesde: 32.5,                    // el vídeo entero dura 39 s y la tarta solo aparece al final
    videoHasta: 39.3,
    pegatinas: [
      { src: "img/hb.webp", alt: "Tarta roja con forma de corazón, lazos de cinta y «happy birthday» en crema" },
      { src: "img/howdy.webp", alt: "Tarta vaquera con estampado de vaca, lazos de cuadros vichy y «Howdy 30»" }
    ],
    sello: "Vegana · Hecha a mano · Granada · "   // confirmado por el negocio: es vegana (lo dice el cartel del local) y artesanal
  },

  // ---------- 2. Especialidades ----------
  especialidades: {
    titulo: "Un estilo\npara cada ocasión",
    intro: "Ideas para empezar.\nToca la flecha y tu pedido arranca con esa opción.",
    items: [
      { nombre: "Tartas vintage", frase: "Bordes de manga, cerezas y colores que no se olvidan, con aire de otra época.", foto: "img/esp-vintage.webp", alt: "Tarta vintage turquesa con bordes rosas y verdes y cerezas", elige: { decoracion: "personalizada" } },
      { nombre: "Tartas con forma de corazón", frase: "La de siempre, pero con un corazón enorme y lazos.", foto: "img/esp-corazon.webp", alt: "Tarta roja con forma de corazón y lazos de cinta", elige: { forma: "corazon" } },
      { nombre: "Tartas de boda", frase: "Varios pisos, con el estilo que quieras. Hasta gótico, si te atreves.", foto: "img/esp-boda.webp", alt: "Tarta de boda de tres pisos en negro y rojo, con rosas", elige: { decoracion: "personalizada" } },
      { nombre: "Tartas góticas", frase: "Negras, plateadas y con detalles de catedral. Para quien le gusta oscuro.", foto: "img/esp-gotica.webp", alt: "Tarta gris plateada con una torre gótica encima", elige: { decoracion: "personalizada" } },
      { nombre: "Tartas de temporada", frase: "Con los colores de cada época del año, como el otoño.", foto: "img/esp-temporada.webp", alt: "Tarta otoñal en naranja y granate con una calabaza pequeña", elige: { decoracion: "personalizada" } },
      { nombre: "Tartas con flores", frase: "Tulipanes y gerberas de colores, sobre un fondo suave.", foto: "img/esp-flores.webp", alt: "Tarta blanca decorada con tulipanes y gerberas rosas y naranjas", elige: { decoracion: "personalizada" } },
      { nombre: "Tartas temáticas", frase: "Una vaquera, un bicho, lo que se te ocurra. Cuéntame y la dibujamos en tarta.", foto: "img/esp-vaquera.webp", alt: "Tarta vaquera con estampado de vaca, lazos de cuadros y «Howdy 30»", elige: { decoracion: "personalizada" } }
    ]
  },

  // ---------- 3. La tarta por dentro ----------
  porDentro: {
    titulo: "Bonita por fuera,\nrica por dentro",
    intro: "Cuatro capas, y en todas decides tú.",
    capas: [
      { nombre: "Bizcocho", texto: "La base de todo. Elige entre once sabores, y hay versión sin gluten y sin azúcar.", color: "#E9B87B" },
      { nombre: "Relleno", texto: "Cada tarta lleva su relleno a juego con el sabor que elijas.", color: "#D4145F" },
      { nombre: "Cobertura", texto: "Crema con el piping y los bordes que caracterizan las tartas vintage.", color: "#FFF1E0" },
      { nombre: "Decoración", texto: "Simple, incluida en el precio, o personalizada con la foto de inspiración que me mandes.", color: "#FDA25F" }
    ],
    boton: "Ahora, ármala tú"
  },

  // ---------- 4. Arma tu pedido ----------
  // Reproduce el formulario de pedidos de Jessicakes (Google Forms), en el mismo orden.
  armador: {
    titulo: "Arma tu\npedido",
    intro: "Elige paso a paso.\nAl final se abre WhatsApp con el pedido ya escrito: solo tienes que enviarlo.",
    antelacionDias: null,               // CONFIRMAR: no publica la antelación mínima
    fechasCerradas: [],
    textos: {
      sinPrecio: "Te confirmo el presupuesto por WhatsApp",
      aviso: "El pedido queda confirmado cuando te responda por WhatsApp. Si tienes fotos de inspiración, mándalas en ese mismo chat.",
      saludo: "¡Hola! Quiero encargar una tarta:"
    },
    pasos: [
      {
        id: "forma", etiqueta: "Forma", titulo: "¿Qué forma quieres?", tipo: "unica", obligatorio: true,
        opciones: [
          { id: "redonda", nombre: "Redonda", corto: "redonda", detalle: "La clásica, con mucho piping.", foto: "img/op-redonda.webp" },
          { id: "corazon", nombre: "Corazón", corto: "corazón", detalle: "Con forma de corazón, como las más vintage.", foto: "img/op-corazon.webp" }
        ]
      },
      {
        // Los tamaños y raciones son los de su formulario. La forma redonda y la de corazón comparten raciones.
        id: "tamano", etiqueta: "Tamaño", titulo: "¿De qué tamaño?", tipo: "unica", obligatorio: true,
        ayuda: "Si dudas, elige lo más cercano y lo ajustamos por WhatsApp.",
        opciones: [
          { id: "pequena", nombre: "Pequeña", corto: "pequeña (10-12 porciones)", detalle: "10-12 porciones" },
          { id: "grande", nombre: "Grande", corto: "grande (20-24 porciones)", detalle: "20-24 porciones" }
        ]
      },
      {
        id: "sabor", etiqueta: "Sabor", titulo: "¿De qué sabor quieres tu tarta?", tipo: "unica", obligatorio: true, capa: "bizcocho",
        opciones: [
          { id: "chocolate", nombre: "Chocolate", corto: "chocolate", color: "#6B3A22" },
          { id: "chocopistacho", nombre: "Chocolate y pistacho", corto: "chocolate y pistacho", color: "#7C8C4A" },
          { id: "chocofram", nombre: "Chocolate frambuesa", corto: "chocolate frambuesa", color: "#9C2F4F" },
          { id: "zanahoria", nombre: "Zanahoria", corto: "zanahoria", color: "#E08A3C", detalle: "Zanahoria" },
          { id: "limon", nombre: "Limón", corto: "limón", color: "#F5E27A", saltar: ["version"] },
          { id: "vainilla", nombre: "Vainilla", corto: "vainilla", color: "#F4D9A2" },
          { id: "redvelvet", nombre: "Red Velvet", corto: "red velvet", color: "#B3122E", saltar: ["version"] },
          { id: "grace", nombre: "Grace Special", corto: "Grace Special (chocolate y lotus)", detalle: "Chocolate y lotus", color: "#A8643A", saltar: ["version"] },
          { id: "cookies", nombre: "Cookies and cream", corto: "cookies and cream", color: "#D8CBB8", saltar: ["version"] },
          { id: "lotus", nombre: "Tarta de Lotus", corto: "tarta de lotus", color: "#C98A52", saltar: ["version"] },
          { id: "espresso", nombre: "Espresso", corto: "espresso", color: "#8A5A3C", saltar: ["version"] }
        ]
      },
      {
        // En su formulario figuran así: «Chocolate / Chocolate pistacho / Chocolate frambuesa / Zanahoria SIN GLUTEN»
        // y «Vainilla SIN AZÚCAR con glaseado de chocolate de algarroba». Solo salen con esos sabores.
        id: "version", etiqueta: "Versión", titulo: "¿La quieres en versión especial?", tipo: "multiple",
        ayuda: "Si no la necesitas, pasa al siguiente paso.",
        nota: "Si es por celiaquía o por una alergia, cuéntamelo en el paso de las notas y te explico cómo la preparo.",
        opciones: [
          { id: "singluten", nombre: "Sin gluten", corto: "sin gluten", detalle: "Solo con chocolate, chocolate y pistacho, chocolate frambuesa o zanahoria.", solo: ["chocolate", "chocopistacho", "chocofram", "zanahoria"] },
          { id: "sinazucar", nombre: "Sin azúcar, con glaseado de chocolate de algarroba", corto: "sin azúcar, con glaseado de chocolate de algarroba", detalle: "Solo con vainilla.", solo: ["vainilla"] }
        ]
      },
      {
        id: "decoracion", etiqueta: "Decoración", titulo: "¿Qué tipo de decoración quieres?", tipo: "unica", obligatorio: true, capa: "decoracion",
        ayuda: "Las fotos de inspiración me las mandas por WhatsApp, en el mismo chat del pedido.",
        extra: { etiqueta: "Otra idea (opcional)", placeholder: "Por ejemplo: flores naturales", max: 80, formato: "otra idea: \"{v}\"" },
        opciones: [
          { id: "simple", nombre: "Simple", corto: "simple (incluida en el precio)", detalle: "Incluida en el precio.", foto: "img/op-simple.webp", color: "#FFF1E0" },
          { id: "personalizada", nombre: "Un diseño personalizado", corto: "diseño personalizado (te mando fotos por WhatsApp)", detalle: "Mándame fotos de inspiración por WhatsApp.", foto: "img/op-personalizada.webp", color: "#D4145F" },
          { id: "otros", nombre: "Otros", corto: "otra idea", detalle: "Cuéntame qué tienes en mente.", foto: "img/op-otros.webp", color: "#FDA25F" }
        ]
      },
      {
        id: "descripcion", etiqueta: "Tu tarta", titulo: "Cuéntame más sobre esa tarta que tienes en mente", tipo: "texto", obligatorio: true, max: 600,
        ayuda: "Haz una descripción con todos los detalles que se te ocurran :)",
        placeholder: "Por ejemplo: para el cumpleaños de mi madre, que le encantan los tonos rosa y las cerezas"
      },
      {
        id: "fecha", etiqueta: "Fecha", titulo: "¿Para qué día la quieres recoger?", tipo: "fecha", obligatorio: true,
        nota: "La recoges en la tienda de la calle Mulhacén, de martes a sábado por la mañana."
      },
      {
        id: "entrega", etiqueta: "Recogida", titulo: "Recogida y tu nombre", tipo: "unica", obligatorio: true, porDefecto: "recogida",
        opciones: [
          { id: "recogida", nombre: "Recogida en la tienda", corto: "recogida", detalle: "C. Mulhacén, 4 · Granada" }
        ],
        nota: "Te escribo por el mismo chat de WhatsApp para decirte el presupuesto.",
        campos: [{ id: "nombre", etiqueta: "Tu nombre", placeholder: "Nombre y apellido", obligatorio: true, autocompletar: "name", max: 60 }]
      }
    ],
    mensaje: {
      lineas: [
        { etiqueta: "Forma", de: ["forma"] },
        { etiqueta: "Tamaño", de: ["tamano"] },
        { etiqueta: "Sabor", de: ["sabor"] },
        { etiqueta: "Versión", de: ["version"] },
        { etiqueta: "Decoración", de: ["decoracion"] },
        { etiqueta: "Cómo la imagino", de: ["descripcion"] },
        { etiqueta: "Fecha de recogida", de: ["fecha", "entrega"] },
        { etiqueta: "Nombre", de: ["entrega.nombre"] }
      ]
    }
  },

  // ---------- 5. Galería ----------
  // Los vídeos son sus reels completos (sin audio): la tarta solo se ve al final. En la rejilla y en la
  // portada se reproduce solo el tramo `desde`–`hasta` (segundos); en el visor ampliado, desde el segundo 0.
  galeria: {
    titulo: "Galería\nideas que ya\nson tartas",
    intro: "Cada una empezó con un mensaje.\nToca la que quieras para verla en grande.",
    visibles: 8,
    botonMas: "Ver más tartas",
    items: [
      { video: "img/v-gotica.mp4", poster: "img/gotica.webp", desde: 19.6, hasta: 32.2, alt: "Tarta gris plateada con una torre gótica y encaje de crema" },
      { video: "img/v-colorida.mp4", poster: "img/colorida.webp", desde: 4.2, hasta: 9.2, alt: "Tarta vintage en turquesa, rosa y lima, con cerezas y «thirty flirty & thriving»" },
      { video: "img/v-howdy.mp4", poster: "img/howdy.webp", desde: 27.1, hasta: 30.7, alt: "Tarta vaquera con estampado de vaca, lazos de cuadros y «Howdy 30»" },
      { video: "img/v-boda.mp4", poster: "img/boda.webp", desde: 11.5, hasta: 17.1, alt: "Tarta de boda gótica de tres pisos en negro y rojo, con rosas" },
      { video: "img/v-monitos.mp4", poster: "img/monitos.webp", desde: 28.1, hasta: 31.5, alt: "Tarta de corazón con lunares y lazos azules en un abanico de colores" },
      { video: "img/v-otonal.mp4", poster: "img/otonal.webp", desde: 32.5, hasta: 39.3, alt: "Tarta otoñal en naranja y granate sobre una bandeja blanca" },
      { video: "img/v-virgo.mp4", poster: "img/virgo.webp", desde: 33, hasta: 36, alt: "Tarta de corazón blanca con lunas y estrellas doradas y «Virgo Girl»" },
      { video: "img/v-bichos.mp4", poster: "img/bichos.webp", desde: 7, hasta: 14, alt: "Tarta negra con un escarabajo naranja y flores de crema alrededor" },
      { video: "img/v-rosa.mp4", poster: "img/rosa.webp", desde: 3.7, hasta: 14.7, alt: "Tarta de corazón en rosa y rojo con perlas plateadas" },
      { video: "img/v-flores.mp4", poster: "img/flores.webp", desde: 0, hasta: 11.5, alt: "Tarta blanca con tulipanes y gerberas de colores" },
      { video: "img/v-oscura.mp4", poster: "img/oscura.webp", desde: 14.6, hasta: 17.9, alt: "Tarta negra de cumpleaños con rosas lilas y el número 40" }
    ]
  },

  // ---------- 6. Cómo encargar ----------
  comoEncargar: {
    titulo: "Cómo\nencargar",
    intro: "De tu idea a la tienda, en tres pasos.",
    pasos: [
      { titulo: "Eliges", texto: "Arma tu pedido aquí: forma, tamaño, sabor y decoración. Cuéntame cómo la imaginas.", foto: "img/como-eliges.webp", alt: "Jessica de pie en el obrador, junto a una tarta de corazón rosa y roja" },
      { titulo: "Me escribes", texto: "El pedido me llega a WhatsApp ya escrito. Si tienes fotos de inspiración, mándalas en el mismo chat y te cuento el presupuesto.", foto: "img/como-escribes.webp", alt: "Jessica decorando una tarta con manga pastelera" },
      { titulo: "Recoges", texto: "Te confirmo la fecha y vienes a recogerla a la tienda de la calle Mulhacén.", foto: "img/como-recoges.webp", alt: "Bandejas del obrador con cupcakes y magdalenas recién horneados" }
    ],
    boton: "Empieza tu pedido"
  },

  // ---------- 7. Opiniones ----------
  // Reseñas textuales de su ficha de Google, recortadas con «…». No reescribir.
  // Su Instagram tiene un destacado «OPINIONES» con capturas: si se descargan, se pueden añadir como en la web de Valencia Cooking.
  resenas: {
    titulo: "Opiniones\nlo que dicen\nen Google",
    intro: "Reseñas de quienes ya han encargado.",
    items: [
      { autor: "Sofi R.M", texto: "Encargué mi tarta de cumpleaños en este sitio y no me arrepiento. Jessica me atendió super bien, me dio recomendaciones y me informó acerca de sus precios. Además, al rellenar el formulario te da facilidad para que le expliques cómo quieres tu tarta, tanto en decoración como en sabor. Daba pena comérsela de lo bonita que quedó. Repetiré." },
      { autor: "Angela de la Cruz", texto: "Si buscas una tarta bonita, especial y, sobre todo, buenísima, Jessicakes es un acierto seguro. … Este año me ha preparado mi tarta de cumpleaños Red Velvet y ha sido preciosa, pero es que además estaba increíblemente rica. Se nota el mimo y el cuidado que pone en cada detalle, y eso hace que sus tartas sean tan especiales." },
      { autor: "Carol", texto: "Siempre que puedo vuelvo aquí!!! Los cupcakes de Jessie están de rechupete!! … La conocí en 2024 y siempre merece la pena repetir!!!" },
      { autor: "Mari Ángeles Pérez", texto: "Encargué una tarta por mi 30 cumpleaños, y la experiencia ha sido excepcional. Contactar con jessi y compartirle tu idea es muy fácil, tú la planteas en un formulario y ella te contacta con la idea y el presupuesto. La tarta estaba deliciosa, y súper esponjosa, y lo mejor de todo, vegana. Súper recomendable y sin duda repetiremos👏🏻 (tengo que probar sus famosos cupcakes)" }
    ]
  },

  // ---------- 8. Preguntas ----------
  preguntas: {
    titulo: "Preguntas\nantes de encargar",
    intro: "¿Te queda otra duda?\nEscríbeme por WhatsApp.",
    items: [
      { pregunta: "¿Es todo vegano?", respuesta: "Sí. Toda la repostería de Jessicakes es vegana y está hecha a mano." },
      { pregunta: "¿Cómo encargo una tarta?", respuesta: "Rellenas el pedido aquí: forma, tamaño, sabor y decoración. Al final se abre WhatsApp con todo escrito y yo te respondo con el presupuesto." },
      { pregunta: "¿Qué tamaños hay?", respuesta: "Pequeña, de 10 a 12 porciones, y grande, de 20 a 24. Las dos están disponibles en forma redonda o de corazón." },
      { pregunta: "¿Qué incluye el precio de la decoración?", respuesta: "La decoración simple va incluida en el precio. Si quieres un diseño personalizado, mándame fotos de inspiración por WhatsApp y te cuento el presupuesto." },
      { pregunta: "¿Hay opciones sin gluten o sin azúcar?", respuesta: "Sí. Sin gluten, en los sabores chocolate, chocolate y pistacho, chocolate frambuesa y zanahoria. Y sin azúcar, en vainilla con glaseado de chocolate de algarroba." },
      { pregunta: "¿Dónde se recoge?", respuesta: "En la tienda de la calle Mulhacén, 4, en Granada. Abrimos de martes a sábado, de 10:30 a 14:00." },
      { pregunta: "¿Venden algo sin encargar?", respuesta: "Sí. En la vitrina hay cupcakes, magdalenas, brownies y café, sin necesidad de encargar. Lo que hay cambia cada temporada: pregunta en tienda o mira mi Instagram." }   // CONFIRMAR: la vitrina se ve en su Instagram y en reseñas de Google
    ]
  },

  // ---------- Horario ----------
  // El de Google Maps y el de su Instagram: martes a sábado de 10:30 a 14:00.
  horario: [
    { texto: "Martes a sábado", horas: "10:30 – 14:00", dias: [2, 3, 4, 5, 6], tramos: [["10:30", "14:00"]] },
    { texto: "Domingo y lunes", horas: "Cerrado", dias: [0, 1], tramos: [] }
  ],

  // ---------- 10. Cierre y pie ----------
  cierre: {
    titulo: "¿Tienes\nuna idea?",
    texto: "Cuéntamela, por loca que sea.\nYo la hago tarta.",
    boton: "Encarga tu tarta",
    botonWhatsapp: "Pregúntame por WhatsApp"
  },
  cinta: ["Vegana", "Hecha a mano", "Tartas vintage", "Granada", "Corazones", "Bodas", "Cupcakes", "Sin gluten"],

  credito: { texto: "", url: "" }
};

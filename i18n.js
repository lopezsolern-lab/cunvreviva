// ============================================================
//  TRANSLATIONS — ES | EN | NL | FR
//  To add/edit a language, update the corresponding block.
// ============================================================

window.TRANSLATIONS = {

  // ── ESPAÑOL ────────────────────────────────────────────────
  es: {
    nav: { menu:'Menú', activities:'Actividades', routes:'Actividades', gallery:'Galería', about:'Sobre nosotros', reviews:'Testimonios', faq:'FAQ', book:'Reservar' },
    intro: { welcome: 'Bienvenido a ASTRAVIA' },
    hero: {
      eyebrow: 'Tu acceso a la aventura',
      title:   'La aventura\nte está\nesperando.',
      subtitle: 'Barranquismo, escalada y trekking en los Pirineos y Sierra de Guara.\nSeguridad, pasión y naturaleza en estado puro.',
      btnRoutes: 'Ver actividades',
      btnBook:   'Reservar ahora'
    },
    stats: ['Años de experiencia','Clientes satisfechos','Barrancos descubiertos','Rutas completadas'],
    sections: {
      servicesEyebrow: 'Lo que ofrecemos',
      servicesTitle:   'Elige tu aventura',
      servicesSub:     'Barranquismo, escalada, trekking y mucho más. Actividades en español e inglés, adaptadas a cada nivel.',
      galleryEyebrow:  'Momentos reales',
      galleryTitle:    'Galería',
      gallerySub:      'Cada foto es un recuerdo que alguien se llevó a casa.',
      aboutEyebrow:    'Sobre nosotros',
      aboutTitle:      'La clave de que tu aventura salga perfecta',
      reviewsEyebrow:  'Lo que dicen',
      reviewsTitle:    'Experiencias reales',
      faqEyebrow:      'Preguntas frecuentes',
      faqTitle:        'Todo lo que necesitas saber',
      contactEyebrow:  'Reserva',
      contactTitle:    '¿Listo para\ntu próxima\naventura?',
      contactSub:      'Rellena el formulario y recibe la confirmación de tu aventura al instante — sin llamadas, sin esperas.',
      bannerEyebrow:   'Nuestro compromiso',
      bannerTitle:     'Tu seguridad es lo primero. Tu experiencia, lo que importa.',
      bannerSubtitle:  'Solo trabajamos con equipos que planifican cada salida con margen de seguridad, equipamiento de primera clase y protocolos de emergencia. La montaña y el agua se respetan — y se disfrutan.',
      bannerCta:       'Reserva tu aventura'
    },
    form: {
      name:'Nombre', email:'Email', service:'Actividad de interés',
      people:'N.º de personas', date:'Fecha aproximada', message:'Mensaje',
      namePh:'Tu nombre', emailPh:'tu@email.com',
      servicePh:'Selecciona una opción…', messagePh:'Cuéntanos tu idea…',
      send:'Reservar ahora', sending:'Reservando…',
      success:'¡Reserva recibida! Te llega la confirmación automática por email.'
    },
    serviceOptions: ['Senderismo & Trekking','Barranquismo','Escalada en Roca','Vía Ferrata','Raquetas & Esquí de Travesía','Semana de Barranquismo Sierra de Guara','Semana Multiaventura','Grupos & Empresas','Otro / Consulta'],
    serviceBtn: { price:'Reservar', noPrice:'Solicitar info', pick:'Elegir esta opción', info:'Más información' },
    activityModal: {
      intro:'Elige la opción que más te interese. Te llevamos al formulario con todo listo.', interested:'Me interesa',
      zonePrompt:'¿A qué zona quieres ir?', zoneBack:'Volver'
    },
    zones: {
      pirineos: { title:'Pirineos', desc:'Barranquismo, escalada y trekking en Sierra de Guara y el Pirineo aragonés.' },
      picos: { title:'Picos de Europa', desc:'Trekking, escalada y aventura en el macizo calizo entre Asturias, Cantabria y León.' }
    },
    footer: {
      services:'Actividades', info:'Información', contact:'Contacto',
      booking:'Formulario de reserva', privacy:'Política de privacidad',
      legal:'Aviso legal', rights:'Todos los derechos reservados.'
    },
    footerTagline: 'Tu acceso a la aventura real',
    certLabel: 'valle a valle',
    certTitle: 'Elegidos a mano',
    services: [
      { id:'senderismo',      title:'Senderismo & Trekking',     badge:'Todos los niveles', description:'Rutas por senderos de montaña con paisajes espectaculares. Desde los Picos de Europa hasta los valles pirenaicos. Adaptado a cada nivel, desde principiante hasta avanzado.', duration:'4–8 horas', difficulty:'Adaptable a tu nivel', season:'Todo el año' },
      { id:'barranquismo',    title:'Barranquismo',              badge:'Más popular',  description:'Descenso de barrancos con rápeles, saltos, toboganes y pozas de agua cristalina. La adrenalina del agua en estado puro en los mejores barrancos del Pirineo.', duration:'1 día', difficulty:'Media', season:'Junio–Septiembre' },
      { id:'escalada',        title:'Escalada en Roca',          badge:'Todos los niveles', description:'Iniciación y perfeccionamiento en paredes naturales del Pirineo. Técnica, fuerza mental y pura adrenalina bajo supervisión experta. Adaptado desde principiante hasta avanzado.', duration:'Medio día o día completo', difficulty:'Adaptable a tu nivel', season:'Primavera–Otoño' },
      { id:'viaferrata',      title:'Vía Ferrata',               badge:'Todos los niveles', description:'Sube paredes verticales equipadas con cables de acero, escalones y pasamanos. La emoción de la escalada con la seguridad de estar siempre asegurado. Sin experiencia previa necesaria.', duration:'Medio día o día completo', difficulty:'Adaptable a tu nivel', season:'Primavera–Otoño' },
      { id:'raquetas',        title:'Raquetas & Esquí de Travesía', badge:'Invierno',  description:'El silencio de la montaña nevada. Rutas con raquetas o esquí de montaña para vivir el invierno pirenaico en su máxima expresión.', duration:'1–5 días', difficulty:'Baja–Alta', season:'Diciembre–Marzo' },
      { id:'barranquismo-guara', title:'Semana de Barranquismo', badge:'Sierra de Guara', description:'Semana completa en la Sierra de Guara y el Pirineo aragonés. Descenso del mítico barranco del Mascún, Añisclo, Gorgol y más. Alojamiento, guía y equipo incluidos.', duration:'5–7 días', difficulty:'Media–Alta', season:'Junio–Septiembre' },
      { id:'multiaventura',   title:'Semana Multiaventura',      badge:'5 días · 5 actividades', description:'Cinco días, cinco aventuras distintas. Un día descendemos un barranco con rápeles y pozas. Otro escalamos una pared de roca. Hacemos trekking por senderos de altura, bajamos un río en rafting y completamos una vía ferrata. Tú eliges la combinación — yo organizo todo.', duration:'5 días', difficulty:'Adaptable', season:'Primavera–Otoño' },
      { id:'grupos',          title:'Grupos & Empresas',         badge:'Grupos',       description:'Team building, despedidas o escapadas con amigos. Experiencias multiaventura personalizadas para grupos de hasta 12 personas en entornos naturales únicos.', duration:'A medida', difficulty:'Adaptable', season:'Todo el año' }
    ],
    testimonials: [
      { text:'El descenso del Mascún fue absolutamente brutal. Rápeles, pozas y toboganes naturales alucinantes. ASTRAVIA nos puso en contacto con un equipo que conoce cada rincón del barranco y lo hace seguro y divertido a la vez.', author:'Carlos M.', context:'Barranco del Mascún, Sierra de Guara' },
      { text:'Primera vez escalando en roca y el equipo que nos asignó ASTRAVIA lo hizo fácil y emocionante. En pocas horas ya estaba en la pared sin miedo. El entorno del Pirineo es espectacular. Repito seguro.', author:'Marta L.', context:'Escalada en el Pirineo aragonés' },
      { text:'Reservamos la ruta circular de los Picos de Europa a través de ASTRAVIA. Tres días inolvidables, buena compañía y vistas que quitan el aliento. Dieron con el equipo perfecto para nosotros.', author:'Javier S.', context:'Trekking Picos de Europa' },
      { text:'La semana multiaventura superó todas mis expectativas. Barranquismo, escalada y trekking en cinco días increíbles. El catálogo de actividades que nos mandaron antes era perfecto para elegir.', author:'Lucía P.', context:'Semana Multiaventura, Pirineos' }
    ],
    faq: [
      { question:'¿Necesito experiencia previa para el barranquismo?', answer:'No. El barranquismo básico no requiere experiencia previa. Solo necesitas ganas de disfrutar y no tener vértigo extremo. Siempre adapto el nivel del barranco al grupo.' },
      { question:'¿Qué equipo necesito llevar?', answer:'Todo el material técnico (neopreno, arnés, casco, cuerda, descensores) está incluido. Solo necesitas bañador, ropa cómoda para cambiar y ganas de mojarte.' },
      { question:'¿Cuál es la política de cancelación?', answer:'Cancelación gratuita hasta 72 horas antes. Si las condiciones del agua o el tiempo no son seguras, la salida se reagenda sin coste. La naturaleza manda — siempre priorizamos la seguridad.' },
      { question:'¿Cuántas personas hay en cada grupo?', answer:'Máximo 8 personas en barranquismo y trekking, y 4 en escalada. Esto garantiza atención personalizada y mayor seguridad. También hago salidas privadas para 1–3 personas.' },
      { question:'¿Cómo funciona la semana multiaventura?', answer:'Al reservar te envío un catálogo con todas las actividades disponibles por día. Tú eliges la combinación que más te apetezca y yo organizo todo. El alojamiento puede incluirse o no según prefieras.' },
      { question:'¿Hacéis actividades con niños?', answer:'Sí, tenemos barrancos y rutas especialmente adaptadas para familias con niños a partir de 6 años. El barranquismo familiar es una de las experiencias más especiales que guío.' },
      { question:'¿En qué idiomas se realizan las actividades?', answer:'Las actividades se realizan en español e inglés. Si tu grupo es internacional, no hay problema — guío con fluidez en ambos idiomas para que todo el mundo disfrute al máximo de la experiencia.' }
    ],
    bio1: 'Llevamos más de 10 años recorriendo barrancos, paredes de roca y senderos de montaña en los Pirineos, la Sierra de Guara y los Picos de Europa. Ese conocimiento es lo que ponemos a tu servicio: encontramos, seleccionamos y coordinamos cada detalle para que tu aventura salga perfecta, de principio a fin.',
    bio2: 'Trabajamos solo con los mejores especialistas de cada valle — técnicos en barranquismo, guías de escalada, montañeros — y coordinamos tu reserva directamente con ellos. Nosotros cuidamos cada detalle; tú solo te preocupas de disfrutar. Esto es lo que exigimos a cada colaborador:',
    certifications: ['Técnico Deportivo Barranquismo','Escalada RFEM','Guía de Montaña','Primeros Auxilios','Rescate en Montaña','Meteorología'],
    videoTitle: 'Barranquismo en Sierra de Guara'
  },

  // ── ENGLISH ────────────────────────────────────────────────
  en: {
    nav: { menu:'Menu', activities:'Activities', routes:'Activities', gallery:'Gallery', about:'About us', reviews:'Reviews', faq:'FAQ', book:'Book Now' },
    intro: { welcome: 'Welcome to ASTRAVIA' },
    hero: {
      eyebrow: 'Your Access to Adventure',
      title:   'Adventure\nis waiting\nfor you.',
      subtitle: 'Canyoning, rock climbing and trekking in the Pyrenees and Sierra de Guara.\nSafety, passion and nature at its finest.',
      btnRoutes: 'View activities',
      btnBook:   'Book now'
    },
    stats: ['Years of experience','Happy clients','Canyons explored','Routes completed'],
    sections: {
      servicesEyebrow: 'What we offer',
      servicesTitle:   'Choose your adventure',
      servicesSub:     'Canyoning, climbing, trekking and more. Activities in English and Spanish, adapted to every level.',
      galleryEyebrow:  'Real moments',
      galleryTitle:    'Gallery',
      gallerySub:      'Every photo is a memory someone took home.',
      aboutEyebrow:    'About us',
      aboutTitle:      'The key to a perfect adventure',
      reviewsEyebrow:  'What they say',
      reviewsTitle:    'Real experiences',
      faqEyebrow:      'Frequently asked questions',
      faqTitle:        'Everything you need to know',
      contactEyebrow:  'Book now',
      contactTitle:    'Ready for\nyour next\nadventure?',
      contactSub:      'Fill in the form and get your adventure confirmed instantly — no calls, no waiting.',
      bannerEyebrow:   'Our commitment',
      bannerTitle:     'Your safety comes first. Your experience, what matters.',
      bannerSubtitle:  'We only work with teams who plan every outing with safety margins, top-class equipment and emergency protocols. The mountain and the water deserve respect — and enjoyment.',
      bannerCta:       'Book your adventure'
    },
    form: {
      name:'Name', email:'Email', service:'Activity of interest',
      people:'Number of people', date:'Approximate date', message:'Message',
      namePh:'Your name', emailPh:'you@email.com',
      servicePh:'Select an option…', messagePh:'Tell us your idea…',
      send:'Book now', sending:'Booking…',
      success:'Booking received! Your confirmation arrives automatically by email.'
    },
    serviceOptions: ['Hiking & Trekking','Canyoning','Rock Climbing','Via Ferrata','Snowshoeing & Ski Touring','Canyoning Week Sierra de Guara','Multi-Adventure Week','Groups & Corporate','Other / Enquiry'],
    serviceBtn: { price:'Book', noPrice:'Request info', pick:'Choose this option', info:'More information' },
    activityModal: {
      intro:'Choose the option that interests you most. We\'ll take you to the form with everything ready.', interested:'I\'m interested in',
      zonePrompt:'Which area do you want to go to?', zoneBack:'Back'
    },
    zones: {
      pirineos: { title:'Pyrenees', desc:'Canyoning, climbing and trekking in Sierra de Guara and the Aragonese Pyrenees.' },
      picos: { title:'Picos de Europa', desc:'Trekking, climbing and adventure in the limestone massif across Asturias, Cantabria and León.' }
    },
    footer: {
      services:'Activities', info:'Information', contact:'Contact',
      booking:'Booking form', privacy:'Privacy policy',
      legal:'Legal notice', rights:'All rights reserved.'
    },
    footerTagline: 'Your access to real adventure',
    certLabel: 'valley by valley',
    certTitle: 'Hand-picked',
    services: [
      { id:'senderismo',      title:'Hiking & Trekking',          badge:'All levels',    description:'Mountain trails with spectacular scenery. From the Picos de Europa to the Pyrenean valleys. Adapted to every level, from beginner to advanced.', duration:'4–8 hours', difficulty:'Adapted to your level', season:'Year-round',
        zones: { pirineos: [
          { title:'Vero River walkways (Alquézar)', desc:'A family-friendly walk along cliffside walkways over the canyon, with a visit to the medieval village.', duration:'Half day', level:'Beginner' },
          { title:'Ordesa trek', desc:'Hike to the Cola de Caballo waterfall through Ordesa National Park\'s glacial valley.', duration:'Full day', level:'Intermediate' },
          { title:'Ibón de Respomuso', desc:'A climb through the Tena valley to one of the most spectacular glacial lakes in the Aragonese Pyrenees, with its reservoir and 3,000 m peaks as a backdrop.', duration:'Full day', level:'Intermediate-advanced' },
          { title:'Ibón de Plan (Basa de la Mora)', desc:'A hike to a glacial lake at 1,910 m in the Chistau valley, through pine forest and alpine meadow — local legend says a Moorish princess drowned in its waters.', duration:'Full day', level:'Intermediate' },
          { title:'Ascent of a 3,000 m peak', desc:'A high-mountain day starting at sunrise. Good physical fitness required.', duration:'Full day', level:'Advanced' }
        ], picos: [
          { title:'Vindio Ring', desc:'The most accessible version of the great circular Picos de Europa route — ideal for the hut-to-hut experience without tackling the hardest stages. Covadonga Lakes, the Vegarredonda refuge and a night at Vega de Ario, with the Naranjo de Bulnes silhouetted at sunrise.', duration:'2–3 days / 1–2 nights in refuge', level:'Intermediate', highlights:['A night at the Vega de Ario refuge with the Naranjo de Bulnes as a backdrop','A stop at the Ordiales viewpoint, one of the most photographed balconies in Picos','Refuge bookings and luggage logistics handled by us'] },
          { title:'Extremo Ring', desc:'The hardest, most technical variant of the ring — reserved for those seeking the most authentic, wildest Picos de Europa. We ride the Fuente Dé cable car to gain height from the first step, cross the Horcados Rojos pass by the Cabaña Verónica refuge, perched at 2,325 m facing the Naranjo de Bulnes, and descend toward the Collado Jermoso refuge before completing the traverse.', duration:'3–4 days / 2–3 nights in refuge', level:'Advanced', highlights:['A night at the iconic Cabaña Verónica refuge, at the foot of the Naranjo de Bulnes','The Fuente Dé cable car ascent included in the route logistics','The highest, most technical variant of the ring — for those with high-mountain experience','Local operators who know every technical step of the route'] },
          { title:'Three Massifs Ring', desc:'The great complete traverse: we cross all three massifs of Picos de Europa in a single hut-to-hut route. Starting in the Western massif by the Covadonga Lakes, crossing the Central massif beneath the Naranjo de Bulnes, and finishing in the karst and mining landscape of the Eastern massif, in Ándara.', duration:'5–6 days / 4–5 nights in refuge', level:'Advanced', highlights:['The only route linking all three massifs of Picos de Europa in a single traverse','Nights at several of the park\'s most iconic refuges','Full refuge and luggage-transfer logistics included'] },
          { title:'Cares Gorge — The Divine Gorge', desc:'Spain\'s most famous hiking trail, and for good reason. A path carved into the rock between Poncebos and Caín that winds above the Cares gorge for 12 km, with the river roaring dozens of metres below.', duration:'Full day', level:'Intermediate', highlights:['Organised transfer between Poncebos and Caín — you never retrace your steps','Hand-dug tunnels and footbridges hanging over the canyon','A stop in Caín to try the local food before heading back'] },
          { title:'Ascents of iconic peaks', desc:'Guided ascents of some of the most iconic summits in Picos de Europa: Torre de Cerredo (2,648 m, the massif\'s highest point), Peña Vieja (2,619 m, reached from the Fuente Dé cable car) or Pico Tesorero (2,570 m), with views of the Naranjo de Bulnes, Llambrión and Peña Santa.', duration:'Full day', level:'Intermediate-advanced' }
        ] } },
      { id:'barranquismo',    title:'Canyoning',                  badge:'Most popular',  description:'Canyon descents with abseils, jumps, natural slides and crystal-clear pools. Pure water adrenaline in the best canyons of the Pyrenees.', duration:'1 day', difficulty:'Medium', season:'June–September',
        zones: { pirineos: [
          { title:'Barbaruens Canyon (beginner)', desc:'Natural slides and small optional jumps in the lower section of the Barbaruens canyon, in the Benasque valley — ideal for families and first water experiences.', duration:'Half day', level:'Beginner' },
          { title:'Peonera Canyon', desc:'One of Guara\'s most photogenic descents: chained natural slides and turquoise pools in a narrow, bright gorge.', duration:'Half day', level:'Intermediate' },
          { title:'Sport canyoning', desc:'Abseils up to 30 m through narrow limestone gorges.', duration:'Full day', level:'Intermediate' },
          { title:'Vertical canyon', desc:'Chained waterfalls and technical abseils for experienced groups.', duration:'Full day', level:'Advanced' }
        ], picos: [
          { title:'Liébana Canyons', desc:'Descend crystal-clear water canyons in the Liébana valley, at the foot of Picos de Europa.', duration:'Half day', level:'Beginner' },
          { title:'Rubó Canyon (La Molina)', desc:'A level-1 Asturian canyon, perfect for first-timers, with gentle slides and calm pools.', duration:'Half day', level:'Beginner' },
          { title:'Vallegón Canyon', desc:'A level-2 Asturian canyon, with abseils up to 22 m, slides and optional jumps over a 2-hour route.', duration:'Half day', level:'Intermediate' },
          { title:'La Farfada Canyon (Valdeón, León)', desc:'One of the authorised canyoning zones inside the National Park, in the León-side Valdeón valley, with a technical route through limestone walls.', duration:'Half day', level:'Intermediate' }
        ] } },
      { id:'escalada',        title:'Rock Climbing',              badge:'All levels',    description:'Introduction and progression on natural rock faces in the Pyrenees. Technique, mental strength and pure adrenaline under expert supervision. Adapted from beginner to advanced.', duration:'Half day or full day', difficulty:'Adapted to your level', season:'Spring–Autumn',
        zones: { pirineos: [
          { title:'Intro to rock climbing', desc:'First routes on real rock, top-rope and basic technique.', duration:'Half day', level:'Beginner' },
          { title:'Climbing the Mallos de Riglos', desc:'Classic routes on Aragon\'s most famous conglomerate towers.', duration:'Full day', level:'Advanced' },
          { title:'Climbing in Vadiello', desc:'Sport routes above the Vadiello reservoir, on one of the most photogenic limestone walls in Sierra de Guara.', duration:'Half day', level:'Intermediate' },
          { title:'Climbing in Rodellar', desc:'Sport routes in one of Europe\'s great limestone climbing temples.', duration:'Full day', level:'Intermediate' }
        ], picos: [
          { title:'Climbing in Tornos (Arenas de Cabrales)', desc:'Beginner routes on limestone with views over the Cares valley.', duration:'Half day', level:'Beginner' },
          { title:'Sport climbing for beginners (Bejes)', desc:'Well-bolted sport routes in the beginner sector of Bejes, deep in Liébana, with 15–20 m climbs perfect for starting out on real rock.', duration:'Half day', level:'Beginner' },
          { title:'Climbing in Fuente Dé (with cable car)', desc:'Ride the Fuente Dé cable car up to "El Cable" at 1,823 m, then climb easy routes by Horcados Rojos with the central massif in view.', duration:'Half day', level:'Intermediate' },
          { title:'Naranjo de Bulnes (Picu Urriellu)', desc:'Picos de Europa\'s most iconic peak — a vertical limestone tower recognisable from half of Spain. Climb with a night in a refuge at its foot before tackling one of the most historic walls in Spanish climbing.', duration:'2 days / 1 night in refuge', level:'Advanced', highlights:['A night in a refuge at the foot of the tower before the ascent','One of the most historic walls in Spanish climbing','For experienced rock and big-wall climbers only'] }
        ] } },
      { id:'viaferrata',      title:'Via Ferrata',               badge:'All levels',    description:'Climb vertical walls equipped with steel cables, rungs and handrails. The thrill of climbing with the safety of being always secured. No prior experience needed.', duration:'Half day or full day', difficulty:'Adapted to your level', season:'Spring–Autumn',
        zones: { pirineos: [
          { title:'Via ferrata — beginner route', desc:'Cable-and-rung routes up the rock with open valley views.', duration:'Half day', level:'Beginner' },
          { title:'Lecina via ferrata', desc:'An approachable route above the Vero river, perfect for beginners, with open views over Sierra de Guara.', duration:'Half day', level:'Beginner' },
          { title:'Via ferrata + climbing', desc:'Combine the via ferrata with a short climbing route to step it up.', duration:'Full day', level:'Intermediate' },
          { title:'Iserías via ferrata', desc:'In Canfranc-Estación, Aragón valley, graded K3+, with exposed sections over the valley.', duration:'Half day', level:'Intermediate-advanced' },
          { title:'El Escuacho via ferrata', desc:'In Escarrilla, Tena valley, with progressive sectors K1/K2, K3 and K4 — you choose how far to go.', duration:'Half day', level:'Intermediate-advanced' },
          { title:'Escarrilla via ferrata (K1)', desc:'A short, secured 50 m route in Escarrilla, ideal for children and first-time via ferrata experiences.', duration:'1 hour', level:'Beginner' },
          { title:'Refogons via ferrata', desc:'In Campo, Ésera valley, a short but vertical route with overhangs and a Tibetan bridge over a cave. Graded K4.', duration:'Half day', level:'Advanced' }
        ], picos: [
          { title:'Caín via ferrata', desc:'An equipped route next to the Cares gorge, suitable for beginners.', duration:'Half day', level:'Beginner' },
          { title:'Poncebos via ferrata', desc:'Equipped sections right where the Cares trail begins, with views over the gorge from the very first rung.', duration:'Half day', level:'Intermediate' },
          { title:'Tornos via ferrata', desc:'Sections equipped with cables and suspension bridges over the valley.', duration:'Half day', level:'Intermediate' },
          { title:'Camarmeña via ferrata', desc:'A route with direct views of the Naranjo de Bulnes.', duration:'Full day', level:'Intermediate' },
          { title:'La Hermida via ferrata', desc:'One of four equipped routes in the La Hermida gorge, between Panes and Potes, with vertical sections above the Deva river.', duration:'Half day', level:'Intermediate-advanced' },
          { title:'Combo: three via ferratas in one day (La Hermida)', desc:'Chain the gorge\'s three most approachable routes — El Milar, Escalera al Cielo and La Hermida — in a single day.', duration:'Full day', level:'Intermediate-advanced' },
          { title:'Peñarruscos (K6)', desc:'The hardest route in the La Hermida gorge — only for those with experience on demanding via ferratas.', duration:'Half day', level:'Advanced' },
          { title:'Camaleño via ferrata (K4)', desc:'Also known as "Los Llanos", with K2, K3 and K4 sections, a Tibetan bridge and about 70 m of elevation gain.', duration:'Half day', level:'Intermediate-advanced' },
          { title:'Valdeón via ferrata', desc:'By the Mirador del Tombo, in Cordiñanes de Valdeón — the first via ferrata ever built inside Picos de Europa National Park.', duration:'Half day', level:'Intermediate' },
          { title:'Vidosa via ferrata', desc:'Near Arriondas, Asturias, one of the best-known via ferratas in the area, with good access and valley views.', duration:'Half day', level:'Intermediate' }
        ] } },
      { id:'raquetas',        title:'Snowshoeing & Ski Touring',  badge:'Winter',        description:'The silence of the snow-covered mountain. Snowshoe or ski touring routes to experience the Pyrenean winter at its best.', duration:'1–5 days', difficulty:'Low–High', season:'December–March',
        zones: { pirineos: [
          { title:'Snowshoeing', desc:'A gentle route through the snowy forest, suitable for the whole family.', duration:'1 day', level:'Easy' },
          { title:'Snowshoeing in the Pineta Valley', desc:'A circular route through Pineta\'s snow-covered glacial cirque, one of the most imposing corners of Ordesa in winter.', duration:'1 day', level:'Easy-intermediate' },
          { title:'Ski touring', desc:'Climb with skins and descend off-piste through the Pyrenees.', duration:'1 day', level:'Intermediate–advanced' },
          { title:'Multi-day ski tour', desc:'A multi-day route sleeping in mountain huts, crossing snowy valleys.', duration:'3–5 days', level:'Advanced' }
        ], picos: [
          { title:'Snowshoeing to the Covadonga Lakes', desc:'A gentle winter route to the snow-covered lakes, suitable for the whole family.', duration:'1 day', level:'Easy' },
          { title:'Snowshoeing to the Ordiales viewpoint', desc:'A climb from Sotres to one of the most spectacular snow-covered balconies in Picos, facing the Naranjo de Bulnes.', duration:'1 day', level:'Intermediate' },
          { title:'Snowy traverse to Fuente Dé', desc:'Climb to the Cable viewpoint with the snow-covered central massif behind.', duration:'1 day', level:'Intermediate' },
          { title:'Snowshoeing in the Valdeón valley (León)', desc:'A circular route from Posada de Valdeón through Santa Marina de Valdeón to the Torones springs and Los Cornijales, with views of the Western Massif and the Salinas and Friero towers.', duration:'1 day', level:'Intermediate' }
        ] } },
      { id:'barranquismo-guara', title:'Canyoning Week',         badge:'Sierra de Guara', description:'A full week in Sierra de Guara and the Aragonese Pyrenees. Descent of the legendary Mascún canyon, Añisclo, Gorgol and more. Accommodation, guide and equipment included.', duration:'5–7 days', difficulty:'Medium–High', season:'June–September',
        options: [
          { title:'A week in the Pyrenees & Sierra de Guara', desc:'A full week descending the best canyons of the Aragonese Pyrenees and Sierra de Guara, with accommodation, guide and equipment included. We send you the canyon selection based on the group\'s level.', duration:'5–7 days', level:'Medium-high' },
          { title:'A week in Picos de Europa', desc:'A week of canyoning across Asturias, Cantabria and León, combining the most interesting canyons around Picos de Europa depending on the season and the group\'s level.', duration:'5–7 days', level:'Medium-high' }
        ] },
      { id:'multiaventura',   title:'Multi-Adventure Week',       badge:'5 days · 5 activities', description:'Five days, five different adventures. One day we descend a canyon with abseils and pools. The next we climb a rock face. We trek high-altitude trails, ride the river on a rafting trip and tackle a via ferrata. You choose the combination — I organise everything.', duration:'5 days', difficulty:'Adaptable', season:'Spring–Autumn',
        zones: { pirineos: [
          { title:'Canyoning day', desc:'Abseils, jumps and pools in one of Guara\'s canyons.', duration:'1 day (of 5)', level:'Intermediate' },
          { title:'Climbing day', desc:'Introduction or improvement on natural rock routes.', duration:'1 day (of 5)', level:'Adaptable' },
          { title:'Trekking day', desc:'A hiking route through the valleys or peaks of the Pyrenees.', duration:'1 day (of 5)', level:'Adaptable' },
          { title:'Rafting day', desc:'Raft down the rapids of the Gállego river.', duration:'1 day (of 5)', level:'Beginner' },
          { title:'Via ferrata day', desc:'A secured climb up a cable-and-rung equipped rock face.', duration:'1 day (of 5)', level:'Adaptable' }
        ], picos: [
          { title:'Canyoning day', desc:'Descend one of the Liébana canyons, at the foot of Picos de Europa.', duration:'1 day (of 5)', level:'Intermediate' },
          { title:'Climbing day', desc:'Climbing in Tornos (Arenas de Cabrales) or around Fuente Dé.', duration:'1 day (of 5)', level:'Adaptable' },
          { title:'Trekking day', desc:'A route through one of the valleys or rings of Picos de Europa.', duration:'1 day (of 5)', level:'Adaptable' },
          { title:'Canoeing day', desc:'Canoe down the Sella river, the same route as the famous Descenso Internacional del Sella.', duration:'1 day (of 5)', level:'Beginner' },
          { title:'Via ferrata day', desc:'The Caín or Poncebos via ferrata, next to the Cares gorge.', duration:'1 day (of 5)', level:'Adaptable' }
        ] } },
      { id:'grupos',          title:'Groups & Corporate',        badge:'Groups',        description:'Team building, celebrations or friends\' getaways. Personalised multi-adventure experiences for groups of up to 12 people in unique natural settings.', duration:'Custom', difficulty:'Adaptable', season:'Year-round',
        options: [
          { title:'Multi-adventure team building', desc:'Team activities designed to strengthen group cohesion.', duration:'Tailor-made', level:'Adaptable' },
          { title:'Stag & hen parties', desc:'A day of adventure and adrenaline to celebrate in style.', duration:'Tailor-made', level:'Adaptable' },
          { title:'Corporate getaway', desc:'A day out of the office combining adventure and disconnection.', duration:'Tailor-made', level:'Adaptable' }
        ] }
    ],
    testimonials: [
      { text:'The Mascún descent was absolutely incredible. Abseils, pools and natural slides — mind-blowing. ASTRAVIA connected us with a team that knows every corner of the canyon and makes everything safe and fun at the same time.', author:'Carlos M.', context:'Mascún Canyon, Sierra de Guara' },
      { text:'First time rock climbing, and the team ASTRAVIA matched us with made it easy and exciting. Within hours I was on the wall without fear. The Pyrenees setting is spectacular. Definitely coming back.', author:'Marta L.', context:'Rock climbing, Aragonese Pyrenees' },
      { text:'We booked the circular route through the Picos de Europa through ASTRAVIA. Three unforgettable days, great company and breathtaking views. They found us the perfect team.', author:'Javier S.', context:'Trekking Picos de Europa' },
      { text:'The multi-adventure week exceeded all expectations. Canyoning, climbing and trekking over five incredible days. The activity catalogue they sent us beforehand was perfect for choosing our combination.', author:'Lucía P.', context:'Multi-Adventure Week, Pyrenees' }
    ],
    faq: [
      { question:'Do I need previous experience for canyoning?', answer:'No. Basic canyoning requires no prior experience. You just need enthusiasm and no extreme fear of heights. I always adapt the canyon level to the group.' },
      { question:'What equipment do I need to bring?', answer:'All technical gear (wetsuit, harness, helmet, rope, descenders) is included. You just need swimwear, comfortable clothes for changing and a readiness to get wet.' },
      { question:'What is the cancellation policy?', answer:'Free cancellation up to 72 hours before. If water or weather conditions are unsafe, the outing is rescheduled at no cost. Nature decides — safety always comes first.' },
      { question:'How many people are in each group?', answer:'Maximum 8 people for canyoning and trekking, and 4 for climbing. This ensures personalised attention and greater safety. I also offer private outings for 1–3 people.' },
      { question:'How does the multi-adventure week work?', answer:'When you book I send you a catalogue with all available activities per day. You choose the combination you prefer and I organise everything. Accommodation can be included or not.' },
      { question:'Do you do activities with children?', answer:'Yes, we have canyons and routes specially adapted for families with children from age 6. Family canyoning is one of the most special experiences I guide.' },
      { question:'What languages are activities conducted in?', answer:'Activities are conducted in Spanish and English. If your group is international, no problem — I guide fluently in both languages so everyone gets the most out of the experience.' }
    ],
    bio1: 'We\'ve spent more than 10 years exploring canyons, rock faces and mountain trails in the Pyrenees, Sierra de Guara and the Picos de Europa. That knowledge is what we put to work for you: we find, select and coordinate every detail so your adventure comes out perfect, start to finish.',
    bio2: 'We only work with the best specialists in each valley — canyoning technicians, climbing guides, mountain trekkers — and coordinate your booking directly with them. We handle every detail; you just focus on enjoying it. Here\'s what we demand from every partner:',
    certifications: ['Sport Canyoning Technician','Rock Climbing RFEM','Mountain Guide','First Aid','Mountain Rescue','Meteorology'],
    videoTitle: 'Canyoning in Sierra de Guara'
  },

  // ── NEDERLANDS ────────────────────────────────────────────
  nl: {
    nav: { menu:'Menu', activities:'Activiteiten', routes:'Activiteiten', gallery:'Galerij', about:'Over ons', reviews:'Ervaringen', faq:'FAQ', book:'Boeken' },
    intro: { welcome: 'Welkom bij ASTRAVIA' },
    hero: {
      eyebrow: 'Jouw Toegang tot Avontuur',
      title:   'Het avontuur\nwacht\nop jou.',
      subtitle: 'Canyoning, klimmen en trekking in de Pyreneeën en Sierra de Guara.\nVeiligheid, passie en natuur op zijn mooist.',
      btnRoutes: 'Bekijk activiteiten',
      btnBook:   'Nu boeken'
    },
    stats: ['Jaar ervaring','Tevreden klanten','Ontdekte canyons','Voltooide routes'],
    sections: {
      servicesEyebrow: 'Wat wij aanbieden',
      servicesTitle:   'Kies jouw avontuur',
      servicesSub:     'Canyoning, klimmen, trekking en meer. Activiteiten in het Engels en Spaans, aangepast aan elk niveau.',
      galleryEyebrow:  'Echte momenten',
      galleryTitle:    'Galerij',
      gallerySub:      'Elke foto is een herinnering die iemand mee naar huis nam.',
      aboutEyebrow:    'Over ons',
      aboutTitle:      'De sleutel tot een perfect avontuur',
      reviewsEyebrow:  'Wat ze zeggen',
      reviewsTitle:    'Echte ervaringen',
      faqEyebrow:      'Veelgestelde vragen',
      faqTitle:        'Alles wat je moet weten',
      contactEyebrow:  'Boek nu',
      contactTitle:    'Klaar voor\njouw volgende\navontuur?',
      contactSub:      'Vul het formulier in en ontvang direct de bevestiging van je avontuur — geen gebel, geen wachten.',
      bannerEyebrow:   'Onze belofte',
      bannerTitle:     'Jouw veiligheid staat voorop. Jouw ervaring, wat telt.',
      bannerSubtitle:  'We werken alleen samen met teams die elke tocht plannen met veiligheidsmarges, topuitrusting en noodprotocollen. De berg en het water verdienen respect — en plezier.',
      bannerCta:       'Boek je avontuur'
    },
    form: {
      name:'Naam', email:'E-mail', service:'Activiteit van interesse',
      people:'Aantal personen', date:'Gewenste datum', message:'Bericht',
      namePh:'Jouw naam', emailPh:'jij@email.nl',
      servicePh:'Selecteer een optie…', messagePh:'Vertel ons jouw idee…',
      send:'Nu boeken', sending:'Boeken…',
      success:'Boeking ontvangen! Je bevestiging komt automatisch per e-mail.'
    },
    serviceOptions: ['Wandelen & Trekking','Canyoning','Klimmen','Via Ferrata','Sneeuwschoenen & Skitochten','Canyoningweek Sierra de Guara','Multiaventura Week','Groepen & Bedrijven','Overig / Aanvraag'],
    serviceBtn: { price:'Boeken', noPrice:'Info aanvragen', pick:'Deze optie kiezen', info:'Meer informatie' },
    activityModal: {
      intro:'Kies de optie die je het meest aanspreekt. We brengen je naar het formulier met alles klaar.', interested:'Ik heb interesse in',
      zonePrompt:'Naar welk gebied wil je gaan?', zoneBack:'Terug'
    },
    zones: {
      pirineos: { title:'Pyreneeën', desc:'Canyoning, klimmen en trekking in de Sierra de Guara en de Aragonese Pyreneeën.' },
      picos: { title:'Picos de Europa', desc:'Trekking, klimmen en avontuur in het kalksteenmassief tussen Asturië, Cantabrië en León.' }
    },
    footer: {
      services:'Activiteiten', info:'Informatie', contact:'Contact',
      booking:'Boekingsformulier', privacy:'Privacybeleid',
      legal:'Juridische mededeling', rights:'Alle rechten voorbehouden.'
    },
    footerTagline: 'Jouw toegang tot echt avontuur',
    certLabel: 'vallei voor vallei',
    certTitle: 'Met de hand gekozen',
    services: [
      { id:'senderismo',      title:'Wandelen & Trekking',          badge:'Alle niveaus',  description:'Bergpaden met spectaculaire landschappen. Van de Picos de Europa tot de Pyrenese valleien. Aangepast aan elk niveau, van beginner tot gevorderd.', duration:'4–8 uur', difficulty:'Aangepast aan jouw niveau', season:'Het hele jaar',
        zones: { pirineos: [
          { title:'Loopbruggen van de Vero (Alquézar)', desc:'Een gezinsvriendelijke wandeling over loopbruggen boven de kloof, met een bezoek aan het middeleeuwse dorp.', duration:'Halve dag', level:'Beginner' },
          { title:'Trektocht in Ordesa', desc:'Wandeling naar de Cola de Caballo-waterval door het gletsjerdal van het Nationaal Park Ordesa.', duration:'Hele dag', level:'Gemiddeld' },
          { title:'Ibón de Respomuso', desc:'Beklimming door de vallei van Tena naar een van de meest spectaculaire gletsjermeren van de Aragonese Pyreneeën, met het stuwmeer en 3.000 m-toppen op de achtergrond.', duration:'Hele dag', level:'Gemiddeld-gevorderd' },
          { title:'Ibón de Plan (Basa de la Mora)', desc:'Wandeling naar een gletsjermeer op 1.910 m in de vallei van Chistau, door dennenbos en alpenweide — de legende wil dat een Moorse prinses in de wateren verdronk.', duration:'Hele dag', level:'Gemiddeld' },
          { title:'Beklimming van een 3000 m-top', desc:'Hooggebergtedag met vertrek bij zonsopgang. Goede fysieke conditie vereist.', duration:'Hele dag', level:'Gevorderd' }
        ], picos: [
          { title:'Vindio-ring', desc:'De toegankelijkste versie van de grote circulaire Picos de Europa-route — ideaal voor de hut-naar-hut ervaring zonder de zwaarste etappes. Meren van Covadonga, de hut van Vegarredonda en een overnachting in Vega de Ario, met de Naranjo de Bulnes afgetekend bij zonsopgang.', duration:'2–3 dagen / 1–2 nachten in hut', level:'Gemiddeld', highlights:['Overnachting in de hut van Vega de Ario met de Naranjo de Bulnes als achtergrond','Stop bij het uitzichtpunt van Ordiales, een van de meest gefotografeerde balkons van Picos','Hutreserveringen en bagagelogistiek door ons geregeld'] },
          { title:'Extremo-ring', desc:'De zwaarste, meest technische variant van de ring — voorbehouden aan wie de meest authentieke, wildste Picos de Europa zoekt. We nemen de kabelbaan van Fuente Dé om direct hoogte te winnen, steken de bergpas van Horcados Rojos over bij de hut Cabaña Verónica, op 2.325 m tegenover de Naranjo de Bulnes, en dalen af naar de hut van Collado Jermoso.', duration:'3–4 dagen / 2–3 nachten in hut', level:'Gevorderd', highlights:['Overnachting in de iconische hut Cabaña Verónica, aan de voet van de Naranjo de Bulnes','Beklimming met de kabelbaan van Fuente Dé inbegrepen in de routelogistiek','De hoogste, meest technische variant van de ring — voor wie al hooggebergte-ervaring heeft','Lokale operators die elke technische stap van de route kennen'] },
          { title:'Drie-Massieven-ring', desc:'De grote complete tocht: we doorkruisen alle drie de massieven van Picos de Europa in één hut-naar-hut route. Start in het Westelijk massief bij de meren van Covadonga, door het Centraal massief onder de Naranjo de Bulnes, en eindigend in het karst- en mijnbouwlandschap van het Oostelijk massief, in Ándara.', duration:'5–6 dagen / 4–5 nachten in hut', level:'Gevorderd', highlights:['De enige route die alle drie de massieven van Picos de Europa in één tocht verbindt','Overnachtingen in meerdere van de meest iconische hutten van het park','Volledige hut- en bagagelogistiek inbegrepen'] },
          { title:'Cares-kloof — De Goddelijke Kloof', desc:'De beroemdste wandelroute van Spanje, en niet voor niets. Een pad uitgehakt in de rots tussen Poncebos en Caín dat zich 12 km lang boven de Cares-kloof slingert, met de rivier tientallen meters lager bruisend.', duration:'Hele dag', level:'Gemiddeld', highlights:['Georganiseerd vervoer tussen Poncebos en Caín — je loopt nooit hetzelfde pad twee keer','Met de hand uitgehouwen tunnels en loopbruggen boven de kloof','Stop in Caín om de lokale keuken te proeven voordat je terugkeert'] },
          { title:'Beklimmingen van iconische toppen', desc:'Begeleide beklimmingen van enkele van de meest iconische toppen van Picos de Europa: de Torre de Cerredo (2.648 m, het hoogste punt van het massief), Peña Vieja (2.619 m, bereikbaar via de kabelbaan van Fuente Dé) of de Pico Tesorero (2.570 m), met uitzicht op de Naranjo de Bulnes, de Llambrión en de Peña Santa.', duration:'Hele dag', level:'Gemiddeld-gevorderd' }
        ] } },
      { id:'barranquismo',    title:'Canyoning',                    badge:'Meest populair', description:'Afdaling door canyons met abseilen, springen, natuurlijke glijbanen en kristalheldere poelen. Pure wateradrenaline in de mooiste canyons van de Pyreneeën.', duration:'1 dag', difficulty:'Gemiddeld', season:'Juni–September',
        zones: { pirineos: [
          { title:'Canyon van Barbaruens (beginners)', desc:'Natuurlijke glijbanen en kleine optionele sprongen in het onderste gedeelte van de Barbaruens-kloof, in de vallei van Benasque — ideaal voor families en eerste ervaringen in het water.', duration:'Halve dag', level:'Beginner' },
          { title:'Canyon van Peonera', desc:'Een van de meest fotogenieke afdalingen van Guara: opeenvolgende natuurlijke glijbanen en turquoise poelen in een smalle, lichte kloof.', duration:'Halve dag', level:'Gemiddeld' },
          { title:'Sportief canyoning', desc:'Abseilen tot 30 m door smalle kalksteenkloven.', duration:'Hele dag', level:'Gemiddeld' },
          { title:'Verticale canyon', desc:'Opeenvolgende watervallen en technische abseils voor ervaren groepen.', duration:'Hele dag', level:'Gevorderd' }
        ], picos: [
          { title:'Canyons van Liébana', desc:'Afdaling door kristalheldere waterkloven in de vallei van Liébana, aan de voet van Picos de Europa.', duration:'Halve dag', level:'Beginner' },
          { title:'Canyon van Rubó (La Molina)', desc:'Asturische canyon van niveau 1, perfect voor wie start met canyoning, met zachte glijbanen en rustige poelen.', duration:'Halve dag', level:'Beginner' },
          { title:'Canyon van Vallegón', desc:'Asturische canyon van niveau 2, met abseils tot 22 m, glijbanen en optionele sprongen in een route van ongeveer 2 uur.', duration:'Halve dag', level:'Gemiddeld' },
          { title:'Canyon van La Farfada (Valdeón, León)', desc:'Een van de toegestane canyoningzones binnen het Nationaal Park, in de Leonese vallei van Valdeón, met een technisch parcours tussen kalkstenen wanden.', duration:'Halve dag', level:'Gemiddeld' }
        ] } },
      { id:'escalada',        title:'Klimmen',                      badge:'Alle niveaus',  description:'Beginners- en gevorderdenklimmen op natuurlijke rotswanden in de Pyreneeën. Techniek, mentale kracht en pure adrenaline onder deskundige begeleiding. Aangepast van beginner tot gevorderd.', duration:'Halve dag of hele dag', difficulty:'Aangepast aan jouw niveau', season:'Lente–Herfst',
        zones: { pirineos: [
          { title:'Kennismaking met rotsklimmen', desc:'Eerste routes op echte rots, met toprope en basistechniek.', duration:'Halve dag', level:'Beginner' },
          { title:'Klimmen op de Mallos de Riglos', desc:'Klassieke routes op de beroemdste conglomeraattorens van Aragón.', duration:'Hele dag', level:'Gevorderd' },
          { title:'Klimmen in Vadiello', desc:'Sportroutes boven het stuwmeer van Vadiello, op een van de meest fotogenieke kalkstenen wanden van de Sierra de Guara.', duration:'Halve dag', level:'Gemiddeld' },
          { title:'Klimmen in Rodellar', desc:'Sportroutes in een van de grote kalksteenklimtempels van Europa.', duration:'Hele dag', level:'Gemiddeld' }
        ], picos: [
          { title:'Klimmen in Tornos (Arenas de Cabrales)', desc:'Beginnersroutes op kalksteen met uitzicht over de Cares-vallei.', duration:'Halve dag', level:'Beginner' },
          { title:'Sportklimmen voor beginners (Bejes)', desc:'Goed uitgeruste sportroutes in de beginnerssector van Bejes, diep in Liébana, met klimmen van 15–20 m, perfect om te beginnen op echte rots.', duration:'Halve dag', level:'Beginner' },
          { title:'Klimmen in Fuente Dé (met kabelbaan)', desc:'Neem de kabelbaan van Fuente Dé naar "El Cable" op 1.823 m en klim daarna makkelijke routes bij Horcados Rojos met zicht op het centrale massief.', duration:'Halve dag', level:'Gemiddeld' },
          { title:'Naranjo de Bulnes (Picu Urriellu)', desc:'De meest iconische top van Picos de Europa — een verticale kalkstenen toren herkenbaar vanuit half Spanje. Beklimming met overnachting in een hut aan de voet voordat je een van de meest historische wanden van het Spaanse klimmen aanpakt.', duration:'2 dagen / 1 nacht in hut', level:'Gevorderd', highlights:['Overnachting in een hut aan de voet van de toren voor de beklimming','Een van de meest historische wanden van het Spaanse klimmen','Alleen voor ervaren rots- en grotewandklimmers'] }
        ] } },
      { id:'viaferrata',      title:'Via Ferrata',                  badge:'Alle niveaus',  description:'Klim verticale wanden met stalen kabels, treden en leuningen. De spanning van klimmen met de veiligheid van altijd gezekerd zijn. Geen voorervaring nodig.', duration:'Halve dag of hele dag', difficulty:'Aangepast aan jouw niveau', season:'Lente–Herfst',
        zones: { pirineos: [
          { title:'Via ferrata — beginnersroute', desc:'Rotswanden met kabels en treden, met weids uitzicht over de vallei.', duration:'Halve dag', level:'Beginner' },
          { title:'Via ferrata van Lecina', desc:'Toegankelijke route boven de rivier de Vero, perfect om te beginnen, met open uitzicht over de Sierra de Guara.', duration:'Halve dag', level:'Beginner' },
          { title:'Via ferrata + klimmen', desc:'Combineer de via ferrata met een korte klimroute voor een extra uitdaging.', duration:'Hele dag', level:'Gemiddeld' },
          { title:'Via ferrata van Iserías', desc:'In Canfranc-Estación, Aragón-vallei, moeilijkheidsgraad K3+, met luchtige trajecten boven de vallei.', duration:'Halve dag', level:'Gemiddeld-gevorderd' },
          { title:'Via ferrata El Escuacho', desc:'In Escarrilla, vallei van Tena, met progressieve sectoren K1/K2, K3 en K4 — jij kiest hoe ver je gaat.', duration:'Halve dag', level:'Gemiddeld-gevorderd' },
          { title:'Via ferrata van Escarrilla (K1)', desc:'Korte, beveiligde route van zo\'n 50 m in Escarrilla, ideaal voor kinderen en eerste via-ferrata-ervaringen.', duration:'1 uur', level:'Beginner' },
          { title:'Via ferrata van Refogons', desc:'In Campo, vallei van de Ésera, korte maar verticale route met overhangen en een Tibetaanse brug over een grot. Moeilijkheidsgraad K4.', duration:'Halve dag', level:'Gevorderd' }
        ], picos: [
          { title:'Via ferrata van Caín', desc:'Uitgeruste route naast de kloof van Cares, geschikt voor beginners.', duration:'Halve dag', level:'Beginner' },
          { title:'Via ferrata van Poncebos', desc:'Uitgeruste trajecten precies waar de Cares-route begint, met uitzicht op de kloof vanaf de eerste sport.', duration:'Halve dag', level:'Gemiddeld' },
          { title:'Via ferrata van Tornos', desc:'Trajecten met kabels en hangbruggen over de vallei.', duration:'Halve dag', level:'Gemiddeld' },
          { title:'Via ferrata van Camarmeña', desc:'Route met rechtstreeks uitzicht op de Naranjo de Bulnes.', duration:'Hele dag', level:'Gemiddeld' },
          { title:'Via ferrata van la Hermida', desc:'Een van de vier uitgeruste routes in de kloof van la Hermida, tussen Panes en Potes, met verticale trajecten boven de rivier de Deva.', duration:'Halve dag', level:'Gemiddeld-gevorderd' },
          { title:'Combi: drie via ferratas op één dag (La Hermida)', desc:'Combineer de drie toegankelijkste routes van de kloof — El Milar, Escalera al Cielo en La Hermida — in één dag zonder te stoppen.', duration:'Hele dag', level:'Gemiddeld-gevorderd' },
          { title:'Peñarruscos (K6)', desc:'De zwaarste route van de kloof van la Hermida — alleen voor wie al ervaring heeft met veeleisende via ferratas.', duration:'Halve dag', level:'Gevorderd' },
          { title:'Via ferrata van Camaleño (K4)', desc:'Ook bekend als "Los Llanos", met sectoren K2, K3 en K4, een Tibetaanse brug en zo\'n 70 m hoogteverschil.', duration:'Halve dag', level:'Gemiddeld-gevorderd' },
          { title:'Via ferrata van Valdeón', desc:'Bij het Mirador del Tombo, in Cordiñanes de Valdeón — de eerste via ferrata ooit gebouwd binnen het Nationaal Park Picos de Europa.', duration:'Halve dag', level:'Gemiddeld' },
          { title:'Via ferrata Vidosa', desc:'Bij Arriondas, in Asturië, een van de bekendste via ferratas van de streek, met goede toegang en uitzicht op de vallei.', duration:'Halve dag', level:'Gemiddeld' }
        ] } },
      { id:'raquetas',        title:'Sneeuwschoenen & Skitochten',  badge:'Winter',       description:'De stilte van de besneeuwde berg. Sneeuwschoenroutes of skitoertochten om de Pyrenese winter op zijn best te beleven.', duration:'1–5 dagen', difficulty:'Laag–Hoog', season:'December–Maart',
        zones: { pirineos: [
          { title:'Sneeuwschoenwandelen', desc:'Een rustige route door het besneeuwde bos, geschikt voor het hele gezin.', duration:'1 dag', level:'Makkelijk' },
          { title:'Sneeuwschoenwandelen in het Pineta-dal', desc:'Rondwandeling door de besneeuwde gletsjerkom van Pineta, een van de meest indrukwekkende hoeken van Ordesa in de winter.', duration:'1 dag', level:'Makkelijk-gemiddeld' },
          { title:'Skitour', desc:'Beklimming met skivellen en afdaling off-piste door de Pyreneeën.', duration:'1 dag', level:'Gemiddeld–gevorderd' },
          { title:'Meerdaagse skitour', desc:'Een meerdaagse route met overnachtingen in berghutten, dwars door besneeuwde valleien.', duration:'3–5 dagen', level:'Gevorderd' }
        ], picos: [
          { title:'Sneeuwschoenwandelen naar de meren van Covadonga', desc:'Rustige winterroute naar de besneeuwde meren, geschikt voor het hele gezin.', duration:'1 dag', level:'Makkelijk' },
          { title:'Sneeuwschoenwandelen naar het uitzichtpunt van Ordiales', desc:'Beklimming vanuit Sotres naar een van de meest spectaculaire besneeuwde balkons van Picos, tegenover de Naranjo de Bulnes.', duration:'1 dag', level:'Gemiddeld' },
          { title:'Besneeuwde tocht naar Fuente Dé', desc:'Beklimming naar het uitzichtpunt van de Kabelbaan met het besneeuwde centrale massief op de achtergrond.', duration:'1 dag', level:'Gemiddeld' },
          { title:'Sneeuwschoenwandelen in de vallei van Valdeón (León)', desc:'Rondwandeling vanuit Posada de Valdeón via Santa Marina de Valdeón naar de bronnen van Torones en Los Cornijales, met uitzicht op het Westelijk Massief en de torens van Salinas en Friero.', duration:'1 dag', level:'Gemiddeld' }
        ] } },
      { id:'barranquismo-guara', title:'Canyoningweek',            badge:'Sierra de Guara', description:'Een volledige week in Sierra de Guara en de Aragonese Pyreneeën. Afdaling van de legendarische Mascún-canyon, Añisclo, Gorgol en meer. Verblijf, gids en uitrusting inbegrepen.', duration:'5–7 dagen', difficulty:'Gemiddeld–Hoog', season:'Juni–September',
        options: [
          { title:'Week in de Pyreneeën & Sierra de Guara', desc:'Een volledige week met afdalingen in de beste kloven van de Aragonese Pyreneeën en Sierra de Guara, met verblijf, gids en uitrusting inbegrepen. We sturen je de kloofselectie op basis van het niveau van de groep.', duration:'5–7 dagen', level:'Gemiddeld-hoog' },
          { title:'Week in Picos de Europa', desc:'Een week canyoning door Asturië, Cantabrië en León, met de interessantste kloven rond Picos de Europa, afhankelijk van het seizoen en het niveau van de groep.', duration:'5–7 dagen', level:'Gemiddeld-hoog' }
        ] },
      { id:'multiaventura',   title:'Multiaventura Week',           badge:'5 dagen · 5 activiteiten', description:'Vijf dagen, vijf avonturen. Eén dag dalen we een canyon af met abseilen en poelen. De volgende dag klimmen we een rotswand. We trekken over hooggelegen paden, raften over een rivier en trotseren een via ferrata. Jij kiest de combinatie — ik regel alles.', duration:'5 dagen', difficulty:'Aanpasbaar', season:'Lente–Herfst',
        zones: { pirineos: [
          { title:'Canyoningdag', desc:'Abseilen, sprongen en poelen in een van de kloven van Guara.', duration:'1 dag (van de 5)', level:'Gemiddeld' },
          { title:'Klimdag', desc:'Kennismaking of verdieping op natuurlijke rotsroutes.', duration:'1 dag (van de 5)', level:'Aanpasbaar' },
          { title:'Trekkingdag', desc:'Wandelroute door de valleien of toppen van de Pyreneeën.', duration:'1 dag (van de 5)', level:'Aanpasbaar' },
          { title:'Raftingdag', desc:'Raften over de stroomversnellingen van de Gállego.', duration:'1 dag (van de 5)', level:'Beginner' },
          { title:'Via-ferratadag', desc:'Beveiligde beklimming van een rotswand met kabels en treden.', duration:'1 dag (van de 5)', level:'Aanpasbaar' }
        ], picos: [
          { title:'Canyoningdag', desc:'Afdaling in een van de kloven van Liébana, aan de voet van Picos de Europa.', duration:'1 dag (van de 5)', level:'Gemiddeld' },
          { title:'Klimdag', desc:'Klimmen in Tornos (Arenas de Cabrales) of rond Fuente Dé.', duration:'1 dag (van de 5)', level:'Aanpasbaar' },
          { title:'Trekkingdag', desc:'Route door een van de valleien of ringen van Picos de Europa.', duration:'1 dag (van de 5)', level:'Aanpasbaar' },
          { title:'Kanodag', desc:'Kanovaren op de rivier de Sella, dezelfde route als de beroemde Descenso Internacional del Sella.', duration:'1 dag (van de 5)', level:'Beginner' },
          { title:'Via-ferratadag', desc:'Via ferrata van Caín of Poncebos, naast de kloof van Cares.', duration:'1 dag (van de 5)', level:'Aanpasbaar' }
        ] } },
      { id:'grupos',          title:'Groepen & Bedrijven',         badge:'Groepen',      description:'Teambuilding, feesten of vriendenuittapjes. Gepersonaliseerde avontuurlijke ervaringen voor groepen tot 12 personen in unieke natuurgebieden.', duration:'Op maat', difficulty:'Aanpasbaar', season:'Het hele jaar',
        options: [
          { title:'Multi-avontuur teambuilding', desc:'Teamactiviteiten om de groepscohesie te versterken.', duration:'Op maat', level:'Aanpasbaar' },
          { title:'Vrijgezellenfeest', desc:'Een dag vol avontuur en adrenaline om in stijl te vieren.', duration:'Op maat', level:'Aanpasbaar' },
          { title:'Bedrijfsuitje', desc:'Een dag weg van het kantoor met avontuur en onthaasting.', duration:'Op maat', level:'Aanpasbaar' }
        ] }
    ],
    testimonials: [
      { text:'De afdaling van de Mascún was absoluut ongelooflijk. Abseilen, poelen en natuurlijke glijbanen — geweldig! ASTRAVIA bracht ons in contact met een team dat elke hoek van de canyon kent en alles veilig én leuk maakt.', author:'Carlos M.', context:'Mascún Canyon, Sierra de Guara' },
      { text:'Eerste keer klimmen, en het team dat ASTRAVIA voor ons vond maakte het makkelijk en opwindend. Binnen een paar uur hing ik zonder angst aan de rotswand. De Pyreneeën zijn schitterend. Ik kom zeker terug!', author:'Marta L.', context:'Klimmen, Aragonese Pyreneeën' },
      { text:'We boekten de rondwandeling door de Picos de Europa via ASTRAVIA. Drie onvergetelijke dagen, goed gezelschap en adembenemende uitzichten. Ze vonden het perfecte team voor ons.', author:'Javier S.', context:'Trekking Picos de Europa' },
      { text:'De multiaventura week overtrof alle verwachtingen. Canyoning, klimmen en trekking in vijf ongelooflijke dagen. De catalogus die ze vooraf stuurden was perfect om onze combinatie te kiezen.', author:'Lucía P.', context:'Multiaventura Week, Pyreneeën' }
    ],
    faq: [
      { question:'Heb ik ervaring nodig voor canyoning?', answer:'Nee. Basiscanyoning vereist geen voorervaring. Je hebt alleen zin in avontuur nodig en niet te veel hoogtevrees. Ik pas het niveau altijd aan de groep aan.' },
      { question:'Welke uitrusting moet ik meenemen?', answer:'Alle technische uitrusting (wetsuit, harnas, helm, touw) is inbegrepen. Je hebt alleen zwemkleding, comfortabele kleding om te wisselen en zin om nat te worden nodig.' },
      { question:'Wat is het annuleringsbeleid?', answer:'Gratis annulering tot 72 uur van tevoren. Als de water- of weersomstandigheden onveilig zijn, wordt de uitstap zonder kosten opnieuw ingepland. De natuur beslist — veiligheid staat altijd voorop.' },
      { question:'Hoeveel mensen zitten er in elke groep?', answer:'Maximaal 8 personen voor canyoning en trekking, en 4 voor klimmen. Dit garandeert persoonlijke aandacht en meer veiligheid. Ik organiseer ook privé-uitstapjes voor 1–3 personen.' },
      { question:'Hoe werkt de multiaventura week?', answer:'Bij boeking stuur ik je een catalogus met alle beschikbare activiteiten per dag. Jij kiest de combinatie die je het meest aanspreekt en ik regel alles. Verblijf kan al dan niet worden inbegrepen.' },
      { question:'Doen jullie activiteiten met kinderen?', answer:'Ja, we hebben canyons en routes speciaal aangepast voor gezinnen met kinderen vanaf 6 jaar. Familie-canyoning is een van de bijzonderste ervaringen die ik begeleid.' },
      { question:'In welke talen worden de activiteiten begeleid?', answer:'Activiteiten worden begeleid in het Spaans en Engels. Als jouw groep internationaal is, geen probleem — ik gids vloeiend in beide talen zodat iedereen optimaal geniet van de ervaring.' }
    ],
    bio1: 'We verkennen al meer dan 10 jaar canyons, rotswanden en bergpaden in de Pyreneeën, Sierra de Guara en de Picos de Europa. Die kennis zetten we voor jou in: we vinden, selecteren en coördineren elk detail zodat jouw avontuur perfect verloopt, van begin tot eind.',
    bio2: 'We werken alleen met de beste specialisten van elke vallei — canyoning-technici, klimgidsen, berggidsen — en regelen jouw boeking rechtstreeks met hen. Wij regelen elk detail; jij hoeft alleen maar te genieten. Dit eisen we van elke partner:',
    certifications: ['Sport Canyoning Technicus','Klimmen RFEM','Berggids','EHBO','Bergredding','Meteorologie'],
    videoTitle: 'Canyoning in Sierra de Guara'
  },

  // ── FRANÇAIS (Belgique) ───────────────────────────────────
  fr: {
    nav: { menu:'Menu', activities:'Activités', routes:'Activités', gallery:'Galerie', about:'À propos de nous', reviews:'Avis', faq:'FAQ', book:'Réserver' },
    intro: { welcome: 'Bienvenue chez ASTRAVIA' },
    hero: {
      eyebrow: 'Votre Accès à l\'Aventure',
      title:   'L\'aventure\nvous\nattend.',
      subtitle: 'Canyoning, escalade et trekking dans les Pyrénées et la Sierra de Guara.\nSécurité, passion et nature à l\'état pur.',
      btnRoutes: 'Voir les activités',
      btnBook:   'Réserver maintenant'
    },
    stats: ['Années d\'expérience','Clients satisfaits','Canyons explorés','Itinéraires complétés'],
    sections: {
      servicesEyebrow: 'Ce que nous proposons',
      servicesTitle:   'Choisissez votre aventure',
      servicesSub:     'Canyoning, escalade, trekking et bien plus. Activités en anglais et espagnol, adaptées à chaque niveau.',
      galleryEyebrow:  'Moments réels',
      galleryTitle:    'Galerie',
      gallerySub:      'Chaque photo est un souvenir que quelqu\'un a emporté avec soi.',
      aboutEyebrow:    'À propos de nous',
      aboutTitle:      'La clé d\'une aventure parfaite',
      reviewsEyebrow:  'Ce qu\'ils disent',
      reviewsTitle:    'Expériences réelles',
      faqEyebrow:      'Questions fréquentes',
      faqTitle:        'Tout ce que vous devez savoir',
      contactEyebrow:  'Réservez',
      contactTitle:    'Prêt pour\nvotre prochaine\naventure ?',
      contactSub:      'Remplissez le formulaire et recevez la confirmation de votre aventure instantanément — sans appel, sans attente.',
      bannerEyebrow:   'Notre engagement',
      bannerTitle:     'Votre sécurité avant tout. Votre expérience, ce qui compte.',
      bannerSubtitle:  'Nous ne travaillons qu\'avec des équipes qui planifient chaque sortie avec des marges de sécurité, un équipement de première classe et des protocoles d\'urgence. La montagne et l\'eau méritent le respect — et le plaisir.',
      bannerCta:       'Réservez votre aventure'
    },
    form: {
      name:'Nom', email:'E-mail', service:'Activité souhaitée',
      people:'Nombre de personnes', date:'Date approximative', message:'Message',
      namePh:'Votre nom', emailPh:'vous@email.com',
      servicePh:'Sélectionnez une option…', messagePh:'Dites-nous votre idée…',
      send:'Réserver maintenant', sending:'Réservation…',
      success:'Réservation reçue ! Votre confirmation arrive automatiquement par e-mail.'
    },
    serviceOptions: ['Randonnée & Trekking','Canyoning','Escalade','Via Ferrata','Raquettes & Ski de randonnée','Semaine Canyoning Sierra de Guara','Semaine Multi-Aventure','Groupes & Entreprises','Autre / Renseignement'],
    serviceBtn: { price:'Réserver', noPrice:'Demander des infos', pick:'Choisir cette option', info:'Plus d\'informations' },
    activityModal: {
      intro:'Choisissez l\'option qui vous intéresse le plus. Nous vous amenons au formulaire, tout est prêt.', interested:'Je suis intéressé(e) par',
      zonePrompt:'Dans quelle zone voulez-vous aller ?', zoneBack:'Retour'
    },
    zones: {
      pirineos: { title:'Pyrénées', desc:'Canyoning, escalade et randonnée dans la Sierra de Guara et les Pyrénées aragonaises.' },
      picos: { title:'Picos de Europa', desc:'Randonnée, escalade et aventure dans le massif calcaire entre Asturies, Cantabrie et León.' }
    },
    footer: {
      services:'Activités', info:'Informations', contact:'Contact',
      booking:'Formulaire de réservation', privacy:'Politique de confidentialité',
      legal:'Mentions légales', rights:'Tous droits réservés.'
    },
    footerTagline: 'Votre accès à l\'aventure authentique',
    certLabel: 'vallée par vallée',
    certTitle: 'Triés sur le volet',
    services: [
      { id:'senderismo',      title:'Randonnée & Trekking',         badge:'Tous niveaux',  description:'Sentiers de montagne avec des paysages spectaculaires. Des Picos de Europa aux vallées pyrénéennes. Adapté à chaque niveau, du débutant à l\'avancé.', duration:'4–8 heures', difficulty:'Adapté à votre niveau', season:'Toute l\'année',
        zones: { pirineos: [
          { title:'Passerelles du Vero (Alquézar)', desc:'Balade familiale sur des passerelles au-dessus du canyon, avec visite du village médiéval.', duration:'Demi-journée', level:'Débutant' },
          { title:'Randonnée à Ordesa', desc:'Randonnée jusqu\'à la cascade de la Cola de Caballo dans la vallée glaciaire du parc national d\'Ordesa.', duration:'Journée complète', level:'Niveau intermédiaire' },
          { title:'Ibón de Respomuso', desc:'Montée dans la vallée de Tena jusqu\'à l\'un des lacs glaciaires les plus spectaculaires des Pyrénées aragonaises, avec son barrage et des sommets de plus de 3 000 m en toile de fond.', duration:'Journée complète', level:'Niveau intermédiaire-avancé' },
          { title:'Ibón de Plan (Basa de la Mora)', desc:'Randonnée jusqu\'à un lac glaciaire à 1 910 m dans la vallée de Chistau, à travers forêt de pins et prairie alpine — la légende locale raconte qu\'une princesse mauresque s\'y est noyée.', duration:'Journée complète', level:'Niveau intermédiaire' },
          { title:'Ascension d\'un sommet de 3 000 m', desc:'Journée de haute montagne avec départ à l\'aube. Bonne condition physique requise.', duration:'Journée complète', level:'Avancé' }
        ], picos: [
          { title:'Anneau Vindio', desc:'La version la plus accessible du grand itinéraire circulaire des Picos de Europa — idéale pour vivre l\'expérience de refuge en refuge sans affronter les étapes les plus exigeantes. Lacs de Covadonga, refuge de Vegarredonda et nuit à Vega de Ario, avec le Naranjo de Bulnes qui se découpe à l\'aube.', duration:'2–3 jours / 1–2 nuits en refuge', level:'Niveau intermédiaire', highlights:['Nuit au refuge de Vega de Ario avec le Naranjo de Bulnes en toile de fond','Halte au belvédère d\'Ordiales, l\'un des balcons les plus photographiés des Picos','Réservations de refuge et logistique des bagages gérées par nos soins'] },
          { title:'Anneau Extremo', desc:'La variante la plus dure et la plus technique de l\'anneau — réservée à ceux qui recherchent les Picos de Europa les plus authentiques et les plus sauvages. Téléphérique de Fuente Dé pour prendre de l\'altitude dès le premier pas, traversée du col de Horcados Rojos près du refuge Cabaña Verónica, perché à 2 325 m face au Naranjo de Bulnes, puis descente vers le refuge de Collado Jermoso.', duration:'3–4 jours / 2–3 nuits en refuge', level:'Avancé', highlights:['Nuit au refuge mythique de Cabaña Verónica, au pied du Naranjo de Bulnes','Montée en téléphérique depuis Fuente Dé incluse dans la logistique de l\'itinéraire','La variante la plus haute et la plus technique de l\'anneau — pour ceux qui ont déjà l\'expérience de la haute montagne','Des opérateurs locaux qui connaissent chaque passage technique du parcours'] },
          { title:'Anneau des Trois Massifs', desc:'La grande traversée complète : nous traversons les trois massifs des Picos de Europa en un seul itinéraire, de refuge en refuge. Départ dans le massif Occidental près des lacs de Covadonga, traversée du massif Central sous le Naranjo de Bulnes, et arrivée dans le paysage karstique et minier du massif Oriental, à Ándara.', duration:'5–6 jours / 4–5 nuits en refuge', level:'Avancé', highlights:['Le seul itinéraire reliant les trois massifs des Picos de Europa en une seule traversée','Nuits dans plusieurs des refuges les plus emblématiques du parc','Logistique complète des refuges et du transfert des bagages incluse'] },
          { title:'Route du Cares — La Gorge Divine', desc:'L\'itinéraire de randonnée le plus célèbre d\'Espagne, et pour cause. Un sentier taillé dans la roche entre Poncebos et Caín qui serpente au-dessus des gorges du Cares sur 12 km, la rivière grondant des dizaines de mètres plus bas.', duration:'Journée complète', level:'Niveau intermédiaire', highlights:['Transfert organisé entre Poncebos et Caín — vous ne refaites jamais le même chemin','Tunnels creusés à la main et passerelles suspendues au-dessus du canyon','Halte à Caín pour goûter la cuisine locale avant le retour'] },
          { title:'Ascensions de sommets emblématiques', desc:'Ascensions guidées de quelques-uns des sommets les plus emblématiques des Picos de Europa : la Torre de Cerredo (2 648 m, le point culminant du massif), Peña Vieja (2 619 m, accessible depuis le téléphérique de Fuente Dé) ou le Pico Tesorero (2 570 m), avec vue sur le Naranjo de Bulnes, le Llambrión et la Peña Santa.', duration:'Journée complète', level:'Niveau intermédiaire-avancé' }
        ] } },
      { id:'barranquismo',    title:'Canyoning',                    badge:'Le plus populaire', description:'Descente de canyons avec rappels, sauts, toboggans naturels et bassins d\'eau cristalline. L\'adrénaline de l\'eau à l\'état pur dans les meilleurs canyons des Pyrénées.', duration:'1 jour', difficulty:'Moyen', season:'Juin–Septembre',
        zones: { pirineos: [
          { title:'Canyon de Barbaruens (découverte)', desc:'Toboggans naturels et petits sauts facultatifs dans la partie basse du canyon de Barbaruens, dans la vallée de Benasque — idéal pour les familles et les premières expériences dans l\'eau.', duration:'Demi-journée', level:'Débutant' },
          { title:'Canyon de Peonera', desc:'L\'une des descentes les plus photogéniques de Guara : toboggans naturels enchaînés et vasques turquoise dans un canyon étroit et lumineux.', duration:'Demi-journée', level:'Niveau intermédiaire' },
          { title:'Canyoning sportif', desc:'Rappels jusqu\'à 30 m dans des gorges calcaires étroites.', duration:'Journée complète', level:'Niveau intermédiaire' },
          { title:'Canyon vertical', desc:'Cascades enchaînées et rappels techniques pour groupes expérimentés.', duration:'Journée complète', level:'Avancé' }
        ], picos: [
          { title:'Canyons de Liébana', desc:'Descente de canyons aux eaux cristallines dans la vallée de Liébana, au pied des Picos de Europa.', duration:'Demi-journée', level:'Débutant' },
          { title:'Canyon de Rubó (La Molina)', desc:'Canyon asturien de niveau 1, parfait pour une première expérience de canyoning, avec toboggans doux et vasques calmes.', duration:'Demi-journée', level:'Débutant' },
          { title:'Canyon de Vallegón', desc:'Canyon asturien de niveau 2, avec des rappels jusqu\'à 22 m, toboggans et sauts facultatifs sur un parcours d\'environ 2 heures.', duration:'Demi-journée', level:'Niveau intermédiaire' },
          { title:'Canyon de La Farfada (Valdeón, León)', desc:'L\'une des zones de canyoning autorisées au sein du Parc National, dans la vallée léonaise de Valdeón, avec un parcours technique entre parois calcaires.', duration:'Demi-journée', level:'Niveau intermédiaire' }
        ] } },
      { id:'escalada',        title:'Escalade en Rocher',           badge:'Tous niveaux',  description:'Initiation et perfectionnement sur des parois naturelles dans les Pyrénées. Technique, force mentale et adrénaline pure sous supervision experte. Adapté du débutant à l\'avancé.', duration:'Demi-journée ou journée', difficulty:'Adapté à votre niveau', season:'Printemps–Automne',
        zones: { pirineos: [
          { title:'Initiation à l\'escalade', desc:'Premières voies sur rocher, en moulinette, et technique de base.', duration:'Demi-journée', level:'Débutant' },
          { title:'Escalade aux Mallos de Riglos', desc:'Voies classiques sur les célèbres tours de conglomérat d\'Aragon.', duration:'Journée complète', level:'Avancé' },
          { title:'Escalade à Vadiello', desc:'Voies sportives au-dessus du barrage de Vadiello, sur l\'une des parois calcaires les plus photogéniques de la Sierra de Guara.', duration:'Demi-journée', level:'Niveau intermédiaire' },
          { title:'Escalade à Rodellar', desc:'Voies sportives dans l\'un des grands temples de l\'escalade calcaire en Europe.', duration:'Journée complète', level:'Niveau intermédiaire' }
        ], picos: [
          { title:'Escalade à Tornos (Arenas de Cabrales)', desc:'Voies d\'initiation sur calcaire avec vue sur la vallée du Cares.', duration:'Demi-journée', level:'Débutant' },
          { title:'Escalade sportive initiation (Bejes)', desc:'Voies sportives bien équipées dans le secteur découverte de Bejes, en plein cœur de la Liébana, avec des longueurs de 15–20 m idéales pour débuter sur rocher.', duration:'Demi-journée', level:'Débutant' },
          { title:'Escalade à Fuente Dé (avec téléphérique)', desc:'Montée en téléphérique jusqu\'à "El Cable", à 1 823 m, puis escalade de voies faciles près de Horcados Rojos avec le massif central en vue.', duration:'Demi-journée', level:'Niveau intermédiaire' },
          { title:'Naranjo de Bulnes (Picu Urriellu)', desc:'Le sommet le plus emblématique des Picos de Europa — une tour calcaire verticale reconnaissable depuis la moitié de l\'Espagne. Ascension avec nuit en refuge à son pied avant d\'attaquer l\'une des parois les plus chargées d\'histoire de l\'escalade espagnole.', duration:'2 jours / 1 nuit en refuge', level:'Avancé', highlights:['Nuit en refuge au pied de la tour avant l\'ascension','L\'une des parois les plus chargées d\'histoire de l\'escalade espagnole','Réservé aux grimpeurs expérimentés en rocher et grandes voies'] }
        ] } },
      { id:'viaferrata',      title:'Via Ferrata',                  badge:'Tous niveaux',  description:'Grimpez des parois verticales équipées de câbles en acier, d\'échelons et de mains courantes. Le frisson de l\'escalade avec la sécurité d\'être toujours assuré. Aucune expérience préalable requise.', duration:'Demi-journée ou journée', difficulty:'Adapté à votre niveau', season:'Printemps–Automne',
        zones: { pirineos: [
          { title:'Via ferrata — parcours découverte', desc:'Parois équipées de câbles et d\'échelons, vue dégagée sur la vallée.', duration:'Demi-journée', level:'Débutant' },
          { title:'Via ferrata de Lecina', desc:'Parcours accessible au-dessus de la rivière Vero, parfait pour débuter, avec une vue dégagée sur la Sierra de Guara.', duration:'Demi-journée', level:'Débutant' },
          { title:'Via ferrata + escalade', desc:'Associez la via ferrata à une courte voie d\'escalade pour monter en difficulté.', duration:'Journée complète', level:'Niveau intermédiaire' },
          { title:'Via ferrata d\'Iserías', desc:'À Canfranc-Estación, vallée de l\'Aragón, difficulté K3+, avec des passages aériens au-dessus de la vallée.', duration:'Demi-journée', level:'Niveau intermédiaire-avancé' },
          { title:'Via ferrata El Escuacho', desc:'À Escarrilla, vallée de Tena, avec des secteurs progressifs K1/K2, K3 et K4 — vous choisissez jusqu\'où aller.', duration:'Demi-journée', level:'Niveau intermédiaire-avancé' },
          { title:'Via ferrata d\'Escarrilla (K1)', desc:'Parcours court et sécurisé d\'environ 50 m à Escarrilla, idéal pour les enfants et une première expérience de via ferrata.', duration:'1 heure', level:'Débutant' },
          { title:'Via ferrata de Refogons', desc:'À Campo, vallée de l\'Ésera, parcours court mais vertical avec dévers et un pont tibétain au-dessus d\'une grotte. Difficulté K4.', duration:'Demi-journée', level:'Avancé' }
        ], picos: [
          { title:'Via ferrata de Caín', desc:'Parcours équipé à côté de la gorge du Cares, adapté aux débutants.', duration:'Demi-journée', level:'Débutant' },
          { title:'Via ferrata de Poncebos', desc:'Tronçons équipés juste au départ de la route du Cares, avec vue sur les gorges dès le premier échelon.', duration:'Demi-journée', level:'Niveau intermédiaire' },
          { title:'Via ferrata de Tornos', desc:'Tronçons équipés de câbles et de ponts suspendus au-dessus de la vallée.', duration:'Demi-journée', level:'Niveau intermédiaire' },
          { title:'Via ferrata de Camarmeña', desc:'Parcours avec vue directe sur le Naranjo de Bulnes.', duration:'Journée complète', level:'Niveau intermédiaire' },
          { title:'Via ferrata de la Hermida', desc:'L\'une des quatre voies équipées de la gorge de la Hermida, entre Panes et Potes, avec des passages verticaux au-dessus du Deva.', duration:'Demi-journée', level:'Niveau intermédiaire-avancé' },
          { title:'Combiné : trois via ferratas en une journée (La Hermida)', desc:'Enchaînez les trois voies les plus accessibles de la gorge — El Milar, Escalera al Cielo et La Hermida — en une seule journée sans vous arrêter.', duration:'Journée complète', level:'Niveau intermédiaire-avancé' },
          { title:'Peñarruscos (K6)', desc:'La voie la plus dure de la gorge de la Hermida — réservée à ceux qui ont déjà l\'expérience des via ferratas exigeantes.', duration:'Demi-journée', level:'Avancé' },
          { title:'Via ferrata de Camaleño (K4)', desc:'Également appelée "Los Llanos", avec des secteurs K2, K3 et K4, un pont tibétain et environ 70 m de dénivelé.', duration:'Demi-journée', level:'Niveau intermédiaire-avancé' },
          { title:'Via ferrata de Valdeón', desc:'Près du Mirador del Tombo, à Cordiñanes de Valdeón — la toute première via ferrata construite à l\'intérieur du Parc National des Picos de Europa.', duration:'Demi-journée', level:'Niveau intermédiaire' },
          { title:'Via ferrata Vidosa', desc:'Près d\'Arriondas, dans les Asturies, l\'une des via ferratas les plus connues de la région, avec un bon accès et vue sur la vallée.', duration:'Demi-journée', level:'Niveau intermédiaire' }
        ] } },
      { id:'raquetas',        title:'Raquettes & Ski de Randonnée', badge:'Hiver',         description:'Le silence de la montagne enneigée. Itinéraires en raquettes ou ski de randonnée pour vivre l\'hiver pyrénéen dans toute sa splendeur.', duration:'1–5 jours', difficulty:'Faible–Élevé', season:'Décembre–Mars',
        zones: { pirineos: [
          { title:'Raquettes à neige', desc:'Balade tranquille en forêt enneigée, adaptée à toute la famille.', duration:'1 jour', level:'Facile' },
          { title:'Raquettes dans la vallée de Pineta', desc:'Boucle dans le cirque glaciaire enneigé de Pineta, l\'un des recoins les plus impressionnants d\'Ordesa en hiver.', duration:'1 jour', level:'Facile-intermédiaire' },
          { title:'Ski de randonnée', desc:'Montée en peaux de phoque et descente hors-piste dans les Pyrénées.', duration:'1 jour', level:'Niveau intermédiaire à avancé' },
          { title:'Raid ski de plusieurs jours', desc:'Itinéraire de plusieurs jours en refuge, traversant des vallées enneigées.', duration:'3–5 jours', level:'Avancé' }
        ], picos: [
          { title:'Raquettes jusqu\'aux lacs de Covadonga', desc:'Balade hivernale tranquille jusqu\'aux lacs enneigés, adaptée à toute la famille.', duration:'1 jour', level:'Facile' },
          { title:'Raquettes jusqu\'au belvédère d\'Ordiales', desc:'Montée depuis Sotres jusqu\'à l\'un des balcons enneigés les plus spectaculaires des Picos, face au Naranjo de Bulnes.', duration:'1 jour', level:'Niveau intermédiaire' },
          { title:'Traversée enneigée jusqu\'à Fuente Dé', desc:'Montée jusqu\'au belvédère du téléphérique avec le massif central enneigé en toile de fond.', duration:'1 jour', level:'Niveau intermédiaire' },
          { title:'Raquettes dans la vallée de Valdeón (León)', desc:'Boucle depuis Posada de Valdeón via Santa Marina de Valdeón jusqu\'aux sources de Torones et Los Cornijales, avec vue sur le Massif Occidental et les tours de Salinas et Friero.', duration:'1 jour', level:'Niveau intermédiaire' }
        ] } },
      { id:'barranquismo-guara', title:'Semaine Canyoning',        badge:'Sierra de Guara', description:'Une semaine complète dans la Sierra de Guara et les Pyrénées aragonaises. Descente du mythique canyon du Mascún, Añisclo, Gorgol et plus. Hébergement, guide et équipement inclus.', duration:'5–7 jours', difficulty:'Moyen–Élevé', season:'Juin–Septembre',
        options: [
          { title:'Semaine dans les Pyrénées & Sierra de Guara', desc:'Une semaine complète à descendre les meilleurs canyons des Pyrénées aragonaises et de la Sierra de Guara, hébergement, guide et équipement inclus. Nous vous envoyons la sélection de canyons selon le niveau du groupe.', duration:'5–7 jours', level:'Moyen-élevé' },
          { title:'Semaine dans les Picos de Europa', desc:'Une semaine de canyoning entre Asturies, Cantabrie et León, combinant les canyons les plus intéressants autour des Picos de Europa selon la saison et le niveau du groupe.', duration:'5–7 jours', level:'Moyen-élevé' }
        ] },
      { id:'multiaventura',   title:'Semaine Multi-Aventure',       badge:'5 jours · 5 activités', description:'Cinq jours, cinq aventures. Un jour nous descendons un canyon avec rappels et bassins. Le lendemain nous grimpons une paroi rocheuse. Nous randonnons sur des sentiers d\'altitude, descendons une rivière en rafting et parcourons une via ferrata. Vous choisissez la combinaison — je m\'occupe de tout.', duration:'5 jours', difficulty:'Adaptable', season:'Printemps–Automne',
        zones: { pirineos: [
          { title:'Journée canyoning', desc:'Rappels, sauts et vasques dans l\'un des canyons de Guara.', duration:'1 jour (sur 5)', level:'Niveau intermédiaire' },
          { title:'Journée escalade', desc:'Initiation ou perfectionnement sur des voies rocheuses naturelles.', duration:'1 jour (sur 5)', level:'Adaptable' },
          { title:'Journée randonnée', desc:'Itinéraire de randonnée dans les vallées ou sommets des Pyrénées.', duration:'1 jour (sur 5)', level:'Adaptable' },
          { title:'Journée rafting', desc:'Descente des rapides de la rivière Gállego en raft.', duration:'1 jour (sur 5)', level:'Débutant' },
          { title:'Journée via ferrata', desc:'Ascension sécurisée d\'une paroi équipée de câbles et d\'échelons.', duration:'1 jour (sur 5)', level:'Adaptable' }
        ], picos: [
          { title:'Journée canyoning', desc:'Descente de l\'un des canyons de Liébana, au pied des Picos de Europa.', duration:'1 jour (sur 5)', level:'Niveau intermédiaire' },
          { title:'Journée escalade', desc:'Escalade à Tornos (Arenas de Cabrales) ou autour de Fuente Dé.', duration:'1 jour (sur 5)', level:'Adaptable' },
          { title:'Journée randonnée', desc:'Itinéraire dans l\'une des vallées ou anneaux des Picos de Europa.', duration:'1 jour (sur 5)', level:'Adaptable' },
          { title:'Journée canoë', desc:'Descente en canoë sur le fleuve Sella, le même parcours que le célèbre Descenso Internacional del Sella.', duration:'1 jour (sur 5)', level:'Débutant' },
          { title:'Journée via ferrata', desc:'Via ferrata de Caín ou de Poncebos, à côté de la gorge du Cares.', duration:'1 jour (sur 5)', level:'Adaptable' }
        ] } },
      { id:'grupos',          title:'Groupes & Entreprises',       badge:'Groupes',       description:'Team building, fêtes ou escapades entre amis. Expériences multi-aventure personnalisées pour des groupes jusqu\'à 12 personnes dans des cadres naturels uniques.', duration:'Sur mesure', difficulty:'Adaptable', season:'Toute l\'année',
        options: [
          { title:'Team building multiaventure', desc:'Activités d\'équipe conçues pour renforcer la cohésion du groupe.', duration:'Sur mesure', level:'Adaptable' },
          { title:'Enterrement de vie de garçon/jeune fille', desc:'Une journée d\'aventure et d\'adrénaline pour célébrer en grand.', duration:'Sur mesure', level:'Adaptable' },
          { title:'Escapade d\'entreprise', desc:'Une journée hors du bureau entre aventure et déconnexion.', duration:'Sur mesure', level:'Adaptable' }
        ] }
    ],
    testimonials: [
      { text:'La descente du Mascún était absolument incroyable. Rappels, bassins et toboggans naturels époustouflants. ASTRAVIA nous a mis en contact avec une équipe qui connaît chaque recoin du canyon et rend tout sûr et amusant à la fois.', author:'Carlos M.', context:'Canyon du Mascún, Sierra de Guara' },
      { text:'Première fois en escalade, et l\'équipe qu\'ASTRAVIA nous a trouvée a rendu ça facile et excitant. En quelques heures j\'étais sur la paroi sans peur. Le cadre des Pyrénées est spectaculaire. Je reviendrai c\'est certain.', author:'Marta L.', context:'Escalade dans les Pyrénées aragonaises' },
      { text:'Nous avons réservé le circuit des Picos de Europa via ASTRAVIA. Trois jours inoubliables, bonne compagnie et vues à couper le souffle. Ils nous ont trouvé l\'équipe parfaite.', author:'Javier S.', context:'Trekking Picos de Europa' },
      { text:'La semaine multi-aventure a dépassé toutes mes attentes. Canyoning, escalade et trekking en cinq jours incroyables. Le catalogue d\'activités envoyé à l\'avance était parfait pour choisir notre combinaison.', author:'Lucía P.', context:'Semaine Multi-Aventure, Pyrénées' }
    ],
    faq: [
      { question:'Ai-je besoin d\'expérience pour le canyoning ?', answer:'Non. Le canyoning de base ne nécessite aucune expérience préalable. Il vous faut juste de l\'enthousiasme et ne pas avoir le vertige extrême. J\'adapte toujours le niveau du canyon au groupe.' },
      { question:'Quel équipement dois-je apporter ?', answer:'Tout le matériel technique (combinaison néoprène, baudrier, casque, corde, descendeurs) est inclus. Il vous faut juste un maillot de bain, des vêtements confortables pour vous changer et l\'envie d\'être mouillé.' },
      { question:'Quelle est la politique d\'annulation ?', answer:'Annulation gratuite jusqu\'à 72 heures avant. Si les conditions d\'eau ou de météo sont dangereuses, la sortie est reprogrammée sans frais. La nature décide — la sécurité passe toujours en premier.' },
      { question:'Combien de personnes par groupe ?', answer:'Maximum 8 personnes pour le canyoning et le trekking, et 4 pour l\'escalade. Cela garantit une attention personnalisée et une meilleure sécurité. Je propose aussi des sorties privées pour 1–3 personnes.' },
      { question:'Comment fonctionne la semaine multi-aventure ?', answer:'À la réservation, je vous envoie un catalogue avec toutes les activités disponibles par jour. Vous choisissez la combinaison qui vous plaît et je m\'occupe de tout. L\'hébergement peut être inclus ou non selon vos préférences.' },
      { question:'Faites-vous des activités avec des enfants ?', answer:'Oui, nous avons des canyons et des itinéraires spécialement adaptés aux familles avec des enfants à partir de 6 ans. Le canyoning en famille est l\'une des expériences les plus spéciales que je guide.' },
      { question:'Dans quelles langues sont conduites les activités ?', answer:'Les activités se déroulent en espagnol et en anglais. Si votre groupe est international, aucun problème — je guide couramment dans les deux langues pour que tout le monde profite pleinement de l\'expérience.' }
    ],
    bio1: 'Cela fait plus de 10 ans que nous explorons des canyons, des parois rocheuses et des sentiers de montagne dans les Pyrénées, la Sierra de Guara et les Picos de Europa. Nous mettons cette connaissance à votre service : nous trouvons, sélectionnons et coordonnons chaque détail pour que votre aventure soit parfaite, du début à la fin.',
    bio2: 'Nous travaillons uniquement avec les meilleurs spécialistes de chaque vallée — techniciens en canyoning, guides d\'escalade, montagnards — et coordonnons votre réservation directement avec eux. Nous nous occupons de chaque détail ; vous n\'avez qu\'à profiter. Voici ce que nous exigeons de chaque partenaire :',
    certifications: ['Technicien Canyoning Sportif','Escalade RFEM','Guide de Montagne','Premiers Secours','Secours en Montagne','Météorologie'],
    videoTitle: 'Canyoning dans la Sierra de Guara'
  }
};

// ── Active language ────────────────────────────────────────────────────────────
window.currentLang = localStorage.getItem('lang') || 'es';

window.setLang = function(lang) {
  if (!window.TRANSLATIONS[lang]) return;
  window.currentLang = lang;
  localStorage.setItem('lang', lang);
  // Dispatch event so config-loader can re-render
  document.dispatchEvent(new CustomEvent('langChange', { detail: lang }));
  // Update active flag button
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('lang-btn--active', b.dataset.lang === lang);
  });
};

window.t = function(lang) {
  return window.TRANSLATIONS[lang] || window.TRANSLATIONS.es;
};

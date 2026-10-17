// ============================================================
//  TRANSLATIONS — ES | EN | NL | FR
//  To add/edit a language, update the corresponding block.
// ============================================================

window.TRANSLATIONS = {

  // ── ESPAÑOL ────────────────────────────────────────────────
  es: {
    nav: { menu:'Menú', activities:'Actividades', routes:'Actividades', gallery:'Galería', about:'Sobre nosotros', reviews:'Testimonios', faq:'FAQ', book:'Reservar' },
    hero: {
      eyebrow: 'Guías de Aventura Certificados',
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
      aboutTitle:      'Un equipo de guías certificados',
      reviewsEyebrow:  'Lo que dicen',
      reviewsTitle:    'Experiencias reales',
      faqEyebrow:      'Preguntas frecuentes',
      faqTitle:        'Todo lo que necesitas saber',
      contactEyebrow:  'Hablemos',
      contactTitle:    '¿Listo para\ntu próxima\naventura?',
      contactSub:      'Cuéntanos qué tienes en mente. Te respondemos en menos de 24 horas con disponibilidad y una propuesta personalizada.',
      bannerEyebrow:   'Nuestro compromiso',
      bannerTitle:     'Tu seguridad es lo primero. Tu experiencia, lo que importa.',
      bannerSubtitle:  'Cada salida está planificada con margen de error, equipamiento de primera clase y protocolos de emergencia. La montaña y el agua se respetan — y se disfrutan.',
      bannerCta:       'Habla con nosotros'
    },
    form: {
      name:'Nombre', email:'Email', service:'Actividad de interés',
      people:'N.º de personas', date:'Fecha aproximada', message:'Mensaje',
      namePh:'Tu nombre', emailPh:'tu@email.com',
      servicePh:'Selecciona una opción…', messagePh:'Cuéntanos tu idea…',
      send:'Enviar consulta', sending:'Enviando…',
      success:'¡Mensaje enviado! Te respondemos en menos de 24h.'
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
    footerTagline: 'Guías de aventura certificados',
    certLabel: 'Equipo internacional',
    certTitle: 'Guías certificados',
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
      { text:'El descenso del Mascún fue absolutamente brutal. Rápeles, pozas y toboganes naturales alucinantes. El equipo de ASTRAVIA conoce cada rincón del barranco y hace que todo sea seguro y divertido a la vez.', author:'Carlos M.', context:'Barranco del Mascún, Sierra de Guara' },
      { text:'Primera vez escalando en roca y el equipo lo hizo fácil y emocionante. En pocas horas ya estaba en la pared sin miedo. El entorno del Pirineo es espectacular. Repito seguro.', author:'Marta L.', context:'Escalada en el Pirineo aragonés' },
      { text:'Hicimos la ruta circular de los Picos de Europa con ASTRAVIA. Tres días inolvidables, buena compañía y vistas que quitan el aliento. Un equipo que sabe lo que hace y transmite pasión por la montaña.', author:'Javier S.', context:'Trekking Picos de Europa' },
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
    bio1: 'Somos un equipo de guías certificados con más de 10 años de experiencia explorando barrancos, paredes de roca y senderos de montaña en los Pirineos, la Sierra de Guara y los Picos de Europa. El barranquismo, la escalada y el trekking no son solo nuestro trabajo — son nuestra forma de entender la naturaleza y de compartirla con quien se acerca a ella por primera vez.',
    bio2: 'Guías certificados especializados en barranquismo técnico y deportivo, escalada en roca y senderismo de montaña. Hemos guiado cientos de descensos en los barrancos más espectaculares de la Sierra de Guara — incluyendo el Mascún, Añisclo y Gorgol — y hemos recorrido los grandes senderos del Pirineo y los Picos de Europa con grupos de todos los niveles.',
    certifications: ['Técnico Deportivo Barranquismo','Escalada RFEM','Guía de Montaña','Primeros Auxilios','Rescate en Montaña','Meteorología'],
    videoTitle: 'Barranquismo en Sierra de Guara'
  },

  // ── ENGLISH ────────────────────────────────────────────────
  en: {
    nav: { menu:'Menu', activities:'Activities', routes:'Activities', gallery:'Gallery', about:'About us', reviews:'Reviews', faq:'FAQ', book:'Book Now' },
    hero: {
      eyebrow: 'Certified Adventure Guides',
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
      aboutTitle:      'A team of certified guides',
      reviewsEyebrow:  'What they say',
      reviewsTitle:    'Real experiences',
      faqEyebrow:      'Frequently asked questions',
      faqTitle:        'Everything you need to know',
      contactEyebrow:  'Let\'s talk',
      contactTitle:    'Ready for\nyour next\nadventure?',
      contactSub:      'Tell us what you have in mind. We\'ll reply within 24 hours with availability and a personalised proposal.',
      bannerEyebrow:   'Our commitment',
      bannerTitle:     'Your safety comes first. Your experience, what matters.',
      bannerSubtitle:  'Every outing is planned with safety margins, top-class equipment and emergency protocols. The mountain and the water deserve respect — and enjoyment.',
      bannerCta:       'Talk to us'
    },
    form: {
      name:'Name', email:'Email', service:'Activity of interest',
      people:'Number of people', date:'Approximate date', message:'Message',
      namePh:'Your name', emailPh:'you@email.com',
      servicePh:'Select an option…', messagePh:'Tell us your idea…',
      send:'Send enquiry', sending:'Sending…',
      success:'Message sent! We\'ll reply within 24h.'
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
    footerTagline: 'Certified adventure guides',
    certLabel: 'International team',
    certTitle: 'Certified guides',
    services: [
      { id:'senderismo',      title:'Hiking & Trekking',          badge:'All levels',    description:'Mountain trails with spectacular scenery. From the Picos de Europa to the Pyrenean valleys. Adapted to every level, from beginner to advanced.', duration:'4–8 hours', difficulty:'Adapted to your level', season:'Year-round',
        zones: { pirineos: [
          { title:'Vero River walkways (Alquézar)', desc:'A family-friendly walk along cliffside walkways over the canyon, with a visit to the medieval village.', duration:'Half day', level:'Beginner' },
          { title:'Ordesa trek', desc:'Hike to the Cola de Caballo waterfall through Ordesa National Park\'s glacial valley.', duration:'Full day', level:'Intermediate' },
          { title:'Ascent of a 3,000 m peak', desc:'A high-mountain day starting at sunrise. Good physical fitness required.', duration:'Full day', level:'Advanced' }
        ], picos: [
          { title:'Western Massif Ring (Cornión)', desc:'A circular route through the Cornión massif, passing the Covadonga Lakes and the Vegarredonda refuge.', duration:'2–3 days', level:'Intermediate' },
          { title:'Central Massif Ring (Urrieles)', desc:'The great hut-to-hut traverse through Picos\' highest massif, with views of the Naranjo de Bulnes.', duration:'3–4 days', level:'Advanced' },
          { title:'Eastern Massif Ring (Ándara)', desc:'A circular route through the easternmost massif, past old mines and karst landscape.', duration:'2 days', level:'Intermediate' }
        ] } },
      { id:'barranquismo',    title:'Canyoning',                  badge:'Most popular',  description:'Canyon descents with abseils, jumps, natural slides and crystal-clear pools. Pure water adrenaline in the best canyons of the Pyrenees.', duration:'1 day', difficulty:'Medium', season:'June–September',
        zones: { pirineos: [
          { title:'Canyoning for beginners', desc:'Natural slides, optional jumps and turquoise pools in Guara.', duration:'Half day', level:'Beginner' },
          { title:'Sport canyoning', desc:'Abseils up to 30 m through narrow limestone gorges.', duration:'Full day', level:'Intermediate' },
          { title:'Vertical canyon', desc:'Chained waterfalls and technical abseils for experienced groups.', duration:'Full day', level:'Advanced' }
        ], picos: [
          { title:'Liébana Canyons', desc:'Descend crystal-clear water canyons in the Liébana valley, at the foot of Picos de Europa.', duration:'Half day', level:'Beginner' },
          { title:'Hermida Gorge', desc:'A water route through the impressive gorge between Cantabria and Liébana.', duration:'Full day', level:'Intermediate' },
          { title:'Áliva technical canyon', desc:'Chained abseils through a narrow canyon in the central massif.', duration:'Full day', level:'Advanced' }
        ] } },
      { id:'escalada',        title:'Rock Climbing',              badge:'All levels',    description:'Introduction and progression on natural rock faces in the Pyrenees. Technique, mental strength and pure adrenaline under expert supervision. Adapted from beginner to advanced.', duration:'Half day or full day', difficulty:'Adapted to your level', season:'Spring–Autumn',
        zones: { pirineos: [
          { title:'Intro to rock climbing', desc:'First routes on real rock, top-rope and basic technique.', duration:'Half day', level:'Beginner' },
          { title:'Climbing the Mallos de Riglos', desc:'Classic routes on Aragon\'s most famous conglomerate towers.', duration:'Full day', level:'Advanced' },
          { title:'Climbing in Rodellar', desc:'Sport routes in one of Europe\'s great limestone climbing temples.', duration:'Full day', level:'Intermediate' }
        ], picos: [
          { title:'Climbing in Tornos (Arenas de Cabrales)', desc:'Beginner routes on limestone with views over the Cares valley.', duration:'Half day', level:'Beginner' },
          { title:'Classic routes by the Cares', desc:'Intermediate climbing next to the legendary gorge trail.', duration:'Full day', level:'Intermediate' },
          { title:'Naranjo de Bulnes (Picu Urriellu)', desc:'The legendary peak of Picos de Europa, for experienced climbers.', duration:'2 days', level:'Advanced' }
        ] } },
      { id:'viaferrata',      title:'Via Ferrata',               badge:'All levels',    description:'Climb vertical walls equipped with steel cables, rungs and handrails. The thrill of climbing with the safety of being always secured. No prior experience needed.', duration:'Half day or full day', difficulty:'Adapted to your level', season:'Spring–Autumn',
        zones: { pirineos: [
          { title:'Via ferrata — beginner route', desc:'Cable-and-rung routes up the rock with open valley views.', duration:'Half day', level:'Beginner' },
          { title:'Via ferrata + climbing', desc:'Combine the via ferrata with a short climbing route to step it up.', duration:'Full day', level:'Intermediate' },
          { title:'Añisclo via ferrata', desc:'A vertigo-inducing route above the Añisclo canyon, with hanging footbridges.', duration:'Full day', level:'Intermediate' }
        ], picos: [
          { title:'Caín via ferrata', desc:'An equipped route next to the Cares gorge, suitable for beginners.', duration:'Half day', level:'Beginner' },
          { title:'Tornos via ferrata', desc:'Sections equipped with cables and suspension bridges over the valley.', duration:'Half day', level:'Intermediate' },
          { title:'Camarmeña via ferrata', desc:'A route with direct views of the Naranjo de Bulnes.', duration:'Full day', level:'Intermediate' }
        ] } },
      { id:'raquetas',        title:'Snowshoeing & Ski Touring',  badge:'Winter',        description:'The silence of the snow-covered mountain. Snowshoe or ski touring routes to experience the Pyrenean winter at its best.', duration:'1–5 days', difficulty:'Low–High', season:'December–March',
        zones: { pirineos: [
          { title:'Snowshoeing', desc:'A gentle route through the snowy forest, suitable for the whole family.', duration:'1 day', level:'Easy' },
          { title:'Ski touring', desc:'Climb with skins and descend off-piste through the Pyrenees.', duration:'1 day', level:'Intermediate–advanced' },
          { title:'Multi-day ski tour', desc:'A multi-day route sleeping in mountain huts, crossing snowy valleys.', duration:'3–5 days', level:'Advanced' }
        ], picos: [
          { title:'Snowshoeing to the Covadonga Lakes', desc:'A gentle winter route to the snow-covered lakes, suitable for the whole family.', duration:'1 day', level:'Easy' },
          { title:'Snowy traverse to Fuente Dé', desc:'Climb to the Cable viewpoint with the snow-covered central massif behind.', duration:'1 day', level:'Intermediate' },
          { title:'Multi-day traverse of the three massifs', desc:'A high-altitude route sleeping in mountain huts, crossing all three massifs of Picos.', duration:'3–4 days', level:'Advanced' }
        ] } },
      { id:'barranquismo-guara', title:'Canyoning Week',         badge:'Sierra de Guara', description:'A full week in Sierra de Guara and the Aragonese Pyrenees. Descent of the legendary Mascún canyon, Añisclo, Gorgol and more. Accommodation, guide and equipment included.', duration:'5–7 days', difficulty:'Medium–High', season:'June–September',
        options: [
          { title:'Mascún Canyon', desc:'Guara\'s most iconic canyon: abseils, pools and slides in a spectacular setting.', duration:'1 day (within the week)', level:'Intermediate' },
          { title:'Añisclo Canyon', desc:'A deep gorge at the heart of Ordesa, with crystal-clear pools.', duration:'1 day (within the week)', level:'Intermediate–advanced' },
          { title:'Gorgol Canyon', desc:'A technical descent with chained abseils, ideal for experienced groups.', duration:'1 day (within the week)', level:'Advanced' }
        ] },
      { id:'multiaventura',   title:'Multi-Adventure Week',       badge:'5 days · 5 activities', description:'Five days, five different adventures. One day we descend a canyon with abseils and pools. The next we climb a rock face. We trek high-altitude trails, ride the river on a rafting trip and tackle a via ferrata. You choose the combination — I organise everything.', duration:'5 days', difficulty:'Adaptable', season:'Spring–Autumn',
        options: [
          { title:'Canyoning day', desc:'Abseils, jumps and pools in one of Guara\'s canyons.', duration:'1 day (of 5)', level:'Intermediate' },
          { title:'Climbing day', desc:'Introduction or improvement on natural rock routes.', duration:'1 day (of 5)', level:'Adaptable' },
          { title:'Trekking day', desc:'A hiking route through the valleys or peaks of the Pyrenees.', duration:'1 day (of 5)', level:'Adaptable' },
          { title:'Rafting day', desc:'Raft down the rapids of the Gállego river.', duration:'1 day (of 5)', level:'Beginner' },
          { title:'Via ferrata day', desc:'A secured climb up a cable-and-rung equipped rock face.', duration:'1 day (of 5)', level:'Adaptable' }
        ] },
      { id:'grupos',          title:'Groups & Corporate',         badge:'Groups',        description:'Team building, celebrations or friends\' getaways. Personalised multi-adventure experiences for groups of up to 12 people in unique natural settings.', duration:'Custom', difficulty:'Adaptable', season:'Year-round',
        options: [
          { title:'Multi-adventure team building', desc:'Team activities designed to strengthen group cohesion.', duration:'Tailor-made', level:'Adaptable' },
          { title:'Stag & hen parties', desc:'A day of adventure and adrenaline to celebrate in style.', duration:'Tailor-made', level:'Adaptable' },
          { title:'Corporate getaway', desc:'A day out of the office combining adventure and disconnection.', duration:'Tailor-made', level:'Adaptable' }
        ] }
    ],
    testimonials: [
      { text:'The Mascún descent was absolutely incredible. Abseils, pools and natural slides — mind-blowing. The ASTRAVIA team knows every corner of the canyon and makes everything safe and fun at the same time.', author:'Carlos M.', context:'Mascún Canyon, Sierra de Guara' },
      { text:'First time rock climbing and the team made it easy and exciting. Within hours I was on the wall without fear. The Pyrenees setting is spectacular. Definitely coming back.', author:'Marta L.', context:'Rock climbing, Aragonese Pyrenees' },
      { text:'We did the circular route through the Picos de Europa with ASTRAVIA. Three unforgettable days, great company and breathtaking views. A team that knows its craft and truly loves the mountains.', author:'Javier S.', context:'Trekking Picos de Europa' },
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
    bio1: 'We\'re a team of certified guides with over 10 years of experience exploring canyons, rock faces and mountain trails in the Pyrenees, Sierra de Guara and the Picos de Europa. Canyoning, rock climbing and trekking aren\'t just our job — they\'re our way of understanding nature and sharing it with those who experience it for the first time.',
    bio2: 'Certified guides specialising in technical and sport canyoning, rock climbing and mountain trekking. We\'ve led hundreds of descents through the most spectacular canyons of Sierra de Guara — including Mascún, Añisclo and Gorgol — and have crossed the great trails of the Pyrenees and Picos de Europa with groups of all levels.',
    certifications: ['Sport Canyoning Technician','Rock Climbing RFEM','Mountain Guide','First Aid','Mountain Rescue','Meteorology'],
    videoTitle: 'Canyoning in Sierra de Guara'
  },

  // ── NEDERLANDS ────────────────────────────────────────────
  nl: {
    nav: { menu:'Menu', activities:'Activiteiten', routes:'Activiteiten', gallery:'Galerij', about:'Over ons', reviews:'Ervaringen', faq:'FAQ', book:'Boeken' },
    hero: {
      eyebrow: 'Gecertificeerde Avonturengidsen',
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
      aboutTitle:      'Een team van gecertificeerde gidsen',
      reviewsEyebrow:  'Wat ze zeggen',
      reviewsTitle:    'Echte ervaringen',
      faqEyebrow:      'Veelgestelde vragen',
      faqTitle:        'Alles wat je moet weten',
      contactEyebrow:  'Laten we praten',
      contactTitle:    'Klaar voor\njouw volgende\navontuur?',
      contactSub:      'Vertel ons wat je in gedachten hebt. We reageren binnen 24 uur met beschikbaarheid en een persoonlijk voorstel.',
      bannerEyebrow:   'Onze belofte',
      bannerTitle:     'Jouw veiligheid staat voorop. Jouw ervaring, wat telt.',
      bannerSubtitle:  'Elke tocht wordt gepland met veiligheidsmarge, topuitrusting en noodprotocollen. De berg en het water verdienen respect — en plezier.',
      bannerCta:       'Praat met ons'
    },
    form: {
      name:'Naam', email:'E-mail', service:'Activiteit van interesse',
      people:'Aantal personen', date:'Gewenste datum', message:'Bericht',
      namePh:'Jouw naam', emailPh:'jij@email.nl',
      servicePh:'Selecteer een optie…', messagePh:'Vertel ons jouw idee…',
      send:'Verstuur aanvraag', sending:'Versturen…',
      success:'Bericht verstuurd! We reageren binnen 24u.'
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
    footerTagline: 'Gecertificeerde avontuurgidsen',
    certLabel: 'Internationaal team',
    certTitle: 'Gecertificeerde gidsen',
    services: [
      { id:'senderismo',      title:'Wandelen & Trekking',          badge:'Alle niveaus',  description:'Bergpaden met spectaculaire landschappen. Van de Picos de Europa tot de Pyrenese valleien. Aangepast aan elk niveau, van beginner tot gevorderd.', duration:'4–8 uur', difficulty:'Aangepast aan jouw niveau', season:'Het hele jaar',
        zones: { pirineos: [
          { title:'Loopbruggen van de Vero (Alquézar)', desc:'Een gezinsvriendelijke wandeling over loopbruggen boven de kloof, met een bezoek aan het middeleeuwse dorp.', duration:'Halve dag', level:'Beginner' },
          { title:'Trektocht in Ordesa', desc:'Wandeling naar de Cola de Caballo-waterval door het gletsjerdal van het Nationaal Park Ordesa.', duration:'Hele dag', level:'Gemiddeld' },
          { title:'Beklimming van een 3000 m-top', desc:'Hooggebergtedag met vertrek bij zonsopgang. Goede fysieke conditie vereist.', duration:'Hele dag', level:'Gevorderd' }
        ], picos: [
          { title:'Ring van het Westelijk Massief (Cornión)', desc:'Rondwandeling door het Cornión-massief, langs de meren van Covadonga en de hut van Vegarredonda.', duration:'2–3 dagen', level:'Gemiddeld' },
          { title:'Ring van het Centraal Massief (Urrieles)', desc:'De grote hut-naar-hut tocht door het hoogste massief van Picos, met uitzicht op de Naranjo de Bulnes.', duration:'3–4 dagen', level:'Gevorderd' },
          { title:'Ring van het Oostelijk Massief (Ándara)', desc:'Rondwandeling door het oostelijkste massief, langs oude mijnen en karstlandschap.', duration:'2 dagen', level:'Gemiddeld' }
        ] } },
      { id:'barranquismo',    title:'Canyoning',                    badge:'Meest populair', description:'Afdaling door canyons met abseilen, springen, natuurlijke glijbanen en kristalheldere poelen. Pure wateradrenaline in de mooiste canyons van de Pyreneeën.', duration:'1 dag', difficulty:'Gemiddeld', season:'Juni–September',
        zones: { pirineos: [
          { title:'Canyoning voor beginners', desc:'Natuurlijke glijbanen, optionele sprongen en turquoise poelen in Guara.', duration:'Halve dag', level:'Beginner' },
          { title:'Sportief canyoning', desc:'Abseilen tot 30 m door smalle kalksteenkloven.', duration:'Hele dag', level:'Gemiddeld' },
          { title:'Verticale canyon', desc:'Opeenvolgende watervallen en technische abseils voor ervaren groepen.', duration:'Hele dag', level:'Gevorderd' }
        ], picos: [
          { title:'Canyons van Liébana', desc:'Afdaling door kristalheldere waterkloven in de vallei van Liébana, aan de voet van Picos de Europa.', duration:'Halve dag', level:'Beginner' },
          { title:'Kloof van Hermida', desc:'Een waterparcours door de indrukwekkende kloof tussen Cantabrië en Liébana.', duration:'Hele dag', level:'Gemiddeld' },
          { title:'Technische canyon van Áliva', desc:'Opeenvolgende abseils door een smalle kloof in het centrale massief.', duration:'Hele dag', level:'Gevorderd' }
        ] } },
      { id:'escalada',        title:'Klimmen',                      badge:'Alle niveaus',  description:'Beginners- en gevorderdenklimmen op natuurlijke rotswanden in de Pyreneeën. Techniek, mentale kracht en pure adrenaline onder deskundige begeleiding. Aangepast van beginner tot gevorderd.', duration:'Halve dag of hele dag', difficulty:'Aangepast aan jouw niveau', season:'Lente–Herfst',
        zones: { pirineos: [
          { title:'Kennismaking met rotsklimmen', desc:'Eerste routes op echte rots, met toprope en basistechniek.', duration:'Halve dag', level:'Beginner' },
          { title:'Klimmen op de Mallos de Riglos', desc:'Klassieke routes op de beroemdste conglomeraattorens van Aragón.', duration:'Hele dag', level:'Gevorderd' },
          { title:'Klimmen in Rodellar', desc:'Sportroutes in een van de grote kalksteenklimtempels van Europa.', duration:'Hele dag', level:'Gemiddeld' }
        ], picos: [
          { title:'Klimmen in Tornos (Arenas de Cabrales)', desc:'Beginnersroutes op kalksteen met uitzicht over de Cares-vallei.', duration:'Halve dag', level:'Beginner' },
          { title:'Klassieke routes bij de Cares', desc:'Klimmen op gemiddeld niveau naast het legendarische kloofpad.', duration:'Hele dag', level:'Gemiddeld' },
          { title:'Naranjo de Bulnes (Picu Urriellu)', desc:'De legendarische top van Picos de Europa, voor ervaren klimmers.', duration:'2 dagen', level:'Gevorderd' }
        ] } },
      { id:'viaferrata',      title:'Via Ferrata',                  badge:'Alle niveaus',  description:'Klim verticale wanden met stalen kabels, treden en leuningen. De spanning van klimmen met de veiligheid van altijd gezekerd zijn. Geen voorervaring nodig.', duration:'Halve dag of hele dag', difficulty:'Aangepast aan jouw niveau', season:'Lente–Herfst',
        zones: { pirineos: [
          { title:'Via ferrata — beginnersroute', desc:'Rotswanden met kabels en treden, met weids uitzicht over de vallei.', duration:'Halve dag', level:'Beginner' },
          { title:'Via ferrata + klimmen', desc:'Combineer de via ferrata met een korte klimroute voor een extra uitdaging.', duration:'Hele dag', level:'Gemiddeld' },
          { title:'Via ferrata van Añisclo', desc:'Duizelingwekkende route boven de Añisclo-kloof, met hangende voetbruggen.', duration:'Hele dag', level:'Gemiddeld' }
        ], picos: [
          { title:'Via ferrata van Caín', desc:'Uitgeruste route naast de kloof van Cares, geschikt voor beginners.', duration:'Halve dag', level:'Beginner' },
          { title:'Via ferrata van Tornos', desc:'Trajecten met kabels en hangbruggen over de vallei.', duration:'Halve dag', level:'Gemiddeld' },
          { title:'Via ferrata van Camarmeña', desc:'Route met rechtstreeks uitzicht op de Naranjo de Bulnes.', duration:'Hele dag', level:'Gemiddeld' }
        ] } },
      { id:'raquetas',        title:'Sneeuwschoenen & Skitochten',  badge:'Winter',       description:'De stilte van de besneeuwde berg. Sneeuwschoenroutes of skitoertochten om de Pyrenese winter op zijn best te beleven.', duration:'1–5 dagen', difficulty:'Laag–Hoog', season:'December–Maart',
        zones: { pirineos: [
          { title:'Sneeuwschoenwandelen', desc:'Een rustige route door het besneeuwde bos, geschikt voor het hele gezin.', duration:'1 dag', level:'Makkelijk' },
          { title:'Skitour', desc:'Beklimming met skivellen en afdaling off-piste door de Pyreneeën.', duration:'1 dag', level:'Gemiddeld–gevorderd' },
          { title:'Meerdaagse skitour', desc:'Een meerdaagse route met overnachtingen in berghutten, dwars door besneeuwde valleien.', duration:'3–5 dagen', level:'Gevorderd' }
        ], picos: [
          { title:'Sneeuwschoenwandelen naar de meren van Covadonga', desc:'Rustige winterroute naar de besneeuwde meren, geschikt voor het hele gezin.', duration:'1 dag', level:'Makkelijk' },
          { title:'Besneeuwde tocht naar Fuente Dé', desc:'Beklimming naar het uitzichtpunt van de Kabelbaan met het besneeuwde centrale massief op de achtergrond.', duration:'1 dag', level:'Gemiddeld' },
          { title:'Meerdaagse tocht door de drie massieven', desc:'Hooggelegen route met overnachtingen in berghutten, dwars door de drie massieven van Picos.', duration:'3–4 dagen', level:'Gevorderd' }
        ] } },
      { id:'barranquismo-guara', title:'Canyoningweek',            badge:'Sierra de Guara', description:'Een volledige week in Sierra de Guara en de Aragonese Pyreneeën. Afdaling van de legendarische Mascún-canyon, Añisclo, Gorgol en meer. Verblijf, gids en uitrusting inbegrepen.', duration:'5–7 dagen', difficulty:'Gemiddeld–Hoog', season:'Juni–September',
        options: [
          { title:'Mascún-kloof', desc:'De meest iconische kloof van Guara: abseilen, poelen en glijbanen in een spectaculaire omgeving.', duration:'1 dag (binnen de week)', level:'Gemiddeld' },
          { title:'Añisclo-kloof', desc:'Een diepe kloof in het hart van Ordesa, met kristalheldere poelen.', duration:'1 dag (binnen de week)', level:'Gemiddeld–gevorderd' },
          { title:'Gorgol-kloof', desc:'Een technische afdaling met opeenvolgende abseils, ideaal voor ervaren groepen.', duration:'1 dag (binnen de week)', level:'Gevorderd' }
        ] },
      { id:'multiaventura',   title:'Multiaventura Week',           badge:'5 dagen · 5 activiteiten', description:'Vijf dagen, vijf avonturen. Eén dag dalen we een canyon af met abseilen en poelen. De volgende dag klimmen we een rotswand. We trekken over hooggelegen paden, raften over een rivier en trotseren een via ferrata. Jij kiest de combinatie — ik regel alles.', duration:'5 dagen', difficulty:'Aanpasbaar', season:'Lente–Herfst',
        options: [
          { title:'Canyoningdag', desc:'Abseilen, sprongen en poelen in een van de kloven van Guara.', duration:'1 dag (van de 5)', level:'Gemiddeld' },
          { title:'Klimdag', desc:'Kennismaking of verdieping op natuurlijke rotsroutes.', duration:'1 dag (van de 5)', level:'Aanpasbaar' },
          { title:'Trekkingdag', desc:'Wandelroute door de valleien of toppen van de Pyreneeën.', duration:'1 dag (van de 5)', level:'Aanpasbaar' },
          { title:'Raftingdag', desc:'Raften over de stroomversnellingen van de Gállego.', duration:'1 dag (van de 5)', level:'Beginner' },
          { title:'Via-ferratadag', desc:'Beveiligde beklimming van een rotswand met kabels en treden.', duration:'1 dag (van de 5)', level:'Aanpasbaar' }
        ] },
      { id:'grupos',          title:'Groepen & Bedrijven',          badge:'Groepen',      description:'Teambuilding, feesten of vriendenuittapjes. Gepersonaliseerde avontuurlijke ervaringen voor groepen tot 12 personen in unieke natuurgebieden.', duration:'Op maat', difficulty:'Aanpasbaar', season:'Het hele jaar',
        options: [
          { title:'Multi-avontuur teambuilding', desc:'Teamactiviteiten om de groepscohesie te versterken.', duration:'Op maat', level:'Aanpasbaar' },
          { title:'Vrijgezellenfeest', desc:'Een dag vol avontuur en adrenaline om in stijl te vieren.', duration:'Op maat', level:'Aanpasbaar' },
          { title:'Bedrijfsuitje', desc:'Een dag weg van het kantoor met avontuur en onthaasting.', duration:'Op maat', level:'Aanpasbaar' }
        ] }
    ],
    testimonials: [
      { text:'De afdaling van de Mascún was absoluut ongelooflijk. Abseilen, poelen en natuurlijke glijbanen — geweldig! Het team van ASTRAVIA kent elke hoek van de canyon en maakt alles veilig én leuk.', author:'Carlos M.', context:'Mascún Canyon, Sierra de Guara' },
      { text:'Eerste keer klimmen en het team maakte het makkelijk en opwindend. Binnen een paar uur hing ik zonder angst aan de rotswand. De Pyreneeën zijn schitterend. Ik kom zeker terug!', author:'Marta L.', context:'Klimmen, Aragonese Pyreneeën' },
      { text:'We deden de rondwandeling door de Picos de Europa met ASTRAVIA. Drie onvergetelijke dagen, goed gezelschap en adembenemende uitzichten. Een team met echte passie voor de bergen.', author:'Javier S.', context:'Trekking Picos de Europa' },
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
    bio1: 'Wij zijn een team van gecertificeerde gidsen met meer dan 10 jaar ervaring in het verkennen van canyons, rotswanden en bergpaden in de Pyreneeën, Sierra de Guara en de Picos de Europa. Canyoning, klimmen en trekking zijn niet alleen ons werk — het is onze manier om de natuur te begrijpen en te delen met mensen die er voor het eerst kennis mee maken.',
    bio2: 'Gecertificeerde gidsen gespecialiseerd in technisch en sportief canyoning, rotsklimmen en bergwandelen. We hebben honderden afdalingen geleid door de mooiste canyons van Sierra de Guara — waaronder Mascún, Añisclo en Gorgol — en hebben de grote paden van de Pyreneeën en Picos de Europa verkend met groepen van alle niveaus.',
    certifications: ['Sport Canyoning Technicus','Klimmen RFEM','Berggids','EHBO','Bergredding','Meteorologie'],
    videoTitle: 'Canyoning in Sierra de Guara'
  },

  // ── FRANÇAIS (Belgique) ───────────────────────────────────
  fr: {
    nav: { menu:'Menu', activities:'Activités', routes:'Activités', gallery:'Galerie', about:'À propos de nous', reviews:'Avis', faq:'FAQ', book:'Réserver' },
    hero: {
      eyebrow: 'Guides d\'Aventure Certifiés',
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
      aboutTitle:      'Une équipe de guides certifiés',
      reviewsEyebrow:  'Ce qu\'ils disent',
      reviewsTitle:    'Expériences réelles',
      faqEyebrow:      'Questions fréquentes',
      faqTitle:        'Tout ce que vous devez savoir',
      contactEyebrow:  'Parlons-en',
      contactTitle:    'Prêt pour\nvotre prochaine\naventure ?',
      contactSub:      'Dites-nous ce que vous avez en tête. Nous vous répondons en moins de 24 heures avec les disponibilités et une proposition personnalisée.',
      bannerEyebrow:   'Notre engagement',
      bannerTitle:     'Votre sécurité avant tout. Votre expérience, ce qui compte.',
      bannerSubtitle:  'Chaque sortie est planifiée avec des marges de sécurité, un équipement de première classe et des protocoles d\'urgence. La montagne et l\'eau méritent le respect — et le plaisir.',
      bannerCta:       'Parlez-nous'
    },
    form: {
      name:'Nom', email:'E-mail', service:'Activité souhaitée',
      people:'Nombre de personnes', date:'Date approximative', message:'Message',
      namePh:'Votre nom', emailPh:'vous@email.com',
      servicePh:'Sélectionnez une option…', messagePh:'Dites-nous votre idée…',
      send:'Envoyer la demande', sending:'Envoi en cours…',
      success:'Message envoyé ! Nous vous répondons dans les 24h.'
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
    footerTagline: 'Guides d\'aventure certifiés',
    certLabel: 'Équipe internationale',
    certTitle: 'Guides certifiés',
    services: [
      { id:'senderismo',      title:'Randonnée & Trekking',         badge:'Tous niveaux',  description:'Sentiers de montagne avec des paysages spectaculaires. Des Picos de Europa aux vallées pyrénéennes. Adapté à chaque niveau, du débutant à l\'avancé.', duration:'4–8 heures', difficulty:'Adapté à votre niveau', season:'Toute l\'année',
        zones: { pirineos: [
          { title:'Passerelles du Vero (Alquézar)', desc:'Balade familiale sur des passerelles au-dessus du canyon, avec visite du village médiéval.', duration:'Demi-journée', level:'Débutant' },
          { title:'Randonnée à Ordesa', desc:'Randonnée jusqu\'à la cascade de la Cola de Caballo dans la vallée glaciaire du parc national d\'Ordesa.', duration:'Journée complète', level:'Niveau intermédiaire' },
          { title:'Ascension d\'un sommet de 3 000 m', desc:'Journée de haute montagne avec départ à l\'aube. Bonne condition physique requise.', duration:'Journée complète', level:'Avancé' }
        ], picos: [
          { title:'Anneau du Massif Occidental (Cornión)', desc:'Boucle à travers le massif du Cornión, passant par les lacs de Covadonga et le refuge de Vegarredonda.', duration:'2–3 jours', level:'Niveau intermédiaire' },
          { title:'Anneau du Massif Central (Urrieles)', desc:'La grande traversée de refuge en refuge à travers le massif le plus haut des Picos, avec vue sur le Naranjo de Bulnes.', duration:'3–4 jours', level:'Avancé' },
          { title:'Anneau du Massif Oriental (Ándara)', desc:'Boucle à travers le massif le plus oriental, entre anciennes mines et paysage karstique.', duration:'2 jours', level:'Niveau intermédiaire' }
        ] } },
      { id:'barranquismo',    title:'Canyoning',                    badge:'Le plus populaire', description:'Descente de canyons avec rappels, sauts, toboggans naturels et bassins d\'eau cristalline. L\'adrénaline de l\'eau à l\'état pur dans les meilleurs canyons des Pyrénées.', duration:'1 jour', difficulty:'Moyen', season:'Juin–Septembre',
        zones: { pirineos: [
          { title:'Canyoning découverte', desc:'Toboggans naturels, sauts facultatifs et vasques turquoise à Guara.', duration:'Demi-journée', level:'Débutant' },
          { title:'Canyoning sportif', desc:'Rappels jusqu\'à 30 m dans des gorges calcaires étroites.', duration:'Journée complète', level:'Niveau intermédiaire' },
          { title:'Canyon vertical', desc:'Cascades enchaînées et rappels techniques pour groupes expérimentés.', duration:'Journée complète', level:'Avancé' }
        ], picos: [
          { title:'Canyons de Liébana', desc:'Descente de canyons aux eaux cristallines dans la vallée de Liébana, au pied des Picos de Europa.', duration:'Demi-journée', level:'Débutant' },
          { title:'Gorge de la Hermida', desc:'Parcours aquatique à travers l\'impressionnante gorge entre la Cantabrie et la Liébana.', duration:'Journée complète', level:'Niveau intermédiaire' },
          { title:'Canyon technique d\'Áliva', desc:'Rappels enchaînés dans un canyon étroit du massif central.', duration:'Journée complète', level:'Avancé' }
        ] } },
      { id:'escalada',        title:'Escalade en Rocher',           badge:'Tous niveaux',  description:'Initiation et perfectionnement sur des parois naturelles dans les Pyrénées. Technique, force mentale et adrénaline pure sous supervision experte. Adapté du débutant à l\'avancé.', duration:'Demi-journée ou journée', difficulty:'Adapté à votre niveau', season:'Printemps–Automne',
        zones: { pirineos: [
          { title:'Initiation à l\'escalade', desc:'Premières voies sur rocher, en moulinette, et technique de base.', duration:'Demi-journée', level:'Débutant' },
          { title:'Escalade aux Mallos de Riglos', desc:'Voies classiques sur les célèbres tours de conglomérat d\'Aragon.', duration:'Journée complète', level:'Avancé' },
          { title:'Escalade à Rodellar', desc:'Voies sportives dans l\'un des grands temples de l\'escalade calcaire en Europe.', duration:'Journée complète', level:'Niveau intermédiaire' }
        ], picos: [
          { title:'Escalade à Tornos (Arenas de Cabrales)', desc:'Voies d\'initiation sur calcaire avec vue sur la vallée du Cares.', duration:'Demi-journée', level:'Débutant' },
          { title:'Voies classiques près du Cares', desc:'Escalade de niveau intermédiaire à côté du sentier légendaire des gorges.', duration:'Journée complète', level:'Niveau intermédiaire' },
          { title:'Naranjo de Bulnes (Picu Urriellu)', desc:'Le sommet mythique des Picos de Europa, pour grimpeurs expérimentés.', duration:'2 jours', level:'Avancé' }
        ] } },
      { id:'viaferrata',      title:'Via Ferrata',                  badge:'Tous niveaux',  description:'Grimpez des parois verticales équipées de câbles en acier, d\'échelons et de mains courantes. Le frisson de l\'escalade avec la sécurité d\'être toujours assuré. Aucune expérience préalable requise.', duration:'Demi-journée ou journée', difficulty:'Adapté à votre niveau', season:'Printemps–Automne',
        zones: { pirineos: [
          { title:'Via ferrata — parcours découverte', desc:'Parois équipées de câbles et d\'échelons, vue dégagée sur la vallée.', duration:'Demi-journée', level:'Débutant' },
          { title:'Via ferrata + escalade', desc:'Associez la via ferrata à une courte voie d\'escalade pour monter en difficulté.', duration:'Journée complète', level:'Niveau intermédiaire' },
          { title:'Via ferrata d\'Añisclo', desc:'Parcours vertigineux au-dessus du canyon d\'Añisclo, avec passerelles suspendues.', duration:'Journée complète', level:'Niveau intermédiaire' }
        ], picos: [
          { title:'Via ferrata de Caín', desc:'Parcours équipé à côté de la gorge du Cares, adapté aux débutants.', duration:'Demi-journée', level:'Débutant' },
          { title:'Via ferrata de Tornos', desc:'Tronçons équipés de câbles et de ponts suspendus au-dessus de la vallée.', duration:'Demi-journée', level:'Niveau intermédiaire' },
          { title:'Via ferrata de Camarmeña', desc:'Parcours avec vue directe sur le Naranjo de Bulnes.', duration:'Journée complète', level:'Niveau intermédiaire' }
        ] } },
      { id:'raquetas',        title:'Raquettes & Ski de Randonnée', badge:'Hiver',         description:'Le silence de la montagne enneigée. Itinéraires en raquettes ou ski de randonnée pour vivre l\'hiver pyrénéen dans toute sa splendeur.', duration:'1–5 jours', difficulty:'Faible–Élevé', season:'Décembre–Mars',
        zones: { pirineos: [
          { title:'Raquettes à neige', desc:'Balade tranquille en forêt enneigée, adaptée à toute la famille.', duration:'1 jour', level:'Facile' },
          { title:'Ski de randonnée', desc:'Montée en peaux de phoque et descente hors-piste dans les Pyrénées.', duration:'1 jour', level:'Niveau intermédiaire à avancé' },
          { title:'Raid ski de plusieurs jours', desc:'Itinéraire de plusieurs jours en refuge, traversant des vallées enneigées.', duration:'3–5 jours', level:'Avancé' }
        ], picos: [
          { title:'Raquettes jusqu\'aux lacs de Covadonga', desc:'Balade hivernale tranquille jusqu\'aux lacs enneigés, adaptée à toute la famille.', duration:'1 jour', level:'Facile' },
          { title:'Traversée enneigée jusqu\'à Fuente Dé', desc:'Montée jusqu\'au belvédère du téléphérique avec le massif central enneigé en toile de fond.', duration:'1 jour', level:'Niveau intermédiaire' },
          { title:'Raid de plusieurs jours à travers les trois massifs', desc:'Itinéraire d\'altitude en refuge, traversant les trois massifs des Picos.', duration:'3–4 jours', level:'Avancé' }
        ] } },
      { id:'barranquismo-guara', title:'Semaine Canyoning',        badge:'Sierra de Guara', description:'Une semaine complète dans la Sierra de Guara et les Pyrénées aragonaises. Descente du mythique canyon du Mascún, Añisclo, Gorgol et plus. Hébergement, guide et équipement inclus.', duration:'5–7 jours', difficulty:'Moyen–Élevé', season:'Juin–Septembre',
        options: [
          { title:'Canyon du Mascún', desc:'Le canyon le plus emblématique de Guara : rappels, vasques et toboggans dans un cadre spectaculaire.', duration:'1 jour (dans la semaine)', level:'Niveau intermédiaire' },
          { title:'Canyon d\'Añisclo', desc:'Gorge profonde au cœur d\'Ordesa, avec des vasques d\'eau cristalline.', duration:'1 jour (dans la semaine)', level:'Niveau intermédiaire à avancé' },
          { title:'Canyon du Gorgol', desc:'Descente technique avec rappels enchaînés, idéale pour groupes expérimentés.', duration:'1 jour (dans la semaine)', level:'Avancé' }
        ] },
      { id:'multiaventura',   title:'Semaine Multi-Aventure',       badge:'5 jours · 5 activités', description:'Cinq jours, cinq aventures. Un jour nous descendons un canyon avec rappels et bassins. Le lendemain nous grimpons une paroi rocheuse. Nous randonnons sur des sentiers d\'altitude, descendons une rivière en rafting et parcourons une via ferrata. Vous choisissez la combinaison — je m\'occupe de tout.', duration:'5 jours', difficulty:'Adaptable', season:'Printemps–Automne',
        options: [
          { title:'Journée canyoning', desc:'Rappels, sauts et vasques dans l\'un des canyons de Guara.', duration:'1 jour (sur 5)', level:'Niveau intermédiaire' },
          { title:'Journée escalade', desc:'Initiation ou perfectionnement sur des voies rocheuses naturelles.', duration:'1 jour (sur 5)', level:'Adaptable' },
          { title:'Journée randonnée', desc:'Itinéraire de randonnée dans les vallées ou sommets des Pyrénées.', duration:'1 jour (sur 5)', level:'Adaptable' },
          { title:'Journée rafting', desc:'Descente des rapides de la rivière Gállego en raft.', duration:'1 jour (sur 5)', level:'Débutant' },
          { title:'Journée via ferrata', desc:'Ascension sécurisée d\'une paroi équipée de câbles et d\'échelons.', duration:'1 jour (sur 5)', level:'Adaptable' }
        ] },
      { id:'grupos',          title:'Groupes & Entreprises',        badge:'Groupes',       description:'Team building, fêtes ou escapades entre amis. Expériences multi-aventure personnalisées pour des groupes jusqu\'à 12 personnes dans des cadres naturels uniques.', duration:'Sur mesure', difficulty:'Adaptable', season:'Toute l\'année',
        options: [
          { title:'Team building multiaventure', desc:'Activités d\'équipe conçues pour renforcer la cohésion du groupe.', duration:'Sur mesure', level:'Adaptable' },
          { title:'Enterrement de vie de garçon/jeune fille', desc:'Une journée d\'aventure et d\'adrénaline pour célébrer en grand.', duration:'Sur mesure', level:'Adaptable' },
          { title:'Escapade d\'entreprise', desc:'Une journée hors du bureau entre aventure et déconnexion.', duration:'Sur mesure', level:'Adaptable' }
        ] }
    ],
    testimonials: [
      { text:'La descente du Mascún était absolument incroyable. Rappels, bassins et toboggans naturels époustouflants. L\'équipe d\'ASTRAVIA connaît chaque recoin du canyon et rend tout sûr et amusant à la fois.', author:'Carlos M.', context:'Canyon du Mascún, Sierra de Guara' },
      { text:'Première fois en escalade et l\'équipe a rendu ça facile et excitant. En quelques heures j\'étais sur la paroi sans peur. Le cadre des Pyrénées est spectaculaire. Je reviendrai c\'est certain.', author:'Marta L.', context:'Escalade dans les Pyrénées aragonaises' },
      { text:'Nous avons fait le circuit des Picos de Europa avec ASTRAVIA. Trois jours inoubliables, bonne compagnie et vues à couper le souffle. Une équipe passionnée qui sait parfaitement ce qu\'elle fait.', author:'Javier S.', context:'Trekking Picos de Europa' },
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
    bio1: 'Nous sommes une équipe de guides certifiés avec plus de 10 ans d\'expérience dans l\'exploration de canyons, parois rocheuses et sentiers de montagne dans les Pyrénées, la Sierra de Guara et les Picos de Europa. Le canyoning, l\'escalade et la randonnée ne sont pas seulement notre travail — c\'est notre façon de comprendre la nature et de la partager avec ceux qui la découvrent pour la première fois.',
    bio2: 'Guides certifiés spécialisés en canyoning technique et sportif, escalade en rocher et randonnée en montagne. Nous avons guidé des centaines de descentes dans les canyons les plus spectaculaires de la Sierra de Guara — dont le Mascún, Añisclo et Gorgol — et avons parcouru les grands sentiers des Pyrénées et des Picos de Europa avec des groupes de tous niveaux.',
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

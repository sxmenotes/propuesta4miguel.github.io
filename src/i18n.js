const STORAGE_KEY = 'faldeos_lang';

const SUPPORTED_LANGS = new Set(['es', 'en', 'pt']);

const SPANISH_SNAPSHOT = {
  htmlLang: 'es-CL',
  title: 'Cabañas Boutique Faldeos La Lajuela · Aire de Valle · Cabañas & Vida de Campo',
  description: '',
  text: new Map(),
  html: new Map(),
  placeholder: new Map(),
  aria: new Map(),
  captions: new Map(),
};

let snapshotTaken = false;
let currentLang = 'es';

export const TRANSLATIONS = {
  en: {
    htmlLang: 'en',
    title: 'Cabañas Boutique Faldeos La Lajuela · Colchagua Valley · Cabins & Countryside Life',
    description:
      'Cabañas Boutique Faldeos La Lajuela. Book directly with no intermediaries with hot tubs, breakfasts, quartz beds, classic cars, and free-roaming wildlife.',
    text: {
      'skip-link': 'Skip to content',
      'nav.explore': 'Explore cabins',
      'nav.location': 'Location',
      'nav.wildlife': 'Wildlife',
      'nav.gallery': 'Gallery',
      'nav.services': 'Services',
      'nav.reviews': 'Reviews',
      'nav.whatsapp': 'WhatsApp',
      'nav.book': 'Book directly',
      'hero.pill': 'Direct booking with owners - La Lajuela',
      'hero.sub':
        'Spacious, fully equipped cabins for families and couples, featuring private terraces, wood-fired hot tubs, country breakfasts, and free-roaming farm animals.',
      'hero.ctaWa': 'Quote via WhatsApp',
      'hero.ctaCabins': 'Explore the cabins',
      'hero.arrival': 'Check-in date',
      'hero.nights': 'Nights',
      'hero.guests': 'Guests',
      'hero.checkAvail': 'Check availability',
      'hero.moreLink': 'Want a hot tub or a classic car tour? Go to full form →',
      'hero.scrollCue': 'Explore',
      'hero.night1': '1 night',
      'hero.night2': '2 nights',
      'hero.night3': '3 nights',
      'hero.night4': '4 nights',
      'hero.night5': '5 nights',
      'hero.night6': '6+ nights',
      'hero.guest1': '1 guest',
      'hero.guest2': '2 guests',
      'hero.guest3': '3 guests',
      'hero.guest4': '4 guests',
      'hero.guest5': '5 guests',
      'hero.guest6': '6+ guests',
      'cabins.kicker': '01 · Our Cabins',
      'cabins.title': 'Bright spaces ready for you to arrive and unwind',
      'cabins.c1.title': 'Naturally lit bedrooms',
      'cabins.c1.desc': 'Comfortable beds dressed in soft linens and large windows opening onto a natural setting.',
      'cabins.c2.title': 'Equipped kitchen & warm living room',
      'cabins.c2.desc': 'Dining area, refrigerator, full cookware, and air conditioning (cooling/heating).',
      'cabins.c3.title': 'Natural scenery & valley views',
      'cabins.c3.desc': 'Cabins nestled among trees, gentle hills, and fresh country air for peaceful sunsets.',
      'cabins.s1.k': 'Stay style',
      'cabins.s1.v': 'Private cabins for families and couples',
      'cabins.s2.k': 'Amenities',
      'cabins.s2.v': 'Private kitchen, Wi-Fi, BBQ pavilion (quincho) & parking',
      'cabins.s3.k': 'Schedule',
      'cabins.s3.v': 'Direct check-in and check-out coordination',
      'cabins.s4.k': 'Rates',
      'cabins.s4.v': 'Direct quote via WhatsApp, fast response',
      'hi.badge': 'Top-rated by our guests',
      'hi.title': 'Featured highlights of your stay',
      'hi.cta': 'Check availability →',
      'hi.1.t': 'Fabulous breakfast',
      'hi.1.s': 'American style',
      'hi.2.t': 'Free private parking',
      'hi.2.s': 'On-site parking',
      'hi.3.t': 'Free Wi-Fi',
      'hi.3.s': 'Available in all cabins',
      'hi.4.t': 'On-site wellness',
      'hi.4.s': 'Quartz beds and breakfasts (included); hydromassage hot tubs and classic car rides (additional cost)',
      'hi.5.t': 'Views',
      'hi.5.s': 'Balcony & garden views',
      'hi.6.t': 'Private kitchen',
      'hi.6.s': 'Kitchenette, coffee maker & more',
      'hi.7.t': 'Pet friendly',
      'hi.7.s': 'Your pets are welcome (please check pet policy)',
      'hi.8.t': 'Accessibility',
      'hi.8.s': 'One cabin available adapted for guests with reduced mobility',
      'hi.9.t': 'Experiences',
      'hi.9.s':
        'Guided visit to meet the farm animals plus self-guided trails and viewpoints (included). Classic car tours also available (additional cost).',
      'hi.10.t': 'Local tourism',
      'hi.10.s': 'We are 10 minutes from downtown Santa Cruz, surrounded by vineyards, museums, and local attractions',
      'hi.11.t': 'Security',
      'hi.11.s': 'Fully enclosed property, and cabins feature a backup electric generator',
      'loc.kicker': '02 · Location & Access',
      'loc.title': 'Countryside tranquility in La Lajuela',
      'loc.lead': 'Surrounded by gentle hills and fresh air, with easy road access for all vehicles.',
      'loc.caption': 'Cabañas Boutique Faldeos La Lajuela · La Lajuela Sector - Santa Cruz - Colchagua Valley - Chile',
      'loc.s1.k': 'Sector',
      'loc.s1.v': 'La Lajuela - Santa Cruz - Colchagua Valley - Chile',
      'loc.s2.k': 'Setting',
      'loc.s2.v': 'Rural valley and hills, Chile',
      'loc.s3.k': 'Access',
      'loc.s3.v': 'Easy access for any vehicle',
      'loc.s4.k': 'Directions',
      'loc.s4.v': 'Direct route via Google Maps',
      'loc.cta': 'Open location in Google Maps ↗',
      'why.kicker': '03 · Why Choose Us',
      'why.title': 'Privacy in your cabin and free-roaming animals in the garden',
      'why.b1.t': 'Independent cabins',
      'why.b1.d': 'Generous spacing between cabins for complete peace and privacy.',
      'why.b2.t': 'Direct owner hospitality',
      'why.b2.d': 'No third-party fees — everything arranged directly via WhatsApp.',
      'why.b3.t': 'On-site wellness',
      'why.b3.d': 'Quartz beds and breakfasts (included); hydromassage hot tubs and classic car rides (additional cost).',
      'why.wwa.t': 'Who we are',
      'why.wwa.d':
        'We are Issa and Miguel. After decades of entrepreneurship in Santiago, we decided to return to our roots and launch this new project in the Colchagua Valley. Lovers of nature, animals, walks, and lively conversation around a campfire.',
      'why.emblem': 'Country life, free-roaming wildlife & private rest',
      'gal.kicker': '04 · Photo Gallery',
      'gal.title': 'Cozy interiors and lively outdoor grounds',
      'gal.f.all': 'All (12)',
      'gal.f.int': 'Interiors (3)',
      'gal.f.ext': 'Exteriors (3)',
      'gal.f.vid': 'Videos (6)',
      'gal.g1.t': 'Cabin interiors',
      'gal.g1.s': 'Tap any photo to enlarge',
      'gal.c1': 'Bright master bedroom',
      'gal.c2': 'Living room, equipped kitchen & bathroom',
      'gal.c3': 'Warm wooden details',
      'gal.g2.t': 'Exteriors, terraces & wildlife',
      'gal.g2.s': 'Open meadows and nature',
      'gal.c4': 'Private sunlit terraces',
      'gal.c5': 'Pathways and gardens',
      'gal.c6': 'Free-roaming wildlife around the cabins',
      'gal.g3.t': 'Videos',
      'srv.kicker': '05 · Guest Experiences',
      'srv.title': 'Customize your getaway with unique experiences',
      'srv.1.t': 'Classic car tours',
      'srv.1.d': 'Scenic rides along the foothills and rural valley roads in restored classic collector cars.',
      'srv.2.t': 'Hydromassage hot tubs',
      'srv.2.d': 'Warm water in private wooden hot tubs surrounded by trees, ideal for sunset or stargazing.',
      'srv.more.t': 'Your stay includes',
      'srv.more.d': 'Ask about availability and schedules when booking your cabin.',
      'srv.3.t': 'Country breakfast',
      'srv.3.d': 'Hosted by the owners in a cozy country pavilion (quincho).',
      'srv.4.t': 'Quartz beds',
      'srv.4.d': 'Deep rest and relaxation sessions on therapeutic quartz inside the grounds.',
      'srv.addBtn': '+ Add to my inquiry',
      'rev.kicker': '06 · Guest Reviews',
      'rev.title': 'What our visitors highlight most',
      'rev.verified': '20 verified reviews',
      'rev.openBtn': 'View all reviews (20)',
      'rev.q1':
        '“We had a spectacular experience. The cabins were spotless, super clean, and cared for in every detail. The place is truly beautiful — ideal for resting and disconnecting.”',
      'rev.m1': 'Chile · 2 nights',
      'rev.q2':
        '“What we loved most was the peacefulness of the place, the facilities, the wildlife, and the owners’ warm hospitality. The country breakfast was delicious. 100% recommended.”',
      'rev.m2': 'Couple · 2 nights',
      'rev.q3':
        '“An incredible place — the animals and birds are wonderful, along with the hot tub, the cabins, and breakfast, but above all Miguel and Isa are extraordinary hosts.”',
      'rev.m3': 'Chile · 2 nights',
      'rev.moreBtn': 'Read all 20 full reviews →',
      'rev.modalKicker': 'Real guest opinions',
      'rev.modalTitle': 'All reviews (20) · Average 9.9 / 10',
      'rev.modalClose': '✕ Close',
      'book.badge': '07 · Direct Booking · Zero Fees',
      'book.sub':
        'Lock in your dates directly with the owners. Fill out the form and open WhatsApp with your request ready to confirm availability and direct rates.',
      'book.p1': 'Direct communication with the owners',
      'book.p2': 'Fast response via WhatsApp',
      'book.p3': 'Zero booking platform surcharges',
      'book.previewHead': 'Preview of your WhatsApp message:',
      'book.cardTitle': 'Check availability',
      'book.cardSub': 'We reply with available cabins and direct rates',
      'book.f.name': 'Full name *',
      'book.f.guests': 'Guests *',
      'book.f.arrival': 'Check-in *',
      'book.f.departure': 'Check-out *',
      'book.f.services': 'Additional services (optional)',
      'book.f.message': 'Additional message (optional)',
      'book.chip.cars': 'Vintage car tours',
      'book.chip.hottubs': 'Hot tubs',
      'book.btnWa': 'Send via WhatsApp',
      'book.btnEmail': 'Send via email',
      'foot.tagline':
        'Equipped cabins among green hills and free-roaming wildlife · La Lajuela Sector - Santa Cruz - Colchagua Valley - Chile.',
      'foot.nav.home': 'Home',
      'foot.nav.cabins': 'Cabins',
      'foot.nav.location': 'Location',
      'foot.nav.why': 'Why choose us',
      'foot.nav.gallery': 'Gallery',
      'foot.nav.services': 'Services',
      'foot.nav.reviews': 'Reviews',
      'foot.nav.contact': 'Contact',
      'foot.wa1': 'Primary WhatsApp (+56 9 8807 7451)',
      'foot.wa2': 'Secondary WhatsApp (+56 9 9193 8181)',
      'foot.email': 'Send email',
      'foot.legal': 'Cabañas Boutique Faldeos La Lajuela · Direct bookings without intermediaries',
      'lb.close': '✕ Close',
    },
    html: {
      'hero.title': 'Your cabin among green hills and <em>free-roaming wildlife</em>',
      'book.title': 'Book <em>your cabin</em>',
    },
    placeholder: {
      'book.ph.name': 'e.g. Emily Carter',
      'book.ph.message': 'Questions about cabins, schedules, or services...',
    },
    aria: {
      'nav.toggle': 'Open menu',
      'gal.vidOpen': 'Enlarge video',
    },
    captions: {
      'gal.cap1': 'Bright master bedroom|Interior view with wooden sliding door',
      'gal.cap2': 'Living & dining room|Equipped kitchen|Private bathroom',
      'gal.cap3': 'Daytime tree-lined paths|Lit pathway at dusk|Illuminated wooden walkways at night',
      'gal.cap4': 'Close encounters with deer|Birds and family wildlife|Alpacas and llamas in the meadow|Free-roaming peacocks',
      'srv.cap1':
        'Burgundy classic car in front of the cabins|Red convertible classic car on the grounds|Navy classic car with wood trim|Rear view of the red convertible classic|Vintage convertible ride through the park|Collector red classic ready for the tour',
      'srv.cap2': 'Private hot tub beside the cabin|Sunset hot tub with charcuterie board & glasses|Wood-fired hot tub among the trees',
    },
    js: {
      defaultMsg:
        'Hello Cabañas Boutique Faldeos La Lajuela, I would like to ask about cabin availability and direct rates for a stay.',
      emailSubjectInquiry: 'Availability inquiry · Cabañas Boutique Faldeos La Lajuela',
      emailSubjectBooking: 'Booking request · Cabañas Boutique Faldeos La Lajuela',
      serviceAdded: '✓ Added to your inquiry',
      serviceAdd: '+ Add to my inquiry',
      serviceNames: {
        'Tours en autos antiguos': 'Vintage car tours',
        'Tinas calientes': 'Hot tubs',
      },
      msgIntro: 'Hello Cabañas Boutique Faldeos La Lajuela, I would like to check availability to book a cabin:',
      msgName: 'Name',
      msgGuests: 'Number of guests',
      msgArrival: 'Check-in date',
      msgDeparture: 'Check-out date',
      msgStay: 'Estimated stay',
      msgServices: 'Additional services of interest',
      msgExtra: 'Additional note',
      msgPending: '[To be completed]',
      msgOutro: 'I look forward to your availability and direct rates. Thank you!',
      nightSingular: 'night',
      nightPlural: 'nights',
      staySummary: ({ nights, unit, from, to }) => `Estimated stay: ${nights} ${unit} · From ${from} to ${to}`,
      stayLine: ({ from, to, nights, unit }) => `From ${from} to ${to} (${nights} ${unit})`,
      heroMissingDate: 'Select an estimated check-in date to continue.',
      heroRedirect: 'Redirecting to WhatsApp...',
      heroFallback: 'Open WhatsApp manually',
      errName: 'Please enter your full name.',
      errGuests: 'Please enter a valid number of guests (minimum 1).',
      errArrival: 'Please select an estimated check-in date.',
      errDeparture: 'Please select an estimated check-out date.',
      errDepartureOrder: 'Check-out date must be after the check-in date.',
      errForm: 'Please review the highlighted fields before sending.',
      statusWa: 'Ready! Opening WhatsApp...',
      statusWaFallback: 'Open WhatsApp directly',
      statusEmail: 'Ready! Opening your email app to send the request.',
      quickIntro: 'Hello Cabañas Boutique Faldeos La Lajuela, quick availability inquiry:',
      quickArrival: 'Check-in date',
      quickStay: 'Stay',
      quickDeparture: 'est. check-out',
      quickGuests: 'Number of guests',
      quickOutro: 'Do you have availability and direct rates for those dates?',
    },
  },
  pt: {
    htmlLang: 'pt-BR',
    title: 'Cabañas Boutique Faldeos La Lajuela · Vale de Colchagua · Cabanas & Vida no Campo',
    description:
      'Cabañas Boutique Faldeos La Lajuela. Reserva direta sem intermediários com tinas quentes, cafés da manhã, camas de quartzo, carros antigos e fauna livre.',
    text: {
      'skip-link': 'Ir para o conteúdo',
      'nav.explore': 'Explorar cabanas',
      'nav.location': 'Localização',
      'nav.wildlife': 'Fauna',
      'nav.gallery': 'Galeria',
      'nav.services': 'Serviços',
      'nav.reviews': 'Avaliações',
      'nav.whatsapp': 'WhatsApp',
      'nav.book': 'Reservar direto',
      'hero.pill': 'Reserva direta com os donos - La Lajuela',
      'hero.sub':
        'Cabanas amplas e 100% equipadas para famílias e casais, com varandas privativas, tinas quentes, cafés da manhã coloniais e animais soltos na natureza.',
      'hero.ctaWa': 'Cotar pelo WhatsApp',
      'hero.ctaCabins': 'Conhecer as cabanas',
      'hero.arrival': 'Data de chegada',
      'hero.nights': 'Noites',
      'hero.guests': 'Pessoas',
      'hero.checkAvail': 'Consultar disponibilidade',
      'hero.moreLink': 'Deseja tina quente ou passeio em carro clássico? Ir ao formulário completo →',
      'hero.scrollCue': 'Explorar',
      'hero.night1': '1 noite',
      'hero.night2': '2 noites',
      'hero.night3': '3 noites',
      'hero.night4': '4 noites',
      'hero.night5': '5 noites',
      'hero.night6': '6+ noites',
      'hero.guest1': '1 pessoa',
      'hero.guest2': '2 pessoas',
      'hero.guest3': '3 pessoas',
      'hero.guest4': '4 pessoas',
      'hero.guest5': '5 pessoas',
      'hero.guest6': '6+ pessoas',
      'cabins.kicker': '01 · Nossas Cabanas',
      'cabins.title': 'Espaços iluminados prontos para chegar e descansar',
      'cabins.c1.title': 'Quartos com luz natural',
      'cabins.c1.desc': 'Camas confortáveis com enxoval macio e amplas janelas voltadas para um ambiente natural.',
      'cabins.c2.title': 'Cozinha equipada e sala acolhedora',
      'cabins.c2.desc': 'Sala de jantar, geladeira, utensílios completos e ar-condicionado (frio/quente).',
      'cabins.c3.title': 'Paisagem natural e vista para o vale',
      'cabins.c3.desc': 'Cabanas cercadas por árvores, colinas suaves e ar puro para aproveitar cada pôr do sol em paz.',
      'cabins.s1.k': 'Modalidade',
      'cabins.s1.v': 'Cabanas privativas para famílias e casais',
      'cabins.s2.k': 'Comodidades',
      'cabins.s2.v': 'Cozinha privativa, Wi-Fi, quiosque com churrasqueira e estacionamento',
      'cabins.s3.k': 'Horários',
      'cabins.s3.v': 'Coordenação direta de check-in e check-out',
      'cabins.s4.k': 'Valores',
      'cabins.s4.v': 'Cotação direta pelo WhatsApp, resposta rápida',
      'hi.badge': 'Mais elogiado pelos nossos hóspedes',
      'hi.title': 'Destaques da sua estadia',
      'hi.cta': 'Consultar disponibilidade →',
      'hi.1.t': 'Café da manhã fabuloso',
      'hi.1.s': 'Estilo americano',
      'hi.2.t': 'Estacionamento privativo grátis',
      'hi.2.s': 'Estacionamento no local',
      'hi.3.t': 'Wi-Fi gratuito',
      'hi.3.s': 'Conexão nas cabanas',
      'hi.4.t': 'Bem-estar na propriedade',
      'hi.4.s': 'Camas de quartzo e cafés da manhã (incluídos); tinas quentes com hidromassagem e passeios em carros clássicos (custo adicional)',
      'hi.5.t': 'Vistas',
      'hi.5.s': 'Varanda e vista para o jardim',
      'hi.6.t': 'Cozinha privativa',
      'hi.6.s': 'Área de cozinha, cafeteira e mais',
      'hi.7.t': 'Aceita pets',
      'hi.7.s': 'Seus pets são bem-vindos (consultar regulamento)',
      'hi.8.t': 'Acessibilidade',
      'hi.8.s': 'Uma cabana disponível adaptada para pessoas com mobilidade reduzida',
      'hi.9.t': 'Experiências',
      'hi.9.s':
        'Visita guiada para conhecer os animais da propriedade e trilhas e mirantes autoguiados (incluídos). Também oferecemos passeios em carros clássicos (custo adicional).',
      'hi.10.t': 'Turismo na região',
      'hi.10.s': 'Estamos a 10 minutos do centro de Santa Cruz, cercados por vinícolas, museus e outros atrativos',
      'hi.11.t': 'Segurança',
      'hi.11.s': 'Propriedade totalmente cercada e cabanas com gerador elétrico de emergência',
      'loc.kicker': '02 · Localização e Acesso',
      'loc.title': 'Tranquilidade rural em La Lajuela',
      'loc.lead': 'Cercado por colinas suaves e ar puro, com acesso fácil para todos os tipos de veículos.',
      'loc.caption': 'Cabañas Boutique Faldeos La Lajuela · Setor La Lajuela - Santa Cruz - Vale de Colchagua - Chile',
      'loc.s1.k': 'Setor',
      'loc.s1.v': 'La Lajuela - Santa Cruz - Vale de Colchagua - Chile',
      'loc.s2.k': 'Entorno',
      'loc.s2.v': 'Vale e colinas rurais, Chile',
      'loc.s3.k': 'Acesso',
      'loc.s3.v': 'Acesso fácil para qualquer veículo',
      'loc.s4.k': 'Como chegar',
      'loc.s4.v': 'Rota direta pelo Google Maps',
      'loc.cta': 'Abrir localização no Google Maps ↗',
      'why.kicker': '03 · Por Que Nos Escolher',
      'why.title': 'Privacidade na sua cabana e animais livres pelo jardim',
      'why.b1.t': 'Cabanas independentes',
      'why.b1.d': 'Amplo espaçamento entre as unidades para sua tranquilidade.',
      'why.b2.t': 'Atendimento direto dos donos',
      'why.b2.d': 'Sem taxas de plataformas — tudo combinado diretamente pelo WhatsApp.',
      'why.b3.t': 'Bem-estar na propriedade',
      'why.b3.d': 'Camas de quartzo e cafés da manhã (incluídos); tinas quentes com hidromassagem e passeios em carros clássicos (custo adicional).',
      'why.wwa.t': 'Quem somos',
      'why.wwa.d':
        'Somos Issa e Miguel. Após décadas empreendendo em Santiago, decidimos voltar às nossas origens e iniciar este novo projeto no Vale de Colchagua. Amantes da natureza, dos animais, das caminhadas e de uma boa conversa ao redor de uma fogueira.',
      'why.emblem': 'Vida no campo, fauna livre e descanso privativo',
      'gal.kicker': '04 · Galeria de Fotos',
      'gal.title': 'Interiores acolhedores e áreas externas cheias de vida',
      'gal.f.all': 'Todas (12)',
      'gal.f.int': 'Interiores (3)',
      'gal.f.ext': 'Exteriores (3)',
      'gal.f.vid': 'Vídeos (6)',
      'gal.g1.t': 'Interiores das cabanas',
      'gal.g1.s': 'Toque em qualquer foto para ampliar',
      'gal.c1': 'Quarto principal iluminado',
      'gal.c2': 'Sala, cozinha equipada e banheiro',
      'gal.c3': 'Detalhes acolhedores em madeira',
      'gal.g2.t': 'Exteriores, varandas e fauna',
      'gal.g2.s': 'Campos abertos e natureza',
      'gal.c4': 'Varandas privativas ensolaradas',
      'gal.c5': 'Trilhas e jardins',
      'gal.c6': 'Fauna livre ao redor das cabanas',
      'gal.g3.t': 'Vídeos',
      'srv.kicker': '05 · Experiências para Hóspedes',
      'srv.title': 'Personalize sua viagem com serviços exclusivos',
      'srv.1.t': 'Passeios em carros clássicos',
      'srv.1.d': 'Roteiros pelas encostas e estradas rurais do vale em carros clássicos de coleção restaurados.',
      'srv.2.t': 'Tinas quentes com hidromassagem',
      'srv.2.d': 'Água aquecida em tinas privativas de madeira cercadas por árvores para aproveitar ao entardecer ou sob as estrelas.',
      'srv.more.t': 'Sua estadia inclui',
      'srv.more.d': 'Consulte disponibilidade e horários no momento da reserva.',
      'srv.3.t': 'Café da manhã campestre',
      'srv.3.d': 'Servido pelos próprios anfitriões em um acolhedor quincho.',
      'srv.4.t': 'Camas de quartzo',
      'srv.4.d': 'Sessões de descanso e relaxamento profundo sobre quartzo dentro da propriedade.',
      'srv.addBtn': '+ Incluir na minha consulta',
      'rev.kicker': '06 · Avaliações de Hóspedes',
      'rev.title': 'O que mais destacam quem nos visita',
      'rev.verified': '20 avaliações verificadas',
      'rev.openBtn': 'Ver todas as avaliações (20)',
      'rev.q1':
        '“Tivemos uma experiência espetacular. As cabanas estavam impecáveis, super limpas e cuidadas em cada detalhe. O lugar é realmente lindo, ideal para descansar e se desconectar.”',
      'rev.m1': 'Chile · 2 noites',
      'rev.q2':
        '“O que mais gostamos foi a tranquilidade do lugar, as instalações, a fauna e a atenção dos proprietários. O café da manhã colonial estava delicioso. 100% recomendado.”',
      'rev.m2': 'Casal · 2 noites',
      'rev.q3':
        '“Um lugar incrível, os animais e aves são maravilhosos, o hot tub, as cabanas, o café da manhã, mas acima de tudo Miguel e Isa são anfitriões excelentes.”',
      'rev.m3': 'Chile · 2 noites',
      'rev.moreBtn': 'Ler todas as 20 avaliações completas →',
      'rev.modalKicker': 'Opiniões reais de hóspedes',
      'rev.modalTitle': 'Todas as avaliações (20) · Média 9.9 / 10',
      'rev.modalClose': '✕ Fechar',
      'book.badge': '07 · Reserva Direta · Sem Taxas',
      'book.sub':
        'Garanta suas datas diretamente com os donos. Preencha o formulário e abra o WhatsApp com sua solicitação pronta para confirmar disponibilidade e tarifa.',
      'book.p1': 'Contato direto com os proprietários',
      'book.p2': 'Resposta rápida pelo WhatsApp',
      'book.p3': 'Sem taxas extras de plataformas',
      'book.previewHead': 'Prévia da sua mensagem no WhatsApp:',
      'book.cardTitle': 'Consulte disponibilidade',
      'book.cardSub': 'Respondemos com opções e valores diretos',
      'book.f.name': 'Nome completo *',
      'book.f.guests': 'Pessoas *',
      'book.f.arrival': 'Chegada *',
      'book.f.departure': 'Saída *',
      'book.f.services': 'Serviços adicionais (opcional)',
      'book.f.message': 'Mensagem adicional (opcional)',
      'book.chip.cars': 'Passeios em carros antigos',
      'book.chip.hottubs': 'Tinas quentes',
      'book.btnWa': 'Enviar pelo WhatsApp',
      'book.btnEmail': 'Enviar por e-mail',
      'foot.tagline':
        'Cabanas equipadas entre colinas verdes e fauna em liberdade · Setor La Lajuela - Santa Cruz - Vale de Colchagua - Chile.',
      'foot.nav.home': 'Início',
      'foot.nav.cabins': 'Cabanas',
      'foot.nav.location': 'Localização',
      'foot.nav.why': 'Por que escolher',
      'foot.nav.gallery': 'Galeria',
      'foot.nav.services': 'Serviços',
      'foot.nav.reviews': 'Avaliações',
      'foot.nav.contact': 'Contato',
      'foot.wa1': 'WhatsApp Principal (+56 9 8807 7451)',
      'foot.wa2': 'WhatsApp Secundário (+56 9 9193 8181)',
      'foot.email': 'Enviar e-mail',
      'foot.legal': 'Cabañas Boutique Faldeos La Lajuela · Reservas diretas sem intermediários',
      'lb.close': '✕ Fechar',
    },
    html: {
      'hero.title': 'Sua cabana entre colinas verdes e <em>fauna em liberdade</em>',
      'book.title': 'Reserve <em>sua cabana</em>',
    },
    placeholder: {
      'book.ph.name': 'Ex.: Lucas Silva',
      'book.ph.message': 'Dúvidas sobre cabanas, horários ou serviços...',
    },
    aria: {
      'nav.toggle': 'Abrir menu',
      'gal.vidOpen': 'Ampliar vídeo',
    },
    captions: {
      'gal.cap1': 'Quarto principal iluminado|Vista interna com porta de correr em madeira',
      'gal.cap2': 'Sala e sala de jantar|Cozinha equipada|Banheiro privativo',
      'gal.cap3': 'Trilhas arborizadas de dia|Caminho iluminado ao entardecer|Passarelas iluminadas à noite',
      'gal.cap4': 'Encontros próximos com cervos|Aves e fauna em família|Alpacas e lhamas no campo|Pavões em liberdade',
      'srv.cap1':
        'Carro clássico bordô em frente às cabanas|Carro clássico vermelho conversível na propriedade|Carro clássico azul-marinho com detalhes em madeira|Vista traseira do clássico vermelho conversível|Passeio de carro clássico conversível pelo parque|Clássico vermelho de coleção pronto para o passeio',
      'srv.cap2': 'Tina quente privativa ao lado da cabana|Pôr do sol na tina quente com tábua e taças|Tina quente aquecida a lenha entre árvores',
    },
    js: {
      defaultMsg:
        'Olá Cabañas Boutique Faldeos La Lajuela, gostaria de consultar disponibilidade e tarifas diretas das cabanas para uma estadia.',
      emailSubjectInquiry: 'Consulta de disponibilidade · Cabañas Boutique Faldeos La Lajuela',
      emailSubjectBooking: 'Solicitação de reserva · Cabañas Boutique Faldeos La Lajuela',
      serviceAdded: '✓ Incluído na sua consulta',
      serviceAdd: '+ Incluir na minha consulta',
      serviceNames: {
        'Tours en autos antiguos': 'Passeios em carros antigos',
        'Tinas calientes': 'Tinas quentes',
      },
      msgIntro: 'Olá Cabañas Boutique Faldeos La Lajuela, gostaria de consultar disponibilidade para reservar uma cabana:',
      msgName: 'Nome',
      msgGuests: 'Quantidade de pessoas',
      msgArrival: 'Data de chegada',
      msgDeparture: 'Data de saída',
      msgStay: 'Estadia estimada',
      msgServices: 'Serviços adicionais de interesse',
      msgExtra: 'Mensagem adicional',
      msgPending: '[A preencher]',
      msgOutro: 'Aguardo retorno com disponibilidade e tarifas diretas. Muito obrigado(a)!',
      nightSingular: 'noite',
      nightPlural: 'noites',
      staySummary: ({ nights, unit, from, to }) => `Estadia estimada: ${nights} ${unit} · De ${from} a ${to}`,
      stayLine: ({ from, to, nights, unit }) => `De ${from} a ${to} (${nights} ${unit})`,
      heroMissingDate: 'Selecione uma data estimada de chegada para continuar.',
      heroRedirect: 'Redirecionando para o WhatsApp...',
      heroFallback: 'Abrir WhatsApp manualmente',
      errName: 'Informe seu nome completo.',
      errGuests: 'Informe uma quantidade válida de hóspedes (mínimo 1).',
      errArrival: 'Selecione a data estimada de chegada.',
      errDeparture: 'Selecione a data estimada de saída.',
      errDepartureOrder: 'A data de saída deve ser posterior à data de chegada.',
      errForm: 'Revise os campos destacados antes de enviar.',
      statusWa: 'Pronto! Abrindo o WhatsApp...',
      statusWaFallback: 'Abrir WhatsApp diretamente',
      statusEmail: 'Pronto! Abrindo seu aplicativo de e-mail para enviar a solicitação.',
      quickIntro: 'Olá Cabañas Boutique Faldeos La Lajuela, consulta rápida de disponibilidade:',
      quickArrival: 'Data de chegada',
      quickStay: 'Estadia',
      quickDeparture: 'saída estimada',
      quickGuests: 'Quantidade de pessoas',
      quickOutro: 'Vocês têm disponibilidade e tarifa direta para essas datas?',
    },
  },
};

const ES_JS_STRINGS = {
  defaultMsg:
    'Hola Cabañas Boutique Faldeos La Lajuela, quisiera consultar disponibilidad y tarifas de las cabañas para una estadía.',
  emailSubjectInquiry: 'Consulta de disponibilidad · Cabañas Boutique Faldeos La Lajuela',
  emailSubjectBooking: 'Solicitud de reserva · Cabañas Boutique Faldeos La Lajuela',
  serviceAdded: '✓ Sumado a tu consulta',
  serviceAdd: '+ Sumar a mi consulta',
  serviceNames: {
    'Tours en autos antiguos': 'Tours en autos antiguos',
    'Tinas calientes': 'Tinas calientes',
  },
  msgIntro: 'Hola Cabañas Boutique Faldeos La Lajuela, quiero consultar disponibilidad para reservar una cabaña:',
  msgName: 'Nombre',
  msgGuests: 'Cantidad de personas',
  msgArrival: 'Fecha de llegada',
  msgDeparture: 'Fecha de salida',
  msgStay: 'Estadía estimada',
  msgServices: 'Servicios adicionales de interés',
  msgExtra: 'Consulta adicional',
  msgPending: '[Por completar]',
  msgOutro: 'Quedo atento(a) a la disponibilidad y tarifas directas. ¡Muchas gracias!',
  nightSingular: 'noche',
  nightPlural: 'noches',
  staySummary: ({ nights, unit, from, to }) => `Estadía estimada: ${nights} ${unit} · Del ${from} al ${to}`,
  stayLine: ({ from, to, nights, unit }) => `Del ${from} al ${to} (${nights} ${unit})`,
  heroMissingDate: 'Selecciona una fecha estimada de llegada para continuar.',
  heroRedirect: 'Redirigiendo a WhatsApp...',
  heroFallback: 'Abrir WhatsApp manualmente',
  errName: 'Ingresa tu nombre completo.',
  errGuests: 'Ingresa una cantidad válida de huéspedes (mínimo 1).',
  errArrival: 'Selecciona la fecha estimada de llegada.',
  errDeparture: 'Selecciona la fecha estimada de salida.',
  errDepartureOrder: 'La fecha de salida debe ser posterior a la fecha de llegada.',
  errForm: 'Por favor revisa los campos destacados antes de enviar.',
  statusWa: '¡Listo! Abriendo WhatsApp...',
  statusWaFallback: 'Abrir WhatsApp directo',
  statusEmail: '¡Listo! Abriendo tu aplicación de correo para enviar la solicitud.',
  quickIntro: 'Hola Cabañas Boutique Faldeos La Lajuela, consulta rápida de disponibilidad:',
  quickArrival: 'Fecha de llegada',
  quickStay: 'Estadía',
  quickDeparture: 'salida estimada',
  quickGuests: 'Cantidad de personas',
  quickOutro: '¿Tienen disponibilidad y tarifa directa para esas fechas?',
};

function takeSpanishSnapshot() {
  if (snapshotTaken) return;
  snapshotTaken = true;
  const descEl = document.querySelector('meta[name="description"]');
  SPANISH_SNAPSHOT.description = descEl ? descEl.getAttribute('content') || '' : '';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) SPANISH_SNAPSHOT.text.set(key, el.textContent);
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (key) SPANISH_SNAPSHOT.html.set(key, el.innerHTML);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) SPANISH_SNAPSHOT.placeholder.set(key, el.getAttribute('placeholder') || '');
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (key) SPANISH_SNAPSHOT.aria.set(key, el.getAttribute('aria-label') || '');
  });
  document.querySelectorAll('[data-i18n-captions]').forEach((el) => {
    const key = el.getAttribute('data-i18n-captions');
    if (key) SPANISH_SNAPSHOT.captions.set(key, el.getAttribute('data-lightbox-captions') || '');
  });
}

export function getCurrentLang() {
  return currentLang;
}

export function getLangStrings(lang = currentLang) {
  if (lang === 'es' || !TRANSLATIONS[lang]) return ES_JS_STRINGS;
  return TRANSLATIONS[lang].js;
}

export function translateServiceName(serviceKey, lang = currentLang) {
  const dict = getLangStrings(lang).serviceNames;
  return (dict && dict[serviceKey]) || serviceKey;
}

export function applyLanguage(lang) {
  takeSpanishSnapshot();
  const targetLang = SUPPORTED_LANGS.has(lang) ? lang : 'es';
  currentLang = targetLang;

  try {
    localStorage.setItem(STORAGE_KEY, targetLang);
  } catch {
    // Ignore storage quota or privacy mode errors
  }

  const pack = targetLang === 'es' ? null : TRANSLATIONS[targetLang];

  document.documentElement.lang = pack ? pack.htmlLang : SPANISH_SNAPSHOT.htmlLang;
  document.title = pack ? pack.title : SPANISH_SNAPSHOT.title;
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) {
    descEl.setAttribute('content', pack ? pack.description : SPANISH_SNAPSHOT.description);
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = pack ? pack.text[key] : SPANISH_SNAPSHOT.text.get(key);
    if (typeof val === 'string') el.textContent = val;
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    const val = pack ? pack.html[key] : SPANISH_SNAPSHOT.html.get(key);
    if (typeof val === 'string') el.innerHTML = val;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = pack ? pack.placeholder[key] : SPANISH_SNAPSHOT.placeholder.get(key);
    if (typeof val === 'string') el.setAttribute('placeholder', val);
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    const val = pack ? pack.aria[key] : SPANISH_SNAPSHOT.aria.get(key);
    if (typeof val === 'string') el.setAttribute('aria-label', val);
  });

  document.querySelectorAll('[data-i18n-captions]').forEach((el) => {
    const key = el.getAttribute('data-i18n-captions');
    const val = pack ? pack.captions[key] : SPANISH_SNAPSHOT.captions.get(key);
    if (typeof val === 'string') el.setAttribute('data-lightbox-captions', val);
  });

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    const active = btn.getAttribute('data-lang-btn') === targetLang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  window.dispatchEvent(new CustomEvent('faldeos:langchange', { detail: { lang: targetLang } }));
}

export function initLanguageSwitcher() {
  takeSpanishSnapshot();
  let initial = 'es';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED_LANGS.has(saved)) initial = saved;
  } catch {
    // Ignore storage access errors
  }

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang-btn');
      if (lang && SUPPORTED_LANGS.has(lang) && lang !== currentLang) {
        try {
          localStorage.setItem(STORAGE_KEY, lang);
        } catch {
          // Ignore storage access errors
        }
        window.location.reload();
      }
    });
  });

  if (initial !== 'es') {
    applyLanguage(initial);
  }
}

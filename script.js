const menuToggle = document.getElementById('menu-toggle');
const siteNav = document.getElementById('site-nav');
const tabs = document.querySelectorAll('.tab');
const year = document.getElementById('year');
const emailTriggers = document.querySelectorAll('.email-trigger');
const langButtons = document.querySelectorAll('.lang-btn');

const copy = {
  en: {
    pageTitle: 'Beaumont & Voss',
    masiaPageTitle: 'Masia El Villar | Historic Estate in Catalonia | Beaumont & Voss',
    masiaMetaDescription: 'An editorial introduction to Masia El Villar, a historic Catalan estate between Sant Feliu de Codines and Bigues i Riells.',
    languageLabel: 'Language selector',
    menuToggleLabel: 'Toggle menu',
    navAbout: 'About',
    navPortfolio: 'Portfolio',
    navServices: 'Services',
    navContact: 'Contact',
    cinemaKicker: 'BOUTIQUE REAL ESTATE ADVISORY',
    cinemaTitle: 'Exceptional Properties. Timeless Elegance.',
    cinemaIntro: 'Discover curated residences and private opportunities across Spain and Europe, presented with discretion, market intelligence, and personal guidance.',
    explorePortfolio: 'Explore Our Portfolio',
    requestConsultation: 'Request a Consultation',
    signalAccessLabel: 'Private access',
    signalAccessValue: 'Select off-market introductions',
    signalCrossBorderLabel: 'Cross-border support',
    signalCrossBorderValue: 'Spain and Portugal transaction guidance',
    signalClientLabel: 'Client profile',
    signalClientValue: 'Buyers, sellers, and family office advisors',
    heroEyebrow: 'BOUTIQUE REAL ESTATE ADVISORY',
    heroTitle: 'Your Private Search, Designed Around You.',
    heroLead: 'Beaumont & Voss delivers curated real estate guidance for buyers, sellers, and investors seeking distinctive residences across Spain and Europe. Our approach is discreet, personal, and shaped around trusted introductions, local insight, and well-judged opportunities.',
    metricCuratedLabel: 'Curated selection',
    metricCuratedValue: 'Hand-picked homes, second residences, and selective off-market possibilities',
    metricDiscreetLabel: 'Discreet service',
    metricDiscreetValue: 'Private, expert guidance from first brief to final negotiation',
    metricLanguagesLabel: 'English · German · Spanish · Dutch',
    metricLanguagesValue: 'Multilingual advice that keeps international conversations natural and clear',
    tabBuy: 'Buy',
    tabSell: 'Sell',
    tabInvest: 'Invest',
    panelTitle: 'Tell us your brief',
    labelRegion: 'Preferred region',
    optAllRegions: 'All regions',
    optSpain: 'Spain',
    optPortugal: 'Portugal',
    labelStyle: 'Property style',
    optAllStyles: 'All styles',
    optCityApartment: 'City apartment',
    optTownhouse: 'Townhouse',
    optVilla: 'Villa',
    optCountryEstate: 'Country estate',
    optSecondHome: 'Second home',
    labelBudget: 'Guide budget',
    optAllBudgets: 'All budgets',
    searchEstates: 'Search matching estates',
    panelNote: 'We advise clients in English, German, Spanish, and Dutch.',
    advisoryEyebrow: 'THE BEAUMONT & VOSS DIFFERENCE',
    advisoryTitle: 'Luxury Meets Expertise',
    advisoryIntro: 'We combine market knowledge, trusted local relationships, and a refined personal approach to help discerning clients move towards the right property with more confidence and less noise.',
    infoCuratedTitle: 'Curated Selection',
    infoCuratedBody: 'Only carefully chosen properties and introductions that genuinely fit the brief, the lifestyle, and the ambition.',
    infoDiscreetTitle: 'Discreet Service',
    infoDiscreetBody: 'Privacy, professionalism, and personal attention at every step, from early search through to negotiation.',
    infoExpertTitle: 'Expert Guidance',
    infoExpertBody: 'Deep market understanding, strong local contacts, and multilingual support in English, German, Spanish, and Dutch.',
    showcaseEyebrow: 'FEATURED PROPERTIES',
    showcaseTitle: 'Our Portfolio',
    showcasePill: 'Selected Properties',
    showcaseIntro: 'Selected properties and opportunities across Spain and Europe for lifestyle-led and investment-minded buyers.',
    masiaTag: 'Historic Estate | Sant Feliu de Codines | Catalonia, Spain',
    masiaName: 'MASIA EL VILLAR',
    masiaImageAlt: 'Masia El Villar, a historic estate in the Catalan countryside',
    masiaHeadline: 'A Remarkable Historic Estate in the Catalan Countryside',
    masiaPrice: '€1.85M',
    masiaDescription1: 'Set amidst the rolling countryside of Catalonia, within the province of Barcelona, Masia El Villar is a distinctive historic estate where traditional architecture, rural heritage and an exceptional natural setting come together.',
    masiaDescription2: 'The property extends across approximately 33 hectares of land and comprises a main residence, a masovería and several additional buildings. Together, these elements form an extensive estate with a distinctive architectural character and a strong connection to the surrounding landscape.',
    masiaDescription3: 'Beyond the principal grounds, a further approximately 33 hectares of adjoining land may also be available for purchase by separate negotiation. An optional chapel offers another possibility, adding a further dimension to the estate’s historic character. Both opportunities are subject to separate commercial arrangements and confirmation.',
    masiaDescription4: 'With its generous grounds, collection of buildings and distinctive sense of place, Masia El Villar offers an opportunity to acquire a substantial historic property in the Catalan countryside, within reach of Barcelona.',
    masiaFeaturesTitle: 'Property specifications',
    masiaFeature1: 'Built area: 1,772 m² (agency-listed)',
    masiaFeature2: 'Land area: 332,468 m²',
    masiaFeature3: 'Bedrooms: 7',
    masiaFeature4: 'Bathrooms: 4',
    masiaFeatureGarage: 'Garage',
    masiaFeaturePool: 'Swimming pool',
    masiaFeature6: 'Buildings: main residence, masovería and additional warehouse or auxiliary building',
    masiaFeature7: 'Other features: terrace and independent kitchen',
    masiaFeature8: 'Installations: diesel heating and hot water; water supply',
    masiaFeature9: 'Condition: move-in ready, according to the agency listing',
    masiaPossibilities: 'Additional land may be available by separate negotiation. The optional chapel may also be considered separately, subject to confirmation of its commercial conditions.',
    masiaAttribution: 'International property introduction by Beaumont & Voss',
    masiaDiscover: 'Discover the Property',
    masiaHeroAlt: 'Masia El Villar and its historic grounds in Catalonia',
    masiaHeroKicker: 'A HISTORIC ESTATE IN CATALONIA',
    masiaPageName: 'MASIA EL VILLAR',
    masiaHeroSubtitle: 'An enduring expression of Catalan rural architecture',
    masiaLocation: 'Sant Feliu de Codines, Catalonia, Spain',
    masiaScroll: 'Discover the estate',
    estateEyebrow: '01 / THE ESTATE',
    masiaEstateTitle: 'A landscape shaped by time',
    estateParagraph1: 'Located between Sant Feliu de Codines and Bigues i Riells in Barcelona province, the estate looks towards the Cingles de Bertí and across the wider Vallès Oriental. The surrounding countryside remains central to its character. Agency information places Barcelona approximately 35 km away.',
    estateParagraph2: 'Gardens, cultivated land and woodland shape a sequence of settings around the buildings, from the more managed grounds near the house to the rural landscape beyond.',
    estateParagraph3: 'Information supplied by Espai Hàbitat also refers to a traditional water mine (mina de agua).',
    landscapeAlt: 'View from the estate towards the Cingles de Bertí',
    landscapeCaption: 'The surrounding landscape, seen from the estate',
    landMeasureLabel: 'THE PRINCIPAL ESTATE',
    landHectareValue: '33.25',
    hectares: 'hectares',
    landMeasureNote: '332,468 m² of land',
    architectureEyebrow: '02 / ARCHITECTURE & HERITAGE',
    architectureTitle: 'A masia with a distinct architectural identity',
    architectureIntro: 'According to information supplied by Espai Hàbitat, the estate has medieval origins and a defensive tower that gives the masia a distinct presence in the landscape. Stonework, timber beams, arches and carefully made details speak to the building’s rural architectural character.',
    architectureMainAlt: 'Stone entrance and courtyard at Masia El Villar',
    architectureMainCaption: 'A quiet threshold between house and courtyard',
    windowDetailAlt: 'Carved stonework around a traditional window',
    windowDetailCaption: 'A carved window detail',
    bodegaEyebrow: '04 / THE BODEGA',
    bodegaTitle: 'The Bodega',
    bodegaIntro: 'Within the bodega, historic wine and olive presses stand as reminders of the estate’s agricultural heritage and its long-standing relationship with the surrounding land. These traditional pieces of equipment, together with the original stonework and rustic character of the space, offer a glimpse into the activities that once formed part of everyday life at the estate. Preserved within the building, they add another layer to the history and identity of Masia El Villar.',
    residencesEyebrow: '03 / THE RESIDENCES',
    residencesTitle: 'Two houses, one historic estate',
    residencesIntro: 'The estate comprises two separate residences: the principal masia and a separate masoveria, alongside additional buildings. The property has been used for tourist accommodation in recent years; any future use for this purpose would be subject to applicable permissions and administrative requirements.',
    interiorOneAlt: 'Traditional interior with period furniture',
    interiorOneCaption: 'An interior with traditional character',
    interiorTwoAlt: 'Gathering room in the principal residence',
    interiorTwoCaption: 'The gathering room in the principal residence',
    residenceDoorsAlt: 'Stone arch and timber doors in the residence',
    residenceDoorsCaption: 'Stone arch and timber doors',
    estateGardenAlt: 'The residence framed by garden greenery',
    estateGardenCaption: 'The house set within its garden',
    estateInteriorAlt: 'Interior view of the residence',
    estateInteriorCaption: 'An interior view of the house',
    gardenAlt: 'Mature trees and planting within the estate grounds',
    gardenCaption: 'Mature planting and woodland character',
    winePressAlt: 'Historic wine grape press in the bodega',
    winePressCaption: 'Historic wine grape press.',
    olivePressAlt: 'Traditional stone olive press wheel used for pressing olives',
    olivePressCaption: 'Traditional stone olive press wheel used for pressing olives.',
    informationEyebrow: '05 / PROPERTY INFORMATION',
    informationTitle: 'The property at a glance',
    specificationsTitle: 'Property specifications',
    specBuiltLabel: 'Built area',
    specBuiltValue: '1,772 m² (agency-listed)',
    specLandLabel: 'Land area',
    specLandValue: '332,468 m²',
    specBedroomsLabel: 'Bedrooms',
    specBedroomsValue: '7',
    specBathroomsLabel: 'Bathrooms',
    specBathroomsValue: '4',
    specPoolLabel: 'Swimming pool',
    specPoolValue: 'Large swimming pool',
    specGarageLabel: 'Garage',
    specGarageValue: 'Yes',
    specBuildingsLabel: 'Buildings',
    specBuildingsValue: 'Main residence, masovería and additional warehouse or auxiliary building',
    specOtherLabel: 'Other features',
    specOtherValue: 'Terrace and independent kitchen',
    specInstallationsLabel: 'Installations',
    specInstallationsValue: 'Diesel heating and hot water; water supply',
    specConditionLabel: 'Condition',
    specConditionValue: 'Move-in ready, according to the agency listing',
    askingPriceLabel: 'ASKING PRICE',
    askingPrice: '€1.85M',
    introductionNote: 'International property introduction by Beaumont & Voss',
    separateOpportunities: 'Approximately 33 additional hectares may be available by separate negotiation. The optional chapel may also be considered separately, subject to confirmation of its commercial conditions. Neither opportunity is included in the asking price.',
    tourEyebrow: '06 / INTERACTIVE PROPERTY TOUR',
    tourTitle: 'Explore the estate in three dimensions',
    tourDescription: 'Discover Masia El Villar through an interactive virtual tour supplied by Espai Hàbitat. Explore its architecture, interior spaces and distinctive character from wherever you are.',
    tourAttribution: 'Virtual tour provided by Espai Hàbitat.',
    tourLinkText: 'Explore the Virtual Tour',
    enquiryEyebrow: '07 / ENQUIRIES',
    enquiryTitle: 'A conversation about Masia El Villar',
    enquiryDescription: 'For further information or to discuss an introduction to the property, contact Beaumont & Voss.',
    enquiryButton: 'Enquire about the property',
    cityTag: 'Salamanca, Spain',
    cityTitle: 'Grand city apartment with historic character',
    cityBody: 'For clients seeking architecture, culture, and refined apartment living in one of Spain\'s timeless settings.',
    cityList1: 'Historic centre atmosphere',
    cityList2: 'Approx. 180-240 m² potential',
    cityList3: 'Guide price: €1.25M',
    stoneTag: 'Candelario, Spain',
    stoneTitle: 'Historic stone residence in the village centre',
    stoneBody: 'A beautifully preserved home for buyers who value heritage architecture, timeless character, and a prime central address.',
    stoneList1: 'Traditional stone facade and period details',
    stoneList2: 'Walkable village-centre address',
    stoneList3: 'Guide price: €890k',
    estateTag: 'Portugal',
    estateTitle: 'Historic estate in perfect condition',
    estateBody: 'A distinguished estate for buyers seeking heritage character, mature grounds, and move-in-ready quality.',
    estateList1: 'Period architecture with refined restoration',
    estateList2: 'Elegant reception rooms and private outdoor terraces',
    estateList3: 'Guide price: €3.2M',
    modernTag: 'Villamayor, Spain',
    modernTitle: 'Contemporary golf-front estate',
    modernBody: 'A striking modern home overlooking the fairways, designed for buyers who value architecture, privacy, and turnkey comfort.',
    modernList1: 'Direct golf-front setting with panoramic greenside views',
    modernList2: 'Clean-lined interiors with premium finishes throughout',
    modernList3: 'Guide price: €1.45M',
    marketsEyebrow: 'WHAT WE LOOK FOR',
    marketsTitle: 'The right opportunity matters more than one fixed geography.',
    market1: 'City residences',
    market2: 'Country estates',
    market3: 'Coastal homes',
    market4: 'Second residences',
    market5: 'Investment opportunities',
    market6: 'Off-market mandates',
    servicesEyebrow: 'SERVICES',
    servicesTitle: 'Tailored Services for Discerning Clients',
    servicesBody: 'From acquisition support to strategic sales representation, Beaumont & Voss is designed to offer calm, highly personal guidance for important property decisions.',
    step1: 'Property Acquisition',
    step2: 'Property Sales',
    step3: 'Consultation & Investment',
    step4: 'Lifestyle Advisory',
    contactEyebrow: 'NEXT STEP',
    contactTitle: 'Your Next Exceptional Property Awaits',
    contactBody: 'Schedule a private consultation or share what you are looking for, and Beaumont & Voss will help shape the next step with discretion, care, and clear advice.',
    bookConsultation: 'Book a Consultation',
    footerBrandCopy: 'Private real estate advisory for discerning buyers, sellers, and investors seeking refined opportunities across Spain and Europe.',
    footerContactTitle: 'Contact',
    footerEmail: 'Email Beaumont & Voss',
    footerLocation: 'Spain / Portugal / Remote',
    footerLinksTitle: 'Links',
    footerPrivateTitle: 'Private Office',
    footerPrivate1: 'By-introduction advisory model',
    footerPrivate2: 'Discreet search and negotiation support',
    footerPrivate3: 'Multilingual communication for international clients',
    footerTagline: 'Boutique Real Estate Advisory'
  },
  es: {
    pageTitle: 'Beaumont & Voss',
    masiaPageTitle: 'Masía El Villar | Finca histórica en Cataluña | Beaumont & Voss',
    masiaMetaDescription: 'Una introducción editorial a Masía El Villar, finca histórica catalana situada entre Sant Feliu de Codines y Bigues i Riells.',
    languageLabel: 'Selector de idioma',
    menuToggleLabel: 'Abrir o cerrar el menú',
    navAbout: 'Nosotros',
    navPortfolio: 'Cartera',
    navServices: 'Servicios',
    navContact: 'Contacto',
    cinemaKicker: 'ASESORÍA INMOBILIARIA BOUTIQUE',
    cinemaTitle: 'Propiedades excepcionales. Elegancia atemporal.',
    cinemaIntro: 'Descubra residencias seleccionadas y oportunidades privadas en España y Europa, con discreción, criterio de mercado y asesoramiento personal.',
    explorePortfolio: 'Explorar nuestra cartera',
    requestConsultation: 'Solicitar una consulta',
    signalAccessLabel: 'Acceso privado',
    signalAccessValue: 'Introducciones selectas fuera de mercado',
    signalCrossBorderLabel: 'Soporte transfronterizo',
    signalCrossBorderValue: 'Asesoría para operaciones en España y Portugal',
    signalClientLabel: 'Perfil de cliente',
    signalClientValue: 'Compradores, vendedores y asesores de family office',
    heroEyebrow: 'ASESORÍA INMOBILIARIA BOUTIQUE',
    heroTitle: 'Su búsqueda privada, diseñada a su medida.',
    heroLead: 'Beaumont & Voss ofrece asesoramiento inmobiliario para compradores, vendedores e inversores que buscan residencias singulares en España y Europa. Nuestro enfoque es discreto, personal y basado en relaciones de confianza, conocimiento local y oportunidades bien evaluadas.',
    metricCuratedLabel: 'Selección curada',
    metricCuratedValue: 'Viviendas seleccionadas, segundas residencias y oportunidades fuera de mercado',
    metricDiscreetLabel: 'Servicio discreto',
    metricDiscreetValue: 'Acompañamiento privado y experto desde el primer contacto hasta la negociación final',
    metricLanguagesLabel: 'Inglés · Alemán · Español · Neerlandés',
    metricLanguagesValue: 'Asesoría multilingüe para conversaciones internacionales claras y fluidas',
    tabBuy: 'Comprar',
    tabSell: 'Vender',
    tabInvest: 'Invertir',
    panelTitle: 'Cuéntenos su perfil',
    labelRegion: 'Región preferida',
    optAllRegions: 'Todas las regiones',
    optSpain: 'España',
    optPortugal: 'Portugal',
    labelStyle: 'Tipo de propiedad',
    optAllStyles: 'Todos los estilos',
    optCityApartment: 'Piso en ciudad',
    optTownhouse: 'Casa adosada',
    optVilla: 'Villa',
    optCountryEstate: 'Finca',
    optSecondHome: 'Segunda residencia',
    labelBudget: 'Presupuesto orientativo',
    optAllBudgets: 'Todos los presupuestos',
    searchEstates: 'Buscar propiedades afines',
    panelNote: 'Asesoramos en inglés, alemán, español y neerlandés.',
    advisoryEyebrow: 'LA DIFERENCIA BEAUMONT & VOSS',
    advisoryTitle: 'Lujo con experiencia',
    advisoryIntro: 'Combinamos conocimiento de mercado, relaciones locales de confianza y un enfoque personal refinado para ayudar a clientes exigentes a avanzar con más seguridad y menor incertidumbre.',
    infoCuratedTitle: 'Selección curada',
    infoCuratedBody: 'Solo propiedades e introducciones cuidadosamente seleccionadas que encajan de verdad con el perfil, el estilo de vida y la ambición.',
    infoDiscreetTitle: 'Servicio discreto',
    infoDiscreetBody: 'Privacidad, profesionalidad y atención personal en cada etapa, desde la búsqueda inicial hasta la negociación.',
    infoExpertTitle: 'Asesoramiento experto',
    infoExpertBody: 'Conocimiento profundo del mercado, sólida red local y soporte multilingüe en inglés, alemán, español y neerlandés.',
    showcaseEyebrow: 'PROPIEDADES DESTACADAS',
    showcaseTitle: 'Nuestra cartera',
    showcasePill: 'Propiedades seleccionadas',
    showcaseIntro: 'Propiedades y oportunidades seleccionadas en España y Europa para compradores orientados al estilo de vida y la inversión.',
    masiaTag: 'Finca histórica | Sant Feliu de Codines | Cataluña, España',
    masiaName: 'MASÍA EL VILLAR',
    masiaImageAlt: 'Masía El Villar, una finca histórica en la campiña catalana',
    masiaHeadline: 'Una finca histórica excepcional en el campo catalán',
    masiaPrice: '€1.85M',
    masiaDescription1: 'Entre los suaves relieves de la campiña catalana, en la provincia de Barcelona, Masía El Villar es una finca histórica singular donde convergen la arquitectura tradicional, el patrimonio rural y un entorno natural excepcional.',
    masiaDescription2: 'La propiedad se extiende por aproximadamente 33 hectáreas y comprende una casa principal, una masovería y varias edificaciones adicionales. En conjunto, estos elementos forman una extensa finca de singular carácter arquitectónico y estrechamente vinculada al paisaje que la rodea.',
    masiaDescription3: 'Más allá de los terrenos principales, otras 33 hectáreas aproximadamente de terreno colindante podrían estar disponibles para su compra mediante negociación separada. Una capilla opcional ofrece otra posibilidad y aporta una dimensión adicional al carácter histórico de la finca. Ambas posibilidades están sujetas a acuerdos comerciales independientes y a su confirmación.',
    masiaDescription4: 'Con sus amplios terrenos, su conjunto de edificaciones y su singular identidad, Masía El Villar ofrece la oportunidad de adquirir una propiedad histórica de gran extensión en la campiña catalana, a una distancia accesible de Barcelona.',
    masiaFeaturesTitle: 'Características de la propiedad',
    masiaFeature1: 'Superficie construida: 1.772 m² (según datos de la agencia)',
    masiaFeature2: 'Superficie de terreno: 332.468 m²',
    masiaFeature3: 'Dormitorios: 7',
    masiaFeature4: 'Baños: 4',
    masiaFeatureGarage: 'Garaje',
    masiaFeaturePool: 'Piscina',
    masiaFeature6: 'Edificaciones: casa principal, masovería y nave o construcción auxiliar',
    masiaFeature7: 'Otros espacios: terraza y cocina independiente',
    masiaFeature8: 'Instalaciones: calefacción y agua caliente mediante gasóleo; suministro de agua',
    masiaFeature9: 'Estado: lista para entrar a vivir, según el anuncio de la agencia',
    masiaPossibilities: 'Existe la posibilidad de adquirir terreno adicional mediante negociación independiente. La capilla también podría estar disponible por separado, sujeta a la confirmación de sus condiciones comerciales.',
    masiaAttribution: 'Presentación e introducción internacional por Beaumont & Voss',
    masiaDiscover: 'Descubrir la propiedad',
    masiaHeroAlt: 'Masía El Villar y sus terrenos históricos en Cataluña',
    masiaHeroKicker: 'FINCA HISTÓRICA EN CATALUÑA',
    masiaPageName: 'MASÍA EL VILLAR',
    masiaHeroSubtitle: 'Una expresión perdurable de la arquitectura rural catalana',
    masiaLocation: 'Sant Feliu de Codines, Cataluña, España',
    masiaScroll: 'Descubrir la finca',
    estateEyebrow: '01 / LA FINCA',
    masiaEstateTitle: 'Un paisaje modelado por el tiempo',
    estateParagraph1: 'Situada entre Sant Feliu de Codines y Bigues i Riells, en la provincia de Barcelona, la finca se abre hacia los Cingles de Bertí y el paisaje más amplio del Vallès Oriental. El entorno rural sigue siendo esencial para su carácter. Según la información de la agencia, Barcelona se encuentra a unos 35 km.',
    estateParagraph2: 'Los jardines, las tierras de cultivo y el bosque conforman distintos ambientes alrededor de las edificaciones, desde las zonas más cuidadas junto a la casa hasta el paisaje rural que las rodea.',
    estateParagraph3: 'La información facilitada por Espai Hàbitat también hace referencia a una mina de agua tradicional.',
    landscapeAlt: 'Vista desde la finca hacia los Cingles de Bertí',
    landscapeCaption: 'El paisaje circundante, visto desde la finca',
    landMeasureLabel: 'LA FINCA PRINCIPAL',
    landHectareValue: '33,25',
    hectares: 'hectáreas',
    landMeasureNote: '332.468 m² de terreno',
    architectureEyebrow: '02 / ARQUITECTURA Y PATRIMONIO',
    architectureTitle: 'Una masía de marcada identidad arquitectónica',
    architectureIntro: 'Según la información facilitada por Espai Hàbitat, la finca tiene orígenes medievales y una torre defensiva que confiere a la masía una presencia singular en el paisaje. La piedra, las vigas de madera, los arcos y los detalles cuidadosamente trabajados hablan del carácter arquitectónico rural del edificio.',
    architectureMainAlt: 'Entrada de piedra y patio de Masía El Villar',
    architectureMainCaption: 'Un umbral tranquilo entre la casa y el patio',
    windowDetailAlt: 'Piedra labrada alrededor de una ventana tradicional',
    windowDetailCaption: 'Detalle de una ventana labrada',
    bodegaEyebrow: '04 / LA BODEGA',
    bodegaTitle: 'La bodega',
    bodegaIntro: 'En la bodega, las antiguas prensas de vino y el molino de aceite evocan el pasado agrícola de la finca y su estrecha relación con las tierras que la rodean. Estos elementos tradicionales, junto con la piedra original y el carácter rústico del espacio, ofrecen una visión de las actividades que formaban parte de la vida cotidiana de la propiedad. Conservados en el interior de la edificación, aportan una nueva dimensión a la historia y la identidad de Masia El Villar.',
    residencesEyebrow: '03 / LAS RESIDENCIAS',
    residencesTitle: 'Dos viviendas, una finca histórica',
    residencesIntro: 'La finca comprende dos viviendas independientes: la masía principal y una masovería, además de otras edificaciones. En los últimos años, la propiedad se ha utilizado como alojamiento turístico; cualquier uso futuro con este fin estaría sujeto a las autorizaciones y requisitos administrativos aplicables.',
    interiorOneAlt: 'Interior tradicional con mobiliario de época',
    interiorOneCaption: 'Un interior de carácter tradicional',
    interiorTwoAlt: 'Salón de la residencia principal',
    interiorTwoCaption: 'El salón de la residencia principal',
    residenceDoorsAlt: 'Arco de piedra y puertas de madera en la residencia',
    residenceDoorsCaption: 'Arco de piedra y puertas de madera',
    estateGardenAlt: 'La residencia enmarcada por la vegetación del jardín',
    estateGardenCaption: 'La casa integrada en su jardín',
    estateInteriorAlt: 'Vista interior de la vivienda',
    estateInteriorCaption: 'Interior de la vivienda',
    gardenAlt: 'Árboles maduros y vegetación en los terrenos de la finca',
    gardenCaption: 'Vegetación madura y carácter boscoso',
    winePressAlt: 'Antigua prensa de uva en la bodega',
    winePressCaption: 'Antigua prensa de uva.',
    olivePressAlt: 'Rueda tradicional de piedra utilizada para prensar aceitunas',
    olivePressCaption: 'Rueda tradicional de piedra utilizada para prensar aceitunas.',
    informationEyebrow: '05 / INFORMACIÓN DE LA PROPIEDAD',
    informationTitle: 'La propiedad, en resumen',
    specificationsTitle: 'Características de la propiedad',
    specBuiltLabel: 'Superficie construida',
    specBuiltValue: '1.772 m² (según datos de la agencia)',
    specLandLabel: 'Superficie de terreno',
    specLandValue: '332.468 m²',
    specBedroomsLabel: 'Dormitorios',
    specBedroomsValue: '7',
    specBathroomsLabel: 'Baños',
    specBathroomsValue: '4',
    specPoolLabel: 'Piscina',
    specPoolValue: 'Piscina de grandes dimensiones',
    specGarageLabel: 'Garaje',
    specGarageValue: 'Sí',
    specBuildingsLabel: 'Edificaciones',
    specBuildingsValue: 'Casa principal, masovería y nave o construcción auxiliar',
    specOtherLabel: 'Otros espacios',
    specOtherValue: 'Terraza y cocina independiente',
    specInstallationsLabel: 'Instalaciones',
    specInstallationsValue: 'Calefacción y agua caliente mediante gasóleo; suministro de agua',
    specConditionLabel: 'Estado',
    specConditionValue: 'Lista para entrar a vivir, según el anuncio de la agencia',
    askingPriceLabel: 'PRECIO DE VENTA',
    askingPrice: '€1.85M',
    introductionNote: 'Presentación e introducción internacional por Beaumont & Voss',
    separateOpportunities: 'Aproximadamente 33 hectáreas adicionales podrían estar disponibles mediante negociación independiente. La capilla opcional también podría considerarse por separado, previa confirmación de sus condiciones comerciales. Ninguna de estas posibilidades está incluida en el precio de venta.',
    tourEyebrow: '06 / VISITA INTERACTIVA',
    tourTitle: 'Explora la finca en tres dimensiones',
    tourDescription: 'Descubre Masía El Villar a través de una visita virtual interactiva facilitada por Espai Hàbitat. Explora su arquitectura, sus espacios interiores y su carácter singular desde donde estés.',
    tourAttribution: 'Visita virtual facilitada por Espai Hàbitat.',
    tourLinkText: 'Explora la visita virtual',
    enquiryEyebrow: '07 / CONSULTAS',
    enquiryTitle: 'Hablemos de Masía El Villar',
    enquiryDescription: 'Para obtener más información o hablar sobre una introducción a la propiedad, póngase en contacto con Beaumont & Voss.',
    enquiryButton: 'Consultar sobre la propiedad',
    cityTag: 'Salamanca, España',
    cityTitle: 'Gran piso urbano con carácter histórico',
    cityBody: 'Para clientes que buscan arquitectura, cultura y vida residencial refinada en uno de los entornos más atemporales de España.',
    cityList1: 'Ambiente de centro histórico',
    cityList2: 'Potencial aprox. de 180-240 m²',
    cityList3: 'Precio orientativo: €1.25M',
    stoneTag: 'Candelario, España',
    stoneTitle: 'Residencia histórica de piedra en el centro del pueblo',
    stoneBody: 'Una vivienda bellamente conservada para compradores que valoran la arquitectura patrimonial, el carácter atemporal y una ubicación céntrica.',
    stoneList1: 'Fachada tradicional de piedra y detalles de época',
    stoneList2: 'Dirección céntrica, todo a pie',
    stoneList3: 'Precio orientativo: €890k',
    estateTag: 'Portugal',
    estateTitle: 'Finca histórica en estado impecable',
    estateBody: 'Una finca distinguida para compradores que buscan carácter patrimonial, jardines maduros y llave en mano.',
    estateList1: 'Arquitectura de época con restauración refinada',
    estateList2: 'Elegantes salones y terrazas privadas',
    estateList3: 'Precio orientativo: €3.2M',
    modernTag: 'Villamayor, España',
    modernTitle: 'Finca contemporánea en primera línea de golf',
    modernBody: 'Una vivienda moderna y llamativa con vistas al campo, diseñada para compradores que valoran arquitectura, privacidad y confort llave en mano.',
    modernList1: 'Ubicación directa frente al golf con vistas panorámicas',
    modernList2: 'Interiores de líneas limpias y acabados premium',
    modernList3: 'Precio orientativo: €1.45M',
    marketsEyebrow: 'LO QUE BUSCAMOS',
    marketsTitle: 'La oportunidad adecuada importa más que una geografía fija.',
    market1: 'Residencias urbanas',
    market2: 'Fincas de campo',
    market3: 'Viviendas costeras',
    market4: 'Segundas residencias',
    market5: 'Oportunidades de inversión',
    market6: 'Mandatos fuera de mercado',
    servicesEyebrow: 'SERVICIOS',
    servicesTitle: 'Servicios a medida para clientes exigentes',
    servicesBody: 'Desde apoyo en adquisición hasta representación estratégica en venta, Beaumont & Voss está pensado para ofrecer una orientación serena y altamente personalizada en decisiones inmobiliarias importantes.',
    step1: 'Adquisición de propiedades',
    step2: 'Venta de propiedades',
    step3: 'Consultoría e inversión',
    step4: 'Asesoría de estilo de vida',
    contactEyebrow: 'SIGUIENTE PASO',
    contactTitle: 'Su próxima propiedad excepcional le espera',
    contactBody: 'Reserve una consulta privada o cuéntenos lo que busca, y Beaumont & Voss le ayudará a definir el siguiente paso con discreción, cuidado y criterio.',
    bookConsultation: 'Reservar una consulta',
    footerBrandCopy: 'Asesoría inmobiliaria privada para compradores, vendedores e inversores exigentes que buscan oportunidades refinadas en España y Europa.',
    footerContactTitle: 'Contacto',
    footerEmail: 'Escribir a Beaumont & Voss',
    footerLocation: 'España / Portugal / Remoto',
    footerLinksTitle: 'Enlaces',
    footerPrivateTitle: 'Oficina Privada',
    footerPrivate1: 'Modelo de asesoría por introducción',
    footerPrivate2: 'Búsqueda discreta y apoyo en negociación',
    footerPrivate3: 'Comunicación multilingüe para clientes internacionales',
    footerTagline: 'Asesoría inmobiliaria boutique'
  }
};

const setLanguage = (language) => {
  const selected = language === 'es' ? 'es' : 'en';
  const dictionary = copy[selected];

  document.documentElement.lang = selected;
  const pageTitleKey = document.body.dataset.pageTitleKey;
  document.title = pageTitleKey ? dictionary[pageTitleKey] : dictionary.pageTitle;

  const pageDescriptionKey = document.body.dataset.pageDescriptionKey;
  if (pageDescriptionKey) {
    const description = dictionary[pageDescriptionKey];
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
  }

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    const key = element.dataset.i18nAlt;
    if (dictionary[key]) {
      element.setAttribute('alt', dictionary[key]);
    }
  });

  document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (dictionary[key]) {
      element.setAttribute('aria-label', dictionary[key]);
    }
  });

  langButtons.forEach((button) => {
    button.classList.toggle('is-active', button.dataset.lang === selected);
  });

  window.localStorage.setItem('bv-language', selected);
};

const browserPrefersSpanish = (navigator.languages || [navigator.language || ''])
  .some((value) => value.toLowerCase().startsWith('es'));

const savedLanguage = window.localStorage.getItem('bv-language');
const initialLanguage = savedLanguage || (browserPrefersSpanish ? 'es' : 'en');

if (year) {
  year.textContent = new Date().getFullYear();
}

setLanguage(initialLanguage);

langButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setLanguage(button.dataset.lang);
  });
});

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((item) => item.classList.remove('is-active'));
    tab.classList.add('is-active');
  });
});

emailTriggers.forEach((button) => {
  const user = button.dataset.user;
  const domain = button.dataset.domain;
  const subject = button.dataset.subject;

  if (user && domain) {
    const subjectQuery = subject ? `?subject=${encodeURIComponent(subject)}` : '';
    const mailto = `mailto:${user}@${domain}${subjectQuery}`;
    button.setAttribute('href', mailto);

    button.addEventListener('click', () => {
      window.location.href = mailto;
    });
  }
});

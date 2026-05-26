import React, { useState, useEffect, useRef, memo } from 'react';
import { Menu, X, Camera, Film, Briefcase, Award, ArrowRight, Play, ChevronDown, Monitor, Zap, ExternalLink, Image as ImageIcon, Library, Info, Calendar, Clock, Globe } from 'lucide-react';

// Componente de Video optimizado para evitar recargas innecesarias
const VideoPlayer = memo(({ url, title }) => {
  if (!url) return (
    <div className="flex flex-col items-center opacity-20">
      <Film size={64} className="mb-4" />
      <span className="font-['Red_Hat_Mono'] text-xs uppercase tracking-widest">Visuales no disponibles / Visuals unavailable</span>
    </div>
  );

  return (
    <iframe
      src={url}
      className="absolute inset-0 w-full h-full"
      frameBorder="0"
      allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
      title={title}
    />
  );
});

const App = () => {
  const [view, setView] = useState('HOME'); // HOME, GALLERY, PROJECT
  const [activeRole, setActiveRole] = useState('Director');
  const [selectedProject, setSelectedProject] = useState(null);
  const [lang, setLang] = useState('es'); // Idioma por defecto
  const [galleryTab, setGalleryTab] = useState('stills'); // stills o makingOf
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const galleryRef = useRef(null);

  // Handlers robustos de navegación
  const handleNavbarRoleClick = (role) => {
    setActiveRole(role);
    setView('GALLERY');
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  const handleNavbarHomeClick = () => {
    setView('HOME');
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  const handleNavbarBioClick = () => {
    if (view !== 'HOME') {
      setView('HOME');
      setTimeout(() => {
        scrollToSection('about');
      }, 150);
    } else {
      scrollToSection('about');
    }
  };

  const handleNavbarContactClick = () => {
    scrollToSection('contact');
  };

  // Diccionario de traducciones para la interfaz
  const t = {
    es: {
      nav: { bio: "BIO", contact: "CONTACTO", dir: "DIRECTOR", dp: "DP", prod: "PRODUCTOR" },
      roles: { Director: "Director", DP: "DP", Producer: "Productor" },
      home: {
        heroSub: "La unión entre la visión artística y la eficiencia operativa",
        demo: "DEMOREEL",
        creativeTitle: "Creative",
        creativeDesc: "Edgar se enfoca en narrativas visuales de alta carga simbólica y compromiso social.",
        technicalTitle: "Technical",
        technicalDesc: "Especializado en capturar la esencia emocional a través de la luz y la proximidad.",
        strategyTitle: "Strategy",
        strategyDesc: "Visión estratégica que equilibra la calidad artística con la viabilidad comercial.",
        viewFilm: "Ver Filmografía",
        bioTitle: "Semblanza",
        quotePart1: "El cine es arte y es espectáculo; una forma de",
        quotePart2: "LIBERACIÓN",
        quotePart3: "que nos permite imaginar fuera de nuestra realidad para buscar",
        quotePart4: "TRANSFORMARLA"
      },
      project: {
        synopsis: "Sinopsis",
        specs: "Ficha Técnica",
        awards: "Reconocimientos",
        director: "Director",
        producer: "Productor",
        dp: "Fotografía (DP)",
        production: "Producción",
        back: "REGRESAR A FILMOGRAFÍA",
        watch: "Ver Obra",
        external: "Abrir Trailer en enlace externo"
      },
      footer: {
        ready: "¿Listo para la próxima visión?",
        rights: "© 2026 Edgar A. Romero • Cineasta Total"
      }
    },
    en: {
      nav: { bio: "BIO", contact: "CONTACT", dir: "DIRECTOR", dp: "DP", prod: "PRODUCER" },
      roles: { Director: "Director", DP: "DP", Producer: "Producer" },
      home: {
        heroSub: "The union between artistic vision and operational efficiency",
        demo: "DEMOREEL",
        creativeTitle: "Creative",
        creativeDesc: "Edgar focuses on visual narratives with high symbolic weight and social commitment.",
        technicalTitle: "Technical",
        technicalDesc: "Specialized in capturing emotional essence through light and proximity.",
        strategyTitle: "Strategy",
        strategyDesc: "Strategic vision that balances artistic quality with commercial viability.",
        viewFilm: "View Filmography",
        bioTitle: "Bio",
        quotePart1: "Cinema is art and spectacle; a form of",
        quotePart2: "LIBERATION",
        quotePart3: "that allows us to imagine outside our reality to seek",
        quotePart4: "TRANSFORMATION"
      },
      project: {
        synopsis: "Synopsis",
        specs: "Technical Specs",
        awards: "Awards & Recognition",
        director: "Director",
        producer: "Producer",
        dp: "Cinematography (DP)",
        production: "Production",
        back: "BACK TO FILMOGRAPHY",
        watch: "Watch Work",
        external: "Open Trailer in external link"
      },
      footer: {
        ready: "Ready for the Next Vision?",
        rights: "© 2026 Edgar A. Romero • Total Filmmaker"
      }
    }
  };

  // Imágenes del Loop Hero
  const heroImages = [
    "https://lh3.googleusercontent.com/d/1SI3jVKGhIujvD687-iMojtsNjCzvp6j4",
    "https://lh3.googleusercontent.com/d/1vOK11F2k1mZ6JFO8ahpUA3ROQ5rjZPqV",
    "https://lh3.googleusercontent.com/d/1IlYgwcNCNslV5Sd9RBUxFndrHtMH1-n7",
    "https://lh3.googleusercontent.com/d/1DREiMRX7Tbfb96gPQn5UJeHRkp71wZYO",
    "https://lh3.googleusercontent.com/d/1FVdS45AXKsh-sIdLBFUmoTCanO_YC2FS",
    "https://lh3.googleusercontent.com/d/1lymNzVRYqcOXgjKoUBycyYKg0C4oJYlw",
    "https://lh3.googleusercontent.com/d/1dQo53-uTv-MKjZXUuAUlTvCZk6NTbt3K",
    "https://lh3.googleusercontent.com/d/1ZIGDpzNphiP_nmHviqHC706lY_0udpQ1"
  ];

  const projectsData = {
    Director: [
      {
        id: 'tepemaxalco_dir',
        title: 'TEPEMAXALCO',
        category: lang === 'es' ? 'CODIRECTOR' : 'CO-DIRECTOR',
        year: '2023 - 2025',
        genre: lang === 'es' ? 'Serie documental' : 'Documentary Series',
        director: 'Arturo Juárez / Edgar A. Romero',
        producer: 'Edgar A. Romero / Arturo Juárez',
        dop: 'Edgar A. Romero / Arturo Juárez',
        productionHouse: 'Aberración Óptica',
        country: lang === 'es' ? 'México' : 'Mexico',
        movieUrl: 'https://www.youtube.com/watch?v=uIUL7P-ITzc',
        trailerUrl: 'https://www.youtube.com/watch?v=4gPR5juzRFk',
        poster: `https://lh3.googleusercontent.com/d/1Z_U2cIP6vW7MCXnwZXmW7QmsgOwbRbbu`,
        heroImage: `https://lh3.googleusercontent.com/d/1DREiMRX7Tbfb96gPQn5UJeHRkp71wZYO`,
        description: lang === 'es'
          ? 'Un retrato de la transformación de Tepemaxalco de idilio rural a zona de sacrificio industrial. El documental explora el impacto devastador del asbesto en San Pedro Barrientos y documenta la organización comunitaria que busca justicia frente a décadas de contaminación y muertes por cáncer que persisten en la actualidad.'
          : 'A portrait of Tepemaxalco\'s transformation from rural idyll to industrial sacrifice zone. The documentary explores the devastating impact of asbestos in San Pedro Barrientos and documents community organization seeking justice against decades of contamination and cancer deaths that persist today.',
        stills: ['1G2ZrXVSVufFbBD0QiwKCNWUxqJfXcRos', '1T5XW4Rde_A8umGZCDTBo7rUpvNNPtzd1', '19sUxkajiUP75X4gJoU8jcUggmetuuXYL', '1uXjVO7eGbYCy2q-n2THftUgbVecR2iCZ', '1lw0fCYzRaLm9xkTwOBI3k5maf_0IE_sa', '1AVUjfESWq1MgFrhi43gzdumdIBU5Cx72', '1DREiMRX7Tbfb96gPQn5UJeHRkp71wZYO', '1mwVUuhLd6udgn_eAPnNF3KCqwFGrmJb-'],
        makingOf: ['1oT23D0uGzJ3pCEose2hQhZwsAmOlKV8m', '1CFc5C1RiHrhjy_UV9xq7GlrMDD1DjbdX', '1eaU5cum_u4dWiGvP8DAcqqTP4ulQLhLQ', '1W9WZdffm8sZGkGnSs5vaRgRC3ZIpWs0D', '1wyuBW1sBog2xI0ghC9WLUsw7oRA4Z3FY', '1sKoShZ3c9pcJ5DBKVuOK49WH07pP1XNL', '1KQ-6NcDnw4S3ODyDZs6Ch_XTogbRIJdj', '1mDteAvL_baZQpJ190B8OmsS0ieiNzcRr', '16dy-L3OvKTIspBGLwy1GwbUWI7SdkCCA'],
        awards: lang === 'es' ? ['Premio del Público Festival Miradas Alternativas 2024.'] : ['Audience Award at Festival Miradas Alternativas 2024.']
      },
      {
        id: 'artesanos_dir',
        title: 'ARTE-SANOS',
        category: lang === 'es' ? 'CODIRECTOR' : 'CO-DIRECTOR',
        year: '2022 - 2024',
        genre: lang === 'es' ? 'Serie documental' : 'Documentary Series',
        director: 'Edgar A. Romero / Arturo Juárez',
        producer: 'Arturo Juárez / Edgar A. Romero',
        dop: 'Edgar A. Romero / Arturo Juárez',
        productionHouse: 'Aberración Óptica',
        movieUrl: 'https://youtu.be/f5yehdTaxiY?si=dKlKWmjumjiinF0u',
        trailerUrl: 'https://www.youtube.com/watch?v=d34N_qxrZrE',
        poster: `https://lh3.googleusercontent.com/d/1pYn4nuPSVBEG8KZAVm1zD7Bu5WTR4TIc`,
        heroImage: `https://lh3.googleusercontent.com/d/1IlYgwcNCNslV5Sd9RBUxFndrHtMH1-n7`,
        description: lang === 'es'
          ? 'Un documental que acompaña a los alfareros de Tlaxcala en su histórico proceso de sustituir el plomo por esmaltes seguros. La obra explora el equilibrio entre la salud comunitaria y la preservación de la herencia cultural, demostrando que es posible evolucionar la técnica alfarera para proteger la vida de quienes mantienen vivo este oficio.'
          : 'A documentary following Tlaxcala\'s potters in their historic process of replacing lead with safe glazes. The work explores the balance between community health and the preservation of cultural heritage, proving it is possible to evolve pottery techniques to protect the lives of those who keep this craft alive.',
        stills: ['1bT_bKZtha0DrlzfMek2Q1Dz10rxnOBjF', '1IlYgwcNCNslV5Sd9RBUxFndrHtMH1-n7', '1U6izjrJNpsHuch749KghnITZ0IhtJU7Q', '1df3L5lRx8stYPwNe9-5HuxVW9d4z8tkE', '1vGXMRGIgWotPBpBe4Wi_XTSOYOb7f0Bi', '1qpD5pvRjCRigQaHLcs957CpoWhbMp-FS', '1fUwIRSY-9gmsifntjs9Lah83-caFXG7U', '1yDVBX_mtfwvsixhSjcgAQ_NyqoPb9-iE', '1S_jm164JnAGGwogCCmWMw7ikFbj9Mntz', '1jgMTtkF2H-9kdfzaY8m0Qyw60iSrMgFx'],
        makingOf: ['1Y26VZuSJ9ZCPQ04woMrGSEmDgRXUkfbx', '15pn70Le2Be4WKYz_gCkMGaFrIJ_y7-Gw', '1-3De-hHr6dT2LoLiKCOa-azKPEhNSRlJ', '1ywXB2MK5I5KNbhXfXlutQRX12eH-op5F', '12_MZy-sb7UlhZik1tLy5R7d-LUgZoKmh', '1w10JElwif7hOfI70DbqoaAqAokBCS17X', '1B8qnNt5FCS-T8zLLuNO1VMnwjC9ZVmmK'],
        awards: lang === 'es' ? ['Selección Oficial Festival Internacional de Cine de Tlaxcala.'] : ['Official Selection at Tlaxcala International Film Festival.']
      },
      { 
        id: 'expiacion',
        title: 'EXPIACIÓN',
        category: lang === 'es' ? 'DIRECCIÓN' : 'DIRECTION',
        year: '2020',
        duration: '18 min',
        genre: lang === 'es' ? 'Ficción' : 'Fiction',
        director: 'Edgar A. Romero',
        producer: 'Camelia Farfán',
        dop: 'Arturo Juárez',
        productionHouse: 'IMCINE / Aberración Óptica',
        country: lang === 'es' ? 'México' : 'Mexico',
        poster: `https://lh3.googleusercontent.com/d/1E4b47_N0dzsT4I00J001kLxEb2Bxor8X`,
        heroImage: `https://lh3.googleusercontent.com/d/1SI3jVKGhIujvD687-iMojtsNjCzvp6j4`,
        trailerUrl: 'https://player.vimeo.com/video/470806045?h=0&badge=0&autopause=0',
        showIframe: true,
        movieUrl: 'https://www.nuestrocine.mx/detail/1625',
        vimeoUrl: 'https://vimeo.com/798047781',
        imdbUrl: 'https://www.imdb.com/title/tt15574984/',
        description: lang === 'es'
          ? 'El Ratón sobrevive entre la miseria de un autolavado y sus propias adicciones. Cuando la salud de su hija Rosalía peligra y su jefe le niega ayuda económica, se ve forzado a tomar una decisión desesperada que Pedro, a pesar de su loyalty, no podrá detener.'
          : 'The Mouse survives between the misery of a car wash and his own addictions. When his daughter Rosalia\'s health is in danger and his boss denies him financial help, he is forced to take a desperate decision that Pedro, despite his loyalty, will not be able to stop.',
        stills: ['1SI3jVKGhIujvD687-iMojtsNjCzvp6j4', '1mBRqvB5Prd8aWW6j7nhdu9T3CIx8KliT', '1H3xaWLFnE5VwBd1cqjBIHUOlxwHDIRr1', '1Pm3ZAbXX2Y6-HP8AB9oNeJZptjPAjTnq', '1cI0-fojH4TrDp8b0UeE1Gi8Tc2Dx1PTv', '1SAFavUqTfoUMVaZmGt_1fSkkmUlxE0RL'],
        makingOf: ['1YGI9o5IkBDO2hDxK0MoosT86c0Qu4VB3', '1N543TjrxU0hzr9Fqilv7_bQFGF_ob6b_', '1mWA69Gm2cc9-yUWQZWes51gHixcMUPUJ', '1O70rn_LVh2Wct8anhnKnCIAXOHqCw23y', '1baTsj1rZDxuILequKVY4Qlg6HZdywgdr'],
        awards: lang === 'es' ? [
          'Mención Especial Barcelona Primavera Film Festival, España 2021.', 
          'Selección Oficial FICM Morelia 2020.', 
          'Selección Oficial, Festival de Cine de la Habana, Cuba, 2020.', 
          'Selección Oficial, ICARO Festival Internacional de Cine en Centroamérica, Guatemala, 2020.', 
          'Ganador del 18 Concurso Nacional de Proyectos de Cortometraje, Región Centro, 2018, IMCINE.'] : [
          'Special Mention Barcelona Primavera Film Festival, Spain 2021.',
          'Official Selection FICM Morelia 2020.',
          'Official Selection, Havana Film Festival, Cuba, 2020.',
          'Official Selection, ICARO International Film Festival in Central America, Guatemala, 2020.',
          'Winner of the 18th National Short Film Project Contest, Central Region, 2018, IMCINE.']
      },
      { 
        id: 'bajo-techo', 
        title: 'BAJO EL ÚLTIMO TECHO', 
        year: '2013', 
        category: lang === 'es' ? 'DIRECCIÓN' : 'DIRECTION',
        director: 'Edgar A. Romero',
        producer: 'Patricia Maldonado',
        dop: 'Arturo Juárez',
        productionHouse: 'IMCINE',
        country: lang === 'es' ? 'México' : 'Mexico',
        poster: 'https://lh3.googleusercontent.com/d/1D6uV4UlN-ugcJw5vrYtioYuLOpM-IpUn', 
        heroImage: 'https://lh3.googleusercontent.com/d/131OoXF_dZND6frVPBjfqlGem75mBcadU',
        trailerUrl: 'https://vimeo.com/69765457',
        movieUrl: 'https://www.nuestrocine.mx/detail/1626',
        vimeoUrl: 'https://vimeo.com/365410948',
        imdbUrl: 'https://www.imdb.com/es/title/tt3173506/',
        description: lang === 'es' 
          ? 'Beto, de nueve años, vive sobre-protegido por asignación de sus abuelos. Cuando Stephany, una mujer transexual, se muda al edificio, nace la simiente de una amistad que confronta al niño con su concepción general del mundo.'
          : 'Nine-year-old Beto lives over-protected by his grandparents. When Stephany, a trans woman, moves into the building, a friendship is born that confronts the child with his general world view.',
        awards: lang === 'es' ? [
          '2024 – Mención Honorifica Festival de Cine Miradas Alternativas MX, CDMX, México.',
          '2021 – Premio del Jurado de la Semana de Cine LGTB+ organizada por la Facultad de Cine, CDMX, México.',
          '2015 - Mejor Realización Audiovisual de Derechos Humanos en el 22 Festival Latinoamericano de Videos y Artes Audiovisuales, Rosario, Argentina.',
          '2014 - Premio del Público al Mejor Cortometraje, en el Sardinia Queer Short Film Festival, Italia.',
          '2014 - Premio del Jurado al Mejor Cortometraje, en el Sardinia Queer Short Film Festival, Italia.',
          '2014 - Premio Ursula Gender Bender, Mejor Cortometraje Queer, en el Lesbisch Schwule Filmtage Hamburg Internacional Queer Film, Alemania.',
          '2013 - Premio Pantalla de Cristal a Mejor Actor Masculino de Cortometraje, en el Festival Pantalla de Cristal, México.',
          '2012 - Proyecto ganador del Concurso Nacional de Cortometrajes IMCINE.'
        ] : [
          '2024 – Honorable Mention at the Miradas Alternativas Film Festival, CDMX, Mexico.',
          '2021 – Jury Prize at the LGBT+ Film Week, organized by the Facultad de Cine, CDMX, Mexico.',
          '2015 – Best Human Rights Audiovisual Production at the 22nd Latin American Video and Audiovisual Arts Festival, Rosario, Argentina.',
          '2014 – Audience Award for Best Short Film at the Sardinia Queer Short Film Festival, Italy.',
          '2014 – Jury Prize for Best Short Film at the Sardinia Queer Short Film Festival, Italy.',
          '2014 – Ursula Gender Bender Award for Best Queer Short Film at the Hamburg International Queer Film Festival (Lesbisch Schwule Filmtage), Germany.',
          '2013 – Pantalla de Cristal Award for Best Male Actor in a Short Film at the Pantalla de Cristal Festival, Mexico.',
          '2012 – Winning Project of the IMCINE National Short Film Competition.'
        ],
        stills: ['131OoXF_dZND6frVPBjfqlGem75mBcadU', '1opuaegwJkrajvenBYMWv3VMUjxQRpY6R', '1h5-ccRPA6djzLUCPuxh299G37O9Pxoj3', '1S08E99sWW0VANYvaWiTnbEhJ7w4qdvTc', '1vOK11F2k1mZ6JFO8ahpUA3ROQ5rjZPqV'],
        makingOf: ['1ftbn8JVQ_2BO6J79PCoN3f3AjGq2smQV', '1JVTaP2IbUz8WT113LUf2d2nqRNy7aRpn', '1TJtAmneQck8y7oSGkft_P0x40JcsJIc9', '1YJn3ymIAD-CJX9OQkxrujJTbeW0YFmej', '1-_T0SUs-otIWHzXJxqW3H2KPV0AJYJg2', '1_6OjIX0TpPq0yjiLH87fWabm9KIkISgf']
      }
    ],
    DP: [
      {
        id: 'tepemaxalco_dp',
        title: 'TEPEMAXALCO',
        category: lang === 'es' ? 'COFOTÓGRAFO' : 'CO-CINEMATOGRAPHER',
        year: '2023 - 2025',
        genre: lang === 'es' ? 'Serie documental' : 'Documentary Series',
        director: 'Arturo Juárez / Edgar A. Romero',
        producer: 'Edgar A. Romero / Arturo Juárez',
        dop: 'Edgar A. Romero / Arturo Juárez',
        productionHouse: 'Aberración Óptica',
        country: lang === 'es' ? 'México' : 'Mexico',
        movieUrl: 'https://www.youtube.com/watch?v=uIUL7P-ITzc',
        trailerUrl: 'https://www.youtube.com/watch?v=4gPR5juzRFk',
        poster: `https://lh3.googleusercontent.com/d/1Z_U2cIP6vW7MCXnwZXmW7QmsgOwbRbbu`,
        heroImage: `https://lh3.googleusercontent.com/d/1DREiMRX7Tbfb96gPQn5UJeHRkp71wZYO`,
        description: lang === 'es'
          ? 'Un retrato de la transformación de Tepemaxalco de idilio rural a zona de sacrificio industrial. El documental explora el impacto devastador del asbesto en San Pedro Barrientos y documenta la organización comunitaria que busca justicia frente a décadas de contaminación y muertes por cáncer que persisten en la actualidad.'
          : 'A portrait of the transformation of Tepemaxalco from rural idyll to industrial sacrifice zone. The documentary explores the devastating impact of asbestos in San Pedro Barrientos and documents community organization seeking justice against decades of contamination and cancer deaths that persist today.',
        stills: ['1G2ZrXVSVufFbBD0QiwKCNWUxqJfXcRos', '1T5XW4Rde_A8umGZCDTBo7rUpvNNPtzd1', '19sUxkajiUP75X4gJoU8jcUggmetuuXYL', '1uXjVO7eGbYCy2q-n2THftUgbVecR2iCZ', '1lw0fCYzRaLm9xkTwOBI3k5maf_0IE_sa', '1AVUjfESWq1MgFrhi43gzdumdIBU5Cx72', '1DREiMRX7Tbfb96gPQn5UJeHRkp71wZYO', '1mwVUuhLd6udgn_eAPnNF3KCqwFGrmJb-'],
        makingOf: ['1oT23D0uGzJ3pCEose2hQhZwsAmOlKV8m', '1CFc5C1RiHrhjy_UV9xq7GlrMDD1DjbdX', '1eaU5cum_u4dWiGvP8DAcqqTP4ulQLhLQ', '1W9WZdffm8sZGkGnSs5vaRgRC3ZIpWs0D', '1wyuBW1sBog2xI0ghC9WLUsw7oRA4Z3FY', '1sKoShZ3c9pcJ5DBKVuOK49WH07pP1XNL', '1KQ-6NcDnw4S3ODyDZs6Ch_XTogbRIJdj', '1mDteAvL_baZQpJ190B8OmsS0ieiNzcRr', '16dy-L3OvKTIspBGLwy1GwbUWI7SdkCCA'],
        awards: lang === 'es' ? ['Premio del Público Festival Miradas Alternativas 2024.'] : ['Audience Award at Festival Miradas Alternativas 2024.']
      },
      {
        id: 'artesanos_dp',
        title: 'ARTE-SANOS',
        category: lang === 'es' ? 'COFOTÓGRAFO' : 'CO-CINEMATOGRAPHER',
        year: '2022 - 2024',
        genre: lang === 'es' ? 'Serie documental' : 'Documentary Series',
        director: 'Edgar A. Romero / Arturo Juárez',
        producer: 'Arturo Juárez / Edgar A. Romero',
        dop: 'Edgar A. Romero / Arturo Juárez',
        productionHouse: 'Aberración Óptica',
        movieUrl: 'https://youtu.be/f5yehdTaxiY?si=dKlKWmjumjiinF0u',
        trailerUrl: 'https://www.youtube.com/watch?v=d34N_qxrZrE',
        poster: `https://lh3.googleusercontent.com/d/1pYn4nuPSVBEG8KZAVm1zD7Bu5WTR4TIc`,
        heroImage: `https://lh3.googleusercontent.com/d/1IlYgwcNCNslV5Sd9RBUxFndrHtMH1-n7`,
        description: lang === 'es'
          ? 'Un documental que acompaña a los alfareros de Tlaxcala en su histórico proceso de sustituir el plomo por esmaltes seguros. La obra explora el equilibrio entre la salud comunitaria y la preservación de la herencia cultural, demostrando que es posible evolucionar la técnica alfarera para proteger la vida de quienes mantienen vivo este oficio.'
          : 'A documentary following Tlaxcala\'s potters in their historic process of replacing lead with safe glazes. The work explores the balance between community health and the preservation of cultural heritage, proving it is possible to evolve pottery techniques to protect the lives of those who keep this craft alive.',
        stills: ['1bT_bKZtha0DrlzfMek2Q1Dz10rxnOBjF', '1IlYgwcNCNslV5Sd9RBUxFndrHtMH1-n7', '1U6izjrJNpsHuch749KghnITZ0IhtJU7Q', '1df3L5lRx8stYPwNe9-5HuxVW9d4z8tkE', '1vGXMRGIgWotPBpBe4Wi_XTSOYOb7f0Bi', '1qpD5pvRjCRigQaHLcs957CpoWhbMp-FS', '1fUwIRSY-9gmsifntjs9Lah83-caFXG7U', '1yDVBX_mtfwvsixhSjcgAQ_NyqoPb9-iE', '1S_jm164JnAGGwogCCmWMw7ikFbj9Mntz', '1jgMTtkF2H-9kdfzaY8m0Qyw60iSrMgFx'],
        makingOf: ['1Y26VZuSJ9ZCPQ04woMrGSEmDgRXUkfbx', '15pn70Le2Be4WKYz_gCkMGaFrIJ_y7-Gw', '1-3De-hHr6dT2LoLiKCOa-azKPEhNSRlJ', '1ywXB2MK5I5KNbhXfXlutQRX12eH-op5F', '12_MZy-sb7UlhZik1tLy5R7d-LUgZoKmh', '1w10JElwif7hOfI70DbqoaAqAokBCS17X', '1B8qnNt5FCS-T8zLLuNO1VMnwjC9ZVmmK'],
        awards: lang === 'es' ? ['Selección Oficial Festival Internacional de Cine de Tlaxcala.'] : ['Official Selection Tlaxcala International Film Festival.']
      },
      {
        id: 'reservas',
        title: 'RESERVAS NATURALES',
        category: lang === 'es' ? 'DIRECTOR DE FOTOGRAFÍA' : 'CINEMATOGRAPHY',
        year: '2018',
        genre: lang === 'es' ? 'Ficción' : 'Fiction',
        duration: '20 min',
        director: 'Alejandro Pedregal',
        producer: 'Alejandro Pedregal / Edgar A. Romero / André Demony',
        dop: 'Edgar A. Romero',
        productionHouse: 'Aberración Óptica / Neurus Films / Rare Window',
        country: lang === 'es' ? 'México / Finlandia / España' : 'Mexico / Finland / Spain',
        movieUrl: 'https://vimeo.com/245945321?share=copy&fl=sv&fe=ci',
        imdbUrl: 'https://m.imdb.com/title/tt9130918/?ref_=tt_mv_close',
        poster: `https://lh3.googleusercontent.com/d/1mjUucFFjvOSsAJPwDv8Rb5LYlkoZam9T`,
        heroImage: `https://lh3.googleusercontent.com/d/1mMzVdnOWvGN0_WYkXYxTdO6lcF7gdF5k`,
        trailerUrl: 'https://vimeo.com/245945321?share=copy&fl=sv&fe=ci',
        description: lang === 'es'
          ? 'Un altercado fortuito entre un empleado de limpieza y una ejecutiva en un lujoso hotel de la CDMX detona una crisis que expone las invisibles cadenas de dominación social.'
          : 'A chance altercation between a cleaning employee and an executive in a luxury hotel in Mexico City triggers a crisis that exposes the invisible chains of social domination.',
        stills: ['1MNZflKqj41bbGlrrlgpTncp2-xiQWh5j', '1hOw3Z2QyEprUg8rBfKPAM52fBy3wmACt', '1CR2hcwC7ug4w4Tb2TWEgJBhQylat5wFB', '1GG0STWjfKbLf9EtOOPZ_V81c7kpdBxTI', '13jiKYCyan07IekznQAuEPM-A6prj_NSF', '1db1KY23hjicV4n3mwh6_rkWXgK2m-RVA', '1O-F58w1RVdXBfX9BQHxOz7g-67JUPXNb', '1mMzVdnOWvGN0_WYkXYxTdO6lcF7gdF5k'],
        makingOf: ['1bWTFHOEugTTXdHW7YBO9TY3XiSJfk3f1', '15SBkS0JZNil1M1nRw8CjtDEY5fMZK951', '1vGtWDzrCQ9ohkb8cUSZPYywQUWnym3nd', '1nMDTloK8l4DvMImJjdcGbwMB6elwy8Pj', '18_mEJmahLpzIW59w6I1q1nMby15AGKnM', '1heCICsDtOAio5JKF8lSNh9Bd0KoGF6lM']
      },
      {
        id: 'nos_pintamos_solas',
        title: 'NOS PINTAMOS SOLAS',
        category: lang === 'es' ? 'DIRECTOR DE FOTOGRAFÍA' : 'CINEMATOGRAPHY',
        year: '2014',
        genre: lang === 'es' ? 'Documental' : 'Documentary',
        duration: '57 min',
        director: 'Marisa Belausteguigoitia y Mariana X. Rivera',
        producer: 'Marisa Belausteguigoitia',
        dop: 'Edgar A. Romero, Moises Carrillo y Ana Paula Barrios',
        productionHouse: 'INMUJERES, UNAM y La Maroma Producciones',
        country: 'México',
        movieUrl: 'https://www.youtube.com/watch?v=F6aVu39Hbyo',
        trailerUrl: 'https://www.youtube.com/watch?v=ADabAtTdq9c&t=16s',
        poster: `https://lh3.googleusercontent.com/d/1O9Slc1uv1-D0uwYl8FHB5irEe0CQcid-`,
        heroImage: `https://lh3.googleusercontent.com/d/1aaJBigYnNNgNx0ytOnqxD-HFVu6sgQiy`,
        imdbUrl: 'https://www.imdb.com/es-es/title/tt4656530/',
        description: lang === 'es'
          ? 'Este documental retrata cómo las mujeres del CEFERESO Santa Martha Acatitla llenan los muros de la prisión de colores y anhelos de libertad.'
          : 'This documentary portrays how the women of CEFERESO Santa Martha Acatitla fill the prison walls with color and hope for freedom.',
        stills: ['1CnTNzsPJSDnIfvlBqKc9mOea_GX8h9Bp', '1kC4eQVilFY6wvHXO2PFG5EI2I8EFrv_q', '1FCVOyVR_DDyGLfZ8MeOfe2HyEpIziO5R', '1aaJBigYnNNgNx0ytOnqxD-HFVu6sgQiy', '1FpVmR_QuzhjfKFAU4olq3E2f3z4Jrs_D'],
        awards: lang === 'es' ? ['2019 Mejor Película Documental en el Festival Internacional de Cine de Fusagasugá, Colombia.'] : ['2019 Best Documentary Film at the Fusagasugá International Film Festival, Colombia.']
      },
      {
        id: 'm_is_for_merry',
        title: 'M IS FOR MERRY CHRISTMAS',
        category: lang === 'es' ? 'DIRECTOR DE FOTOGRAFÍA' : 'CINEMATOGRAPHY',
        year: '2013',
        genre: lang === 'es' ? 'Ficción' : 'Fiction',
        duration: '3 min',
        director: 'Daniel Piza',
        producer: 'Daniel Piza',
        dop: 'Edgar A. Romero',
        productionHouse: 'Colectivo M, Lobosonica',
        country: 'México',
        movieUrl: 'https://vimeo.com/81771419',
        trailerUrl: 'https://vimeo.com/77380396',
        poster: `https://lh3.googleusercontent.com/d/1Ok1z6n3hnwyDBp3aN0PyaMo3arnPzMiT`,
        heroImage: `https://lh3.googleusercontent.com/d/1FVdS45AXKsh-sIdLBFUmoTCanO_YC2FS`,
        imdbUrl: 'https://www.imdb.com/es-es/title/tt15575150/',
        description: lang === 'es'
          ? 'Santa Claus sale a cumplir su tarea sin saber que un pequeño niño lo espera para ajustar cuentas pendientes.'
          : 'Santa Claus goes out to fulfill his task, unaware that a young boy is waiting for him to settle pending scores.',
        stills: ['13IW742BdsKHjjP9_Kzqg0wZHL1WZxbeq', '1FVdS45AXKsh-sIdLBFUmoTCanO_YC2FS', '1BsEIpWCPEgHWackD0d0Syt5WKVGlHN66', '1wIEFBfVD_0esQbIRI1UFVI8Aj3FUZGPl'],
        makingOf: ['1ChKoaqn8SEKA7M6Rph2iPGbmOg-oz2Qm', '12_MZy-sb7UlhZik1tLy5R7d-LUgZoKmh', '1i6rRsKQtL82Fk_0KfbhQmLQu-rHI9Xfv', '1OK_0UA5XvraK43zZa9UePp3-OozzGfjW', '1O8Urd4P8RWPhVPtUcjlrtPrrGThR8qMD'], // Corrección del ID de Drive en renderizado
        awards: lang === 'es' ? ['Participante en la búsqueda del Director No. 26 para ABC´S OF DEATH 2.'] : ['Participant in the search for Director No. 26 for ABC\'S OF DEATH 2.']
      },
      // SECCIÓN TV
      { id: 'hairdresser_tv', title: 'HAIR DRESSER LATAM', category: lang === 'es' ? 'DIRECTOR DE CÁMARAS Y DP' : 'CAMERA DIRECTOR & DP', year: '2025', poster: 'https://lh3.googleusercontent.com/d/1xajfiDhbqkIJN_DiBWZI9n8frooFSe9m', isTV: true },
      { id: 'granja_tv', title: 'LA GRANJA VIP, T1', category: lang === 'es' ? 'OPERADOR DE CÁMARA' : 'CAMERA OPERATOR', year: '2025', poster: 'https://lh3.googleusercontent.com/d/1F05Vl98HSS6bWAd0_br-bUc6B8f8XR3a', isTV: true },
      { id: 'kilos_tv', title: 'KILOS MORTALES, T2', category: lang === 'es' ? 'OPERADOR DE CÁMARA' : 'CAMERA OPERATOR', year: '2025', poster: 'https://lh3.googleusercontent.com/d/1uLiOsND8OIvpKrBESlulCs5blwxsF1E1', isTV: true },
      { id: 'secretos_tv', title: 'SECRETOS DE PAREJA', category: lang === 'es' ? 'COFOTÓGRAFO CONFESIONARIOS' : 'CO-CINEMATOGRAPHER', year: '2025', poster: 'https://lh3.googleusercontent.com/d/1TfdAWmJe3kgT8j40qvm6Rybx9L9xdbxq', isTV: true },
      { id: 'acashore_tv', title: 'ACAPULCO SHORE', category: lang === 'es' ? 'OPERADOR DE CÁMARA' : 'CAMERA OPERATOR', year: '2015, 2016, 2023', poster: 'https://lh3.googleusercontent.com/d/1xHvFiS4BdlTLYEFFDKXPvSS655WWhWXv', isTV: true }
    ],
    Producer: [
      {
        id: 'tepemaxalco_prod',
        title: 'TEPEMAXALCO',
        category: lang === 'es' ? 'PRODUCTOR EJECUTIVO' : 'EXECUTIVE PRODUCER',
        year: '2023 - 2025',
        genre: lang === 'es' ? 'Serie documental' : 'Documentary Series',
        director: 'Arturo Juárez / Edgar A. Romero',
        producer: 'Edgar A. Romero / Arturo Juárez',
        dop: 'Edgar A. Romero / Arturo Juárez',
        productionHouse: 'Aberración Óptica',
        country: lang === 'es' ? 'México' : 'Mexico',
        movieUrl: 'https://www.youtube.com/watch?v=uIUL7P-ITzc',
        trailerUrl: 'https://www.youtube.com/watch?v=4gPR5juzRFk',
        poster: `https://lh3.googleusercontent.com/d/1Z_U2cIP6vW7MCXnwZXmW7QmsgOwbRbbu`,
        heroImage: `https://lh3.googleusercontent.com/d/1DREiMRX7Tbfb96gPQn5UJeHRkp71wZYO`,
        description: lang === 'es'
          ? 'Un retrato de la transformación de Tepemaxalco de idilio rural a zona de sacrificio industrial. El documental explora el impacto devastador del asbesto en San Pedro Barrientos y documenta la organización comunitaria que busca justicia frente a décadas de contaminación y muertes por cáncer que persisten en la actualidad.'
          : 'A portrait of Tepemaxalco\'s transformation from rural idyll to industrial sacrifice zone. The documentary explores the devastating impact of asbestos in San Pedro Barrientos and documents community organization seeking justice against decades of contamination and cancer deaths that persist today.',
        stills: ['1G2ZrXVSVufFbBD0QiwKCNWUxqJfXcRos', '1T5XW4Rde_A8umGZCDTBo7rUpvNNPtzd1', '19sUxkajiUP75X4gJoU8jcUggmetuuXYL', '1uXjVO7eGbYCy2q-n2THftUgbVecR2iCZ', '1lw0fCYzRaLm9xkTwOBI3k5maf_0IE_sa', '1AVUjfESWq1MgFrhi43gzdumdIBU5Cx72', '1DREiMRX7Tbfb96gPQn5UJeHRkp71wZYO', '1mwVUuhLd6udgn_eAPnNF3KCqwFGrmJb-'],
        makingOf: ['1oT23D0uGzJ3pCEose2hQhZwsAmOlKV8m', '1CFc5C1RiHrhjy_UV9xq7GlrMDD1DjbdX', '1eaU5cum_u4dWiGvP8DAcqqTP4ulQLhLQ', '1W9WZdffm8sZGkGnSs5vaRgRC3ZIpWs0D', '1wyuBW1sBog2xI0ghC9WLUsw7oRA4Z3FY', '1sKoShZ3c9pcJ5DBKVuOK49WH07pP1XNL', '1KQ-6NcDnw4S3ODyDZs6Ch_XTogbRIJdj', '1mDteAvL_baZQpJ190B8OmsS0ieiNzcRr', '16dy-L3OvKTIspBGLwy1GwbUWI7SdkCCA'],
        awards: lang === 'es' ? ['Premio del Público Festival Miradas Alternativas 2024.'] : ['Audience Award at Festival Miradas Alternativas 2024.']
      },
      {
        id: 'artesanos_prod',
        title: 'ARTE-SANOS',
        category: lang === 'es' ? 'PRODUCTOR EJECUTIVO' : 'EXECUTIVE PRODUCER',
        year: '2022 - 2024',
        genre: lang === 'es' ? 'Serie documental' : 'Documentary Series',
        director: 'Edgar A. Romero / Arturo Juárez',
        producer: 'Arturo Juárez / Edgar A. Romero',
        dop: 'Edgar A. Romero / Arturo Juárez',
        productionHouse: 'Aberración Óptica',
        movieUrl: 'https://youtu.be/f5yehdTaxiY?si=dKlKWmjumjiinF0u',
        trailerUrl: 'https://www.youtube.com/watch?v=d34N_qxrZrE',
        poster: `https://lh3.googleusercontent.com/d/1pYn4nuPSVBEG8KZAVm1zD7Bu5WTR4TIc`,
        heroImage: `https://lh3.googleusercontent.com/d/1IlYgwcNCNslV5Sd9RBUxFndrHtMH1-n7`,
        description: lang === 'es'
          ? 'Un documental que acompaña a los alfareros de Tlaxcala en su histórico proceso de sustituir el plomo por esmaltes seguros. La obra explora el equilibrio entre la salud comunitaria y la preservación de la herencia cultural, demostrando que es posible evolucionar la técnica alfarera para proteger la vida de quienes mantienen vivo este oficio.'
          : 'A documentary following Tlaxcala\'s potters in their historic process of replacing lead with safe glazes. The work explores the balance between community health and the preservation of cultural heritage, proving it is possible to evolve pottery techniques to protect the lives of those who keep this craft alive.',
        stills: ['1bT_bKZtha0DrlzfMek2Q1Dz10rxnOBjF', '1IlYgwcNCNslV5Sd9RBUxFndrHtMH1-n7', '1U6izjrJNpsHuch749KghnITZ0IhtJU7Q', '1df3L5lRx8stYPwNe9-5HuxVW9d4z8tkE', '1vGXMRGIgWotPBpBe4Wi_XTSOYOb7f0Bi', '1qpD5pvRjCRigQaHLcs957CpoWhbMp-FS', '1fUwIRSY-9gmsifntjs9Lah83-caFXG7U', '1yDVBX_mtfwvsixhSjcgAQ_NyqoPb9-iE', '1S_jm164JnAGGwogCCmWMw7ikFbj9Mntz', '1jgMTtkF2H-9kdfzaY8m0Qyw60iSrMgFx'],
        makingOf: ['1Y26VZuSJ9ZCPQ04woMrGSEmDgRXUkfbx', '15pn70Le2Be4WKYz_gCkMGaFrIJ_y7-Gw', '1-3De-hHr6dT2LoLiKCOa-azKPEhNSRlJ', '1ywXB2MK5I5KNbhXfXlutQRX12eH-op5F', '12_MZy-sb7UlhZik1tLy5R7d-LUgZoKmh', '1w10JElwif7hOfI70DbqoaAqAokBCS17X', '1B8qnNt5FCS-T8zLLuNO1VMnwjC9ZVmmK'],
        awards: lang === 'es' ? ['Selección Oficial Festival Internacional de Cine de Tlaxcala.'] : ['Official Selection Tlaxcala International Film Festival.']
      },
      { 
        id: 'receta',
        title: 'RECETA NO INCLUIDA',
        category: lang === 'es' ? 'PRODUCTOR EJECUTIVO' : 'EXECUTIVE PRODUCER', 
        year: '2023',
        genre: lang === 'es' ? 'Ficción / Drama' : 'Fiction / Drama',
        duration: '83 min',
        director: 'Juliana Maité',
        producer: 'Vilma Liella',
        executiveProducer: 'Edgar A. Romero',
        dop: 'Arturo Juárez',
        productionHouse: 'Rojo Chiringa / Aberración Óptica / Filmes Casa',
        country: lang === 'es' ? 'Puerto Rico / México' : 'Puerto Rico / Mexico',
        poster: `https://lh3.googleusercontent.com/d/1vugRDpZWK4jGSyUPH5z7vNjFwDKIbd6m`,
        heroImage: `https://lh3.googleusercontent.com/d/1OwxPy6HBLsEAnx8sJocvcl8IAZMidqGr`,
        trailerUrl: 'https://player.vimeo.com/video/992397362?h=0&badge=0&autopause=0',
        showIframe: true,
        imdbUrl: 'https://www.imdb.com/title/tt17678542/',
        movieUrl: 'https://vimeo.com/907638596/b6fb586af2',
        description: lang === 'es' 
          ? 'Durante una Nochebuena marcada por una crisis de salud mental, Olivia busca conseguir medicación ilegal a través de David. Lo que comienza como una transacción desesperada se transforma en un encuentro íntimo donde ambos reconocen que sus heridas y secretos los vinculan más allá de lo evidente.'
          : 'During a Christmas Eve marked by a mental health crisis, Olivia seeks to obtain illegal medication through David. What begins as a desperate transaction transforms into an intimate encounter where both recognize that their wounds and secrets link them beyond the obvious.',
        stills: ['1OwxPy6HBLsEAnx8sJocvcl8IAZMidqGr', '1mLj7Unym9d1jfmd3QOxV46iiIVxXocXF', '1Vmd83AfQaYcyT-FhtQk6exCay0QY6JPg', '12qaoZKlMQfi4tcGTPTTDnC8zrjIYa5U1', '13qAU4gXYbmV2On39DuayyiegBZVIHukq', '1ElI59L_W--ZYA29hgXhFccvs3HwpMXmW', '1ZIGDpzNphiP_nmHviqHC706lY_0udpQ1', '1Dhn0V_y0jiFurhPdC01xDgYil9ay5TFV'],
        makingOf: ['1wM37tx-tYlL2zsSfwsW8HNsY109O_oc6', '16Lk0-bqENfalTwWWI30hZZXp4hGqPTin', '1vV71U5lKrJs8QE9Da20GzwRjSUFhZM5P', '1yRy64A3tlkAKn_3vAMJEeZuv3calZKnT', '1jGJE8GvXtNBEI80ursJH08ZLPeESDeEX'],
        awards: lang === 'es' ? [
          'Colón de Plata a la Mejor Interpretación Conjunta, Huelva 2022.',
          'Premio del público, SXSW Film Festival 2022.',
          'Selección Oficial en LALIFF Los Angeles Latino film Festival, EUA, 2022.',
          'Selección Oficial en TTFF Trinidad & Tobago Film Festival, EUA, 2022.',
          'Selección Oficial en AFI Latin America Film Festival, EUA, 2022.',
          'Selección Oficial en NYLFF New York Latino Film Festival, EUA, 2022.',
          'Programa Ibermedia para la Coproducción, España, 2019.',
          'Department of Economic Development and Commerce, Puerto Rico, 2019.',
          'National Endowment for the Arts, Puerto Rico, 2019.',
          'Instituto de Cultura Puertorriqueña, Puerto Rico, 2019.'] : [
          'Silver Columbus for Best Ensemble Performance, Huelva Ibero-American Film Festival 2022.',
          'Audience Award, SXSW Film Festival, USA, 2022.',
          'Official Selection at LALIFF Los Angeles Latino Film Festival, USA, 2022.',
          'Official Selection at TTFF Trinidad & Tobago Film Festival, USA, 2022.',
          'Official Selection at AFI Latin America Film Festival, USA, 2022.',
          'Official Selection at NYLFF New York Latino Film Festival, USA, 2022.',
          'Ibermedia Program for Coproduction, Spain, 2019.',
          'Department of Economic Development and Commerce, Puerto Rico, 2019.',
          'National Endowment for the Arts, Puerto Rico, 2019.',
          'Puerto Rican Culture Institute, Puerto Rico, 2019.']
      },
      {
        id: 'catrina',
        title: 'LA CATRINA',
        category: lang === 'es' ? 'PRODUCTOR' : 'PRODUCER',
        year: '2018',
        genre: lang === 'es' ? 'Videoclip' : 'Music Video',
        duration: '4 min',
        musician: 'Pedro Dabdoub',
        director: 'Mario Morales',
        producer: 'Edgar A. Romero',
        dop: 'Mario Morales',
        productionHouse: 'Alebrije Sounds / Aberración Óptica',
        country: lang === 'es' ? 'México' : 'Mexico',
        movieUrl: 'https://www.youtube.com/watch?v=3h8zrxubp04',
        trailerUrl: 'https://www.youtube.com/watch?v=3h8zrxubp04',
        poster: `https://lh3.googleusercontent.com/d/1ur0upvFaxE2NzN1Yy3nEfYGlaLNAMGSy`,
        heroImage: `https://lh3.googleusercontent.com/d/1dQo53-uTv-MKjZXUuAUlTvCZk6NTbt3K`,
        description: lang === 'es'
          ? 'Un hombre llora la muerte de su esposa. La Catrina "la muerte misma", quitándole la vida a la esposa del hombre, se enamora de él. Como consecuencia de esta acción, el hombre comienza a perder su propia vida.'
          : 'A man mourns the death of his wife. La Catrina "death itself", while taking the life of the man\'s wife, falls in love with him. As a consequence of this action, the man begins to lose his own life.',
        stills: ['1dQo53-uTv-MKjZXUuAUlTvCZk6NTbt3K', '1PtBWlyyje9DJUEv944hapYcB3w-nsTTX', '1nnZwoe5eoEW9LNEjlN9EvJP4ZVhSX8q0', '18d05cSwkyk5QzRxulUXaXcSjXeiejogG', '1sgWJu4VsgcdSe5UQnWmHg_bD4qbUaOmQ', '1_6VFSPm9Nf6dQ0UFvpfQNpYDCY7Jj4Ww'],
        makingOf: ['1r0b9M0YR-voPQKZ2zUIplB9HHZXkousl', '1nS8V4Gtp1WxF5Pt2B2APq97rokJ7yq9a', '1DAjnYmk9vjXifqaxAlrya4-Y2K_qkSw-', '1LY2m_l42JTAOuY6Uy13zCROtH52rROWK', '1Ah1EY6at29eCVTg7MZWtiXmGUHYHT4mY', '11K99CgCnPrk0nsUW5edptETM-moS5vLn'],
        awards: lang === 'es' ? [
          'Selección Oficial: Brazil Cinefest 2020.', 
          'Selección Oficial: International New York Film Festival, 2020', 
          'Selección Oficial: New York Lift-off Film Festival, 2020',
          'Mejor Fotografía, Categoría Videoclips Premios Pantalla De Cristal 2019.'
        ] : [
          'Official Selection: Brazil Cinefest 2020.', 
          'Official Selection: International New York Film Festival, 2020', 
          'Official Selection: New York Lift-off Film Festival, 2020',
          'Best Cinematography, Music Video Category, Pantalla De Cristal Awards 2019.'
        ]
      },
      {
        id: 'reservas_producer',
        title: 'RESERVAS NATURALES',
        category: lang === 'es' ? 'PRODUCTOR' : 'PRODUCER',
        year: '2018',
        genre: lang === 'es' ? 'Ficción' : 'Fiction',
        duration: '20 min',
        director: 'Alejandro Pedregal',
        producer: 'Alejandro Pedregal / Edgar A. Romero / André Demony',
        dop: 'Edgar A. Romero',
        productionHouse: 'Aberración Óptica / Neurus Films / Rare Window',
        country: lang === 'es' ? 'México / Finlandia / España' : 'Mexico / Finland / Spain',
        movieUrl: 'https://vimeo.com/245945321?share=copy&fl=sv&fe=ci',
        imdbUrl: 'https://m.imdb.com/title/tt9130918/?ref_=tt_mv_close',
        poster: `https://lh3.googleusercontent.com/d/1mjUucFFjvOSsAJPwDv8Rb5LYlkoZam9T`,
        heroImage: `https://lh3.googleusercontent.com/d/1mMzVdnOWvGN0_WYkXYxTdO6lcF7gdF5k`,
        trailerUrl: 'https://vimeo.com/245945321?share=copy&fl=sv&fe=ci',
        description: lang === 'es'
          ? 'Un altercado fortuito entre un empleado de limpieza y una ejecutiva en un lujoso hotel de la CDMX detona una crisis que expone las invisibles cadenas de dominación social.'
          : 'A chance altercation between a cleaning employee and an executive in a luxury hotel in Mexico City triggers a crisis that exposes the invisible chains of social domination.',
        stills: ['1MNZflKqj41bbGlrrlgpTncp2-xiQWh5j', '1hOw3Z2QyEprUg8rBfKPAM52fBy3wmACt', '1CR2hcwC7ug4w4Tb2TWEgJBhQylat5wFB', '1GG0STWjfKbLf9EtOOPZ_V81c7kpdBxTI', '13jiKYCyan07IekznQAuEPM-A6prj_NSF', '1db1KY23hjicV4n3mwh6_rkWXgK2m-RVA', '1O-F58w1RVdXBfX9BQHxOz7g-67JUPXNb', '1mMzVdnOWvGN0_WYkXYxTdO6lcF7gdF5k'],
        makingOf: ['1bWTFHOEugTTXdHW7YBO9TY3XiSJfk3f1', '15SBkS0JZNil1M1nRw8CjtDEY5fMZK951', '1vGtWDzrCQ9ohkb8cUSZPYywQUWnym3nd', '1nMDTloK8l4DvMImJjdcGbwMB6elwy8Pj', '18_mEJmahLpzIW59w6I1q1nMby15AGKnM', '1heCICsDtOAio5JKF8lSNh9Bd0KoGF6lM']
      }
    ]
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Red+Hat+Mono:wght@400;700&family=Source+Serif+4:ital,wght@0,300;0,400;0,600;1,400&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let timer;
    if (view === 'HOME') {
      timer = setInterval(() => setCurrentImageIndex((p) => (p + 1) % heroImages.length), 3750);
    }
    return () => clearInterval(timer);
  }, [view, heroImages.length]);

  const handleRoleClick = (role) => {
    setActiveRole(role);
    setView('GALLERY');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProjectClick = (project) => {
    if (project.isTV) return;
    setSelectedProject(project);
    setView('PROJECT');
    setGalleryTab('stills');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Compensación de altura de Navbar fija
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const scrollToGallery = (tab) => {
    setGalleryTab(tab);
    setTimeout(() => {
      galleryRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Selector de idioma reutilizable
  const LangSelector = () => (
    <div className="flex gap-2 ml-4 bg-white/5 p-1 rounded-full border border-white/10 items-center">
      <button onClick={() => setLang('es')} className={`px-2 py-0.5 rounded-full text-[9px] transition-all font-bold ${lang === 'es' ? 'bg-[#3b82f6] text-white' : 'opacity-40 hover:opacity-100'}`}>ES</button>
      <button onClick={() => setLang('en')} className={`px-2 py-0.5 rounded-full text-[9px] transition-all font-bold ${lang === 'en' ? 'bg-[#3b82f6] text-white' : 'opacity-40 hover:opacity-100'}`}>EN</button>
    </div>
  );

  // Navbar unificada única, 100% activa todo el tiempo, sin eventos de bloqueo
  const Navbar = () => (
    <nav className={`fixed top-0 w-full z-[200] transition-all duration-300 ${isScrolled || view !== 'HOME' ? 'bg-[#121212]/95 backdrop-blur-md border-b border-white/5 shadow-lg h-16 md:h-20 translate-y-0 opacity-100' : 'bg-transparent h-20 translate-y-0 opacity-100'} flex items-center`}>
      <div className="w-full px-8 md:px-12 flex justify-between items-center">
        <div className="flex items-center">
          <div className="font-['Red_Hat_Mono'] text-xs md:text-sm font-bold tracking-[0.3em] uppercase cursor-pointer text-white hover:text-[#3b82f6] transition-colors" onClick={handleNavbarHomeClick}>EDGAR A. ROMERO</div>
          <LangSelector />
        </div>
        <div className="hidden md:flex gap-10 font-['Red_Hat_Mono'] text-[10px] uppercase tracking-[0.5em] text-white/70">
          <button onClick={() => handleNavbarRoleClick('Director')} className={`hover:text-[#3b82f6] transition-colors ${activeRole === 'Director' && view === 'GALLERY' ? 'text-[#3b82f6] font-bold opacity-100' : ''}`}>{t[lang].nav.dir}</button>
          <button onClick={() => handleNavbarRoleClick('DP')} className={`hover:text-[#3b82f6] transition-colors ${activeRole === 'DP' && view === 'GALLERY' ? 'text-[#3b82f6] font-bold opacity-100' : ''}`}>{t[lang].nav.dp}</button>
          <button onClick={() => handleNavbarRoleClick('Producer')} className={`hover:text-[#3b82f6] transition-colors ${activeRole === 'Producer' && view === 'GALLERY' ? 'text-[#3b82f6] font-bold opacity-100' : ''}`}>{t[lang].nav.prod}</button>
        </div>
        <div className="flex gap-8 font-['Red_Hat_Mono'] text-[10px] uppercase tracking-[0.3em] text-white/70">
          <button onClick={handleNavbarBioClick} className="hover:text-[#3b82f6] transition-colors uppercase">{t[lang].nav.bio}</button>
          <button onClick={handleNavbarContactClick} className="hover:text-[#3b82f6] transition-colors uppercase">{t[lang].nav.contact}</button>
        </div>
      </div>
    </nav>
  );

  const HomeView = () => (
    <div className="flex flex-col bg-[#171717]">
      <header className="relative h-screen w-full flex flex-col bg-black overflow-hidden justify-between">
        {/* Espacio para compensar el Navbar superior transparente */}
        <div className="h-20 w-full" />
        
        {/* Carrusel de fondo absoluto */}
        <div className="absolute inset-0 z-0 bg-black">
          {heroImages.map((img, index) => (
            <div key={index} className={`absolute inset-0 transition-opacity duration-1000 ease-in-out bg-center bg-cover ${index === currentImageIndex ? 'opacity-80' : 'opacity-0'}`} style={{ backgroundImage: `url('${img}')` }} />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30 z-10" />
        </div>
        
        {/* Bloque inferior con CTA de Demo y Subtítulo */}
        <div className="h-[25vh] bg-transparent z-40 relative flex items-end justify-between px-8 md:px-12 pb-12">
           <div className="flex flex-col items-start gap-4 z-50 pointer-events-auto max-w-2xl">
              <button 
                onClick={() => window.open('https://vimeo.com/989406438/2cd24db104', '_blank')}
                className="px-10 py-5 bg-[#3b82f6] text-white text-[10px] font-['Red_Hat_Mono'] uppercase tracking-[0.3em] font-bold hover:bg-blue-600 transition-all flex items-center gap-3 shadow-xl"
              >
                {t[lang].home.demo} <Play size={14} fill="currentColor" />
              </button>
              <p className="text-[10px] md:text-xs font-['Red_Hat_Mono'] opacity-60 tracking-[0.2em] uppercase leading-relaxed italic">{t[lang].home.heroSub}<span className="text-[#3b82f6] not-italic">.</span></p>
           </div>
           <div className="ml-auto animate-bounce opacity-20 cursor-pointer pb-2" onClick={() => scrollToSection('work')}>
             <ChevronDown size={24} className="text-white" />
           </div>
        </div>
      </header>
      
      {/* Sección de Especialidades (Triple threat) */}
      <section id="work" className="py-32 px-6 md:px-12 bg-[#171717]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {[ {id:'Director', n:'01', t:t[lang].home.creativeTitle, d:t[lang].home.creativeDesc},
               {id:'DP', n:'02', t:t[lang].home.technicalTitle, d:t[lang].home.technicalDesc},
               {id:'Producer', n:'03', t:t[lang].home.strategyTitle, d:t[lang].home.strategyDesc}
            ].map(r => (
              <div key={r.id} className="bg-[#262626] border border-white/5 p-12 flex flex-col h-full hover:border-[#3b82f6] transition-all group duration-500">
                <div className="flex justify-between items-start mb-12">
                  <div className="space-y-1">
                    <span className="text-4xl font-['Red_Hat_Mono'] font-bold opacity-10 group-hover:opacity-100 group-hover:text-[#3b82f6] transition-all">{r.n}</span>
                    <p className="text-[10px] font-['Red_Hat_Mono'] uppercase tracking-[0.4em] opacity-40">{r.t}</p>
                  </div>
                  {r.id === 'Director' ? <Film className="opacity-20 group-hover:opacity-100 group-hover:text-[#3b82f6]" size={32}/> : r.id === 'DP' ? <Camera className="opacity-20 group-hover:opacity-100 group-hover:text-[#3b82f6]" size={32}/> : <Briefcase className="opacity-20 group-hover:opacity-100 group-hover:text-[#3b82f6]" size={32}/>}
                </div>
                <h3 className="text-3xl font-['Red_Hat_Mono'] font-bold tracking-tighter uppercase mb-8">{r.id === 'DP' ? t[lang].nav.dp : t[lang].roles[r.id]}</h3>
                <p className="font-['Source_Serif_4'] italic text-lg opacity-80 leading-snug flex-grow">{r.d}</p>
                <button onClick={() => handleRoleClick(r.id)} className="mt-12 inline-flex items-center gap-3 px-6 py-3 bg-[#3b82f6] hover:bg-[#1e3a8a] text-white text-[10px] font-['Red_Hat_Mono'] uppercase tracking-widest font-bold transition-all">{t[lang].home.viewFilm} <ArrowRight size={14} /></button>
              </div>
            ))}
        </div>
      </section>

      {/* Sección Biografía */}
      <section id="about" className="py-40 container mx-auto px-6 bg-[#171717]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
            <div className="lg:col-span-5 relative aspect-[3/4] bg-[#262626] border border-white/5 flex items-center justify-center overflow-hidden group">
              <img 
                src="https://lh3.googleusercontent.com/d/1A1BfcHBs5uGsXOrkZ5deHPcPiW6xJTuX" 
                alt="Edgar A. Romero" 
                className="w-full h-full object-contain bg-black grayscale hover:grayscale-0 transition-all duration-700 ease-in-out" 
                onError={(e) => { e.target.src = "https://via.placeholder.com/600x800/262626/3b82f6?text=Edgar+A.+Romero"; }}
              />
              <div className="absolute -bottom-8 -right-8 w-40 h-40 border-r border-b border-[#3b82f6]/30 -z-0"></div>
            </div>
            <div className="lg:col-span-7">
              <h2 className="text-[#3b82f6] font-['Red_Hat_Mono'] text-[10px] uppercase tracking-[0.5em] mb-10 flex items-center gap-4"><span className="w-8 h-[1px] bg-[#3b82f6]"></span>{t[lang].home.bioTitle}</h2>
              <p className="text-2xl md:text-4xl italic font-light leading-snug mb-12 text-[#e5e5e5]"> 
                "{t[lang].home.quotePart1} <span className="text-[#3b82f6] not-italic font-bold tracking-[0.1em] text-3xl md:text-5xl">{t[lang].home.quotePart2}</span> {t[lang].home.quotePart3} <span className="text-[#3b82f6] not-italic font-bold tracking-[0.1em] text-3xl md:text-5xl">{t[lang].home.quotePart4}</span>." 
              </p>
              <div className="space-y-8 text-base opacity-70 leading-relaxed font-light">
                {lang === 'es' ? (
                  <>
                    <p>Egresado de la prestigiada Escuela Internacional de Cine y Televisión (EICTV) en Cuba, con especialidad en Dirección de Fotografía, Edgar A. Romero cuenta con más de 15 años de trayectoria. Su trabajo transita con fluidez entre el cine, la televisión y los nuevos medios, colaborando con marcas globales como <span className="text-white font-semibold">Sony, MTV, MAX y Telemundo</span>.</p>
                    <p>Como director, su enfoque en narrativas de alta carga simbólica y compromiso social le ha valido el reconocimiento internacional. Su cortometraje "Bajo el último techo" (IMCINE) recorrió más de 40 festivales, mientras que "Expiación" obtuvo selecciones oficiales en <span className="text-white font-semibold">Morelia, Habana e ICARO</span>, y una Mención Especial en Barcelona (2021).</p>
                    <p>Su versatilidad técnica le ha permitido liderar cámaras en reality shows para <span className="text-white font-semibold">Disney+, Paramount+ y VIX</span>, además de coproducir obras premiadas en <span className="text-white font-semibold">SXSW Austin</span> como "Receta no incluida". Desde la productora Aberración Óptica, gestiona proyectos que equilibran la calidad artística con la viabilidad técnica y financiera.</p>
                  </>
                ) : (
                  <>
                    <p>A graduate of the prestigious International School of Film and Television (EICTV) in Cuba, specializing in Cinematography, Edgar A. Romero has a career spanning over 15 years. His work flows seamlessly between film, television, and new media, collaborating with global brands such as <span className="text-white font-semibold">Sony, MTV, MAX, and Telemundo</span>.</p>
                    <p>As a director, his focus on narratives with high symbolic charge and social commitment has earned him international recognition. His short film "Bajo el último techo" (IMCINE) toured more than 40 festivals, while "Expiación" earned official selections in <span className="text-white font-semibold">Morelia, Havana, and ICARO</span>, and a Special Mention in Barcelona (2021).</p>
                    <p>His technical versatility has allowed him to lead cameras on reality shows for <span className="text-white font-semibold">Disney+, Paramount+, and VIX</span>, in addition to co-producing award-winning works at <span className="text-white font-semibold">SXSW Austin</span> such as "Receta no incluida". Through his production house Aberración Óptica, he manages projects that balance artistic quality with technical and financial viability.</p>
                  </>
                )}
              </div>
            </div>
        </div>
      </section>
    </div>
  );

  const GalleryView = () => {
    const mainProjects = projectsData[activeRole].filter(p => !p.isTV);
    const tvProjects = projectsData[activeRole].filter(p => p.isTV);

    return (
      <section className="min-h-screen bg-[#171717] pt-32 pb-20 px-8 animate-in fade-in duration-700">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <button onClick={() => setView('HOME')} className="text-[#3b82f6] hover:underline uppercase text-[10px] tracking-[0.3em] font-['Red_Hat_Mono']">Inicio / Home</button>
            <span className="opacity-20">/</span>
            <h2 className="text-2xl font-['Red_Hat_Mono'] uppercase tracking-[0.4em] font-bold">{activeRole === 'DP' ? t[lang].nav.dp : t[lang].roles[activeRole]} {lang === 'es' ? 'Proyectos' : 'Projects'}</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-24">
            {mainProjects.map((proj) => (
              <div key={proj.id} onClick={() => handleProjectClick(proj)} className="group cursor-pointer space-y-6">
                <div className="aspect-[2/3] bg-[#262626] border border-white/5 overflow-hidden relative">
                  <img 
                    src={proj.poster} 
                    alt={proj.title} 
                    className="w-full h-full object-contain bg-black grayscale hover:grayscale-0 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-60 group-hover:opacity-100" 
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all duration-500" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xl font-['Red_Hat_Mono'] font-bold uppercase tracking-tighter text-white group-hover:text-[#3b82f6] transition-colors">{proj.title}</h4>
                    <span className="text-[10px] font-['Red_Hat_Mono'] opacity-40">{proj.year}</span>
                  </div>
                  <p className="text-xs uppercase tracking-widest text-[#3b82f6] font-bold">{proj.category}</p>
                </div>
              </div>
            ))}
          </div>
          
          {tvProjects.length > 0 && (
            <div className="space-y-16">
              <div className="flex items-center gap-6"><h3 className="text-4xl font-['Red_Hat_Mono'] font-bold tracking-[0.2em] opacity-20">TV</h3><div className="h-[1px] flex-grow bg-white/5"></div></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {tvProjects.map((proj) => (
                  <div key={proj.id} className="bg-[#262626]/50 border border-white/5 p-6 group transition-all hover:border-white/20">
                    <div className="aspect-[3/4] mb-6 overflow-hidden bg-black">
                      <img 
                        src={proj.poster} 
                        alt={proj.title} 
                        className="w-full h-full object-contain grayscale hover:grayscale-0 group-hover:grayscale-0 opacity-50 group-hover:opacity-100 transition-all duration-500" 
                      />
                    </div>
                    <h4 className="text-sm font-['Red_Hat_Mono'] font-bold uppercase tracking-widest mb-2 line-clamp-1">{proj.title}</h4>
                    <p className="text-[10px] text-[#3b82f6] font-bold uppercase mb-1">{proj.category}</p>
                    <p className="text-[10px] font-['Red_Hat_Mono'] opacity-40 uppercase">{proj.year}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    );
  };

  const ProjectView = () => {
    if (!selectedProject) return null;
    
    // Lista de ids que usan redirección externa de video o player propio
    const isExternalTrailer = ['reservas', 'tepemaxalco', 'artesanos', 'bajo-techo', 'nos_pintamos_solas', 'm_is_for_merry', 'catrina'].some(id => selectedProject.id.includes(id));
    
    // Determinar la etiqueta dinámica del trailer según el proyecto seleccionado
    const getTrailerButtonLabel = () => {
      if (selectedProject.id.includes('catrina')) {
        return lang === 'es' ? 'VER VIDEOCLIP' : 'WATCH MUSIC VIDEO';
      }
      if (selectedProject.id.includes('reservas') || selectedProject.id.includes('m_is_for_merry')) {
        return lang === 'es' ? 'VER OBRA' : 'WATCH WORK';
      }
      return lang === 'es' ? 'ABRIR TRAILER' : 'OPEN TRAILER';
    };

    const galleryItems = galleryTab === 'stills' 
      ? (selectedProject.stills || []) 
      : (selectedProject.makingOf || []);

    const hasMakingOf = selectedProject.makingOf && selectedProject.makingOf.length > 0;

    return (
      <section className="min-h-screen bg-[#171717] pt-24 animate-in fade-in duration-700">
        {/* Banner de Video/Visual superior */}
        <div className="w-full aspect-video bg-black relative flex items-center justify-center overflow-hidden group border-b border-white/5">
          {isExternalTrailer ? (
            <a href={selectedProject.trailerUrl || selectedProject.movieUrl} target="_blank" rel="noopener noreferrer" className="absolute inset-0 block cursor-pointer">
              <div className="absolute inset-0 bg-cover bg-center opacity-60 group-hover:opacity-85 transition-opacity" style={{ backgroundImage: `url('${selectedProject.heroImage || selectedProject.poster}')` }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 border border-white/50 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-white/10 transition-all bg-black/20 backdrop-blur-sm">
                  <Play fill="white" className="ml-2 text-white animate-pulse" size={40} />
                </div>
              </div>
              <div className="absolute bottom-10 right-10 bg-[#3b82f6] hover:bg-blue-600 px-6 py-3 text-white border border-white/10 text-[10px] uppercase tracking-widest font-['Red_Hat_Mono'] font-bold transition-all shadow-lg flex items-center gap-2">
                {getTrailerButtonLabel()} <ExternalLink size={12} />
              </div>
            </a>
          ) : <VideoPlayer url={selectedProject.trailerUrl} title={selectedProject.title} />}
        </div>
        
        {/* Contenido principal detallado */}
        <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div className="aspect-[2/3] bg-neutral-900 border border-white/5 relative group overflow-hidden shadow-2xl">
               <img 
                 src={selectedProject.poster} 
                 className="w-full h-full object-contain bg-black grayscale hover:grayscale-0 transition-all duration-700 opacity-80 hover:opacity-100 cursor-zoom-in" 
                 alt="Poster" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-transparent pointer-events-none" />
               <div className="absolute bottom-10 left-10">
                  <h2 className="text-5xl font-['Red_Hat_Mono'] font-bold uppercase tracking-tighter leading-none mb-4">{selectedProject.title}</h2>
                  <div className="flex flex-wrap gap-4 text-[10px] font-['Red_Hat_Mono'] uppercase tracking-widest opacity-60">
                    <span className="flex items-center gap-2"><Calendar size={12} /> {selectedProject.year}</span>
                    {selectedProject.duration && <span className="flex items-center gap-2"><Clock size={12} /> {selectedProject.duration}</span>}
                    {selectedProject.country && <span className="flex items-center gap-2"><Globe size={12} /> {selectedProject.country}</span>}
                  </div>
               </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-[#3b82f6] font-['Red_Hat_Mono'] text-[10px] uppercase tracking-[0.4em] mb-4 flex items-center gap-3"><Info size={14} /> {t[lang].project.synopsis}</h3>
              <p className="font-['Source_Serif_4'] text-2xl italic leading-relaxed text-[#e5e5e5] opacity-90">{selectedProject.description}</p>
            </div>
          </div>
          
          <div className="flex flex-col justify-start space-y-16">
            <div className="space-y-8">
              <h3 className="text-[#3b82f6] font-['Red_Hat_Mono'] text-[10px] uppercase tracking-[0.4em] border-b border-white/10 pb-4">{t[lang].project.specs}</h3>
              <div className="grid grid-cols-1 gap-6">
                 {[ 
                   {label: t[lang].project.director, v: selectedProject.director},
                   {label: lang === 'es' ? 'Productor Ejecutivo' : 'Executive Producer', v: selectedProject.executiveProducer},
                   {label: t[lang].project.producer, v: selectedProject.producer}, 
                   {label: t[lang].project.dp, v: selectedProject.dop}, 
                   {label: t[lang].project.production, v: selectedProject.productionHouse}
                 ].map((i, idx) => i.v && (
                   <div key={idx} className="flex items-center gap-4 text-xs font-['Red_Hat_Mono'] border-b border-white/5 pb-4 group">
                     <span className="opacity-40 uppercase w-32 shrink-0">{i.label}</span>
                     <span className="font-bold uppercase tracking-widest text-white group-hover:text-[#3b82f6] transition-colors">{i.v}</span>
                   </div>
                 ))}
              </div>
            </div>
            
            {selectedProject.awards && (
              <div className="space-y-8">
                <h3 className="text-[#3b82f6] font-['Red_Hat_Mono'] text-[10px] uppercase tracking-[0.4em] border-b border-white/10 pb-4 flex items-center gap-3"><Award size={16} /> {t[lang].project.awards}</h3>
                <ul className="space-y-6">
                  {selectedProject.awards.map((a, idx) => (
                    <li key={idx} className="flex gap-4 group">
                      <span className="text-[#3b82f6] font-bold opacity-30 group-hover:opacity-100">•</span>
                      <p className="text-sm font-['Red_Hat_Mono'] opacity-60 leading-relaxed group-hover:opacity-100 italic">{a}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            <div className="pt-10 space-y-4">
              <div className={`grid ${hasMakingOf ? 'grid-cols-2' : 'grid-cols-1'} gap-4`}>
                <button onClick={() => scrollToGallery('stills')} className={`flex items-center justify-center gap-3 py-4 border border-white/10 transition-all text-[9px] uppercase tracking-widest font-['Red_Hat_Mono'] ${galleryTab === 'stills' ? 'bg-white/10 border-[#3b82f6] text-white' : 'hover:bg-white/5 text-white/60'}`}><ImageIcon size={14} /> {lang === 'es' ? 'Galería Stills' : 'Stills Gallery'}</button>
                {hasMakingOf && (
                  <button onClick={() => scrollToGallery('makingOf')} className={`flex items-center justify-center gap-3 py-4 border border-white/10 transition-all text-[9px] uppercase tracking-widest font-['Red_Hat_Mono'] ${galleryTab === 'makingOf' ? 'bg-white/10 border-[#3b82f6] text-white' : 'hover:bg-white/5 text-white/60'}`}><Monitor size={14} /> {lang === 'es' ? 'Detrás de Cámaras' : 'Making Of'}</button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedProject.vimeoUrl && selectedProject.movieUrl ? (
                  <>
                    <a href={selectedProject.vimeoUrl} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 py-4 bg-[#3b82f6] hover:bg-blue-600 text-white text-[9px] uppercase tracking-widest font-bold font-['Red_Hat_Mono'] transition-colors shadow-md">
                      {lang === 'es' ? 'VER OBRA' : 'WATCH WORK'} <ExternalLink size={12} />
                    </a>
                    <a href={selectedProject.movieUrl} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 py-4 bg-purple-700 hover:bg-purple-800 text-white text-[9px] uppercase tracking-widest font-bold font-['Red_Hat_Mono'] transition-colors shadow-md">
                      NUESTRO CINE <ExternalLink size={12} />
                    </a>
                  </>
                ) : (
                  selectedProject.movieUrl && (
                    <a href={selectedProject.movieUrl} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 py-4 bg-[#3b82f6] hover:bg-blue-600 text-white text-[9px] uppercase tracking-widest font-bold font-['Red_Hat_Mono'] transition-colors shadow-md">
                      {t[lang].project.watch} <ExternalLink size={12} />
                    </a>
                  )
                )}
                {selectedProject.imdbUrl && <a href={selectedProject.imdbUrl} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 py-4 bg-yellow-600 hover:bg-yellow-700 text-white text-[9px] uppercase tracking-widest font-bold font-['Red_Hat_Mono'] transition-colors shadow-md">IMDb <ExternalLink size={12} /></a>}
              </div>
              <button onClick={() => { setView('GALLERY'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="w-full py-8 text-[9px] uppercase tracking-[0.6em] opacity-20 hover:opacity-100 transition-opacity font-['Red_Hat_Mono']">[ {t[lang].project.back} ]</button>
            </div>
          </div>
        </div>
        
        {/* Galería Dinámica */}
        <div ref={galleryRef} className="bg-black/20 py-20 border-t border-white/5 scroll-mt-24">
           <div className="max-w-7xl mx-auto px-6">
              <h4 className="text-[10px] uppercase tracking-[0.5em] font-['Red_Hat_Mono'] opacity-40 mb-10 text-center">Visual Archive: {galleryTab === 'stills' ? 'Stills Gallery' : 'Making Of Content'}</h4>
              {galleryItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {galleryItems.map((id, idx) => (
                    <div key={idx} className="aspect-video bg-[#262626] overflow-hidden group border border-white/5 shadow-md">
                      <img 
                        src={`https://lh3.googleusercontent.com/d/${id}`} 
                        className="w-full h-full object-cover grayscale hover:grayscale-0 group-hover:grayscale-0 transition-all duration-700 cursor-zoom-in group-hover:scale-105" 
                        alt="Gallery Item" 
                        onError={(e) => { e.target.src = "https://via.placeholder.com/600x400/262626/3b82f6?text=Preview+Unavailable"; }}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 opacity-20">
                   <Library size={48} className="mx-auto mb-4" />
                   <p className="text-[10px] uppercase tracking-widest">No hay contenido adicional para esta sección / Content unavailable</p>
                </div>
              )}
           </div>
        </div>
      </section>
    );
  };

  return (
    <div className="min-h-screen bg-[#171717] text-[#e5e5e5] selection:bg-[#3b82f6] selection:text-white">
      <Navbar />
      <main>
        {view === 'HOME' && <HomeView />} 
        {view === 'GALLERY' && <GalleryView />} 
        {view === 'PROJECT' && <ProjectView />}
      </main>
      
      {/* Footer / Contacto */}
      <footer id="contact" className="py-20 border-t border-white/5 bg-[#0e0e0e] text-center">
        <h2 className="font-['Red_Hat_Mono'] text-4xl md:text-5xl font-bold mb-12 tracking-tighter uppercase text-white">{t[lang].footer.ready}</h2>
        <div className="flex flex-col md:flex-row justify-center gap-10 text-[10px] uppercase tracking-[0.4em] font-['Red_Hat_Mono'] mb-12 opacity-50">
          <a href="mailto:edgararomeronav@gmail.com" className="hover:text-[#3b82f6] transition-colors">edgararomeronav@gmail.com</a>
          <a href="tel:5563172017" className="hover:text-[#3b82f6] transition-colors">+(55) 6317 2017</a>
        </div>
        <p className="text-[9px] uppercase tracking-[0.6em] opacity-20 font-['Red_Hat_Mono']">{t[lang].footer.rights}</p>
      </footer>
    </div>
  );
};

export default App;

export type Language = 'it' | 'en' | 'fr' | 'es' | 'de' | 'zh';

export const TRANSLATIONS: Record<Language, any> = {
  it: {
    nav: { home: 'Home', characters: 'Protagonisti', chat: 'Chat AI', stories: 'Studio', gallery: 'Gallery' },
    hero: {
      tag: 'pagina web ufficiale',
      headline: 'MADDY & MATTY',
      sub: 'Dalla WBStory al tuo schermo. Creatività, sfide e vibrazioni pure ogni singolo giorno.',
      ctaChat: 'PARLA CON NOI ✨',
      ctaStories: 'VAI ALLO STUDIO'
    },
    about: {
      tag: 'The Madeddis Story',
      headline: 'Oltre lo Schermo',
      p1: 'Siamo Maddy e Matty, i gemelli che hanno trasformato la creatività digitale in una missione quotidiana. La nostra storia non è fatta solo di numeri, ma di connessioni reali con la nostra Crew.',
      p2: 'Dalla regia dei nostri video alla scrittura delle storie che amate, ogni pezzetto della WBStory è una parte di noi.',
      cta: 'SCOPRI I NOSTRI TRAITS'
    },
    identity: {
      headline: 'TWIN IDENTITY',
      sub: 'Due menti, un\'unica visione.',
      synergyTitle: 'IL SEGRETO? LA SINERGIA ⚡️',
      synergyDesc: 'Maddy porta il caos creativo, Matty la struttura e l\'ironia. Insieme creano la WBStory.'
    },
    hub: {
      headline: 'Social Hub',
      sub: 'Unisciti alla nostra community globale.',
      online: 'Crew Online'
    },
    gallery: {
      headline: 'WB GALLERY',
      sub: 'I momenti migliori catturati per la Crew.',
      viewImage: 'INGRANDISCI'
    },
    cta: {
      headline: 'Entra nel Crew Hub',
      sub: 'Sei pronto a decidere cosa succederà nel prossimo video? La nostra AI Assistant è pronta.',
      chatBtn: 'CHAT CON I TWINS ✨',
      storyBtn: 'CREA CONTENUTI'
    },
    chat: {
      welcome: 'Ciao! Sono l\'AI di Maddy & Matty! Di cosa vogliamo parlare oggi? ✨',
      placeholder: 'Chiedi qualcosa a Maddy & Matty...',
      online: 'AI Online'
    },
    stories: {
      headline: 'WB Creator Studio',
      tabStory: 'Script Generator',
      tabVideo: 'Video Trailer (Veo)',
      label: 'Il tuo spunto creativo',
      placeholder: 'Maddy e Matty scoprono una porta segreta...',
      btn: 'GENERA WBSTORY ✨',
      btnVideo: 'GENERA TRAILER VIDEO 🎬',
      loading: 'SCRITTURA IN CORSO...',
      loadingVideo: 'IL REGISTA AI STA LAVORANDO...',
      videoNotice: 'La generazione video richiede circa 2-3 minuti. Non chiudere la pagina!',
      apiKeyRequired: 'Per generare video è necessario selezionare una chiave API a pagamento.',
      apiKeyBtn: 'Seleziona Chiave API',
      output: 'Nuovo Episodio Generato'
    }
  },
  en: {
    nav: { home: 'Home', characters: 'Protagonists', chat: 'AI Chat', stories: 'Studio', gallery: 'Gallery' },
    hero: {
      tag: 'Official Web Page',
      headline: 'MADDY & MATTY',
      sub: 'From WBStory to your screen. Creativity, challenges, and pure vibes every single day.',
      ctaChat: 'CHAT WITH US ✨',
      ctaStories: 'GO TO STUDIO'
    },
    about: {
      tag: 'The Madeddis Story',
      headline: 'Beyond the Screen',
      p1: 'We are Maddy and Matty, twins who turned digital creativity into a daily mission. Our story isn\'t just about numbers, but real connections with our Crew.',
      p2: 'From directing our videos to writing the stories you love, every piece of WBStory is a part of us.',
      cta: 'DISCOVER OUR TRAITS'
    },
    identity: {
      headline: 'TWIN IDENTITY',
      sub: 'Two minds, one vision.',
      synergyTitle: 'THE SECRET? SYNERGY ⚡️',
      synergyDesc: 'Maddy brings creative chaos, Matty brings structure and irony. Together they create WBStory.'
    },
    hub: {
      headline: 'Social Hub',
      sub: 'Join our global community.',
      online: 'Crew Online'
    },
    gallery: {
      headline: 'WB GALLERY',
      sub: 'Best moments captured for the Crew.',
      viewImage: 'ENLARGE'
    },
    cta: {
      headline: 'Join the Crew Hub',
      sub: 'Ready to decide what happens in the next video? Our AI Assistant is ready.',
      chatBtn: 'CHAT WITH TWINS ✨',
      storyBtn: 'CREATE CONTENT'
    },
    chat: {
      welcome: 'Hi! I\'m the Maddy & Matty AI! What shall we talk about today? ✨',
      placeholder: 'Ask Maddy & Matty something...',
      online: 'AI Online'
    },
    stories: {
      headline: 'WB Creator Studio',
      tabStory: 'Script Generator',
      tabVideo: 'Video Trailer (Veo)',
      label: 'Your creative prompt',
      placeholder: 'Maddy and Matty find a secret door...',
      btn: 'GENERATE WBSTORY ✨',
      btnVideo: 'GENERATE VIDEO TRAILER 🎬',
      loading: 'WRITING...',
      loadingVideo: 'AI DIRECTOR AT WORK...',
      videoNotice: 'Video generation takes about 2-3 minutes. Please stay on this page!',
      apiKeyRequired: 'To generate videos, you need to select a paid API key.',
      apiKeyBtn: 'Select API Key',
      output: 'New Episode Generated'
    }
  },
  fr: {
    nav: { home: 'Accueil', characters: 'Protagonistes', chat: 'Chat IA', stories: 'Studio', gallery: 'Galerie' },
    hero: {
      tag: 'Page Web Officielle',
      headline: 'MADDY & MATTY',
      sub: 'De WBStory à votre écran. Créativité, défis et ondes positives chaque jour.',
      ctaChat: 'DISCUTER AVEC NOUS ✨',
      ctaStories: 'ALLER AU STUDIO'
    },
    about: {
      tag: 'L\'Histoire des Madeddis',
      headline: 'Au-delà de l\'Écran',
      p1: 'Nous sommes Maddy et Matty, les jumeaux qui ont fait de la créativité numérique une mission quotidienne.',
      p2: 'De la réalisation de nos vidéos à l\'écriture des histoires que vous aimez.',
      cta: 'DÉCOUVRIR NOS TRAITS'
    },
    identity: {
      headline: 'IDENTITÉ GÉMÉLLAIRE',
      sub: 'Deux esprits, une seule vision.',
      synergyTitle: 'LE SECRET ? LA SYNERGIE ⚡️',
      synergyDesc: 'Maddy apporte le chaos créatif, Matty la structure et l\'ironie.'
    },
    hub: {
      headline: 'Hub Social',
      sub: 'Rejoignez notre communauté mondiale.',
      online: 'Équipage en Ligne'
    },
    gallery: {
      headline: 'WB GALERIE',
      sub: 'Les meilleurs moments capturés pour l\'équipe.',
      viewImage: 'AGRANDIR'
    },
    cta: {
      headline: 'Rejoindre le Crew Hub',
      sub: 'Prêt à décider de la suite ? Notre assistant IA est prêt.',
      chatBtn: 'CHAT AVEC LES JUMEAUX ✨',
      storyBtn: 'CRÉER DU CONTENU'
    },
    chat: {
      welcome: 'Salut ! Je suis l\'IA de Maddy & Matty ! De quoi voulons-nous parler ? ✨',
      placeholder: 'Demandez quelque chose à Maddy & Matty...',
      online: 'IA en Ligne'
    },
    stories: {
      headline: 'WB Creator Studio',
      tabStory: 'Générateur de Script',
      tabVideo: 'Bande-annonce Vidéo (Veo)',
      label: 'Votre idée créative',
      placeholder: 'Maddy et Matty trouvent une porte secrète...',
      btn: 'GÉNÉRER WBSTORY ✨',
      btnVideo: 'GÉNÉRER BANDE-ANNONCE 🎬',
      loading: 'ÉCRITURE...',
      loadingVideo: 'RÉALISATEUR IA AU TRAVAIL...',
      videoNotice: 'La génération vidéo prend 2-3 minutes. Ne quittez pas !',
      apiKeyRequired: 'Clé API payante requise pour la vidéo.',
      apiKeyBtn: 'Choisir la clé API',
      output: 'Nouvel Épisode Généré'
    }
  },
  es: {
    nav: { home: 'Inicio', characters: 'Protagonistas', chat: 'Chat IA', stories: 'Estudio', gallery: 'Galería' },
    hero: {
      tag: 'Página Web Oficial',
      headline: 'MADDY & MATTY',
      sub: 'De WBStory a tu pantalla. Creatividad, desafíos y vibras puras cada día.',
      ctaChat: 'CHATEA CON NOSOTROS ✨',
      ctaStories: 'IR AL ESTUDIO'
    },
    about: {
      tag: 'La Historia de Madeddis',
      headline: 'Más allá de la Pantalla',
      p1: 'Somos Maddy y Matty, los gemelos que convirtieron la creatividad digital en una misión diaria.',
      p2: 'Desde dirigir nuestros videos hasta escribir las historias que amas.',
      cta: 'DESCUBRE NUESTROS TRAITS'
    },
    identity: {
      headline: 'IDENTIDAD GEMELA',
      sub: 'Dos mentes, una visión.',
      synergyTitle: '¿EL SECRETO? SINERGIA ⚡️',
      synergyDesc: 'Maddy aporta el caos creativo, Matty la estructura y la ironía.'
    },
    hub: {
      headline: 'Hub Social',
      sub: 'Únete a nuestra comunidad global.',
      online: 'Tripulación Online'
    },
    gallery: {
      headline: 'WB GALERÍA',
      sub: 'Los mejores momentos capturados para el equipo.',
      viewImage: 'AMPLIAR'
    },
    cta: {
      headline: 'Únete al Crew Hub',
      sub: '¿Listo para decidir qué pasa después? Nuestra IA está lista.',
      chatBtn: 'CHAT CON LOS GEMELOS ✨',
      storyBtn: 'CREAR CONTENIDO'
    },
    chat: {
      welcome: '¡Hola! ¡Soy la IA de Maddy & Matty! ¿De qué hablamos hoy? ✨',
      placeholder: 'Pregunta algo a Maddy & Matty...',
      online: 'IA Online'
    },
    stories: {
      headline: 'WB Creator Studio',
      tabStory: 'Generador de Script',
      tabVideo: 'Tráiler de Video (Veo)',
      label: 'Tu idea creativa',
      placeholder: 'Maddy y Matty encuentran una puerta secreta...',
      btn: 'GENERAR WBSTORY ✨',
      btnVideo: 'GENERAR TRÁILER 🎬',
      loading: 'ESCRIBIENDO...',
      loadingVideo: 'DIRECTOR IA TRABAJANDO...',
      videoNotice: 'La generación toma 2-3 min. ¡No cierres la página!',
      apiKeyRequired: 'Se requiere clave API de pago.',
      apiKeyBtn: 'Seleccionar Clave API',
      output: 'Nuevo Episodio Generado'
    }
  },
  de: {
    nav: { home: 'Home', characters: 'Protagonisten', chat: 'KI Chat', stories: 'Studio', gallery: 'Galerie' },
    hero: {
      tag: 'Offizielle Webseite',
      headline: 'MADDY & MATTY',
      sub: 'Von WBStory auf deinen Bildschirm. Kreativität, Herausforderungen und pure Vibes jeden Tag.',
      ctaChat: 'CHAT MIT UNS ✨',
      ctaStories: 'ZUM STUDIO'
    },
    about: {
      tag: 'Die Madeddis Story',
      headline: 'Hinter dem Bildschirm',
      p1: 'Wir sind Maddy und Matty, Zwillinge, die digitale Kreativität zur täglichen Mission gemacht haben.',
      p2: 'Vom Regieführen bei unseren Videos bis zum Schreiben der Geschichten, die ihr liebt.',
      cta: 'ENTDECKE UNSERE TRAITS'
    },
    identity: {
      headline: 'ZWILLINGS-IDENTITÄT',
      sub: 'Zwei Köpfe, eine Vision.',
      synergyTitle: 'DAS GEHEIMNIS? SYNERGIE ⚡️',
      synergyDesc: 'Maddy bringt kreatives Chaos, Matty die Struktur und Ironie.'
    },
    hub: {
      headline: 'Social Hub',
      sub: 'Tritt unserer globalen Community bei.',
      online: 'Crew Online'
    },
    gallery: {
      headline: 'WB GALERIE',
      sub: 'Die besten Momente, die für das Team festgehalten wurden.',
      viewImage: 'VERGRÖSSERN'
    },
    cta: {
      headline: 'Tritt dem Crew Hub bei',
      sub: 'Bereit zu entscheiden, was als Nächstes passiert? Unsere KI ist bereit.',
      chatBtn: 'CHAT MIT DEN ZWILLINGEN ✨',
      storyBtn: 'INHALT ERSTELLEN'
    },
    chat: {
      welcome: 'Hallo! Ich bin die Maddy & Matty KI! Worüber sprechen wir heute? ✨',
      placeholder: 'Frag Maddy & Matty anticancer...',
      online: 'KI Online'
    },
    stories: {
      headline: 'WB Creator Studio',
      tabStory: 'Skript-Generator',
      tabVideo: 'Video-Trailer (Veo)',
      label: 'Dein creative Ansatz',
      placeholder: 'Maddy und Matty finden eine Geheimtür...',
      btn: 'WBSTORY GENERIEREN ✨',
      btnVideo: 'TRAILER GENERIEREN 🎬',
      loading: 'SCHREIBE...',
      loadingVideo: 'KI-REGISSEUR AM WERK...',
      videoNotice: 'Videogenerierung dauert 2-3 Min. Bitte warten!',
      apiKeyRequired: 'Kostenpflichtiger API-Key erforderlich.',
      apiKeyBtn: 'Key Auswählen',
      output: 'Neue Episode Generiert'
    }
  },
  zh: {
    nav: { home: '首页', characters: '主角', chat: 'AI 聊天', stories: '创作中心', gallery: '相册' },
    hero: {
      tag: '官方网页',
      headline: 'MADDY & MATTY',
      sub: '从 WBStory 到您的屏幕。每天都有创意、挑战和纯粹的活力。',
      ctaChat: '与我们聊天 ✨',
      ctaStories: '前往创作中心'
    },
    about: {
      tag: 'Madeddis 的故事',
      headline: '屏幕背后',
      p1: '我们是 Maddy 和 Matty，一对将数字创意变为日常使命的双胞胎。',
      p2: '从导演我们的视频到编写您喜爱的故事，WBStory 的每一部分都是我们的一部分。',
      cta: '发现我们的特质'
    },
    identity: {
      headline: '双胞胎身份',
      sub: '两个大脑，一个愿景。',
      synergyTitle: '秘密？协同效应 ⚡️',
      synergyDesc: 'Maddy 带来创意的混乱，Matty 带来结构和讽刺。'
    },
    hub: {
      headline: '社交中心',
      sub: '加入我们的全球社区。',
      online: '在线船员'
    },
    gallery: {
      headline: 'WB 相册',
      sub: '为团队捕捉的最佳时刻。',
      viewImage: '放大'
    },
    cta: {
      headline: '加入船员中心',
      sub: '准备好决定视频的走向了吗？我们的 AI 助手已准备就绪。',
      chatBtn: '与双胞胎聊天 ✨',
      storyBtn: '创作内容'
    },
    chat: {
      welcome: '嗨！我是 Maddy & Matty AI！我们今天聊什么？ ✨',
      placeholder: '问问 Maddy & Matty...',
      online: 'AI 在线'
    },
    stories: {
      headline: 'WB 创作中心',
      tabStory: '剧本生成器',
      tabVideo: '视频预告 (Veo)',
      label: '您的创意提示',
      placeholder: 'Maddy 和 Matty 发现了一扇秘密门...',
      btn: '生成 WBSTORY ✨',
      btnVideo: '生成视频预告 🎬',
      loading: '写作中...',
      loadingVideo: 'AI 导演正在工作...',
      videoNotice: '视频生成需要约 2-3 分钟，请勿关闭页面！',
      apiKeyRequired: '生成视频需要选择付费 API 密钥。',
      apiKeyBtn: '选择 API 密钥',
      output: '新剧集已生成'
    }
  }
};

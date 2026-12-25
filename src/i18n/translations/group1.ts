import type { TranslationDict } from '../types';

export const en: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Gaming & Rewards Portal',
    siteDescription:
      'Discover trending games and dedicated reward pages in one fast, simple portal.',
  },
  common: {
    openGame: 'Open {game}',
    backToGames: 'Back to Games',
    editSelections: 'Edit Selections',
    backToHome: 'Back to Home',
    selectLanguage: 'Select language',
    loadingGame: 'Loading game...',
    loadErrorTitle: 'Could not load game',
    required: 'Required',
    stepOf: 'Step {current} of {total}',
    directEntry: 'Open now',
    gamesAvailableSingular: '{count} game available',
    gamesAvailablePlural: '{count} games available',
  },
  nav: {
    trending: 'Trending',
    howItWorks: 'How it works',
  },
  home: {
    trendingTitle: 'Trending Games',
    trendingSubtitle: 'Pick a game to open its dedicated page and available rewards.',
    emptyGames: 'No games are available right now. Please check back soon.',
    heroEyebrow: 'Fast & simple gaming portal',
    heroTitle: 'A unified hub for game pages & rewards',
    heroSubtitle:
      'Discover trending games, choose your platform, and access dedicated reward pages in a smooth, easy experience.',
    startWith: 'Start with {game}',
    exploreHow: 'How it works',
    heroFallbackSubtitle: 'A fast, lightweight experience for every game',
    feature1Title: 'Quick two-step flow',
    feature1Body:
      'Pick your platform and preferred bundle in step one, then review your selection before continuing.',
    feature2Title: 'Dedicated game pages',
    feature2Body:
      'Every featured game has its own tailored page designed to feel smooth on both mobile and desktop.',
    feature3Title: 'No passwords required',
    feature3Body:
      'We never ask for account passwords or private login details—just select your preferences and continue.',
    footerTagline: 'Your hub for trending games and rewards',
  },
  roblox: {
    offerBadge: 'Available & updated offer',
    pageTitle: '{game} Gifts & Rewards Center',
    pageSubtitle:
      'Enter your username, pick your platform, and select your bundle to continue to the quick preparation step.',
    stepUsername: 'Username or ID',
    usernamePlaceholder: 'e.g. Alex_Builder99',
    errEmpty: 'Please enter your username or ID before continuing.',
    errTooShort: 'Username must be at least 3 characters long.',
    stepPlatform: 'Choose your platform',
    platformGroupLabel: 'Select gaming platform',
    platforms: {
      android: 'Phone or tablet',
      iphone: 'iOS device',
      pc: 'Windows / Mac',
    },
    stepPackage: 'Select your bundle',
    packageGroupLabel: 'Select reward package',
    packages: {
      'rbx-400': {
        label: 'Starter Pack',
        description: 'Ideal for a quick start and simple add-ons',
      },
      'rbx-800': {
        label: 'Standard Pack',
        description: 'Balanced option with fast preparation',
      },
      'rbx-1700': {
        label: 'Most Popular Pack',
        description: 'Best value for players with priority setup',
      },
      'rbx-4500': {
        label: 'Pro Pack',
        description: 'Large balance to unlock premium items & worlds',
      },
      'rbx-10000': {
        label: 'Ultimate Pack',
        description: 'Largest bundle for dedicated players & creators',
      },
    },
    continueBtn: 'Continue Now',
    faqTitle: 'Frequently Asked Questions (FAQ)',
    faqs: {
      'how-it-works': {
        question: 'How do I receive the bundle after choosing it?',
        answer:
          'Enter your exact username, choose your device, select a bundle, and click "Continue Now". You will proceed to the preparation screen where the final button unlocks.',
      },
      'which-username': {
        question: 'Do I enter my password or just my username?',
        answer:
          'Never enter a password. Your public username or profile ID is all you need to continue.',
      },
      'change-selection': {
        question: 'Can I change my platform or bundle before continuing?',
        answer:
          'Yes. You can switch freely between Android, iPhone, PC, and all five bundles before continuing, or return from the next page to edit anytime.',
      },
      'data-privacy': {
        question: 'Are my selections kept private?',
        answer:
          'Yes. Your selections are only kept temporarily during your current visit to carry them to the next step and are cleared when you close the tab.',
      },
    },
  },
  robloxNext: {
    titlePreparing: 'Preparing your selected bundle',
    titleReady: 'Your selection is ready',
    subtitlePreparing: 'Please wait a few seconds while we finalize your details.',
    subtitleReady: 'Verification is complete. You can now continue to the final page.',
    summaryUser: 'Username',
    summaryPlatform: 'Platform',
    summaryPackage: 'Bundle',
    noSelectionTitle: 'No bundle selected yet',
    noSelectionBody:
      'Please go back to the previous step to enter your username and choose your platform and bundle.',
    goBackSelect: 'Choose a bundle',
    progressLabelPreparing: 'Progress',
    progressLabelReady: 'Ready to continue',
    progressAria: 'Bundle preparation progress',
    steps: {
      save: {
        title: 'Saving selections',
        description: 'Recording your username and selected platform',
      },
      prepare: {
        title: 'Preparing bundle',
        description: 'Setting up your requested reward pack',
      },
      verify: {
        title: 'Verifying details',
        description: 'Checking that all entered information is complete',
      },
      ready: {
        title: 'Ready to continue',
        description: 'You are all set for the next step',
      },
    },
    statusDone: 'Done',
    statusActive: 'Active...',
    statusPending: 'Waiting',
    continueToOffer: 'Verify & Receive',
    newTabHint: 'The page will open in a new tab.',
    waitHint: 'The continue button will appear once progress reaches 100%.',
  },
  notFound: {
    title: 'Page not found',
    description: 'The page you tried to open is unavailable right now.',
  },
  inAppBrowser: {
    eyebrow: 'Browsing inside {app}',
    title: 'Open in your device browser',
    subtitle: 'For a smoother experience and reliable links, open this page in Chrome or Safari.',
    genericAppName: 'this app',
    openInBrowser: 'Open in Browser',
    copyLink: 'Copy Link',
    linkCopied: 'Link Copied',
    copyFailed: 'Could not copy. Select the address bar.',
    continueHere: 'Continue here anyway',
    closeAria: 'Close dialog',
    iosStepsTitle: 'How to open in Safari',
    iosStep1: 'Tap the menu button (•••) or Share icon in the corner.',
    iosStep2: 'Choose "Open in Browser" or "Open in Safari".',
    androidFallbackHint: 'If it does not open automatically, copy the link and paste it in Chrome.',
    otherStepsHint: 'Copy the link below and open it in your favorite browser.',
  },
};

export const es: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Portal de Juegos y Recompensas',
    siteDescription:
      'Descubre juegos populares y páginas de recompensas dedicadas en un portal rápido y sencillo.',
  },
  common: {
    openGame: 'Abrir {game}',
    backToGames: 'Volver a juegos',
    editSelections: 'Editar selección',
    backToHome: 'Volver al inicio',
    selectLanguage: 'Seleccionar idioma',
    loadingGame: 'Cargando juego...',
    loadErrorTitle: 'No se pudo cargar el juego',
    required: 'Obligatorio',
    stepOf: 'Paso {current} de {total}',
    directEntry: 'Entrar ahora',
    gamesAvailableSingular: '{count} juego disponible',
    gamesAvailablePlural: '{count} juegos disponibles',
  },
  nav: {
    trending: 'Tendencias',
    howItWorks: 'Cómo funciona',
  },
  home: {
    trendingTitle: 'Juegos en tendencia',
    trendingSubtitle: 'Elige un juego para abrir su página dedicada y sus recompensas.',
    emptyGames: 'No hay juegos disponibles en este momento. Vuelve pronto.',
    heroEyebrow: 'Portal de juegos rápido y sencillo',
    heroTitle: 'Un centro unificado de juegos y recompensas',
    heroSubtitle:
      'Descubre juegos populares, elige tu plataforma y accede a páginas de recompensas dedicadas en una experiencia rápida y fluida.',
    startWith: 'Empezar con {game}',
    exploreHow: 'Cómo funciona',
    heroFallbackSubtitle: 'Una experiencia rápida y ligera para cada juego',
    feature1Title: 'Flujo claro en dos pasos',
    feature1Body:
      'Elige tu plataforma y paquete en el primer paso y revisa tu selección antes de continuar.',
    feature2Title: 'Páginas dedicadas por juego',
    feature2Body:
      'Cada juego destacado cuenta con su propia página optimizada para móvil y ordenador.',
    feature3Title: 'Sin contraseñas',
    feature3Body:
      'Nunca pedimos contraseñas ni datos privados de inicio de sesión; solo elige tus preferencias y continúa.',
    footerTagline: 'Tu centro de juegos populares y recompensas',
  },
  roblox: {
    offerBadge: 'Oferta disponible y actualizada',
    pageTitle: 'Centro de regalos y recompensas de {game}',
    pageSubtitle:
      'Introduce tu usuario, elige tu plataforma y selecciona el paquete para pasar a la preparación rápida.',
    stepUsername: 'Usuario o ID',
    usernamePlaceholder: 'Ej.: Alex_Builder99',
    errEmpty: 'Por favor, introduce tu nombre de usuario o ID antes de continuar.',
    errTooShort: 'El usuario debe tener al menos 3 caracteres.',
    stepPlatform: 'Elige tu plataforma',
    platformGroupLabel: 'Seleccionar plataforma de juego',
    platforms: {
      android: 'Móvil o tableta',
      iphone: 'Dispositivo iOS',
      pc: 'Windows / Mac',
    },
    stepPackage: 'Elige tu paquete',
    packageGroupLabel: 'Seleccionar paquete de recompensa',
    packages: {
      'rbx-400': {
        label: 'Paquete inicial',
        description: 'Ideal para empezar rápido con extras básicos',
      },
      'rbx-800': {
        label: 'Paquete estándar',
        description: 'Opción equilibrada con preparación rápida',
      },
      'rbx-1700': {
        label: 'Paquete más popular',
        description: 'La mejor relación valor con preparación prioritaria',
      },
      'rbx-4500': {
        label: 'Paquete Pro',
        description: 'Gran saldo para desbloquear objetos y mundos premium',
      },
      'rbx-10000': {
        label: 'Paquete Ultimate',
        description: 'El mayor paquete para jugadores y creadores',
      },
    },
    continueBtn: 'Continuar ahora',
    faqTitle: 'Preguntas frecuentes (FAQ)',
    faqs: {
      'how-it-works': {
        question: '¿Cómo obtengo el paquete después de elegirlo?',
        answer:
          'Escribe tu nombre de usuario exacto, selecciona tu dispositivo y paquete, y pulsa "Continuar ahora". Irás a la pantalla de preparación donde se activará el botón final.',
      },
      'which-username': {
        question: '¿Debo ingresar mi contraseña o solo mi usuario?',
        answer:
          'Nunca introduzcas contraseñas. Solo necesitas tu nombre de usuario público o ID de perfil.',
      },
      'change-selection': {
        question: '¿Puedo cambiar la plataforma o el paquete antes de seguir?',
        answer:
          'Sí, puedes cambiar entre Android, iPhone, PC y cualquiera de los 5 paquetes antes de continuar, o regresar desde el siguiente paso.',
      },
      'data-privacy': {
        question: '¿Mis elecciones se mantienen privadas?',
        answer:
          'Sí. Solo se guardan temporalmente durante tu visita para llevarlas al siguiente paso y se borran al cerrar la pestaña.',
      },
    },
  },
  robloxNext: {
    titlePreparing: 'Preparando tu paquete seleccionado',
    titleReady: 'Tu selección está lista',
    subtitlePreparing: 'Espera unos segundos mientras finalizamos los detalles.',
    subtitleReady: 'La verificación se completó. Ya puedes continuar a la página final.',
    summaryUser: 'Usuario',
    summaryPlatform: 'Plataforma',
    summaryPackage: 'Paquete',
    noSelectionTitle: 'Aún no hay un paquete seleccionado',
    noSelectionBody:
      'Vuelve al paso anterior para introducir tu usuario y elegir tu plataforma y paquete.',
    goBackSelect: 'Elegir un paquete',
    progressLabelPreparing: 'Progreso',
    progressLabelReady: 'Listo para continuar',
    progressAria: 'Progreso de preparación del paquete',
    steps: {
      save: {
        title: 'Guardando selecciones',
        description: 'Registrando tu usuario y la plataforma elegida',
      },
      prepare: {
        title: 'Preparando paquete',
        description: 'Preparando los detalles de la recompensa seleccionada',
      },
      verify: {
        title: 'Verificando datos',
        description: 'Comprobando que toda la información esté completa',
      },
      ready: {
        title: 'Listo para continuar',
        description: 'Todo está listo para el siguiente paso',
      },
    },
    statusDone: 'Listo',
    statusActive: 'En curso...',
    statusPending: 'Pendiente',
    continueToOffer: 'Ir a la página',
    newTabHint: 'La página se abrirá en una nueva pestaña.',
    waitHint: 'El botón aparecerá cuando el progreso llegue al 100%.',
  },
  notFound: {
    title: 'Página no encontrada',
    description: 'La página que intentaste abrir no está disponible en este momento.',
  },
  inAppBrowser: {
    eyebrow: 'Navegando dentro de {app}',
    title: 'Abrir en el navegador del dispositivo',
    subtitle: 'Para una experiencia más fluida y enlaces estables, abre esta página en Chrome o Safari.',
    genericAppName: 'esta aplicación',
    openInBrowser: 'Abrir en el navegador',
    copyLink: 'Copiar enlace',
    linkCopied: 'Enlace copiado',
    copyFailed: 'No se pudo copiar. Usa la barra de direcciones.',
    continueHere: 'Continuar aquí de todos modos',
    closeAria: 'Cerrar ventana',
    iosStepsTitle: 'Cómo abrir en Safari',
    iosStep1: 'Toca el botón de menú (•••) o el ícono de compartir en la esquina.',
    iosStep2: 'Elige "Abrir en el navegador" o "Abrir en Safari".',
    androidFallbackHint: 'Si no se abre automáticamente, copia el enlace y pégalo en Chrome.',
    otherStepsHint: 'Copia el enlace de abajo y ábrelo en tu navegador habitual.',
  },
};

export const pt: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Portal de Jogos e Recompensas',
    siteDescription:
      'Descubra jogos em alta e páginas dedicadas de recompensas em um portal rápido e simples.',
  },
  common: {
    openGame: 'Abrir {game}',
    backToGames: 'Voltar aos jogos',
    editSelections: 'Editar escolhas',
    backToHome: 'Voltar ao início',
    selectLanguage: 'Selecionar idioma',
    loadingGame: 'Carregando jogo...',
    loadErrorTitle: 'Não foi possível carregar o jogo',
    required: 'Obrigatório',
    stepOf: 'Passo {current} de {total}',
    directEntry: 'Abrir agora',
    gamesAvailableSingular: '{count} jogo disponível',
    gamesAvailablePlural: '{count} jogos disponíveis',
  },
  nav: {
    trending: 'Em alta',
    howItWorks: 'Como funciona',
  },
  home: {
    trendingTitle: 'Jogos em alta',
    trendingSubtitle: 'Escolha um jogo para abrir sua página dedicada e suas recompensas.',
    emptyGames: 'Nenhum jogo disponível no momento. Volte em breve.',
    heroEyebrow: 'Portal de jogos rápido e simples',
    heroTitle: 'Um hub único para páginas de jogos e recompensas',
    heroSubtitle:
      'Descubra jogos em alta, escolha sua plataforma e acesse páginas dedicadas de recompensas com rapidez e praticidade.',
    startWith: 'Começar com {game}',
    exploreHow: 'Como funciona',
    heroFallbackSubtitle: 'Uma experiência leve e rápida para cada jogo',
    feature1Title: 'Fluxo claro em duas etapas',
    feature1Body:
      'Escolha a plataforma e o pacote na primeira etapa e confira sua seleção antes de continuar.',
    feature2Title: 'Páginas dedicadas por jogo',
    feature2Body:
      'Cada jogo em destaque conta com sua própria página pensada para celular e computador.',
    feature3Title: 'Sem senhas',
    feature3Body:
      'Nunca pedimos senhas ou dados privados de login—basta escolher suas preferências e seguir.',
    footerTagline: 'Seu hub de jogos em alta e recompensas',
  },
  roblox: {
    offerBadge: 'Oferta disponível e atualizada',
    pageTitle: 'Central de presentes e recompensas {game}',
    pageSubtitle:
      'Digite seu usuário, escolha a plataforma e selecione o pacote para seguir para a preparação rápida.',
    stepUsername: 'Usuário ou ID',
    usernamePlaceholder: 'Ex.: Alex_Builder99',
    errEmpty: 'Por favor, digite seu nome de usuário ou ID antes de continuar.',
    errTooShort: 'O nome de usuário deve ter pelo menos 3 caracteres.',
    stepPlatform: 'Escolha sua plataforma',
    platformGroupLabel: 'Selecionar plataforma do jogo',
    platforms: {
      android: 'Celular ou tablet',
      iphone: 'Dispositivo iOS',
      pc: 'Windows / Mac',
    },
    stepPackage: 'Escolha seu pacote',
    packageGroupLabel: 'Selecionar pacote de recompensa',
    packages: {
      'rbx-400': {
        label: 'Pacote Inicial',
        description: 'Ideal para começar rápido com itens básicos',
      },
      'rbx-800': {
        label: 'Pacote Padrão',
        description: 'Opção equilibrada com preparação rápida',
      },
      'rbx-1700': {
        label: 'Pacote Mais Popular',
        description: 'Melhor custo-benefício com prioridade na preparação',
      },
      'rbx-4500': {
        label: 'Pacote Pro',
        description: 'Grande saldo para liberar itens e mundos premium',
      },
      'rbx-10000': {
        label: 'Pacote Ultimate',
        description: 'O maior pacote para fãs e criadores',
      },
    },
    continueBtn: 'Continuar agora',
    faqTitle: 'Perguntas frequentes (FAQ)',
    faqs: {
      'how-it-works': {
        question: 'Como recebo o pacote após escolher?',
        answer:
          'Informe seu usuário exato, escolha o dispositivo e o pacote e clique em "Continuar agora". Você irá para a etapa de preparação onde o botão final será exibido.',
      },
      'which-username': {
        question: 'Preciso digitar minha senha ou só o usuário?',
        answer:
          'Nunca informe sua senha. Basta o nome de usuário público ou ID do perfil.',
      },
      'change-selection': {
        question: 'Posso mudar a plataforma ou o pacote antes de continuar?',
        answer:
          'Sim, você pode alternar livremente entre Android, iPhone, PC e todos os pacotes antes de seguir, ou voltar da próxima página.',
      },
      'data-privacy': {
        question: 'Minhas escolhas permanecem privadas?',
        answer:
          'Sim. Elas ficam guardadas apenas temporariamente durante a sua visita e são apagadas ao fechar a aba.',
      },
    },
  },
  robloxNext: {
    titlePreparing: 'Preparando seu pacote selecionado',
    titleReady: 'Sua seleção está pronta',
    subtitlePreparing: 'Aguarde alguns segundos enquanto finalizamos os detalhes.',
    subtitleReady: 'Verificação concluída. Agora você pode acessar a página final.',
    summaryUser: 'Usuário',
    summaryPlatform: 'Plataforma',
    summaryPackage: 'Pacote',
    noSelectionTitle: 'Nenhum pacote selecionado ainda',
    noSelectionBody:
      'Volte para a etapa anterior para informar seu usuário e escolher a plataforma e o pacote.',
    goBackSelect: 'Escolher pacote',
    progressLabelPreparing: 'Progresso',
    progressLabelReady: 'Pronto para continuar',
    progressAria: 'Progresso de preparação do pacote',
    steps: {
      save: {
        title: 'Salvando escolhas',
        description: 'Registrando seu usuário e a plataforma selecionada',
      },
      prepare: {
        title: 'Preparando pacote',
        description: 'Preparando os detalhes da recompensa escolhida',
      },
      verify: {
        title: 'Verificando dados',
        description: 'Conferindo se todas as informações estão completas',
      },
      ready: {
        title: 'Pronto para continuar',
        description: 'Tudo pronto para o próximo passo',
      },
    },
    statusDone: 'Concluído',
    statusActive: 'Em andamento...',
    statusPending: 'Aguardando',
    continueToOffer: 'Ir para a página',
    newTabHint: 'A página será aberta em uma nova aba.',
    waitHint: 'O botão aparecerá quando o progresso atingir 100%.',
  },
  notFound: {
    title: 'Página não encontrada',
    description: 'A página acessada não está disponível no momento.',
  },
  inAppBrowser: {
    eyebrow: 'Navegando no {app}',
    title: 'Abrir no navegador do dispositivo',
    subtitle: 'Para uma experiência mais rápida e links confiáveis, abra esta página no Chrome ou Safari.',
    genericAppName: 'este aplicativo',
    openInBrowser: 'Abrir no navegador',
    copyLink: 'Copiar link',
    linkCopied: 'Link copiado',
    copyFailed: 'Não foi possível copiar. Use a barra de endereço.',
    continueHere: 'Continuar aqui mesmo',
    closeAria: 'Fechar janela',
    iosStepsTitle: 'Como abrir no Safari',
    iosStep1: 'Toque no menu (•••) ou no ícone de compartilhar no canto.',
    iosStep2: 'Escolha "Abrir no navegador" ou "Abrir no Safari".',
    androidFallbackHint: 'Se não abrir automaticamente, copie o link e cole no Chrome.',
    otherStepsHint: 'Copie o link abaixo e abra no seu navegador preferido.',
  },
};

export const fr: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Portail Jeux et Récompenses',
    siteDescription:
      'Découvrez les jeux tendance et leurs pages de récompenses dédiées sur un portail rapide et simple.',
  },
  common: {
    openGame: 'Ouvrir {game}',
    backToGames: 'Retour aux jeux',
    editSelections: 'Modifier mes choix',
    backToHome: 'Retour à l’accueil',
    selectLanguage: 'Choisir la langue',
    loadingGame: 'Chargement du jeu...',
    loadErrorTitle: 'Impossible de charger le jeu',
    required: 'Requis',
    stepOf: 'Étape {current} sur {total}',
    directEntry: 'Accéder',
    gamesAvailableSingular: '{count} jeu disponible',
    gamesAvailablePlural: '{count} jeux disponibles',
  },
  nav: {
    trending: 'Tendances',
    howItWorks: 'Fonctionnement',
  },
  home: {
    trendingTitle: 'Jeux tendance',
    trendingSubtitle: 'Sélectionnez un jeu pour accéder à sa page dédiée et à ses récompenses.',
    emptyGames: 'Aucun jeu n’est disponible pour le moment. Revenez bientôt.',
    heroEyebrow: 'Portail de jeux rapide et simple',
    heroTitle: 'Un espace unifié pour vos jeux et récompenses',
    heroSubtitle:
      'Découvrez les jeux tendance, choisissez votre plateforme et accédez à des pages de récompenses dédiées en toute simplicité.',
    startWith: 'Commencer avec {game}',
    exploreHow: 'Fonctionnement',
    heroFallbackSubtitle: 'Une expérience fluide et légère pour chaque jeu',
    feature1Title: 'Parcours clair en deux étapes',
    feature1Body:
      'Choisissez votre plateforme et votre pack à la première étape, puis vérifiez votre sélection avant de continuer.',
    feature2Title: 'Pages dédiées par jeu',
    feature2Body:
      'Chaque jeu dispose de sa propre page pensée pour être fluide sur mobile comme sur ordinateur.',
    feature3Title: 'Aucun mot de passe requis',
    feature3Body:
      'Nous ne demandons jamais de mot de passe ni d’identifiant privé : choisissez simplement vos options et continuez.',
    footerTagline: 'Votre hub de jeux tendance et récompenses',
  },
  roblox: {
    offerBadge: 'Offre disponible et à jour',
    pageTitle: 'Centre de cadeaux et récompenses {game}',
    pageSubtitle:
      'Entrez votre identifiant, choisissez votre plateforme et sélectionnez votre pack pour lancer la préparation.',
    stepUsername: 'Nom d’utilisateur ou ID',
    usernamePlaceholder: 'Ex. : Alex_Builder99',
    errEmpty: 'Veuillez saisir votre nom d’utilisateur ou ID avant de continuer.',
    errTooShort: 'Le nom d’utilisateur doit contenir au moins 3 caractères.',
    stepPlatform: 'Choisissez votre plateforme',
    platformGroupLabel: 'Sélectionner la plateforme de jeu',
    platforms: {
      android: 'Téléphone ou tablette',
      iphone: 'Appareil iOS',
      pc: 'Windows / Mac',
    },
    stepPackage: 'Sélectionnez votre pack',
    packageGroupLabel: 'Sélectionner le pack de récompense',
    packages: {
      'rbx-400': {
        label: 'Pack Départ',
        description: 'Idéal pour démarrer rapidement avec des bonus simples',
      },
      'rbx-800': {
        label: 'Pack Standard',
        description: 'Un choix équilibré avec préparation rapide',
      },
      'rbx-1700': {
        label: 'Pack Populaire',
        description: 'Le meilleur rapport valeur avec priorité de préparation',
      },
      'rbx-4500': {
        label: 'Pack Pro',
        description: 'Un grand solde pour débloquer objets et mondes premium',
      },
      'rbx-10000': {
        label: 'Pack Ultime',
        description: 'Le plus grand pack pour les joueurs et créateurs',
      },
    },
    continueBtn: 'Continuer maintenant',
    faqTitle: 'Questions fréquentes (FAQ)',
    faqs: {
      'how-it-works': {
        question: 'Comment obtenir le pack après mon choix ?',
        answer:
          'Saisissez votre nom d’utilisateur exact, choisissez votre appareil et votre pack, puis cliquez sur « Continuer maintenant ». Vous accéderez ensuite à l’écran de préparation.',
      },
      'which-username': {
        question: 'Dois-je saisir mon mot de passe ?',
        answer:
          'Jamais. Seul votre nom d’utilisateur public ou ID de profil est nécessaire.',
      },
      'change-selection': {
        question: 'Puis-je modifier la plateforme ou le pack ?',
        answer:
          'Oui, vous pouvez changer librement avant de continuer ou revenir depuis la page suivante.',
      },
      'data-privacy': {
        question: 'Mes choix restent-ils privés ?',
        answer:
          'Oui. Ils ne sont conservés que temporairement pendant votre visite et sont effacés à la fermeture de l’onglet.',
      },
    },
  },
  robloxNext: {
    titlePreparing: 'Préparation de votre pack',
    titleReady: 'Votre sélection est prête',
    subtitlePreparing: 'Veuillez patienter quelques secondes pendant la finalisation.',
    subtitleReady: 'La vérification est terminée. Vous pouvez poursuivre vers la page finale.',
    summaryUser: 'Utilisateur',
    summaryPlatform: 'Plateforme',
    summaryPackage: 'Pack',
    noSelectionTitle: 'Aucun pack sélectionné',
    noSelectionBody:
      'Retournez à l’étape précédente pour saisir votre nom d’utilisateur et choisir votre plateforme et votre pack.',
    goBackSelect: 'Choisir un pack',
    progressLabelPreparing: 'Progression',
    progressLabelReady: 'Prêt à continuer',
    progressAria: 'Progression de la préparation du pack',
    steps: {
      save: {
        title: 'Enregistrement des choix',
        description: 'Sauvegarde de votre nom d’utilisateur et plateforme',
      },
      prepare: {
        title: 'Préparation du pack',
        description: 'Préparation des détails de la récompense choisie',
      },
      verify: {
        title: 'Vérification des données',
        description: 'Contrôle de la validité des informations saisies',
      },
      ready: {
        title: 'Prêt à continuer',
        description: 'Tout est prêt pour l’étape suivante',
      },
    },
    statusDone: 'Terminé',
    statusActive: 'En cours...',
    statusPending: 'En attente',
    continueToOffer: 'Aller à la page',
    newTabHint: 'La page s’ouvrira dans un nouvel onglet.',
    waitHint: 'Le bouton apparaîtra dès que la barre atteindra 100 %.',
  },
  notFound: {
    title: 'Page introuvable',
    description: 'La page demandée est indisponible pour le moment.',
  },
  inAppBrowser: {
    eyebrow: 'Navigation depuis {app}',
    title: 'Ouvrir dans le navigateur de l’appareil',
    subtitle: 'Pour une expérience plus fluide et des liens fiables, ouvrez cette page dans Chrome ou Safari.',
    genericAppName: 'cette application',
    openInBrowser: 'Ouvrir dans le navigateur',
    copyLink: 'Copier le lien',
    linkCopied: 'Lien copié',
    copyFailed: 'Copie impossible. Utilisez la barre d’adresse.',
    continueHere: 'Continuer ici quand même',
    closeAria: 'Fermer la fenêtre',
    iosStepsTitle: 'Comment ouvrir dans Safari',
    iosStep1: 'Appuyez sur le menu (•••) ou l’icône de partage dans le coin.',
    iosStep2: 'Choisissez « Ouvrir dans le navigateur » ou « Ouvrir dans Safari ».',
    androidFallbackHint: 'Si la page ne s’ouvre pas automatiquement, copiez le lien dans Chrome.',
    otherStepsHint: 'Copiez le lien ci-dessous et ouvrez-le dans votre navigateur.',
  },
};

export const de: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Gaming- & Belohnungsportal',
    siteDescription:
      'Entdecke trendige Spiele und eigene Belohnungsseiten in einem schnellen, einfachen Portal.',
  },
  common: {
    openGame: '{game} öffnen',
    backToGames: 'Zurück zu den Spielen',
    editSelections: 'Auswahl ändern',
    backToHome: 'Zur Startseite',
    selectLanguage: 'Sprache wählen',
    loadingGame: 'Spiel wird geladen...',
    loadErrorTitle: 'Spiel konnte nicht geladen werden',
    required: 'Erforderlich',
    stepOf: 'Schritt {current} von {total}',
    directEntry: 'Jetzt öffnen',
    gamesAvailableSingular: '{count} Spiel verfügbar',
    gamesAvailablePlural: '{count} Spiele verfügbar',
  },
  nav: {
    trending: 'Trends',
    howItWorks: 'So funktioniert’s',
  },
  home: {
    trendingTitle: 'Beliebte Spiele',
    trendingSubtitle: 'Wähle ein Spiel, um seine eigene Seite und verfügbare Belohnungen zu öffnen.',
    emptyGames: 'Derzeit sind keine Spiele verfügbar. Schau bald wieder vorbei.',
    heroEyebrow: 'Schnelles & einfaches Gaming-Portal',
    heroTitle: 'Ein zentraler Hub für Spiele & Belohnungen',
    heroSubtitle:
      'Entdecke beliebte Spiele, wähle deine Plattform und greife schnell und einfach auf eigene Belohnungsseiten zu.',
    startWith: 'Mit {game} starten',
    exploreHow: 'So funktioniert’s',
    heroFallbackSubtitle: 'Schnelles und leichtes Erlebnis für jedes Spiel',
    feature1Title: 'Klarer Zwei-Schritte-Ablauf',
    feature1Body:
      'Wähle im ersten Schritt Plattform und Paket aus und prüfe deine Auswahl vor dem Fortfahren.',
    feature2Title: 'Eigene Spieleseiten',
    feature2Body:
      'Jedes vorgestellte Spiel bietet eine eigene Seite, die auf Mobilgeräten und Desktop angenehm läuft.',
    feature3Title: 'Kein Passwort erforderlich',
    feature3Body:
      'Wir fragen niemals nach Passwörtern oder privaten Zugangsdaten – einfach auswählen und fortfahren.',
    footerTagline: 'Dein Hub für beliebte Spiele und Belohnungen',
  },
  roblox: {
    offerBadge: 'Verfügbares & aktuelles Angebot',
    pageTitle: '{game} Geschenk- & Belohnungscenter',
    pageSubtitle:
      'Gib deinen Benutzernamen ein, wähle deine Plattform und dein Paket, um fortzufahren.',
    stepUsername: 'Benutzername oder ID',
    usernamePlaceholder: 'z. B. Alex_Builder99',
    errEmpty: 'Bitte gib deinen Benutzernamen oder deine ID ein.',
    errTooShort: 'Der Benutzername muss mindestens 3 Zeichen lang sein.',
    stepPlatform: 'Plattform wählen',
    platformGroupLabel: 'Spielplattform auswählen',
    platforms: {
      android: 'Smartphone / Tablet',
      iphone: 'iOS-Gerät',
      pc: 'Windows / Mac',
    },
    stepPackage: 'Paket wählen',
    packageGroupLabel: 'Belohnungspaket auswählen',
    packages: {
      'rbx-400': {
        label: 'Starter-Paket',
        description: 'Ideal für einen schnellen Einstieg und kleine Extras',
      },
      'rbx-800': {
        label: 'Standard-Paket',
        description: 'Ausgewogene Option mit schneller Vorbereitung',
      },
      'rbx-1700': {
        label: 'Beliebtestes Paket',
        description: 'Bestes Preis-Leistungs-Verhältnis mit Priorität',
      },
      'rbx-4500': {
        label: 'Pro-Paket',
        description: 'Großes Guthaben für Premium-Items und Welten',
      },
      'rbx-10000': {
        label: 'Ultimate-Paket',
        description: 'Größtes Paket für Fans und Creator',
      },
    },
    continueBtn: 'Jetzt fortfahren',
    faqTitle: 'Häufige Fragen (FAQ)',
    faqs: {
      'how-it-works': {
        question: 'Wie erhalte ich das Paket nach der Auswahl?',
        answer:
          'Gib deinen Benutzernamen ein, wähle Gerät und Paket aus und klicke auf „Jetzt fortfahren“. Anschließend gelangst du zur Vorbereitungsseite.',
      },
      'which-username': {
        question: 'Muss ich mein Passwort eingeben?',
        answer:
          'Niemals. Es wird ausschließlich dein öffentlicher Benutzername oder deine Profil-ID benötigt.',
      },
      'change-selection': {
        question: 'Kann ich Plattform oder Paket später ändern?',
        answer:
          'Ja, du kannst vor dem Fortfahren oder über die Zurück-Funktion jederzeit Änderungen vornehmen.',
      },
      'data-privacy': {
        question: 'Bleiben meine Angaben privat?',
        answer:
          'Ja. Deine Auswahl wird nur vorübergehend während deines Besuchs behalten und beim Schließen des Tabs entfernt.',
      },
    },
  },
  robloxNext: {
    titlePreparing: 'Dein Paket wird vorbereitet',
    titleReady: 'Deine Auswahl ist bereit',
    subtitlePreparing: 'Bitte warte kurz, während wir deine Daten abschließen.',
    subtitleReady: 'Die Prüfung ist abgeschlossen. Du kannst jetzt weitergehen.',
    summaryUser: 'Benutzer',
    summaryPlatform: 'Plattform',
    summaryPackage: 'Paket',
    noSelectionTitle: 'Noch kein Paket ausgewählt',
    noSelectionBody:
      'Bitte kehre zum vorherigen Schritt zurück und wähle Plattform und Paket aus.',
    goBackSelect: 'Paket auswählen',
    progressLabelPreparing: 'Fortschritt',
    progressLabelReady: 'Bereit zum Fortfahren',
    progressAria: 'Fortschritt der Paketvorbereitung',
    steps: {
      save: {
        title: 'Auswahl speichern',
        description: 'Benutzername und gewählte Plattform werden erfasst',
      },
      prepare: {
        title: 'Paket vorbereiten',
        description: 'Details für dein Belohnungspaket werden bereitgestellt',
      },
      verify: {
        title: 'Daten prüfen',
        description: 'Alle Angaben werden auf Vollständigkeit geprüft',
      },
      ready: {
        title: 'Bereit zum Wechsel',
        description: 'Alles ist für den nächsten Schritt bereit',
      },
    },
    statusDone: 'Fertig',
    statusActive: 'Läuft...',
    statusPending: 'Wartend',
    continueToOffer: 'Zur Seite wechseln',
    newTabHint: 'Die Seite wird in einem neuen Tab geöffnet.',
    waitHint: 'Der Weiter-Button erscheint bei 100 %.',
  },
  notFound: {
    title: 'Seite nicht gefunden',
    description: 'Die aufgerufene Seite ist derzeit nicht verfügbar.',
  },
  inAppBrowser: {
    eyebrow: 'Du surfst in {app}',
    title: 'Im Gerätebrowser öffnen',
    subtitle: 'Für eine reibungslosere Nutzung und zuverlässige Links öffne diese Seite in Chrome oder Safari.',
    genericAppName: 'dieser App',
    openInBrowser: 'Im Browser öffnen',
    copyLink: 'Link kopieren',
    linkCopied: 'Link kopiert',
    copyFailed: 'Kopieren fehlgeschlagen. Nutze die Adressleiste.',
    continueHere: 'Trotzdem hier fortfahren',
    closeAria: 'Fenster schließen',
    iosStepsTitle: 'So öffnest du in Safari',
    iosStep1: 'Tippe oben oder unten auf das Menü (•••) oder Teilen-Symbol.',
    iosStep2: 'Wähle „Im Browser öffnen“ oder „In Safari öffnen“.',
    androidFallbackHint: 'Falls es sich nicht automatisch öffnet, kopiere den Link in Chrome.',
    otherStepsHint: 'Kopiere den Link unten und öffne ihn in deinem Browser.',
  },
};

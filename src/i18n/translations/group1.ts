import type { TranslationDict } from '../types';

export const en: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Gaming & Rewards Portal',
    siteDescription:
      'A lightweight, scalable multi-page gaming hub featuring trending games and standalone reward pages like Roblox.',
  },
  common: {
    openGame: 'Open {game}',
    backToGames: 'Back to Games',
    editSelections: 'Edit Selections',
    backToHome: 'Back to Home',
    selectLanguage: 'Select language',
    loadingGame: 'Loading game details...',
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
    trendingSubtitle: 'Pick a game to open its standalone page and available rewards.',
    emptyGames: 'No games are currently listed in the data file.',
    heroEyebrow: 'Fast & independent gaming portal',
    heroTitle: 'A unified hub for game pages & rewards',
    heroSubtitle:
      'Each game runs its own independent page and custom design with clean routing, powered by a single static JSON file with no backend required.',
    startWith: 'Start with {game}',
    exploreHow: 'How it works',
    heroFallbackSubtitle: 'A fast, lightweight experience for every game',
    feature1Title: 'Clear two-step flow',
    feature1Body:
      'Players pick their platform and bundle in step one, then move through a clear preparation page before the final link.',
    feature2Title: 'Independent game layouts',
    feature2Body:
      'Every route maps to its own isolated component so new games can launch with completely different designs.',
    feature3Title: 'Static JSON catalog',
    feature3Body:
      'Game cards and destination URLs load directly from a local JSON file with full Cloudflare Pages support.',
    footerTagline: 'Lightweight multi-page gaming portal',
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
          'Never enter a password. Your public username or profile ID is all you need to link your selection during the steps.',
      },
      'change-selection': {
        question: 'Can I change my platform or bundle before continuing?',
        answer:
          'Yes. You can switch freely between Android, iPhone, PC, and all five bundles before continuing, or return from the next page to edit anytime.',
      },
      'data-privacy': {
        question: 'Where are my selections stored?',
        answer:
          'Your selections are stored temporarily in your browser via sessionStorage to pass them to step two, and cleared automatically when you close the tab.',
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
        description: 'Configuring details for the requested reward pack',
      },
      verify: {
        title: 'Verifying details',
        description: 'Checking that all entered information is complete',
      },
      ready: {
        title: 'Ready to continue',
        description: 'Your final destination link is ready',
      },
    },
    statusDone: 'Done',
    statusActive: 'Active...',
    statusPending: 'Waiting',
    continueToOffer: 'Continue to Page',
    newTabHint: 'Opens the configured destination link in a new tab.',
    waitHint: 'The continue button will appear once progress reaches 100%.',
  },
  notFound: {
    title: 'Page not found',
    description: 'The link you tried to open is unavailable or this game has not been added yet.',
  },
};

export const es: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Portal de Juegos y Recompensas',
    siteDescription:
      'Un portal ligero y escalable multipágina con juegos populares y páginas independientes de recompensas como Roblox.',
  },
  common: {
    openGame: 'Abrir {game}',
    backToGames: 'Volver a juegos',
    editSelections: 'Editar selección',
    backToHome: 'Volver al inicio',
    selectLanguage: 'Seleccionar idioma',
    loadingGame: 'Cargando datos del juego...',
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
    trendingSubtitle: 'Elige un juego para abrir su página independiente y sus recompensas.',
    emptyGames: 'No hay juegos disponibles actualmente en el archivo de datos.',
    heroEyebrow: 'Portal de juegos rápido e independiente',
    heroTitle: 'Un centro unificado de juegos y recompensas',
    heroSubtitle:
      'Cada juego cuenta con su propia página y diseño independiente con rutas limpias, gestionado desde un archivo JSON estático sin servidor.',
    startWith: 'Empezar con {game}',
    exploreHow: 'Cómo funciona',
    heroFallbackSubtitle: 'Una experiencia rápida y ligera para cada juego',
    feature1Title: 'Flujo claro en dos pasos',
    feature1Body:
      'El jugador elige su plataforma y paquete en el primer paso y luego pasa a una página de preparación antes del enlace final.',
    feature2Title: 'Diseños independientes',
    feature2Body:
      'Cada ruta se conecta a un componente aislado para añadir nuevos juegos con estilos completamente diferentes.',
    feature3Title: 'Catálogo JSON estático',
    feature3Body:
      'Las tarjetas y los enlaces finales se cargan directamente desde un JSON local compatible con Cloudflare Pages.',
    footerTagline: 'Portal ligero multipágina de juegos',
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
        question: '¿Dónde se guardan mis selecciones?',
        answer:
          'Se guardan temporalmente en tu navegador mediante sessionStorage para mostrarlas en el segundo paso y se borran al cerrar la pestaña.',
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
        description: 'Configurando los detalles de la recompensa seleccionada',
      },
      verify: {
        title: 'Verificando datos',
        description: 'Comprobando que toda la información esté completa',
      },
      ready: {
        title: 'Listo para continuar',
        description: 'Tu enlace final ya está disponible',
      },
    },
    statusDone: 'Listo',
    statusActive: 'En curso...',
    statusPending: 'Pendiente',
    continueToOffer: 'Ir a la página',
    newTabHint: 'Se abrirá el enlace de destino en una nueva pestaña.',
    waitHint: 'El botón aparecerá cuando el progreso llegue al 100%.',
  },
  notFound: {
    title: 'Página no encontrada',
    description: 'El enlace que intentaste abrir no está disponible o este juego aún no ha sido añadido.',
  },
};

export const pt: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Portal de Jogos e Recompensas',
    siteDescription:
      'Um portal leve e escalável com jogos em alta e páginas independentes de recompensas como Roblox.',
  },
  common: {
    openGame: 'Abrir {game}',
    backToGames: 'Voltar aos jogos',
    editSelections: 'Editar escolhas',
    backToHome: 'Voltar ao início',
    selectLanguage: 'Selecionar idioma',
    loadingGame: 'Carregando dados do jogo...',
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
    trendingSubtitle: 'Escolha um jogo para abrir sua página independente e suas recompensas.',
    emptyGames: 'Nenhum jogo está cadastrado no arquivo de dados no momento.',
    heroEyebrow: 'Portal de jogos rápido e independente',
    heroTitle: 'Um hub único para páginas de jogos e recompensas',
    heroSubtitle:
      'Cada jogo possui sua própria página e visual independente com rotas limpas, gerenciado por um arquivo JSON estático sem servidor.',
    startWith: 'Começar com {game}',
    exploreHow: 'Como funciona',
    heroFallbackSubtitle: 'Uma experiência leve e rápida para cada jogo',
    feature1Title: 'Fluxo claro em duas etapas',
    feature1Body:
      'O jogador escolhe a plataforma e o pacote na primeira etapa e acompanha a preparação antes do link final.',
    feature2Title: 'Layouts independentes',
    feature2Body:
      'Cada rota aponta para um componente isolado, permitindo adicionar novos jogos com designs totalmente diferentes.',
    feature3Title: 'Catálogo JSON estático',
    feature3Body:
      'Os cards e links finais são lidos diretamente de um JSON local com suporte completo ao Cloudflare Pages.',
    footerTagline: 'Portal leve multipágina de jogos',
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
        question: 'Onde minhas escolhas são salvas?',
        answer:
          'Elas ficam salvas temporariamente no seu navegador via sessionStorage e são apagadas ao fechar a aba.',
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
        description: 'Configurando os detalhes da recompensa escolhida',
      },
      verify: {
        title: 'Verificando dados',
        description: 'Conferindo se todas as informações estão completas',
      },
      ready: {
        title: 'Pronto para continuar',
        description: 'Seu link de destino está pronto',
      },
    },
    statusDone: 'Concluído',
    statusActive: 'Em andamento...',
    statusPending: 'Aguardando',
    continueToOffer: 'Ir para a página',
    newTabHint: 'O link configurado será aberto em uma nova aba.',
    waitHint: 'O botão aparecerá quando o progresso atingir 100%.',
  },
  notFound: {
    title: 'Página não encontrada',
    description: 'O link acessado não está disponível ou este jogo ainda não foi adicionado.',
  },
};

export const fr: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Portail Jeux et Récompenses',
    siteDescription:
      'Un portail de jeux léger et évolutif réunissant les jeux tendance et des pages de récompenses indépendantes comme Roblox.',
  },
  common: {
    openGame: 'Ouvrir {game}',
    backToGames: 'Retour aux jeux',
    editSelections: 'Modifier mes choix',
    backToHome: 'Retour à l’accueil',
    selectLanguage: 'Choisir la langue',
    loadingGame: 'Chargement des données du jeu...',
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
    emptyGames: 'Aucun jeu n’est actuellement disponible dans le fichier de données.',
    heroEyebrow: 'Portail de jeux rapide et indépendant',
    heroTitle: 'Un espace unifié pour vos jeux et récompenses',
    heroSubtitle:
      'Chaque jeu dispose de sa propre page indépendante avec des URL propres, géré par un simple fichier JSON statique sans serveur.',
    startWith: 'Commencer avec {game}',
    exploreHow: 'Fonctionnement',
    heroFallbackSubtitle: 'Une expérience fluide et légère pour chaque jeu',
    feature1Title: 'Parcours clair en deux étapes',
    feature1Body:
      'Le joueur choisit sa plateforme et son pack à la première étape, puis suit la préparation avant le lien final.',
    feature2Title: 'Designs indépendants',
    feature2Body:
      'Chaque route renvoie vers un composant isolé afin d’ajouter de nouveaux jeux avec des interfaces uniques.',
    feature3Title: 'Catalogue JSON statique',
    feature3Body:
      'Les cartes et liens finaux proviennent directement d’un fichier JSON local compatible avec Cloudflare Pages.',
    footerTagline: 'Portail de jeux multipage léger',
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
        question: 'Où sont enregistrés mes choix ?',
        answer:
          'Ils sont stockés temporairement dans votre navigateur via sessionStorage et effacés à la fermeture de l’onglet.',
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
        description: 'Configuration des détails de la récompense choisie',
      },
      verify: {
        title: 'Vérification des données',
        description: 'Contrôle de la validité des informations saisies',
      },
      ready: {
        title: 'Prêt à continuer',
        description: 'Votre lien final est prêt',
      },
    },
    statusDone: 'Terminé',
    statusActive: 'En cours...',
    statusPending: 'En attente',
    continueToOffer: 'Aller à la page',
    newTabHint: 'Le lien configuré s’ouvrira dans un nouvel onglet.',
    waitHint: 'Le bouton apparaîtra dès que la barre atteindra 100 %.',
  },
  notFound: {
    title: 'Page introuvable',
    description: 'Le lien demandé est indisponible ou ce jeu n’a pas encore été ajouté.',
  },
};

export const de: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Gaming- & Belohnungsportal',
    siteDescription:
      'Ein leichtes, skalierbares Gaming-Portal mit trendigen Spielen und eigenen Belohnungsseiten wie Roblox.',
  },
  common: {
    openGame: '{game} öffnen',
    backToGames: 'Zurück zu den Spielen',
    editSelections: 'Auswahl ändern',
    backToHome: 'Zur Startseite',
    selectLanguage: 'Sprache wählen',
    loadingGame: 'Spieldaten werden geladen...',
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
    emptyGames: 'Derzeit sind keine Spiele in der Datendatei eingetragen.',
    heroEyebrow: 'Schnelles & unabhängiges Gaming-Portal',
    heroTitle: 'Ein zentraler Hub für Spiele & Belohnungen',
    heroSubtitle:
      'Jedes Spiel hat seine eigene Seite mit eigenem Design und sauberen URLs – gesteuert über eine lokale JSON-Datei ganz ohne Backend.',
    startWith: 'Mit {game} starten',
    exploreHow: 'So funktioniert’s',
    heroFallbackSubtitle: 'Schnelles und leichtes Erlebnis für jedes Spiel',
    feature1Title: 'Klarer Zwei-Schritte-Ablauf',
    feature1Body:
      'Im ersten Schritt werden Plattform und Paket gewählt, danach folgt eine kurze Vorbereitungsseite vor dem finalen Link.',
    feature2Title: 'Unabhängige Spiel-Layouts',
    feature2Body:
      'Jede Route führt zu einer isolierten Komponente, sodass neue Spiele völlig eigene Designs erhalten können.',
    feature3Title: 'Statischer JSON-Katalog',
    feature3Body:
      'Alle Spielkarten und Ziellinks stammen direkt aus einer lokalen JSON-Datei mit voller Cloudflare-Pages-Unterstützung.',
    footerTagline: 'Leichtes mehrseitiges Gaming-Portal',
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
        question: 'Wo werden meine Eingaben gespeichert?',
        answer:
          'Deine Auswahl wird nur temporär im Browser (sessionStorage) gespeichert und beim Schließen des Tabs gelöscht.',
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
        description: 'Der finale Link steht nun bereit',
      },
    },
    statusDone: 'Fertig',
    statusActive: 'Läuft...',
    statusPending: 'Wartend',
    continueToOffer: 'Zur Seite wechseln',
    newTabHint: 'Der hinterlegte Ziel-Link wird in einem neuen Tab geöffnet.',
    waitHint: 'Der Weiter-Button erscheint bei 100 %.',
  },
  notFound: {
    title: 'Seite nicht gefunden',
    description: 'Der aufgerufene Link ist nicht verfügbar oder dieses Spiel wurde noch nicht hinzugefügt.',
  },
};

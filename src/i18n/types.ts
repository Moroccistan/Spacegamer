export type LanguageCode =
  | 'en'
  | 'es'
  | 'pt'
  | 'fr'
  | 'de'
  | 'ar'
  | 'id'
  | 'ru'
  | 'it'
  | 'tr'
  | 'pl'
  | 'vi'
  | 'th'
  | 'hi'
  | 'ko'
  | 'ja'
  | 'nl'
  | 'ms'
  | 'tl'
  | 'zh';

export interface LanguageMeta {
  code: LanguageCode;
  shortCode: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export interface TranslationDict {
  meta: {
    siteTitle: string;
    siteDescription: string;
  };
  common: {
    openGame: string;
    backToGames: string;
    editSelections: string;
    backToHome: string;
    selectLanguage: string;
    loadingGame: string;
    loadErrorTitle: string;
    required: string;
    stepOf: string;
    directEntry: string;
    gamesAvailableSingular: string;
    gamesAvailablePlural: string;
  };
  nav: {
    trending: string;
    howItWorks: string;
  };
  home: {
    trendingTitle: string;
    trendingSubtitle: string;
    emptyGames: string;
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    startWith: string;
    exploreHow: string;
    heroFallbackSubtitle: string;
    feature1Title: string;
    feature1Body: string;
    feature2Title: string;
    feature2Body: string;
    feature3Title: string;
    feature3Body: string;
    footerTagline: string;
  };
  roblox: {
    offerBadge: string;
    pageTitle: string;
    pageSubtitle: string;
    stepUsername: string;
    usernamePlaceholder: string;
    errEmpty: string;
    errTooShort: string;
    stepPlatform: string;
    platformGroupLabel: string;
    platforms: {
      android: string;
      iphone: string;
      pc: string;
    };
    stepPackage: string;
    packageGroupLabel: string;
    packages: {
      'rbx-400': { label: string; description: string };
      'rbx-800': { label: string; description: string };
      'rbx-1700': { label: string; description: string };
      'rbx-4500': { label: string; description: string };
      'rbx-10000': { label: string; description: string };
    };
    continueBtn: string;
    faqTitle: string;
    faqs: {
      'how-it-works': { question: string; answer: string };
      'which-username': { question: string; answer: string };
      'change-selection': { question: string; answer: string };
      'data-privacy': { question: string; answer: string };
    };
  };
  robloxNext: {
    titlePreparing: string;
    titleReady: string;
    subtitlePreparing: string;
    subtitleReady: string;
    summaryUser: string;
    summaryPlatform: string;
    summaryPackage: string;
    noSelectionTitle: string;
    noSelectionBody: string;
    goBackSelect: string;
    progressLabelPreparing: string;
    progressLabelReady: string;
    progressAria: string;
    steps: {
      save: { title: string; description: string };
      prepare: { title: string; description: string };
      verify: { title: string; description: string };
      ready: { title: string; description: string };
    };
    statusDone: string;
    statusActive: string;
    statusPending: string;
    continueToOffer: string;
    newTabHint: string;
    waitHint: string;
  };
  notFound: {
    title: string;
    description: string;
  };
  inAppBrowser: {
    eyebrow: string;
    title: string;
    subtitle: string;
    genericAppName: string;
    openInBrowser: string;
    copyLink: string;
    linkCopied: string;
    copyFailed: string;
    continueHere: string;
    closeAria: string;
    iosStepsTitle: string;
    iosStep1: string;
    iosStep2: string;
    androidFallbackHint: string;
    otherStepsHint: string;
  };
}

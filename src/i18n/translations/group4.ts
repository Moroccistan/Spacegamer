import type { TranslationDict } from '../types';

export const ja: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — ゲーム＆リワードポータル',
    siteDescription:
      '人気ゲームと専用リワードページを、高速でシンプルなポータルで楽しめます。',
  },
  common: {
    openGame: '{game} を開く',
    backToGames: 'ゲーム一覧へ戻る',
    editSelections: '選択を編集',
    backToHome: 'ホームに戻る',
    selectLanguage: '言語を選択',
    loadingGame: 'ゲームを読み込み中...',
    loadErrorTitle: 'ゲームを読み込めませんでした',
    required: '必須',
    stepOf: 'ステップ {current} / {total}',
    directEntry: '今すぐ開く',
    gamesAvailableSingular: '{count} 件のゲームが利用可能',
    gamesAvailablePlural: '{count} 件のゲームが利用可能',
  },
  nav: {
    trending: '人気ゲーム',
    howItWorks: '仕組み',
  },
  home: {
    trendingTitle: '人気ゲーム',
    trendingSubtitle: 'ゲームを選ぶと専用ページとリワードに進みます。',
    emptyGames: '現在利用できるゲームはありません。また後でご確認ください。',
    heroEyebrow: '高速でシンプルなゲームポータル',
    heroTitle: 'ゲームページとリワードの統合ハブ',
    heroSubtitle:
      '人気ゲームを見つけてプラットフォームを選び、専用のリワードページへスムーズにアクセスできます。',
    startWith: '{game} を始める',
    exploreHow: '仕組みを見る',
    heroFallbackSubtitle: 'すべてのゲームに高速で軽快な体験を',
    feature1Title: 'わかりやすい2ステップ',
    feature1Body:
      '最初にプラットフォームとパックを選び、内容を確認してから次のページへ進めます。',
    feature2Title: 'ゲームごとの専用ページ',
    feature2Body:
      '各ゲームにはスマートフォンでもPCでも快適に使える専用ページを用意しています。',
    feature3Title: 'パスワード不要',
    feature3Body:
      'パスワードや秘密のログイン情報を求めることはありません。希望の項目を選ぶだけで進めます。',
    footerTagline: '人気ゲームとリワードのためのハブ',
  },
  roblox: {
    offerBadge: '現在利用可能な最新オファー',
    pageTitle: '{game} ギフト＆リワードセンター',
    pageSubtitle:
      'ユーザー名を入力し、プラットフォームとパックを選んで準備ステップへ進んでください。',
    stepUsername: 'ユーザー名またはID',
    usernamePlaceholder: '例: Alex_Builder99',
    errEmpty: '続行する前にユーザー名またはIDを入力してください。',
    errTooShort: 'ユーザー名は3文字以上で入力してください。',
    stepPlatform: 'プラットフォームを選択',
    platformGroupLabel: 'ゲームプラットフォームの選択',
    platforms: {
      android: 'スマホ / タブレット',
      iphone: 'iOSデバイス',
      pc: 'Windows / Mac',
    },
    stepPackage: 'パックを選択',
    packageGroupLabel: 'リワードパックの選択',
    packages: {
      'rbx-400': {
        label: 'スターターパック',
        description: 'まずは試してみたい方に最適な基本パック',
      },
      'rbx-800': {
        label: 'スタンダードパック',
        description: 'スピーディーに準備できるバランスの良い選択',
      },
      'rbx-1700': {
        label: '一番人気パック',
        description: '優先準備付きで最もお得な人気バンドル',
      },
      'rbx-4500': {
        label: 'プロパック',
        description: '限定アイテムやワールドを楽しめる大容量パック',
      },
      'rbx-10000': {
        label: 'アルティメットパック',
        description: 'ファンやクリエイター向けの最大パック',
      },
    },
    continueBtn: '今すぐ続行',
    faqTitle: 'よくある質問 (FAQ)',
    faqs: {
      'how-it-works': {
        question: '選択後の受け取り手順は？',
        answer:
          '正しいユーザー名を入力し、端末とパックを選んで「今すぐ続行」を押すと準備画面に進み、最終ボタンが表示されます。',
      },
      'which-username': {
        question: 'パスワードの入力は必要ですか？',
        answer:
          'パスワードは絶対に入力しないでください。公開ユーザー名またはプロフィールIDのみで十分です。',
      },
      'change-selection': {
        question: 'プラットフォームやパックは変更できますか？',
        answer:
          'はい。続行前はもちろん、次のページから戻っていつでも変更できます。',
      },
      'data-privacy': {
        question: '選択内容は非公開に保たれますか？',
        answer:
          'はい。現在の閲覧中のみ一時的に保持され、タブを閉じると自動的に消去されます。',
      },
    },
  },
  robloxNext: {
    titlePreparing: '選択したパックを準備しています',
    titleReady: '移動の準備が整いました',
    subtitlePreparing: '確認を完了していますので数秒お待ちください。',
    subtitleReady: '確認が完了しました。最終ページへ進むことができます。',
    summaryUser: 'ユーザー',
    summaryPlatform: 'プラットフォーム',
    summaryPackage: 'パック',
    noSelectionTitle: 'パックが選択されていません',
    noSelectionBody:
      '前のステップへ戻り、ユーザー名・プラットフォーム・パックを選択してください。',
    goBackSelect: 'パックを選ぶ',
    progressLabelPreparing: '進行状況',
    progressLabelReady: '続行可能',
    progressAria: 'パック準備の進行状況',
    steps: {
      save: {
        title: '選択を保存',
        description: 'ユーザー名とプラットフォームを記録しています',
      },
      prepare: {
        title: 'パックを準備',
        description: '選択されたリワードパックの詳細を設定中',
      },
      verify: {
        title: 'データを確認',
        description: '入力内容に漏れがないか確認しています',
      },
      ready: {
        title: '移動準備完了',
        description: '次のステップへの準備が完了しました',
      },
    },
    statusDone: '完了',
    statusActive: '処理中...',
    statusPending: '待機中',
    continueToOffer: 'ページへ移動',
    newTabHint: '新しいタブでページが開きます。',
    waitHint: '100%に到達すると移動ボタンが表示されます。',
  },
  notFound: {
    title: 'ページが見つかりません',
    description: 'お探しのページは現在利用できません。',
  },
  inAppBrowser: {
    eyebrow: '{app} 内で表示中',
    title: '端末のブラウザで開く',
    subtitle: 'より快適に利用しリンクを確実に開くため、Chrome または Safari で開いてください。',
    genericAppName: 'このアプリ',
    openInBrowser: 'ブラウザで開く',
    copyLink: 'リンクをコピー',
    linkCopied: 'コピーしました',
    copyFailed: 'コピーできませんでした。アドレスバーからコピーしてください。',
    continueHere: 'このまま続ける',
    closeAria: '閉じる',
    iosStepsTitle: 'Safari で開く手順',
    iosStep1: '画面端のメニュー（•••）または共有アイコンをタップします。',
    iosStep2: '「ブラウザで開く」または「Safariで開く」を選びます。',
    androidFallbackHint: '自動で開かない場合は、リンクをコピーして Chrome に貼り付けてください。',
    otherStepsHint: '下のリンクをコピーして、普段お使いのブラウザで開いてください。',
  },
};

export const nl: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Gaming- & Beloningsportaal',
    siteDescription:
      'Ontdek populaire games en speciale beloningspagina’s in één snel en eenvoudig portaal.',
  },
  common: {
    openGame: '{game} openen',
    backToGames: 'Terug naar games',
    editSelections: 'Keuze aanpassen',
    backToHome: 'Terug naar home',
    selectLanguage: 'Taal kiezen',
    loadingGame: 'Game laden...',
    loadErrorTitle: 'Game kon niet worden geladen',
    required: 'Verplicht',
    stepOf: 'Stap {current} van {total}',
    directEntry: 'Nu openen',
    gamesAvailableSingular: '{count} game beschikbaar',
    gamesAvailablePlural: '{count} games beschikbaar',
  },
  nav: {
    trending: 'Populair',
    howItWorks: 'Hoe het werkt',
  },
  home: {
    trendingTitle: 'Populaire games',
    trendingSubtitle: 'Kies een game om de eigen pagina en beloningen te openen.',
    emptyGames: 'Er zijn momenteel geen games beschikbaar. Kom snel terug.',
    heroEyebrow: 'Snel & eenvoudig gamingportaal',
    heroTitle: 'Eén hub voor gamepagina’s & beloningen',
    heroSubtitle:
      'Ontdek populaire games, kies je platform en open snel en eenvoudig speciale beloningspagina’s.',
    startWith: 'Start met {game}',
    exploreHow: 'Hoe het werkt',
    heroFallbackSubtitle: 'Een snelle en lichte ervaring voor elke game',
    feature1Title: 'Snelle tweestapsflow',
    feature1Body:
      'Kies je platform en pakket in stap één en controleer je selectie voordat je doorgaat.',
    feature2Title: 'Eigen gamepagina’s',
    feature2Body:
      'Elke uitgelichte game heeft een eigen pagina die soepel werkt op zowel mobiel als desktop.',
    feature3Title: 'Geen wachtwoorden nodig',
    feature3Body:
      'We vragen nooit om wachtwoorden of privé-inloggegevens—kies gewoon je voorkeuren en ga verder.',
    footerTagline: 'Jouw hub voor populaire games en beloningen',
  },
  roblox: {
    offerBadge: 'Beschikbare & actuele aanbieding',
    pageTitle: '{game} Cadeau- & Beloningscentrum',
    pageSubtitle:
      'Vul je gebruikersnaam in, kies je platform en selecteer een pakket om verder te gaan.',
    stepUsername: 'Gebruikersnaam of ID',
    usernamePlaceholder: 'bijv. Alex_Builder99',
    errEmpty: 'Vul eerst je gebruikersnaam of ID in.',
    errTooShort: 'De gebruikersnaam moet minimaal 3 tekens bevatten.',
    stepPlatform: 'Kies je platform',
    platformGroupLabel: 'Selecteer gameplatform',
    platforms: {
      android: 'Telefoon of tablet',
      iphone: 'iOS-apparaat',
      pc: 'Windows / Mac',
    },
    stepPackage: 'Kies je pakket',
    packageGroupLabel: 'Selecteer beloningspakket',
    packages: {
      'rbx-400': {
        label: 'Starterspakket',
        description: 'Ideaal om snel te beginnen met basisextras',
      },
      'rbx-800': {
        label: 'Standaardpakket',
        description: 'Evenwichtige keuze met snelle voorbereiding',
      },
      'rbx-1700': {
        label: 'Meest populair',
        description: 'Beste waarde met prioriteit bij voorbereiding',
      },
      'rbx-4500': {
        label: 'Pro-pakket',
        description: 'Groot tegoed voor premium items en werelden',
      },
      'rbx-10000': {
        label: 'Ultimate-pakket',
        description: 'Het grootste pakket voor fans en makers',
      },
    },
    continueBtn: 'Nu doorgaan',
    faqTitle: 'Veelgestelde vragen (FAQ)',
    faqs: {
      'how-it-works': {
        question: 'Hoe ontvang ik het pakket na mijn keuze?',
        answer:
          'Vul je gebruikersnaam in, kies apparaat en pakket en klik op "Nu doorgaan". Na de voorbereiding verschijnt de eindknop.',
      },
      'which-username': {
        question: 'Moet ik mijn wachtwoord invullen?',
        answer:
          'Vul nooit een wachtwoord in. Alleen je openbare gebruikersnaam of profiel-ID is nodig.',
      },
      'change-selection': {
        question: 'Kan ik het platform of pakket nog wijzigen?',
        answer:
          'Ja, je kunt vrij wisselen voordat je doorgaat of terugkeren vanaf de volgende stap.',
      },
      'data-privacy': {
        question: 'Blijven mijn keuzes privé?',
        answer:
          'Ja. Ze worden alleen tijdelijk tijdens je bezoek bewaard en gewist zodra je het tabblad sluit.',
      },
    },
  },
  robloxNext: {
    titlePreparing: 'Je gekozen pakket wordt voorbereid',
    titleReady: 'Je selectie staat klaar',
    subtitlePreparing: 'Even geduld terwijl we je gegevens afronden.',
    subtitleReady: 'Controle voltooid. Je kunt nu doorgaan naar de eindpagina.',
    summaryUser: 'Gebruiker',
    summaryPlatform: 'Platform',
    summaryPackage: 'Pakket',
    noSelectionTitle: 'Nog geen pakket gekozen',
    noSelectionBody:
      'Ga terug naar de vorige stap om je gebruikersnaam, platform en pakket te kiezen.',
    goBackSelect: 'Kies een pakket',
    progressLabelPreparing: 'Voortgang',
    progressLabelReady: 'Klaar om door te gaan',
    progressAria: 'Voortgang pakketvoorbereiding',
    steps: {
      save: {
        title: 'Keuzes opslaan',
        description: 'Gebruikersnaam en gekozen platform vastleggen',
      },
      prepare: {
        title: 'Pakket voorbereiden',
        description: 'Details van het gekozen beloningspakket klaarzetten',
      },
      verify: {
        title: 'Gegevens controleren',
        description: 'Controleren of alle gegevens compleet zijn',
      },
      ready: {
        title: 'Klaar om door te gaan',
        description: 'Alles staat klaar voor de volgende stap',
      },
    },
    statusDone: 'Klaar',
    statusActive: 'Bezig...',
    statusPending: 'Wachten',
    continueToOffer: 'Ga naar pagina',
    newTabHint: 'De pagina opent in een nieuw tabblad.',
    waitHint: 'De knop verschijnt zodra de voortgang 100% bereikt.',
  },
  notFound: {
    title: 'Pagina niet gevonden',
    description: 'De geopende pagina is momenteel niet beschikbaar.',
  },
  inAppBrowser: {
    eyebrow: 'Je bekijkt dit in {app}',
    title: 'Open in de browser van je apparaat',
    subtitle: 'Open deze pagina in Chrome of Safari voor een vlottere ervaring en betrouwbare links.',
    genericAppName: 'deze app',
    openInBrowser: 'Openen in browser',
    copyLink: 'Link kopiëren',
    linkCopied: 'Link gekopieerd',
    copyFailed: 'Kopiëren mislukt. Gebruik de adresbalk.',
    continueHere: 'Toch hier doorgaan',
    closeAria: 'Venster sluiten',
    iosStepsTitle: 'Zo open je in Safari',
    iosStep1: 'Tik op het menu (•••) of het deelicoon in de hoek.',
    iosStep2: 'Kies "Openen in browser" of "Openen in Safari".',
    androidFallbackHint: 'Opent het niet automatisch? Kopieer de link en plak deze in Chrome.',
    otherStepsHint: 'Kopieer de link hieronder en open deze in je eigen browser.',
  },
};

export const ms: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Portal Permainan & Ganjaran',
    siteDescription:
      'Temui permainan popular dan halaman ganjaran khusus dalam satu portal yang pantas dan mudah.',
  },
  common: {
    openGame: 'Buka {game}',
    backToGames: 'Kembali ke Permainan',
    editSelections: 'Sunting Pilihan',
    backToHome: 'Kembali ke Utama',
    selectLanguage: 'Pilih bahasa',
    loadingGame: 'Memuatkan permainan...',
    loadErrorTitle: 'Gagal memuatkan permainan',
    required: 'Wajib',
    stepOf: 'Langkah {current} daripada {total}',
    directEntry: 'Buka sekarang',
    gamesAvailableSingular: '{count} permainan tersedia',
    gamesAvailablePlural: '{count} permainan tersedia',
  },
  nav: {
    trending: 'Popular',
    howItWorks: 'Cara ia berfungsi',
  },
  home: {
    trendingTitle: 'Permainan Popular',
    trendingSubtitle: 'Pilih permainan untuk membuka halaman berasingan dan ganjarannya.',
    emptyGames: 'Tiada permainan tersedia buat masa ini. Sila semak semula nanti.',
    heroEyebrow: 'Portal permainan pantas & mudah',
    heroTitle: 'Hab bersepadu untuk halaman permainan & ganjaran',
    heroSubtitle:
      'Temui permainan popular, pilih platform anda dan akses halaman ganjaran khusus dengan pengalaman yang lancar.',
    startWith: 'Mula dengan {game}',
    exploreHow: 'Cara ia berfungsi',
    heroFallbackSubtitle: 'Pengalaman pantas dan ringan untuk setiap permainan',
    feature1Title: 'Dua langkah pantas',
    feature1Body:
      'Pilih platform dan pakej kegemaran pada langkah pertama, kemudian semak pilihan sebelum meneruskan.',
    feature2Title: 'Halaman khas setiap permainan',
    feature2Body:
      'Setiap permainan mempunyai halaman tersendiri yang selesa digunakan pada telefon dan komputer.',
    feature3Title: 'Tiada kata laluan diperlukan',
    feature3Body:
      'Kami tidak pernah meminta kata laluan atau maklumat log masuk peribadi—hanya pilih dan teruskan.',
    footerTagline: 'Hab permainan popular dan ganjaran anda',
  },
  roblox: {
    offerBadge: 'Tawaran tersedia & terkini',
    pageTitle: 'Pusat Hadiah & Ganjaran {game}',
    pageSubtitle:
      'Masukkan nama pengguna, pilih platform dan tentukan pakej anda untuk ke langkah penyediaan.',
    stepUsername: 'Nama pengguna atau ID',
    usernamePlaceholder: 'Contoh: Alex_Builder99',
    errEmpty: 'Sila masukkan nama pengguna atau ID sebelum meneruskan.',
    errTooShort: 'Nama pengguna mestilah sekurang-kurangnya 3 aksara.',
    stepPlatform: 'Pilih platform anda',
    platformGroupLabel: 'Pilih platform permainan',
    platforms: {
      android: 'Telefon atau tablet',
      iphone: 'Peranti iOS',
      pc: 'Windows / Mac',
    },
    stepPackage: 'Pilih pakej anda',
    packageGroupLabel: 'Pilih pakej ganjaran',
    packages: {
      'rbx-400': {
        label: 'Pakej Permulaan',
        description: 'Sesuai untuk permulaan pantas dan tambahan asas',
      },
      'rbx-800': {
        label: 'Pakej Standard',
        description: 'Pilihan seimbang dengan penyediaan pantas',
      },
      'rbx-1700': {
        label: 'Pakej Paling Popular',
        description: 'Nilai terbaik untuk pemain dengan keutamaan',
      },
      'rbx-4500': {
        label: 'Pakej Pro',
        description: 'Baki besar untuk membuka item dan dunia premium',
      },
      'rbx-10000': {
        label: 'Pakej Ultimate',
        description: 'Pakej terbesar untuk pemain setia dan pencipta',
      },
    },
    continueBtn: 'Teruskan Sekarang',
    faqTitle: 'Soalan Lazim (FAQ)',
    faqs: {
      'how-it-works': {
        question: 'Bagaimanakah cara mendapatkan pakej selepas memilih?',
        answer:
          'Masukkan nama pengguna yang tepat, pilih peranti dan pakej, kemudian tekan "Teruskan Sekarang" untuk ke halaman penyediaan.',
      },
      'which-username': {
        question: 'Adakah saya perlu memasukkan kata laluan?',
        answer:
          'Jangan sesekali masukkan kata laluan. Hanya nama pengguna awam atau ID profil diperlukan.',
      },
      'change-selection': {
        question: 'Bolehkah saya menukar platform atau pakej?',
        answer:
          'Ya, anda boleh menukar pilihan sebelum meneruskan atau kembali dari halaman seterusnya.',
      },
      'data-privacy': {
        question: 'Adakah pilihan saya kekal peribadi?',
        answer:
          'Ya. Pilihan hanya disimpan sementara semasa lawatan ini dan dipadam apabila tab ditutup.',
      },
    },
  },
  robloxNext: {
    titlePreparing: 'Menyediakan pakej pilihan anda',
    titleReady: 'Pilihan anda telah bersedia',
    subtitlePreparing: 'Sila tunggu beberapa saat sementara kami menyiapkan butiran anda.',
    subtitleReady: 'Pengesahan selesai. Anda kini boleh ke halaman akhir.',
    summaryUser: 'Pengguna',
    summaryPlatform: 'Platform',
    summaryPackage: 'Pakej',
    noSelectionTitle: 'Tiada pakej dipilih lagi',
    noSelectionBody:
      'Sila kembali ke langkah sebelum ini untuk mengisi nama pengguna serta memilih platform dan pakej.',
    goBackSelect: 'Pilih pakej',
    progressLabelPreparing: 'Kemajuan',
    progressLabelReady: 'Sedia diteruskan',
    progressAria: 'Kemajuan penyediaan pakej',
    steps: {
      save: {
        title: 'Menyimpan pilihan',
        description: 'Merekod nama pengguna dan platform pilihan anda',
      },
      prepare: {
        title: 'Menyediakan pakej',
        description: 'Menyusun butiran pakej ganjaran yang diminta',
      },
      verify: {
        title: 'Mengesahkan data',
        description: 'Menyemak kesempurnaan semua maklumat',
      },
      ready: {
        title: 'Sedia untuk diteruskan',
        description: 'Semua sedia untuk langkah seterusnya',
      },
    },
    statusDone: 'Selesai',
    statusActive: 'Sedang berjalan...',
    statusPending: 'Menunggu',
    continueToOffer: 'Pergi ke Halaman',
    newTabHint: 'Halaman akan dibuka dalam tab baharu.',
    waitHint: 'Butang akan muncul sebaik sahaja kemajuan mencapai 100%.',
  },
  notFound: {
    title: 'Halaman tidak ditemui',
    description: 'Halaman yang anda buka tidak tersedia buat masa ini.',
  },
  inAppBrowser: {
    eyebrow: 'Melayari dalam {app}',
    title: 'Buka dalam pelayar peranti',
    subtitle: 'Untuk pengalaman lebih lancar dan pautan yang stabil, buka halaman ini di Chrome atau Safari.',
    genericAppName: 'aplikasi ini',
    openInBrowser: 'Buka dalam Pelayar',
    copyLink: 'Salin Pautan',
    linkCopied: 'Pautan Disalin',
    copyFailed: 'Gagal menyalin. Sila salin dari bar alamat.',
    continueHere: 'Teruskan di sini juga',
    closeAria: 'Tutup tetingkap',
    iosStepsTitle: 'Cara buka di Safari',
    iosStep1: 'Ketik butang menu (•••) atau ikon kongsi di penjuru.',
    iosStep2: 'Pilih "Buka dalam Pelayar" atau "Buka di Safari".',
    androidFallbackHint: 'Jika tidak dibuka automatik, salin pautan dan tampal dalam Chrome.',
    otherStepsHint: 'Salin pautan di bawah dan buka dalam pelayar pilihan anda.',
  },
};

export const tl: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Portal ng Laro at Gantimpala',
    siteDescription:
      'Tuklasin ang mga trending na laro at nakalaang reward pages sa isang mabilis at simpleng portal.',
  },
  common: {
    openGame: 'Buksan ang {game}',
    backToGames: 'Bumalik sa mga laro',
    editSelections: 'Baguhin ang pinili',
    backToHome: 'Bumalik sa Home',
    selectLanguage: 'Pumili ng wika',
    loadingGame: 'Nilo-load ang laro...',
    loadErrorTitle: 'Hindi ma-load ang laro',
    required: 'Kailangan',
    stepOf: 'Hakbang {current} sa {total}',
    directEntry: 'Buksan na',
    gamesAvailableSingular: '{count} laro ang available',
    gamesAvailablePlural: '{count} laro ang available',
  },
  nav: {
    trending: 'Trending',
    howItWorks: 'Paano ito gumagana',
  },
  home: {
    trendingTitle: 'Mga Trending na Laro',
    trendingSubtitle: 'Pumili ng laro upang buksan ang sarili nitong pahina at mga reward.',
    emptyGames: 'Walang larong available sa ngayon. Bumalik muli mamaya.',
    heroEyebrow: 'Mabilis at simpleng gaming portal',
    heroTitle: 'Isang hub para sa mga pahina ng laro at reward',
    heroSubtitle:
      'Tuklasin ang mga sikat na laro, piliin ang iyong platform, at buksan ang nakalaang reward pages nang mabilis at madali.',
    startWith: 'Magsimula sa {game}',
    exploreHow: 'Paano ito gumagana',
    heroFallbackSubtitle: 'Mabilis at magaan na karanasan para sa bawat laro',
    feature1Title: 'Dalawang simpleng hakbang',
    feature1Body:
      'Piliin ang iyong platform at bundle sa unang hakbang, saka suriin bago magpatuloy.',
    feature2Title: 'Sariling pahina bawat laro',
    feature2Body:
      'Bawat tampok na laro ay may sariling pahinang maayos gamitin sa mobile at desktop.',
    feature3Title: 'Walang password na kailangan',
    feature3Body:
      'Hindi kami kailanman humihingi ng password o pribadong login info—pumili lang at magpatuloy.',
    footerTagline: 'Ang iyong hub para sa trending na laro at reward',
  },
  roblox: {
    offerBadge: 'Available at bagong alok',
    pageTitle: 'Sentro ng Regalo at Gantimpala ng {game}',
    pageSubtitle:
      'Ilagay ang iyong username, piliin ang platform, at pumili ng bundle para magpatuloy.',
    stepUsername: 'Username o ID',
    usernamePlaceholder: 'Hal.: Alex_Builder99',
    errEmpty: 'Pakilagay ang iyong username o ID bago magpatuloy.',
    errTooShort: 'Dapat hindi bababa sa 3 karakter ang username.',
    stepPlatform: 'Piliin ang platform',
    platformGroupLabel: 'Pumili ng gaming platform',
    platforms: {
      android: 'Phone o tablet',
      iphone: 'iOS device',
      pc: 'Windows / Mac',
    },
    stepPackage: 'Piliin ang bundle',
    packageGroupLabel: 'Pumili ng reward bundle',
    packages: {
      'rbx-400': {
        label: 'Starter Pack',
        description: 'Mainam para sa mabilis na simula at simpleng dagdag',
      },
      'rbx-800': {
        label: 'Standard Pack',
        description: 'Balanseng opsyon na may mabilis na paghahanda',
      },
      'rbx-1700': {
        label: 'Pinakasikat na Pack',
        description: 'Pinakamagandang sulit na may priority setup',
      },
      'rbx-4500': {
        label: 'Pro Pack',
        description: 'Malaking balanse para sa premium items at worlds',
      },
      'rbx-10000': {
        label: 'Ultimate Pack',
        description: 'Pinakamalaking bundle para sa mga fan at creator',
      },
    },
    continueBtn: 'Magpatuloy Ngayon',
    faqTitle: 'Mga Madalas Itanong (FAQ)',
    faqs: {
      'how-it-works': {
        question: 'Paano ko makukuha ang bundle pagkatapos pumili?',
        answer:
          'Ilagay ang tamang username, piliin ang device at bundle, at pindutin ang "Magpatuloy Ngayon" para pumunta sa preparation screen.',
      },
      'which-username': {
        question: 'Kailangan ko bang ilagay ang password ko?',
        answer:
          'Huwag kailanman ilagay ang iyong password. Sapat na ang pampublikong username o profile ID.',
      },
      'change-selection': {
        question: 'Puwede ko bang palitan ang platform o bundle?',
        answer:
          'Oo, malaya kang magpalit bago magpatuloy o bumalik mula sa susunod na pahina.',
      },
      'data-privacy': {
        question: 'Mananatili bang pribado ang mga pinili ko?',
        answer:
          'Oo. Pansamantala lang itong nakatago habang bumibisita ka at nabubura kapag isinara ang tab.',
      },
    },
  },
  robloxNext: {
    titlePreparing: 'Inihahanda ang napiling bundle',
    titleReady: 'Handa na ang iyong pinili',
    subtitlePreparing: 'Maghintay ng ilang segundo habang inaayos namin ang detalye.',
    subtitleReady: 'Tapos na ang beripikasyon. Maaari ka nang magpatuloy.',
    summaryUser: 'User',
    summaryPlatform: 'Platform',
    summaryPackage: 'Bundle',
    noSelectionTitle: 'Wala pang napiling bundle',
    noSelectionBody:
      'Bumalik sa nakaraang hakbang upang ilagay ang username at pumili ng platform at bundle.',
    goBackSelect: 'Pumili ng bundle',
    progressLabelPreparing: 'Progreso',
    progressLabelReady: 'Handa nang magpatuloy',
    progressAria: 'Progreso sa paghahanda ng bundle',
    steps: {
      save: {
        title: 'Sine-save ang pinili',
        description: 'Itinatala ang username at napiling platform',
      },
      prepare: {
        title: 'Inihahanda ang bundle',
        description: 'Inaayos ang detalye ng napiling reward pack',
      },
      verify: {
        title: 'Bine-verify ang data',
        description: 'Sinisigurong kumpleto ang lahat ng impormasyon',
      },
      ready: {
        title: 'Handa nang magpatuloy',
        description: 'Handa na ang lahat para sa susunod na hakbang',
      },
    },
    statusDone: 'Tapos',
    statusActive: 'Ginagawa...',
    statusPending: 'Naghihintay',
    continueToOffer: 'Pumunta sa Pahina',
    newTabHint: 'Magbubukas ang pahina sa bagong tab.',
    waitHint: 'Lalabas ang button kapag umabot sa 100%.',
  },
  notFound: {
    title: 'Hindi mahanap ang pahina',
    description: 'Hindi available sa ngayon ang pahinang binuksan mo.',
  },
  inAppBrowser: {
    eyebrow: 'Binubuksan sa loob ng {app}',
    title: 'Buksan sa browser ng device',
    subtitle: 'Para sa mas maayos na karanasan at maaasahang links, buksan ang pahinang ito sa Chrome o Safari.',
    genericAppName: 'app na ito',
    openInBrowser: 'Buksan sa Browser',
    copyLink: 'Kopyahin ang Link',
    linkCopied: 'Nakopya ang Link',
    copyFailed: 'Hindi makopya. Gamitin ang address bar.',
    continueHere: 'Magpatuloy dito',
    closeAria: 'Isara',
    iosStepsTitle: 'Paano buksan sa Safari',
    iosStep1: 'I-tap ang menu button (•••) o share icon sa sulok.',
    iosStep2: 'Piliin ang "Open in Browser" o "Open in Safari".',
    androidFallbackHint: 'Kung hindi awtomatikong bumukas, kopyahin ang link at i-paste sa Chrome.',
    otherStepsHint: 'Kopyahin ang link sa ibaba at buksan sa paborito mong browser.',
  },
};

export const zh: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — 游戏与奖励门户',
    siteDescription: '在一个快速简洁的门户中探索热门游戏和专属奖励页面。',
  },
  common: {
    openGame: '打开 {game}',
    backToGames: '返回游戏列表',
    editSelections: '修改选择',
    backToHome: '返回首页',
    selectLanguage: '选择语言',
    loadingGame: '正在加载游戏...',
    loadErrorTitle: '无法加载游戏',
    required: '必填',
    stepOf: '第 {current} / {total} 步',
    directEntry: '立即进入',
    gamesAvailableSingular: '{count} 款可用游戏',
    gamesAvailablePlural: '{count} 款可用游戏',
  },
  nav: {
    trending: '热门游戏',
    howItWorks: '运作方式',
  },
  home: {
    trendingTitle: '热门游戏',
    trendingSubtitle: '选择一款游戏，直接进入其专属页面与可用奖励。',
    emptyGames: '目前暂无可用游戏，请稍后再查看。',
    heroEyebrow: '快速简洁的游戏门户',
    heroTitle: '游戏页面与奖励的统一中心',
    heroSubtitle: '探索热门游戏、选择您的平台，并以流畅简洁的体验访问专属奖励页面。',
    startWith: '从 {game} 开始',
    exploreHow: '了解运作方式',
    heroFallbackSubtitle: '为每款游戏带来流畅轻巧的体验',
    feature1Title: '简单两步流程',
    feature1Body: '在第一步选择平台和心仪礼包，确认无误后即可继续。',
    feature2Title: '专属游戏页面',
    feature2Body: '每款精选游戏均拥有独立页面，在手机和电脑端都流畅易用。',
    feature3Title: '无需密码',
    feature3Body: '我们绝不会要求您输入密码或隐私登录信息，只需选择偏好即可继续。',
    footerTagline: '热门游戏与奖励中心',
  },
  roblox: {
    offerBadge: '当前可用且已更新',
    pageTitle: '{game} 礼包与奖励中心',
    pageSubtitle: '输入用户名、选择平台并挑选合适礼包，继续前往快速准备步骤。',
    stepUsername: '用户名或 ID',
    usernamePlaceholder: '例如：Alex_Builder99',
    errEmpty: '请先输入您的用户名或 ID 再继续。',
    errTooShort: '用户名至少需要 3 个字符。',
    stepPlatform: '选择您的平台',
    platformGroupLabel: '选择游戏平台',
    platforms: {
      android: '手机或平板',
      iphone: 'iOS 设备',
      pc: 'Windows / Mac',
    },
    stepPackage: '选择所需礼包',
    packageGroupLabel: '选择奖励礼包',
    packages: {
      'rbx-400': {
        label: '新手礼包',
        description: '适合快速体验与基础道具',
      },
      'rbx-800': {
        label: '标准礼包',
        description: '均衡之选，准备速度更快',
      },
      'rbx-1700': {
        label: '最受欢迎',
        description: '最具性价比并享有优先准备',
      },
      'rbx-4500': {
        label: '进阶礼包',
        description: '大额组合，解锁高级装扮与世界',
      },
      'rbx-10000': {
        label: '终极礼包',
        description: '面向核心玩家与创作者的最高档位',
      },
    },
    continueBtn: '立即继续',
    faqTitle: '常见问题 (FAQ)',
    faqs: {
      'how-it-works': {
        question: '选择礼包后如何领取？',
        answer:
          '请准确填写用户名，选择设备与礼包后点击“立即继续”，完成准备页面即可点击最终跳转按钮。',
      },
      'which-username': {
        question: '需要填写密码吗？',
        answer: '绝对不要填写密码。只需输入公开的用户名或个人资料 ID 即可。',
      },
      'change-selection': {
        question: '可以更改平台或礼包吗？',
        answer: '可以。继续前或从下一步返回时均可随时自由修改。',
      },
      'data-privacy': {
        question: '我的选择会保持私密吗？',
        answer: '会的。您的选择仅在本次访问期间临时保留，关闭标签页后会自动清除。',
      },
    },
  },
  robloxNext: {
    titlePreparing: '正在准备您选择的礼包',
    titleReady: '您的选择已就绪',
    subtitlePreparing: '正在完成信息确认，请稍候几秒。',
    subtitleReady: '校验已完成，您现在可以前往最终页面。',
    summaryUser: '用户',
    summaryPlatform: '平台',
    summaryPackage: '礼包',
    noSelectionTitle: '尚未选择礼包',
    noSelectionBody: '请返回上一步填写用户名并选择平台与礼包。',
    goBackSelect: '前往选择礼包',
    progressLabelPreparing: '当前进度',
    progressLabelReady: '已就绪',
    progressAria: '礼包准备进度',
    steps: {
      save: {
        title: '保存选择',
        description: '记录您的用户名与所选平台',
      },
      prepare: {
        title: '准备礼包',
        description: '配置您选择的奖励礼包详情',
      },
      verify: {
        title: '验证数据',
        description: '检查所有输入信息是否完整',
      },
      ready: {
        title: '准备就绪',
        description: '一切已就绪，可前往下一步',
      },
    },
    statusDone: '已完成',
    statusActive: '处理中...',
    statusPending: '等待中',
    continueToOffer: '前往目标页面',
    newTabHint: '页面将在新标签页中打开。',
    waitHint: '进度达到 100% 后将显示跳转按钮。',
  },
  notFound: {
    title: '页面未找到',
    description: '您访问的页面当前不可用。',
  },
  inAppBrowser: {
    eyebrow: '正在 {app} 内浏览',
    title: '请在设备浏览器中打开',
    subtitle: '为获得更流畅的体验并确保链接正常打开，建议在 Chrome 或 Safari 中访问此页面。',
    genericAppName: '此应用',
    openInBrowser: '在浏览器中打开',
    copyLink: '复制链接',
    linkCopied: '链接已复制',
    copyFailed: '复制失败，请从地址栏手动复制。',
    continueHere: '仍在此处继续',
    closeAria: '关闭弹窗',
    iosStepsTitle: '如何在 Safari 中打开',
    iosStep1: '点击屏幕角落的菜单（•••）或分享图标。',
    iosStep2: '选择“在浏览器中打开”或“在 Safari 中打开”。',
    androidFallbackHint: '如未自动跳转，请复制链接并粘贴到 Chrome 打开。',
    otherStepsHint: '请复制下方链接，并在您的常用浏览器中打开。',
  },
};

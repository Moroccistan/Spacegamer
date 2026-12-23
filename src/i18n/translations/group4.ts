import type { TranslationDict } from '../types';

export const ja: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — ゲーム＆リワードポータル',
    siteDescription:
      '人気ゲームやRobloxのような独立リワードページを備えた軽量で拡張しやすいゲームポータル。',
  },
  common: {
    openGame: '{game} を開く',
    backToGames: 'ゲーム一覧へ戻る',
    editSelections: '選択を編集',
    backToHome: 'ホームに戻る',
    selectLanguage: '言語を選択',
    loadingGame: 'ゲーム情報を読み込み中...',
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
    emptyGames: '現在データファイルに登録されているゲームはありません。',
    heroEyebrow: '高速で独立したゲームポータル',
    heroTitle: 'ゲームページとリワードの統合ハブ',
    heroSubtitle:
      '各ゲームはクリーンなURLと独立したデザインを持ち、バックエンド不要のローカルJSONファイルで簡単に管理できます。',
    startWith: '{game} を始める',
    exploreHow: '仕組みを見る',
    heroFallbackSubtitle: 'すべてのゲームに高速で軽快な体験を',
    feature1Title: 'わかりやすい2ステップ',
    feature1Body:
      '最初にプラットフォームとパックを選び、準備画面を経て最終リンクへ進みます。',
    feature2Title: 'ゲームごとに独立設計',
    feature2Body:
      '各ルートが個別のコンポーネントに紐づいており、新しいゲームを別デザインで追加できます。',
    feature3Title: '静的JSONカタログ',
    feature3Body:
      'ゲームカードと遷移先はローカルJSONから直接読み込まれ、Cloudflare Pagesに対応しています。',
    footerTagline: '軽量マルチページ・ゲームポータル',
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
        question: '選択した内容はどこに保存されますか？',
        answer:
          'ブラウザの sessionStorage に一時保存され、タブを閉じると自動的に消去されます。',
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
        description: '最終リンクの準備が完了しました',
      },
    },
    statusDone: '完了',
    statusActive: '処理中...',
    statusPending: '待機中',
    continueToOffer: 'ページへ移動',
    newTabHint: '設定されたリンクが新しいタブで開きます。',
    waitHint: '100%に到達すると移動ボタンが表示されます。',
  },
  notFound: {
    title: 'ページが見つかりません',
    description: 'お探しのリンクは利用できないか、まだ追加されていないゲームです。',
  },
};

export const nl: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Gaming- & Beloningsportaal',
    siteDescription:
      'Een licht en schaalbaar gamingportaal met populaire games en losse beloningspagina’s zoals Roblox.',
  },
  common: {
    openGame: '{game} openen',
    backToGames: 'Terug naar games',
    editSelections: 'Keuze aanpassen',
    backToHome: 'Terug naar home',
    selectLanguage: 'Taal kiezen',
    loadingGame: 'Gamegegevens laden...',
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
    emptyGames: 'Er staan momenteel geen games in het databestand.',
    heroEyebrow: 'Snel & onafhankelijk gamingportaal',
    heroTitle: 'Eén hub voor gamepagina’s & beloningen',
    heroSubtitle:
      'Elke game heeft een eigen pagina met uniek ontwerp en schone URL’s, beheerd via één statisch JSON-bestand zonder backend.',
    startWith: 'Start met {game}',
    exploreHow: 'Hoe het werkt',
    heroFallbackSubtitle: 'Een snelle en lichte ervaring voor elke game',
    feature1Title: 'Heldere tweestapsflow',
    feature1Body:
      'Spelers kiezen platform en pakket in stap één en gaan daarna via een voorbereidingsscherm naar de eindlink.',
    feature2Title: 'Onafhankelijke lay-outs',
    feature2Body:
      'Elke route verwijst naar een eigen component zodat nieuwe games volledig anders vormgegeven kunnen worden.',
    feature3Title: 'Statische JSON-catalogus',
    feature3Body:
      'Gamekaarten en doellinks komen rechtstreeks uit een lokaal JSON-bestand met volledige Cloudflare Pages-ondersteuning.',
    footerTagline: 'Licht multipage gamingportaal',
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
        question: 'Waar worden mijn keuzes opgeslagen?',
        answer:
          'Ze worden tijdelijk in je browser bewaard via sessionStorage en gewist zodra je het tabblad sluit.',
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
        description: 'Je uiteindelijke link staat klaar',
      },
    },
    statusDone: 'Klaar',
    statusActive: 'Bezig...',
    statusPending: 'Wachten',
    continueToOffer: 'Ga naar pagina',
    newTabHint: 'De ingestelde link opent in een nieuw tabblad.',
    waitHint: 'De knop verschijnt zodra de voortgang 100% bereikt.',
  },
  notFound: {
    title: 'Pagina niet gevonden',
    description: 'De geopende link is niet beschikbaar of deze game is nog niet toegevoegd.',
  },
};

export const ms: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Portal Permainan & Ganjaran',
    siteDescription:
      'Portal permainan ringan dan boleh diskalakan dengan permainan popular serta halaman ganjaran berasingan seperti Roblox.',
  },
  common: {
    openGame: 'Buka {game}',
    backToGames: 'Kembali ke Permainan',
    editSelections: 'Sunting Pilihan',
    backToHome: 'Kembali ke Utama',
    selectLanguage: 'Pilih bahasa',
    loadingGame: 'Memuatkan data permainan...',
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
    emptyGames: 'Tiada permainan disenaraikan dalam fail data buat masa ini.',
    heroEyebrow: 'Portal permainan pantas & bebas',
    heroTitle: 'Hab bersepadu untuk halaman permainan & ganjaran',
    heroSubtitle:
      'Setiap permainan mempunyai halaman dan reka bentuk tersendiri dengan URL bersih, diurus melalui satu fail JSON statik tanpa pelayan.',
    startWith: 'Mula dengan {game}',
    exploreHow: 'Cara ia berfungsi',
    heroFallbackSubtitle: 'Pengalaman pantas dan ringan untuk setiap permainan',
    feature1Title: 'Aliran dua langkah jelas',
    feature1Body:
      'Pemain memilih platform dan pakej pada langkah pertama, kemudian melalui halaman penyediaan sebelum pautan akhir.',
    feature2Title: 'Reka bentuk bebas setiap permainan',
    feature2Body:
      'Setiap laluan disambung ke komponen berasingan supaya permainan baharu boleh ditambah dengan reka bentuk berbeza.',
    feature3Title: 'Katalog JSON statik',
    feature3Body:
      'Kad permainan dan pautan destinasi dimuat terus daripada fail JSON tempatan dengan sokongan Cloudflare Pages.',
    footerTagline: 'Portal permainan pelbagai halaman yang ringan',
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
        question: 'Di manakah pilihan saya disimpan?',
        answer:
          'Ia disimpan sementara dalam pelayar melalui sessionStorage dan dipadam apabila tab ditutup.',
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
        description: 'Pautan akhir anda telah bersedia',
      },
    },
    statusDone: 'Selesai',
    statusActive: 'Sedang berjalan...',
    statusPending: 'Menunggu',
    continueToOffer: 'Pergi ke Halaman',
    newTabHint: 'Pautan destinasi akan dibuka dalam tab baharu.',
    waitHint: 'Butang akan muncul sebaik sahaja kemajuan mencapai 100%.',
  },
  notFound: {
    title: 'Halaman tidak ditemui',
    description: 'Pautan yang anda buka tidak tersedia atau permainan ini belum ditambah.',
  },
};

export const tl: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Portal ng Laro at Gantimpala',
    siteDescription:
      'Magaan at scalable na game portal na may trending games at hiwalay na reward pages tulad ng Roblox.',
  },
  common: {
    openGame: 'Buksan ang {game}',
    backToGames: 'Bumalik sa mga laro',
    editSelections: 'Baguhin ang pinili',
    backToHome: 'Bumalik sa Home',
    selectLanguage: 'Pumili ng wika',
    loadingGame: 'Nilo-load ang data ng laro...',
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
    emptyGames: 'Walang larong nakalista sa data file sa ngayon.',
    heroEyebrow: 'Mabilis at independiyenteng gaming portal',
    heroTitle: 'Isang hub para sa mga pahina ng laro at reward',
    heroSubtitle:
      'Bawat laro ay may sariling disenyo at malinis na URL, pinamamahalaan gamit ang isang lokal na JSON file nang walang backend.',
    startWith: 'Magsimula sa {game}',
    exploreHow: 'Paano ito gumagana',
    heroFallbackSubtitle: 'Mabilis at magaan na karanasan para sa bawat laro',
    feature1Title: 'Malinaw na 2-step flow',
    feature1Body:
      'Pipili ng platform at bundle sa unang hakbang bago dumaan sa preparation screen papunta sa huling link.',
    feature2Title: 'Hiwalay na layout bawat laro',
    feature2Body:
      'Bawat route ay nakakabit sa hiwalay na component kaya madaling magdagdag ng bagong larong iba ang disenyo.',
    feature3Title: 'Static na JSON catalog',
    feature3Body:
      'Direktang binabasa ang mga game card at link mula sa lokal na JSON file na handa para sa Cloudflare Pages.',
    footerTagline: 'Magaan na multi-page gaming portal',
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
        question: 'Saan naka-save ang mga pinili ko?',
        answer:
          'Pansamantala lang itong naka-save sa browser gamit ang sessionStorage at nabubura kapag isinara ang tab.',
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
        description: 'Handa na ang iyong huling link',
      },
    },
    statusDone: 'Tapos',
    statusActive: 'Ginagawa...',
    statusPending: 'Naghihintay',
    continueToOffer: 'Pumunta sa Pahina',
    newTabHint: 'Magbubukas ang naka-set na link sa bagong tab.',
    waitHint: 'Lalabas ang button kapag umabot sa 100%.',
  },
  notFound: {
    title: 'Hindi mahanap ang pahina',
    description: 'Hindi available ang link na binuksan mo o hindi pa naidaragdag ang larong ito.',
  },
};

export const zh: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — 游戏与奖励门户',
    siteDescription:
      '轻量且可扩展的多页面游戏门户，展示热门游戏以及如 Roblox 等独立奖励页面。',
  },
  common: {
    openGame: '打开 {game}',
    backToGames: '返回游戏列表',
    editSelections: '修改选择',
    backToHome: '返回首页',
    selectLanguage: '选择语言',
    loadingGame: '正在加载游戏数据...',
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
    trendingSubtitle: '选择一款游戏，直接进入其独立页面与可用奖励。',
    emptyGames: '数据文件中暂无可用游戏。',
    heroEyebrow: '快速、独立的游戏门户',
    heroTitle: '游戏页面与奖励的统一中心',
    heroSubtitle:
      '每款游戏均拥有独立页面与专属设计，采用简洁路由并通过单一本地 JSON 文件管理，无需后端服务器。',
    startWith: '从 {game} 开始',
    exploreHow: '了解运作方式',
    heroFallbackSubtitle: '为每款游戏带来流畅轻巧的体验',
    feature1Title: '清晰的两步流程',
    feature1Body:
      '玩家在第一步选择平台和礼包，随后经过准备页面再进入最终链接。',
    feature2Title: '独立游戏布局',
    feature2Body:
      '每个路由映射至独立组件，方便后续以完全不同的风格快速添加新游戏。',
    feature3Title: '静态 JSON 目录',
    feature3Body:
      '游戏卡片与目标链接直接读取自本地 JSON 文件，完整兼容 Cloudflare Pages。',
    footerTagline: '轻量级多页面游戏门户',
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
        answer:
          '绝对不要填写密码。只需输入公开的用户名或个人资料 ID 即可。',
      },
      'change-selection': {
        question: '可以更改平台或礼包吗？',
        answer:
          '可以。继续前或从下一步返回时均可随时自由修改。',
      },
      'data-privacy': {
        question: '我的选择保存在哪里？',
        answer:
          '仅临时保存在浏览器 sessionStorage 中用于传递至第二步，关闭标签页后自动清除。',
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
        description: '最终跳转链接已准备完成',
      },
    },
    statusDone: '已完成',
    statusActive: '处理中...',
    statusPending: '等待中',
    continueToOffer: '前往目标页面',
    newTabHint: '将在新标签页中打开配置的目标链接。',
    waitHint: '进度达到 100% 后将显示跳转按钮。',
  },
  notFound: {
    title: '页面未找到',
    description: '您访问的链接不可用，或该游戏尚未添加。',
  },
};

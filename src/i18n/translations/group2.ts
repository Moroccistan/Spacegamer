import type { TranslationDict } from '../types';

export const ar: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — مركز الألعاب والمكافآت',
    siteDescription:
      'اكتشف الألعاب الرائجة وصفحات المكافآت المخصصة في بوابة سريعة وبسيطة.',
  },
  common: {
    openGame: 'افتح {game}',
    backToGames: 'العودة إلى الألعاب',
    editSelections: 'تعديل الاختيارات',
    backToHome: 'العودة إلى الصفحة الرئيسية',
    selectLanguage: 'اختر اللغة',
    loadingGame: 'جاري تحميل اللعبة...',
    loadErrorTitle: 'تعذّر تحميل اللعبة',
    required: 'مطلوب',
    stepOf: 'الخطوة {current} من {total}',
    directEntry: 'دخول مباشر',
    gamesAvailableSingular: '{count} لعبة متاحة',
    gamesAvailablePlural: '{count} ألعاب متاحة',
  },
  nav: {
    trending: 'الألعاب الرائجة',
    howItWorks: 'طريقة العمل',
  },
  home: {
    trendingTitle: 'الألعاب الرائجة',
    trendingSubtitle: 'اختر لعبتك للانتقال مباشرة إلى صفحتها المخصصة ومكافآتها.',
    emptyGames: 'لا توجد ألعاب متاحة حاليًا. يُرجى المحاولة لاحقًا.',
    heroEyebrow: 'بوابة ألعاب سريعة وبسيطة',
    heroTitle: 'مركز موحّد لصفحات الألعاب والمكافآت',
    heroSubtitle:
      'اكتشف الألعاب الرائجة، اختر منصتك وانتقل بسهولة إلى صفحات المكافآت المخصصة بتجربة سريعة ومريحة.',
    startWith: 'ابدأ مع {game}',
    exploreHow: 'استكشف طريقة العمل',
    heroFallbackSubtitle: 'تجربة سريعة وخفيفة لكل لعبة',
    feature1Title: 'خطوتان سريعتان وواضحتان',
    feature1Body:
      'اختر منصتك وحزمتك المفضلة في الخطوة الأولى، ثم راجع اختياراتك قبل المتابعة.',
    feature2Title: 'صفحات مخصصة لكل لعبة',
    feature2Body:
      'تتمتع كل لعبة مميزة بصفحة مستقلة مصممة لتعمل بسلاسة على الهواتف والحواسيب.',
    feature3Title: 'بدون كلمات مرور',
    feature3Body:
      'لا نطلب أبدًا كلمات المرور أو بيانات الدخول الخاصة؛ فقط حدد اختياراتك وتابع.',
    footerTagline: 'مركزك للألعاب الرائجة والمكافآت',
  },
  roblox: {
    offerBadge: 'عرض متاح ومحدّث',
    pageTitle: 'مركز هدايا ومكافآت {game}',
    pageSubtitle:
      'أدخل اسم المستخدم، اختر منصتك وحدد الحزمة المناسبة لك للمتابعة إلى خطوة التجهيز السريع.',
    stepUsername: 'اسم المستخدم أو المعرّف',
    usernamePlaceholder: 'مثال: Alex_Builder99',
    errEmpty: 'يرجى إدخال اسم المستخدم أو المعرّف قبل المتابعة.',
    errTooShort: 'يجب أن يتكوّن اسم المستخدم من 3 أحرف على الأقل.',
    stepPlatform: 'اختر منصتك',
    platformGroupLabel: 'اختر منصة اللعب',
    platforms: {
      android: 'هاتف أو لوحي',
      iphone: 'نظام iOS',
      pc: 'Windows / Mac',
    },
    stepPackage: 'اختر الحزمة المطلوبة',
    packageGroupLabel: 'اختر حزمة المكافأة',
    packages: {
      'rbx-400': {
        label: 'حزمة البداية',
        description: 'مناسبة للتجربة السريعة وشراء الإضافات البسيطة',
      },
      'rbx-800': {
        label: 'الحزمة القياسية',
        description: 'اختيار متوازن وسريع للتجهيز الفوري',
      },
      'rbx-1700': {
        label: 'الحزمة الأكثر طلبًا',
        description: 'أفضل قيمة للاعبين مع أولوية في التجهيز',
      },
      'rbx-4500': {
        label: 'الحزمة المتقدمة',
        description: 'رصيد كبير لفتح الأزياء والعوالم المميزة',
      },
      'rbx-10000': {
        label: 'الحزمة الكبرى',
        description: 'أعلى باقة متاحة لعشاق Roblox وصنّاع المحتوى',
      },
    },
    continueBtn: 'متابعة الآن',
    faqTitle: 'الأسئلة الشائعة (FAQ)',
    faqs: {
      'how-it-works': {
        question: 'كيف أحصل على الحزمة بعد اختيارها؟',
        answer:
          'قم بكتابة اسم المستخدم الخاص بك بدقة، اختر جهازك المفضل ثم حدد الحزمة المناسبة واضغط على "متابعة الآن". ستنتقل إلى صفحة التجهيز ثم يظهر زر الانتقال لإكمال الخطوة الأخيرة.',
      },
      'which-username': {
        question: 'هل أكتب كلمة المرور أم اسم المستخدم فقط؟',
        answer:
          'لا تحتاج لإدخال أي كلمة مرور مطلقًا. يكفي إدخال اسم المستخدم العام أو المعرّف الظاهر في ملفك الشخصي.',
      },
      'change-selection': {
        question: 'هل يمكنني تعديل المنصة أو الحزمة قبل المتابعة؟',
        answer:
          'نعم، يمكنك التبديل بحرية بين المنصات (Android و iPhone و PC) وبين جميع الحزم المتدرجة قبل الضغط على زر المتابعة، كما يمكنك العودة من صفحة الخطوة التالية لتعديل بياناتك في أي وقت.',
      },
      'data-privacy': {
        question: 'هل تبقى اختياراتي خاصة؟',
        answer:
          'نعم، تُحفظ اختياراتك مؤقتًا أثناء زيارتك الحالية فقط لتمريرها إلى الخطوة التالية، وتُمسح تلقائيًا بمجرد إغلاق الصفحة.',
      },
    },
  },
  robloxNext: {
    titlePreparing: 'جاري تجهيز الحزمة المختارة',
    titleReady: 'اختياراتك جاهزة للانتقال',
    subtitlePreparing: 'يرجى الانتظار بضع ثوانٍ بينما نكمل تجهيز بياناتك.',
    subtitleReady: 'اكتملت خطوات التحقق بنجاح، يمكنك الآن الانتقال إلى الصفحة النهائية.',
    summaryUser: 'المستخدم',
    summaryPlatform: 'المنصة',
    summaryPackage: 'الحزمة',
    noSelectionTitle: 'لم يتم تحديد حزمة بعد',
    noSelectionBody:
      'يرجى العودة إلى الصفحة السابقة لإدخال اسم المستخدم واختيار المنصة والحزمة.',
    goBackSelect: 'الانتقال لاختيار الحزمة',
    progressLabelPreparing: 'تقدّم العملية',
    progressLabelReady: 'اكتمل التجهيز بنجاح',
    progressAria: 'نسبة تقدم تجهيز الحزمة',
    steps: {
      save: {
        title: 'حفظ الاختيارات',
        description: 'تسجيل اسم المستخدم والمنصة التي اخترتها',
      },
      prepare: {
        title: 'تجهيز الحزمة',
        description: 'إعداد تفاصيل باقة المكافأة المطلوبة',
      },
      verify: {
        title: 'التحقق من البيانات',
        description: 'مراجعة اكتمال جميع المدخلات بشكل صحيح',
      },
      ready: {
        title: 'جاهز للانتقال',
        description: 'كل شيء جاهز للانتقال إلى الخطوة التالية',
      },
    },
    statusDone: 'مكتمل',
    statusActive: 'جاري...',
    statusPending: 'قيد الانتظار',
    continueToOffer: 'الانتقال إلى الصفحة',
    newTabHint: 'ستُفتح الصفحة في نافذة جديدة.',
    waitHint: 'سيظهر زر الانتقال فور وصول المؤشر إلى 100%.',
  },
  notFound: {
    title: 'الصفحة غير موجودة',
    description: 'الصفحة التي حاولت الوصول إليها غير متوفرة حاليًا.',
  },
  inAppBrowser: {
    eyebrow: 'أنت تتصفح داخل {app}',
    title: 'افتح الموقع في متصفح الجهاز',
    subtitle: 'للحصول على تجربة أسرع وضمان عمل جميع الروابط بشكل سليم، يُنصح بفتح الصفحة في Chrome أو Safari.',
    genericAppName: 'هذا التطبيق',
    openInBrowser: 'فتح في المتصفح',
    copyLink: 'نسخ الرابط',
    linkCopied: 'تم نسخ الرابط',
    copyFailed: 'تعذّر النسخ. انسخ الرابط من الأعلى.',
    continueHere: 'المتابعة هنا على أي حال',
    closeAria: 'إغلاق النافذة',
    iosStepsTitle: 'طريقة الفتح في Safari',
    iosStep1: 'اضغط على زر القائمة (•••) أو أيقونة المشاركة في الزاوية.',
    iosStep2: 'اختر «الفتح في المتصفح» أو «الفتح في Safari».',
    androidFallbackHint: 'إذا لم يفتح تلقائيًا، انسخ الرابط والصقه في متصفح Chrome.',
    otherStepsHint: 'انسخ الرابط بالأسفل وافتحه في متصفح جهازك المفضل.',
  },
};

export const id: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Portal Game & Hadiah',
    siteDescription:
      'Temukan game populer dan halaman hadiah khusus dalam satu portal cepat dan sederhana.',
  },
  common: {
    openGame: 'Buka {game}',
    backToGames: 'Kembali ke Game',
    editSelections: 'Ubah Pilihan',
    backToHome: 'Kembali ke Beranda',
    selectLanguage: 'Pilih bahasa',
    loadingGame: 'Memuat game...',
    loadErrorTitle: 'Gagal memuat game',
    required: 'Wajib',
    stepOf: 'Langkah {current} dari {total}',
    directEntry: 'Buka sekarang',
    gamesAvailableSingular: '{count} game tersedia',
    gamesAvailablePlural: '{count} game tersedia',
  },
  nav: {
    trending: 'Populer',
    howItWorks: 'Cara kerja',
  },
  home: {
    trendingTitle: 'Game Populer',
    trendingSubtitle: 'Pilih game untuk membuka halaman khusus dan hadiah yang tersedia.',
    emptyGames: 'Belum ada game yang tersedia saat ini. Cek kembali nanti.',
    heroEyebrow: 'Portal game cepat & sederhana',
    heroTitle: 'Pusat terpadu untuk halaman game & hadiah',
    heroSubtitle:
      'Temukan game populer, pilih platform Anda, dan akses halaman hadiah khusus dengan pengalaman yang cepat dan mudah.',
    startWith: 'Mulai dengan {game}',
    exploreHow: 'Cara kerja',
    heroFallbackSubtitle: 'Pengalaman cepat dan ringan untuk setiap game',
    feature1Title: 'Dua langkah cepat',
    feature1Body:
      'Pilih platform dan paket favorit di langkah pertama, lalu tinjau pilihan Anda sebelum melanjutkan.',
    feature2Title: 'Halaman khusus per game',
    feature2Body:
      'Setiap game unggulan memiliki halaman tersendiri yang nyaman dibuka di ponsel maupun desktop.',
    feature3Title: 'Tanpa kata sandi',
    feature3Body:
      'Kami tidak pernah meminta kata sandi atau info login pribadi—cukup pilih preferensi Anda dan lanjutkan.',
    footerTagline: 'Pusat game populer dan hadiah Anda',
  },
  roblox: {
    offerBadge: 'Penawaran tersedia & terbaru',
    pageTitle: 'Pusat Hadiah & Bonus {game}',
    pageSubtitle:
      'Masukkan username, pilih platform, lalu tentukan paket Anda untuk melanjutkan ke tahap persiapan.',
    stepUsername: 'Username atau ID',
    usernamePlaceholder: 'Contoh: Alex_Builder99',
    errEmpty: 'Silakan masukkan username atau ID sebelum melanjutkan.',
    errTooShort: 'Username harus terdiri dari minimal 3 karakter.',
    stepPlatform: 'Pilih platform Anda',
    platformGroupLabel: 'Pilih platform bermain',
    platforms: {
      android: 'HP atau tablet',
      iphone: 'Perangkat iOS',
      pc: 'Windows / Mac',
    },
    stepPackage: 'Pilih paket Anda',
    packageGroupLabel: 'Pilih paket hadiah',
    packages: {
      'rbx-400': {
        label: 'Paket Pemula',
        description: 'Cocok untuk mencoba dengan cepat dan tambahan dasar',
      },
      'rbx-800': {
        label: 'Paket Standar',
        description: 'Pilihan seimbang dengan proses cepat',
      },
      'rbx-1700': {
        label: 'Paket Terpopuler',
        description: 'Nilai terbaik bagi pemain dengan prioritas persiapan',
      },
      'rbx-4500': {
        label: 'Paket Pro',
        description: 'Saldo besar untuk membuka item dan dunia premium',
      },
      'rbx-10000': {
        label: 'Paket Ultimate',
        description: 'Paket terbesar untuk penggemar dan kreator',
      },
    },
    continueBtn: 'Lanjutkan Sekarang',
    faqTitle: 'Pertanyaan Umum (FAQ)',
    faqs: {
      'how-it-works': {
        question: 'Bagaimana cara mendapatkan paket setelah memilih?',
        answer:
          'Masukkan username dengan benar, pilih perangkat serta paket, lalu klik "Lanjutkan Sekarang" untuk masuk ke halaman persiapan.',
      },
      'which-username': {
        question: 'Apakah saya perlu memasukkan kata sandi?',
        answer:
          'Jangan pernah memasukkan kata sandi. Cukup username publik atau ID profil Anda saja.',
      },
      'change-selection': {
        question: 'Bisakah saya mengganti platform atau paket?',
        answer:
          'Ya, Anda bebas mengubah pilihan sebelum melanjutkan atau kembali dari halaman berikutnya.',
      },
      'data-privacy': {
        question: 'Apakah pilihan saya tetap pribadi?',
        answer:
          'Ya. Pilihan hanya disimpan sementara selama kunjungan Anda untuk dibawa ke langkah berikutnya dan terhapus saat tab ditutup.',
      },
    },
  },
  robloxNext: {
    titlePreparing: 'Menyiapkan paket pilihan Anda',
    titleReady: 'Pilihan Anda sudah siap',
    subtitlePreparing: 'Mohon tunggu beberapa detik selagi kami menyiapkan detailnya.',
    subtitleReady: 'Verifikasi selesai. Anda dapat melanjutkan ke halaman akhir.',
    summaryUser: 'Pengguna',
    summaryPlatform: 'Platform',
    summaryPackage: 'Paket',
    noSelectionTitle: 'Belum ada paket yang dipilih',
    noSelectionBody:
      'Silakan kembali ke langkah sebelumnya untuk mengisi username serta memilih platform dan paket.',
    goBackSelect: 'Pilih paket',
    progressLabelPreparing: 'Progres',
    progressLabelReady: 'Siap dilanjutkan',
    progressAria: 'Progres persiapan paket',
    steps: {
      save: {
        title: 'Menyimpan pilihan',
        description: 'Mencatat username dan platform yang dipilih',
      },
      prepare: {
        title: 'Menyiapkan paket',
        description: 'Menyiapkan detail paket hadiah yang diminta',
      },
      verify: {
        title: 'Memverifikasi data',
        description: 'Memastikan semua data telah terisi lengkap',
      },
      ready: {
        title: 'Siap melanjutkan',
        description: 'Semua siap untuk langkah berikutnya',
      },
    },
    statusDone: 'Selesai',
    statusActive: 'Proses...',
    statusPending: 'Menunggu',
    continueToOffer: 'Lanjut ke Halaman',
    newTabHint: 'Halaman akan dibuka di tab baru.',
    waitHint: 'Tombol lanjut akan muncul saat progres mencapai 100%.',
  },
  notFound: {
    title: 'Halaman tidak ditemukan',
    description: 'Halaman yang Anda buka tidak tersedia saat ini.',
  },
  inAppBrowser: {
    eyebrow: 'Membuka dari dalam {app}',
    title: 'Buka di browser perangkat',
    subtitle: 'Agar lebih lancar dan semua tautan berjalan baik, buka halaman ini di Chrome atau Safari.',
    genericAppName: 'aplikasi ini',
    openInBrowser: 'Buka di Browser',
    copyLink: 'Salin Tautan',
    linkCopied: 'Tautan Disalin',
    copyFailed: 'Gagal menyalin. Salin dari bilah alamat.',
    continueHere: 'Tetap lanjut di sini',
    closeAria: 'Tutup jendela',
    iosStepsTitle: 'Cara membuka di Safari',
    iosStep1: 'Ketuk tombol menu (•••) atau ikon bagikan di sudut layar.',
    iosStep2: 'Pilih "Buka di Browser" atau "Buka di Safari".',
    androidFallbackHint: 'Jika tidak terbuka otomatis, salin tautan lalu tempel di Chrome.',
    otherStepsHint: 'Salin tautan di bawah dan buka di browser favorit Anda.',
  },
};

export const ru: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Портал игр и наград',
    siteDescription:
      'Находите популярные игры и отдельные страницы наград на быстром и удобном портале.',
  },
  common: {
    openGame: 'Открыть {game}',
    backToGames: 'К списку игр',
    editSelections: 'Изменить выбор',
    backToHome: 'На главную',
    selectLanguage: 'Выбрать язык',
    loadingGame: 'Загрузка игры...',
    loadErrorTitle: 'Не удалось загрузить игру',
    required: 'Обязательно',
    stepOf: 'Шаг {current} из {total}',
    directEntry: 'Открыть',
    gamesAvailableSingular: '{count} игра доступна',
    gamesAvailablePlural: 'Доступно игр: {count}',
  },
  nav: {
    trending: 'Популярные',
    howItWorks: 'Как это работает',
  },
  home: {
    trendingTitle: 'Популярные игры',
    trendingSubtitle: 'Выберите игру, чтобы перейти на её отдельную страницу и к наградам.',
    emptyGames: 'Сейчас нет доступных игр. Загляните позже.',
    heroEyebrow: 'Быстрый и удобный игровой портал',
    heroTitle: 'Единый центр игровых страниц и наград',
    heroSubtitle:
      'Открывайте популярные игры, выбирайте платформу и переходите на страницы наград легко и быстро.',
    startWith: 'Начать с {game}',
    exploreHow: 'Как это работает',
    heroFallbackSubtitle: 'Лёгкий и быстрый интерфейс для каждой игры',
    feature1Title: 'Понятные два шага',
    feature1Body:
      'Выберите платформу и набор на первом шаге, затем проверьте свой выбор перед переходом.',
    feature2Title: 'Отдельные страницы игр',
    feature2Body:
      'У каждой игры своя удобная страница, адаптированная для телефона и компьютера.',
    feature3Title: 'Без паролей',
    feature3Body:
      'Мы никогда не запрашиваем пароли или личные данные для входа — просто выберите параметры и продолжите.',
    footerTagline: 'Ваш центр популярных игр и наград',
  },
  roblox: {
    offerBadge: 'Доступное и актуальное предложение',
    pageTitle: 'Центр подарков и наград {game}',
    pageSubtitle:
      'Введите имя пользователя, выберите платформу и нужный набор для перехода к подготовке.',
    stepUsername: 'Имя пользователя или ID',
    usernamePlaceholder: 'Например: Alex_Builder99',
    errEmpty: 'Пожалуйста, введите имя пользователя или ID.',
    errTooShort: 'Имя пользователя должно содержать минимум 3 символа.',
    stepPlatform: 'Выберите платформу',
    platformGroupLabel: 'Выбор игровой платформы',
    platforms: {
      android: 'Телефон / планшет',
      iphone: 'Устройство iOS',
      pc: 'Windows / Mac',
    },
    stepPackage: 'Выберите набор',
    packageGroupLabel: 'Выбор набора наград',
    packages: {
      'rbx-400': {
        label: 'Стартовый набор',
        description: 'Подойдёт для быстрого старта и простых покупок',
      },
      'rbx-800': {
        label: 'Стандартный набор',
        description: 'Сбалансированный вариант с быстрой подготовкой',
      },
      'rbx-1700': {
        label: 'Самый популярный',
        description: 'Лучшее соотношение ценности с приоритетом',
      },
      'rbx-4500': {
        label: 'Набор Pro',
        description: 'Крупный баланс для премиум-предметов и миров',
      },
      'rbx-10000': {
        label: 'Набор Ultimate',
        description: 'Максимальный пакет для активных игроков и авторов',
      },
    },
    continueBtn: 'Продолжить',
    faqTitle: 'Частые вопросы (FAQ)',
    faqs: {
      'how-it-works': {
        question: 'Как получить набор после выбора?',
        answer:
          'Введите точное имя пользователя, выберите устройство и набор, затем нажмите «Продолжить». Откроется экран подготовки с финальной кнопкой.',
      },
      'which-username': {
        question: 'Нужно ли вводить пароль?',
        answer:
          'Никогда не вводите пароль. Достаточно публичного имени пользователя или ID профиля.',
      },
      'change-selection': {
        question: 'Можно ли изменить платформу или набор?',
        answer:
          'Да, выбор можно свободно менять до перехода или вернуться с предыдущего шага.',
      },
      'data-privacy': {
        question: 'Сохраняется ли конфиденциальность выбора?',
        answer:
          'Да. Выбор временно сохраняется только на время текущего визита и удаляется при закрытии вкладки.',
      },
    },
  },
  robloxNext: {
    titlePreparing: 'Подготовка выбранного набора',
    titleReady: 'Всё готово к переходу',
    subtitlePreparing: 'Подождите несколько секунд, пока мы завершим подготовку.',
    subtitleReady: 'Проверка завершена. Вы можете перейти на финальную страницу.',
    summaryUser: 'Игрок',
    summaryPlatform: 'Платформа',
    summaryPackage: 'Набор',
    noSelectionTitle: 'Набор ещё не выбран',
    noSelectionBody:
      'Вернитесь к предыдущему шагу, чтобы указать имя пользователя, платформу и набор.',
    goBackSelect: 'Выбрать набор',
    progressLabelPreparing: 'Прогресс',
    progressLabelReady: 'Готово к переходу',
    progressAria: 'Прогресс подготовки набора',
    steps: {
      save: {
        title: 'Сохранение выбора',
        description: 'Запись имени пользователя и выбранной платформы',
      },
      prepare: {
        title: 'Подготовка набора',
        description: 'Формирование параметров выбранной награды',
      },
      verify: {
        title: 'Проверка данных',
        description: 'Контроль полноты всех введённых данных',
      },
      ready: {
        title: 'Готово к переходу',
        description: 'Всё готово для следующего шага',
      },
    },
    statusDone: 'Готово',
    statusActive: 'Выполняется...',
    statusPending: 'Ожидание',
    continueToOffer: 'Перейти на страницу',
    newTabHint: 'Страница откроется в новой вкладке.',
    waitHint: 'Кнопка появится, когда прогресс достигнет 100%.',
  },
  notFound: {
    title: 'Страница не найдена',
    description: 'Запрошенная страница сейчас недоступна.',
  },
  inAppBrowser: {
    eyebrow: 'Вы открыли сайт через {app}',
    title: 'Откройте в браузере устройства',
    subtitle: 'Для стабильной работы и корректного открытия ссылок перейдите в Chrome или Safari.',
    genericAppName: 'это приложение',
    openInBrowser: 'Открыть в браузере',
    copyLink: 'Копировать ссылку',
    linkCopied: 'Ссылка скопирована',
    copyFailed: 'Не удалось скопировать. Скопируйте из адресной строки.',
    continueHere: 'Продолжить здесь',
    closeAria: 'Закрыть окно',
    iosStepsTitle: 'Как открыть в Safari',
    iosStep1: 'Нажмите на меню (•••) или кнопку «Поделиться» в углу экрана.',
    iosStep2: 'Выберите «Открыть в браузере» или «Открыть в Safari».',
    androidFallbackHint: 'Если браузер не открылся сам, скопируйте ссылку и вставьте её в Chrome.',
    otherStepsHint: 'Скопируйте ссылку ниже и откройте её в обычном браузере.',
  },
};

export const it: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Portale Giochi e Ricompense',
    siteDescription:
      'Scopri i giochi di tendenza e le pagine dedicate alle ricompense in un portale rapido e semplice.',
  },
  common: {
    openGame: 'Apri {game}',
    backToGames: 'Torna ai giochi',
    editSelections: 'Modifica scelte',
    backToHome: 'Torna alla home',
    selectLanguage: 'Seleziona lingua',
    loadingGame: 'Caricamento gioco...',
    loadErrorTitle: 'Impossibile caricare il gioco',
    required: 'Obbligatorio',
    stepOf: 'Passo {current} di {total}',
    directEntry: 'Apri ora',
    gamesAvailableSingular: '{count} gioco disponibile',
    gamesAvailablePlural: '{count} giochi disponibili',
  },
  nav: {
    trending: 'Di tendenza',
    howItWorks: 'Come funziona',
  },
  home: {
    trendingTitle: 'Giochi di tendenza',
    trendingSubtitle: 'Scegli un gioco per aprire la sua pagina dedicata e le ricompense.',
    emptyGames: 'Non ci sono giochi disponibili al momento. Riprova più tardi.',
    heroEyebrow: 'Portale giochi veloce e semplice',
    heroTitle: 'Un hub unico per pagine di giochi e ricompense',
    heroSubtitle:
      'Scopri i giochi più richiesti, scegli la tua piattaforma e accedi rapidamente alle pagine ricompense dedicate.',
    startWith: 'Inizia con {game}',
    exploreHow: 'Come funziona',
    heroFallbackSubtitle: 'Un’esperienza leggera e veloce per ogni gioco',
    feature1Title: 'Percorso rapido in due passi',
    feature1Body:
      'Scegli piattaforma e pacchetto nel primo passo e controlla la selezione prima di continuare.',
    feature2Title: 'Pagine dedicate ai giochi',
    feature2Body:
      'Ogni gioco in evidenza ha una propria pagina pensata per essere fluida su smartphone e computer.',
    feature3Title: 'Nessuna password richiesta',
    feature3Body:
      'Non chiediamo mai password o credenziali private: scegli semplicemente le tue preferenze e continua.',
    footerTagline: 'Il tuo hub per giochi di tendenza e ricompense',
  },
  roblox: {
    offerBadge: 'Offerta disponibile e aggiornata',
    pageTitle: 'Centro regali e ricompense {game}',
    pageSubtitle:
      'Inserisci il tuo username, scegli la piattaforma e il pacchetto per passare alla preparazione.',
    stepUsername: 'Username o ID',
    usernamePlaceholder: 'Es.: Alex_Builder99',
    errEmpty: 'Inserisci il tuo nome utente o ID prima di continuare.',
    errTooShort: 'Il nome utente deve contenere almeno 3 caratteri.',
    stepPlatform: 'Scegli la piattaforma',
    platformGroupLabel: 'Seleziona piattaforma di gioco',
    platforms: {
      android: 'Telefono o tablet',
      iphone: 'Dispositivo iOS',
      pc: 'Windows / Mac',
    },
    stepPackage: 'Scegli il pacchetto',
    packageGroupLabel: 'Seleziona pacchetto ricompensa',
    packages: {
      'rbx-400': {
        label: 'Pacchetto Iniziale',
        description: 'Ideale per iniziare subito con extra semplici',
      },
      'rbx-800': {
        label: 'Pacchetto Standard',
        description: 'Scelta bilanciata con preparazione rapida',
      },
      'rbx-1700': {
        label: 'Più Popolare',
        description: 'Miglior valore per i giocatori con priorità',
      },
      'rbx-4500': {
        label: 'Pacchetto Pro',
        description: 'Ampio saldo per sbloccare oggetti e mondi premium',
      },
      'rbx-10000': {
        label: 'Pacchetto Ultimate',
        description: 'Il pacchetto più grande per fan e creator',
      },
    },
    continueBtn: 'Continua ora',
    faqTitle: 'Domande frequenti (FAQ)',
    faqs: {
      'how-it-works': {
        question: 'Come ottengo il pacchetto dopo averlo scelto?',
        answer:
          'Inserisci il tuo username, scegli dispositivo e pacchetto e premi "Continua ora" per passare alla schermata di preparazione.',
      },
      'which-username': {
        question: 'Devo inserire la password?',
        answer:
          'Mai. Serve solo il tuo nome utente pubblico o l’ID del profilo.',
      },
      'change-selection': {
        question: 'Posso modificare piattaforma o pacchetto?',
        answer:
          'Sì, puoi cambiare liberamente prima di proseguire o tornare indietro dal passo successivo.',
      },
      'data-privacy': {
        question: 'Le mie scelte restano private?',
        answer:
          'Sì. Vengono conservate solo temporaneamente durante la visita corrente e rimosse alla chiusura della scheda.',
      },
    },
  },
  robloxNext: {
    titlePreparing: 'Preparazione del pacchetto scelto',
    titleReady: 'La tua selezione è pronta',
    subtitlePreparing: 'Attendi qualche secondo mentre completiamo i dettagli.',
    subtitleReady: 'Verifica completata. Ora puoi proseguire verso la pagina finale.',
    summaryUser: 'Utente',
    summaryPlatform: 'Piattaforma',
    summaryPackage: 'Pacchetto',
    noSelectionTitle: 'Nessun pacchetto selezionato',
    noSelectionBody:
      'Torna al passo precedente per inserire l’username e scegliere piattaforma e pacchetto.',
    goBackSelect: 'Scegli pacchetto',
    progressLabelPreparing: 'Avanzamento',
    progressLabelReady: 'Pronto per continuare',
    progressAria: 'Avanzamento preparazione pacchetto',
    steps: {
      save: {
        title: 'Salvataggio scelte',
        description: 'Registrazione username e piattaforma scelta',
      },
      prepare: {
        title: 'Preparazione pacchetto',
        description: 'Preparazione dei dettagli del premio richiesto',
      },
      verify: {
        title: 'Verifica dati',
        description: 'Controllo della completezza delle informazioni',
      },
      ready: {
        title: 'Pronto per continuare',
        description: 'Tutto pronto per il passo successivo',
      },
    },
    statusDone: 'Completato',
    statusActive: 'In corso...',
    statusPending: 'In attesa',
    continueToOffer: 'Vai alla pagina',
    newTabHint: 'La pagina si aprirà in una nuova scheda.',
    waitHint: 'Il pulsante apparirà quando il progresso raggiungerà il 100%.',
  },
  notFound: {
    title: 'Pagina non trovata',
    description: 'La pagina richiesta non è disponibile al momento.',
  },
  inAppBrowser: {
    eyebrow: 'Stai navigando dentro {app}',
    title: 'Apri nel browser del dispositivo',
    subtitle: 'Per un’esperienza più fluida e link affidabili, apri questa pagina in Chrome o Safari.',
    genericAppName: 'questa app',
    openInBrowser: 'Apri nel browser',
    copyLink: 'Copia link',
    linkCopied: 'Link copiato',
    copyFailed: 'Impossibile copiare. Usa la barra degli indirizzi.',
    continueHere: 'Continua comunque qui',
    closeAria: 'Chiudi finestra',
    iosStepsTitle: 'Come aprire in Safari',
    iosStep1: 'Tocca il menu (•••) o l’icona di condivisione nell’angolo.',
    iosStep2: 'Scegli "Apri nel browser" o "Apri in Safari".',
    androidFallbackHint: 'Se non si apre automaticamente, copia il link e incollalo in Chrome.',
    otherStepsHint: 'Copia il link qui sotto e aprilo nel tuo browser preferito.',
  },
};

export const tr: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Oyun ve Ödül Portalı',
    siteDescription:
      'Popüler oyunları ve özel ödül sayfalarını hızlı ve sade bir portalda keşfedin.',
  },
  common: {
    openGame: '{game} aç',
    backToGames: 'Oyunlara dön',
    editSelections: 'Seçimleri düzenle',
    backToHome: 'Ana sayfaya dön',
    selectLanguage: 'Dil seç',
    loadingGame: 'Oyun yükleniyor...',
    loadErrorTitle: 'Oyun yüklenemedi',
    required: 'Gerekli',
    stepOf: 'Adım {current} / {total}',
    directEntry: 'Hemen aç',
    gamesAvailableSingular: '{count} oyun mevcut',
    gamesAvailablePlural: '{count} oyun mevcut',
  },
  nav: {
    trending: 'Popüler',
    howItWorks: 'Nasıl çalışır',
  },
  home: {
    trendingTitle: 'Popüler Oyunlar',
    trendingSubtitle: 'Özel sayfasını ve ödüllerini açmak için bir oyun seçin.',
    emptyGames: 'Şu anda mevcut oyun bulunmuyor. Daha sonra tekrar kontrol edin.',
    heroEyebrow: 'Hızlı ve sade oyun portalı',
    heroTitle: 'Oyun sayfaları ve ödüller için tek merkez',
    heroSubtitle:
      'Popüler oyunları keşfedin, platformunuzu seçin ve özel ödül sayfalarına hızlı ve kolay şekilde ulaşın.',
    startWith: '{game} ile başla',
    exploreHow: 'Nasıl çalışır',
    heroFallbackSubtitle: 'Her oyun için hızlı ve hafif deneyim',
    feature1Title: 'Hızlı iki adımlı akış',
    feature1Body:
      'İlk adımda platform ve paketinizi seçin, devam etmeden önce seçiminizi gözden geçirin.',
    feature2Title: 'Her oyuna özel sayfalar',
    feature2Body:
      'Öne çıkan her oyun hem telefonda hem bilgisayarda akıcı çalışan kendi sayfasına sahiptir.',
    feature3Title: 'Şifre gerekmez',
    feature3Body:
      'Hesap şifrelerinizi veya özel giriş bilgilerinizi asla istemeyiz; sadece seçiminizi yapıp devam edin.',
    footerTagline: 'Popüler oyunlar ve ödüller merkeziniz',
  },
  roblox: {
    offerBadge: 'Güncel ve aktif teklif',
    pageTitle: '{game} Hediye ve Ödül Merkezi',
    pageSubtitle:
      'Hızlı hazırlık adımına geçmek için kullanıcı adınızı girin, platformunuzu ve paketinizi seçin.',
    stepUsername: 'Kullanıcı adı veya ID',
    usernamePlaceholder: 'Örn.: Alex_Builder99',
    errEmpty: 'Devam etmeden önce lütfen kullanıcı adınızı veya ID’nizi girin.',
    errTooShort: 'Kullanıcı adı en az 3 karakter olmalıdır.',
    stepPlatform: 'Platformunuzu seçin',
    platformGroupLabel: 'Oyun platformunu seç',
    platforms: {
      android: 'Telefon / tablet',
      iphone: 'iOS cihaz',
      pc: 'Windows / Mac',
    },
    stepPackage: 'Paketinizi seçin',
    packageGroupLabel: 'Ödül paketini seç',
    packages: {
      'rbx-400': {
        label: 'Başlangıç Paketi',
        description: 'Hızlı başlangıç ve temel eklentiler için ideal',
      },
      'rbx-800': {
        label: 'Standart Paket',
        description: 'Hızlı hazırlık sunan dengeli seçenek',
      },
      'rbx-1700': {
        label: 'En Popüler Paket',
        description: 'Öncelikli hazırlık ile en iyi değer',
      },
      'rbx-4500': {
        label: 'Pro Paket',
        description: 'Premium öğeler ve dünyalar için yüksek bakiye',
      },
      'rbx-10000': {
        label: 'Ultimate Paket',
        description: 'Tutkulu oyuncular ve içerik üreticileri için en büyük paket',
      },
    },
    continueBtn: 'Şimdi Devam Et',
    faqTitle: 'Sık Sorulan Sorular (FAQ)',
    faqs: {
      'how-it-works': {
        question: 'Paketi seçtikten sonra nasıl alırım?',
        answer:
          'Kullanıcı adınızı doğru girin, cihazınızı ve paketinizi seçip "Şimdi Devam Et" düğmesine tıklayın. Hazırlık ekranı tamamlanınca son düğme açılır.',
      },
      'which-username': {
        question: 'Şifremi girmem gerekiyor mu?',
        answer:
          'Asla şifre girmeyin. Yalnızca herkese açık kullanıcı adınız veya profil ID’niz yeterlidir.',
      },
      'change-selection': {
        question: 'Platformu veya paketi değiştirebilir miyim?',
        answer:
          'Evet, devam etmeden önce veya bir sonraki sayfadan geri dönerek dilediğiniz zaman değiştirebilirsiniz.',
      },
      'data-privacy': {
        question: 'Seçimlerim gizli tutuluyor mu?',
        answer:
          'Evet. Seçimleriniz yalnızca ziyaretiniz boyunca geçici olarak saklanır ve sekme kapatıldığında silinir.',
      },
    },
  },
  robloxNext: {
    titlePreparing: 'Seçilen paket hazırlanıyor',
    titleReady: 'Seçiminiz hazır',
    subtitlePreparing: 'Bilgileriniz tamamlanırken lütfen birkaç saniye bekleyin.',
    subtitleReady: 'Doğrulama tamamlandı. Artık son sayfaya geçebilirsiniz.',
    summaryUser: 'Kullanıcı',
    summaryPlatform: 'Platform',
    summaryPackage: 'Paket',
    noSelectionTitle: 'Henüz paket seçilmedi',
    noSelectionBody:
      'Kullanıcı adınızı girmek ve platform ile paket seçmek için önceki adıma dönün.',
    goBackSelect: 'Paket seç',
    progressLabelPreparing: 'İlerleme',
    progressLabelReady: 'Devam etmeye hazır',
    progressAria: 'Paket hazırlık ilerlemesi',
    steps: {
      save: {
        title: 'Seçimler kaydediliyor',
        description: 'Kullanıcı adınız ve seçilen platform işleniyor',
      },
      prepare: {
        title: 'Paket hazırlanıyor',
        description: 'İstenen ödül paketinin detayları ayarlanıyor',
      },
      verify: {
        title: 'Veriler doğrulanıyor',
        description: 'Girilen bilgilerin eksiksiz olduğu kontrol ediliyor',
      },
      ready: {
        title: 'Geçişe hazır',
        description: 'Sonraki adım için her şey hazır',
      },
    },
    statusDone: 'Tamamlandı',
    statusActive: 'Sürüyor...',
    statusPending: 'Bekliyor',
    continueToOffer: 'Sayfaya Git',
    newTabHint: 'Sayfa yeni sekmede açılacaktır.',
    waitHint: 'İlerleme %100 olduğunda geçiş düğmesi görünür.',
  },
  notFound: {
    title: 'Sayfa bulunamadı',
    description: 'Açmaya çalıştığınız sayfa şu anda kullanılamıyor.',
  },
  inAppBrowser: {
    eyebrow: '{app} içinde görüntülüyorsunuz',
    title: 'Cihaz tarayıcısında açın',
    subtitle: 'Daha akıcı bir deneyim ve sorunsuz bağlantılar için bu sayfayı Chrome veya Safari’de açın.',
    genericAppName: 'bu uygulama',
    openInBrowser: 'Tarayıcıda Aç',
    copyLink: 'Bağlantıyı Kopyala',
    linkCopied: 'Bağlantı Kopyalandı',
    copyFailed: 'Kopyalanamadı. Adres çubuğundan kopyalayın.',
    continueHere: 'Yine de burada devam et',
    closeAria: 'Pencereyi kapat',
    iosStepsTitle: 'Safari’de nasıl açılır',
    iosStep1: 'Köşedeki menü (•••) veya paylaş simgesine dokunun.',
    iosStep2: '"Tarayıcıda Aç" veya "Safari’de Aç" seçeneğini seçin.',
    androidFallbackHint: 'Otomatik açılmazsa bağlantıyı kopyalayıp Chrome’a yapıştırın.',
    otherStepsHint: 'Aşağıdaki bağlantıyı kopyalayıp tercih ettiğiniz tarayıcıda açın.',
  },
};

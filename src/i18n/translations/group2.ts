import type { TranslationDict } from '../types';

export const ar: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — مركز الألعاب والمكافآت',
    siteDescription:
      'بوابة ألعاب خفيفة وقابلة للتوسع تعرض الألعاب الرائجة وصفحات المكافآت المستقلة مثل Roblox.',
  },
  common: {
    openGame: 'افتح {game}',
    backToGames: 'العودة إلى الألعاب',
    editSelections: 'تعديل الاختيارات',
    backToHome: 'العودة إلى الصفحة الرئيسية',
    selectLanguage: 'اختر اللغة',
    loadingGame: 'جاري تحميل بيانات اللعبة...',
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
    trendingSubtitle: 'اختر لعبتك للانتقال مباشرة إلى صفحتها المستقلة ومكافآتها.',
    emptyGames: 'لا توجد ألعاب مضافة حاليًا في ملف البيانات.',
    heroEyebrow: 'بوابة سريعة ومستقلة للألعاب',
    heroTitle: 'مركز موحّد لصفحات الألعاب والمكافآت',
    heroSubtitle:
      'تعمل كل لعبة عبر صفحة مستقلة وتصميم خاص بها مع توجيه نظيف وسريع، وتُدار جميع البيانات بسهولة من ملف JSON محلي واحد دون الحاجة إلى خادم خلفي.',
    startWith: 'ابدأ مع {game}',
    exploreHow: 'استكشف طريقة العمل',
    heroFallbackSubtitle: 'تجربة سريعة وخفيفة لكل لعبة',
    feature1Title: 'تدفق من خطوتين واضح',
    feature1Body:
      'يختار اللاعب المنصة والحزمة في الخطوة الأولى، ثم يمر بصفحة تجهيز واضحة تسبق الرابط النهائي.',
    feature2Title: 'تصميم مستقل لكل لعبة',
    feature2Body:
      'كل رابط يرتبط بمكوّن مستقل داخل مجلد الألعاب، ما يتيح إضافة ألعاب جديدة بتصاميم مختلفة دون التأثير على البقية.',
    feature3Title: 'إدارة عبر JSON ثابت',
    feature3Body:
      'تُقرأ بطاقات الألعاب وروابطها النهائية مباشرة من ملف البيانات المحلي مع دعم كامل لـ Cloudflare Pages.',
    footerTagline: 'واجهة خفيفة متعددة الصفحات للألعاب',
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
          'قم بكتابة اسم المستخدم الخاص بك بدقة، اختر جهازك المفضل ثم حدد الحزمة المناسبة واضغط على "متابعة الآن". ستنتقل إلى صفحة التجهيز ثم يظهر زر الانتقال إلى الصفحة المحددة لإكمال الخطوة الأخيرة.',
      },
      'which-username': {
        question: 'هل أكتب كلمة المرور أم اسم المستخدم فقط؟',
        answer:
          'لا تحتاج لإدخال أي كلمة مرور مطلقًا. يكفي إدخال اسم المستخدم (Username) أو المعرّف الظاهر في ملفك الشخصي داخل اللعبة لربط اختيارك خلال خطوات المتابعة.',
      },
      'change-selection': {
        question: 'هل يمكنني تعديل المنصة أو الحزمة قبل المتابعة؟',
        answer:
          'نعم، يمكنك التبديل بحرية بين المنصات (Android و iPhone و PC) وبين جميع الحزم المتدرجة قبل الضغط على زر المتابعة، كما يمكنك العودة من صفحة الخطوة التالية لتعديل بياناتك في أي وقت.',
      },
      'data-privacy': {
        question: 'أين تُحفظ اختياراتي في هذه الصفحة؟',
        answer:
          'يتم حفظ اختياراتك مؤقتًا داخل متصفحك فقط عبر sessionStorage لتمريرها إلى الخطوة الثانية، وتُمسح تلقائيًا بمجرد إغلاق التبويب دون إرسالها إلى أي خادم خارجي.',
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
        description: 'تم إعداد رابط المتابعة النهائي بنجاح',
      },
    },
    statusDone: 'مكتمل',
    statusActive: 'جاري...',
    statusPending: 'قيد الانتظار',
    continueToOffer: 'الانتقال إلى الصفحة',
    newTabHint: 'سيتم فتح الرابط المحدد في ملف الإعدادات ضمن نافذة جديدة.',
    waitHint: 'سيظهر زر الانتقال فور وصول المؤشر إلى 100%.',
  },
  notFound: {
    title: 'الصفحة غير موجودة',
    description: 'الرابط الذي حاولت الوصول إليه غير متوفر أو لم تتم إضافة هذه اللعبة بعد.',
  },
};

export const id: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Portal Game & Hadiah',
    siteDescription:
      'Portal game ringan dan skalabel dengan game populer serta halaman hadiah mandiri seperti Roblox.',
  },
  common: {
    openGame: 'Buka {game}',
    backToGames: 'Kembali ke Game',
    editSelections: 'Ubah Pilihan',
    backToHome: 'Kembali ke Beranda',
    selectLanguage: 'Pilih bahasa',
    loadingGame: 'Memuat data game...',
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
    trendingSubtitle: 'Pilih game untuk membuka halaman mandiri dan hadiah yang tersedia.',
    emptyGames: 'Belum ada game yang terdaftar di file data saat ini.',
    heroEyebrow: 'Portal game cepat & independen',
    heroTitle: 'Pusat terpadu untuk halaman game & hadiah',
    heroSubtitle:
      'Setiap game memiliki halaman dan desain terpisah dengan URL bersih, dikelola dari satu file JSON statis tanpa backend.',
    startWith: 'Mulai dengan {game}',
    exploreHow: 'Cara kerja',
    heroFallbackSubtitle: 'Pengalaman cepat dan ringan untuk setiap game',
    feature1Title: 'Alur dua langkah yang jelas',
    feature1Body:
      'Pemain memilih platform dan paket di langkah pertama, lalu melewati halaman persiapan sebelum tautan akhir.',
    feature2Title: 'Desain mandiri per game',
    feature2Body:
      'Setiap rute terhubung ke komponen terpisah sehingga game baru bisa hadir dengan tampilan berbeda.',
    feature3Title: 'Katalog JSON statis',
    feature3Body:
      'Kartu game dan tautan tujuan dimuat langsung dari file JSON lokal yang siap untuk Cloudflare Pages.',
    footerTagline: 'Portal game multi-halaman ringan',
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
        question: 'Di mana pilihan saya disimpan?',
        answer:
          'Pilihan hanya disimpan sementara di browser Anda melalui sessionStorage dan otomatis terhapus saat tab ditutup.',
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
        description: 'Mengatur detail paket hadiah yang diminta',
      },
      verify: {
        title: 'Memverifikasi data',
        description: 'Memastikan semua data telah terisi lengkap',
      },
      ready: {
        title: 'Siap melanjutkan',
        description: 'Tautan akhir Anda sudah siap dibuka',
      },
    },
    statusDone: 'Selesai',
    statusActive: 'Proses...',
    statusPending: 'Menunggu',
    continueToOffer: 'Lanjut ke Halaman',
    newTabHint: 'Tautan tujuan akan dibuka di tab baru.',
    waitHint: 'Tombol lanjut akan muncul saat progres mencapai 100%.',
  },
  notFound: {
    title: 'Halaman tidak ditemukan',
    description: 'Tautan yang Anda buka tidak tersedia atau game ini belum ditambahkan.',
  },
};

export const ru: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Портал игр и наград',
    siteDescription:
      'Лёгкий и масштабируемый игровой портал с популярными играми и отдельными страницами наград, например Roblox.',
  },
  common: {
    openGame: 'Открыть {game}',
    backToGames: 'К списку игр',
    editSelections: 'Изменить выбор',
    backToHome: 'На главную',
    selectLanguage: 'Выбрать язык',
    loadingGame: 'Загрузка данных игры...',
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
    emptyGames: 'В файле данных пока нет добавленных игр.',
    heroEyebrow: 'Быстрый и независимый игровой портал',
    heroTitle: 'Единый центр игровых страниц и наград',
    heroSubtitle:
      'У каждой игры своя независимая страница и дизайн с чистыми адресами, управляемая через локальный JSON-файл без сервера.',
    startWith: 'Начать с {game}',
    exploreHow: 'Как это работает',
    heroFallbackSubtitle: 'Лёгкий и быстрый интерфейс для каждой игры',
    feature1Title: 'Понятный путь в два шага',
    feature1Body:
      'Сначала игрок выбирает платформу и набор, затем проходит страницу подготовки перед финальной ссылкой.',
    feature2Title: 'Независимые макеты игр',
    feature2Body:
      'Каждый маршрут подключён к отдельному компоненту, что позволяет добавлять игры с разным оформлением.',
    feature3Title: 'Статический каталог JSON',
    feature3Body:
      'Карточки и конечные ссылки загружаются прямо из локального JSON-файла с поддержкой Cloudflare Pages.',
    footerTagline: 'Лёгкий многостраничный игровой портал',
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
        question: 'Где сохраняются мои данные?',
        answer:
          'Выбор временно хранится только в браузере через sessionStorage и удаляется при закрытии вкладки.',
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
        description: 'Финальная ссылка успешно подготовлена',
      },
    },
    statusDone: 'Готово',
    statusActive: 'Выполняется...',
    statusPending: 'Ожидание',
    continueToOffer: 'Перейти на страницу',
    newTabHint: 'Указанная ссылка откроется в новой вкладке.',
    waitHint: 'Кнопка появится, когда прогресс достигнет 100%.',
  },
  notFound: {
    title: 'Страница не найдена',
    description: 'Запрошенная ссылка недоступна или эта игра ещё не добавлена.',
  },
};

export const it: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Portale Giochi e Ricompense',
    siteDescription:
      'Un portale di giochi leggero e scalabile con titoli di tendenza e pagine dedicate come Roblox.',
  },
  common: {
    openGame: 'Apri {game}',
    backToGames: 'Torna ai giochi',
    editSelections: 'Modifica scelte',
    backToHome: 'Torna alla home',
    selectLanguage: 'Seleziona lingua',
    loadingGame: 'Caricamento dati del gioco...',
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
    emptyGames: 'Al momento non ci sono giochi nel file dati.',
    heroEyebrow: 'Portale giochi veloce e indipendente',
    heroTitle: 'Un hub unico per pagine di giochi e ricompense',
    heroSubtitle:
      'Ogni gioco ha la propria pagina e grafica indipendente con URL puliti, gestito da un file JSON statico senza backend.',
    startWith: 'Inizia con {game}',
    exploreHow: 'Come funziona',
    heroFallbackSubtitle: 'Un’esperienza leggera e veloce per ogni gioco',
    feature1Title: 'Percorso chiaro in due passi',
    feature1Body:
      'Il giocatore sceglie piattaforma e pacchetto nel primo passo, poi completa la preparazione prima del link finale.',
    feature2Title: 'Layout indipendenti',
    feature2Body:
      'Ogni rotta è collegata a un componente isolato per aggiungere nuovi giochi con design completamente diversi.',
    feature3Title: 'Catalogo JSON statico',
    feature3Body:
      'Schede e link finali vengono letti da un file JSON locale con pieno supporto a Cloudflare Pages.',
    footerTagline: 'Portale giochi multipagina leggero',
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
        question: 'Dove vengono salvate le mie scelte?',
        answer:
          'Vengono salvate temporaneamente nel browser tramite sessionStorage e cancellate alla chiusura della scheda.',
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
        description: 'Configurazione dei dettagli del premio richiesto',
      },
      verify: {
        title: 'Verifica dati',
        description: 'Controllo della completezza delle informazioni',
      },
      ready: {
        title: 'Pronto per continuare',
        description: 'Il link finale è pronto all’apertura',
      },
    },
    statusDone: 'Completato',
    statusActive: 'In corso...',
    statusPending: 'In attesa',
    continueToOffer: 'Vai alla pagina',
    newTabHint: 'Il link configurato si aprirà in una nuova scheda.',
    waitHint: 'Il pulsante apparirà quando il progresso raggiungerà il 100%.',
  },
  notFound: {
    title: 'Pagina non trovata',
    description: 'Il link aperto non è disponibile o questo gioco non è ancora stato aggiunto.',
  },
};

export const tr: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Oyun ve Ödül Portalı',
    siteDescription:
      'Popüler oyunları ve Roblox gibi bağımsız ödül sayfalarını sunan hafif, ölçeklenebilir oyun portalı.',
  },
  common: {
    openGame: '{game} aç',
    backToGames: 'Oyunlara dön',
    editSelections: 'Seçimleri düzenle',
    backToHome: 'Ana sayfaya dön',
    selectLanguage: 'Dil seç',
    loadingGame: 'Oyun verileri yükleniyor...',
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
    trendingSubtitle: 'Bağımsız sayfasını ve ödüllerini açmak için bir oyun seçin.',
    emptyGames: 'Şu anda veri dosyasında eklenmiş oyun yok.',
    heroEyebrow: 'Hızlı ve bağımsız oyun portalı',
    heroTitle: 'Oyun sayfaları ve ödüller için tek merkez',
    heroSubtitle:
      'Her oyun temiz bağlantılarla kendi bağımsız sayfasına sahiptir ve sunucuya ihtiyaç duymadan yerel JSON dosyasından yönetilir.',
    startWith: '{game} ile başla',
    exploreHow: 'Nasıl çalışır',
    heroFallbackSubtitle: 'Her oyun için hızlı ve hafif deneyim',
    feature1Title: 'Net iki adımlı akış',
    feature1Body:
      'Oyuncular ilk adımda platform ve paket seçer, ardından son bağlantıdan önce hazırlık ekranını görür.',
    feature2Title: 'Bağımsız oyun tasarımları',
    feature2Body:
      'Her rota izole bir bileşene bağlıdır; yeni oyunlar tamamen farklı tasarımlarla eklenebilir.',
    feature3Title: 'Statik JSON kataloğu',
    feature3Body:
      'Oyun kartları ve hedef bağlantılar Cloudflare Pages destekli yerel JSON dosyasından okunur.',
    footerTagline: 'Hafif çok sayfalı oyun portalı',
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
        question: 'Seçimlerim nerede saklanıyor?',
        answer:
          'Seçimleriniz yalnızca tarayıcınızda sessionStorage ile geçici olarak tutulur ve sekme kapatıldığında silinir.',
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
        description: 'Son hedef bağlantınız başarıyla hazırlandı',
      },
    },
    statusDone: 'Tamamlandı',
    statusActive: 'Sürüyor...',
    statusPending: 'Bekliyor',
    continueToOffer: 'Sayfaya Git',
    newTabHint: 'Tanımlanan bağlantı yeni sekmede açılır.',
    waitHint: 'İlerleme %100 olduğunda geçiş düğmesi görünür.',
  },
  notFound: {
    title: 'Sayfa bulunamadı',
    description: 'Açmaya çalıştığınız bağlantı mevcut değil veya bu oyun henüz eklenmedi.',
  },
};

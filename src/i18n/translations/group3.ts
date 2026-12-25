import type { TranslationDict } from '../types';

export const pl: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Portal Gier i Nagród',
    siteDescription:
      'Odkrywaj popularne gry i dedykowane strony nagród w jednym szybkim i prostym portalu.',
  },
  common: {
    openGame: 'Otwórz {game}',
    backToGames: 'Wróć do gier',
    editSelections: 'Edytuj wybór',
    backToHome: 'Wróć na stronę główną',
    selectLanguage: 'Wybierz język',
    loadingGame: 'Ładowanie gry...',
    loadErrorTitle: 'Nie udało się załadować gry',
    required: 'Wymagane',
    stepOf: 'Krok {current} z {total}',
    directEntry: 'Otwórz',
    gamesAvailableSingular: '{count} dostępna gra',
    gamesAvailablePlural: 'Dostępne gry: {count}',
  },
  nav: {
    trending: 'Popularne',
    howItWorks: 'Jak to działa',
  },
  home: {
    trendingTitle: 'Popularne gry',
    trendingSubtitle: 'Wybierz grę, aby otworzyć jej dedykowaną stronę i nagrody.',
    emptyGames: 'Brak dostępnych gier w tej chwili. Zajrzyj ponownie wkrótce.',
    heroEyebrow: 'Szybki i prosty portal gier',
    heroTitle: 'Jedno miejsce dla stron gier i nagród',
    heroSubtitle:
      'Odkrywaj popularne gry, wybieraj platformę i przechodź do dedykowanych stron nagród szybko i wygodnie.',
    startWith: 'Rozpocznij z {game}',
    exploreHow: 'Jak to działa',
    heroFallbackSubtitle: 'Szybkie i lekkie wrażenia w każdej grze',
    feature1Title: 'Proste dwa kroki',
    feature1Body:
      'Wybierz platformę i pakiet w pierwszym kroku, a następnie sprawdź swój wybór przed przejściem dalej.',
    feature2Title: 'Dedykowane strony gier',
    feature2Body:
      'Każda wyróżniona gra ma własną stronę zaprojektowaną tak, aby działała płynnie na telefonie i komputerze.',
    feature3Title: 'Bez haseł',
    feature3Body:
      'Nigdy nie prosimy o hasła ani prywatne dane logowania — po prostu wybierz opcje i przejdź dalej.',
    footerTagline: 'Twój portal popularnych gier i nagród',
  },
  roblox: {
    offerBadge: 'Dostępna i aktualna oferta',
    pageTitle: 'Centrum prezentów i nagród {game}',
    pageSubtitle:
      'Wpisz nazwę użytkownika, wybierz platformę i pakiet, aby przejść do szybkiego przygotowania.',
    stepUsername: 'Nazwa użytkownika lub ID',
    usernamePlaceholder: 'np. Alex_Builder99',
    errEmpty: 'Wpisz nazwę użytkownika lub ID przed kontynuacją.',
    errTooShort: 'Nazwa użytkownika musi mieć co najmniej 3 znaki.',
    stepPlatform: 'Wybierz platformę',
    platformGroupLabel: 'Wybór platformy do gry',
    platforms: {
      android: 'Telefon lub tablet',
      iphone: 'Urządzenie iOS',
      pc: 'Windows / Mac',
    },
    stepPackage: 'Wybierz pakiet',
    packageGroupLabel: 'Wybór pakietu nagrody',
    packages: {
      'rbx-400': {
        label: 'Pakiet Startowy',
        description: 'Idealny na szybki start i proste dodatki',
      },
      'rbx-800': {
        label: 'Pakiet Standardowy',
        description: 'Wyważona opcja z szybkim przygotowaniem',
      },
      'rbx-1700': {
        label: 'Najpopularniejszy',
        description: 'Najlepsza wartość z priorytetem przygotowania',
      },
      'rbx-4500': {
        label: 'Pakiet Pro',
        description: 'Duży pakiet do odblokowania przedmiotów premium',
      },
      'rbx-10000': {
        label: 'Pakiet Ultimate',
        description: 'Największy pakiet dla graczy i twórców',
      },
    },
    continueBtn: 'Kontynuuj teraz',
    faqTitle: 'Najczęstsze pytania (FAQ)',
    faqs: {
      'how-it-works': {
        question: 'Jak odebrać pakiet po wyborze?',
        answer:
          'Wpisz dokładną nazwę użytkownika, wybierz urządzenie i pakiet, a następnie kliknij „Kontynuuj teraz”.',
      },
      'which-username': {
        question: 'Czy muszę podawać hasło?',
        answer:
          'Nigdy nie podawaj hasła. Wystarczy publiczna nazwa użytkownika lub ID profilu.',
      },
      'change-selection': {
        question: 'Czy mogę zmienić platformę lub pakiet?',
        answer:
          'Tak, możesz dowolnie zmieniać wybór przed przejściem dalej lub wrócić z następnego kroku.',
      },
      'data-privacy': {
        question: 'Czy moje wybory pozostają prywatne?',
        answer:
          'Tak. Są przechowywane tylko tymczasowo podczas obecnej wizyty i usuwane po zamknięciu karty.',
      },
    },
  },
  robloxNext: {
    titlePreparing: 'Przygotowywanie wybranego pakietu',
    titleReady: 'Twój wybór jest gotowy',
    subtitlePreparing: 'Poczekaj kilka sekund, aż zakończymy przygotowanie.',
    subtitleReady: 'Weryfikacja zakończona. Możesz przejść na stronę końcową.',
    summaryUser: 'Użytkownik',
    summaryPlatform: 'Platforma',
    summaryPackage: 'Pakiet',
    noSelectionTitle: 'Nie wybrano jeszcze pakietu',
    noSelectionBody:
      'Wróć do poprzedniego kroku, aby wpisać nazwę użytkownika i wybrać platformę oraz pakiet.',
    goBackSelect: 'Wybierz pakiet',
    progressLabelPreparing: 'Postęp',
    progressLabelReady: 'Gotowe do przejścia',
    progressAria: 'Postęp przygotowania pakietu',
    steps: {
      save: {
        title: 'Zapisywanie wyborów',
        description: 'Rejestrowanie nazwy użytkownika i wybranej platformy',
      },
      prepare: {
        title: 'Przygotowanie pakietu',
        description: 'Przygotowanie szczegółów wybranej nagrody',
      },
      verify: {
        title: 'Weryfikacja danych',
        description: 'Sprawdzanie kompletności wpisanych informacji',
      },
      ready: {
        title: 'Gotowe do przejścia',
        description: 'Wszystko gotowe na kolejny krok',
      },
    },
    statusDone: 'Gotowe',
    statusActive: 'Trwa...',
    statusPending: 'Oczekuje',
    continueToOffer: 'Przejdź do strony',
    newTabHint: 'Strona otworzy się w nowej karcie.',
    waitHint: 'Przycisk pojawi się po osiągnięciu 100%.',
  },
  notFound: {
    title: 'Nie znaleziono strony',
    description: 'Strona, którą próbujesz otworzyć, jest obecnie niedostępna.',
  },
  inAppBrowser: {
    eyebrow: 'Przeglądasz w aplikacji {app}',
    title: 'Otwórz w przeglądarce urządzenia',
    subtitle: 'Aby strona i linki działały bez przeszkód, otwórz ją w Chrome lub Safari.',
    genericAppName: 'tej aplikacji',
    openInBrowser: 'Otwórz w przeglądarce',
    copyLink: 'Kopiuj link',
    linkCopied: 'Skopiowano link',
    copyFailed: 'Nie udało się skopiować. Użyj paska adresu.',
    continueHere: 'Kontynuuj tutaj mimo to',
    closeAria: 'Zamknij okno',
    iosStepsTitle: 'Jak otworzyć w Safari',
    iosStep1: 'Stuknij menu (•••) lub ikonę udostępniania w rogu.',
    iosStep2: 'Wybierz „Otwórz w przeglądarce” lub „Otwórz w Safari”.',
    androidFallbackHint: 'Jeśli nie otworzy się automatycznie, skopiuj link do Chrome.',
    otherStepsHint: 'Skopiuj poniższy link i otwórz go w swojej przeglądarce.',
  },
};

export const vi: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Cổng Trò Chơi & Phần Thưởng',
    siteDescription:
      'Khám phá trò chơi thịnh hành và các trang phần thưởng riêng trên một cổng nhanh và đơn giản.',
  },
  common: {
    openGame: 'Mở {game}',
    backToGames: 'Quay lại trò chơi',
    editSelections: 'Chỉnh sửa lựa chọn',
    backToHome: 'Về trang chủ',
    selectLanguage: 'Chọn ngôn ngữ',
    loadingGame: 'Đang tải trò chơi...',
    loadErrorTitle: 'Không thể tải trò chơi',
    required: 'Bắt buộc',
    stepOf: 'Bước {current} / {total}',
    directEntry: 'Mở ngay',
    gamesAvailableSingular: '{count} trò chơi khả dụng',
    gamesAvailablePlural: '{count} trò chơi khả dụng',
  },
  nav: {
    trending: 'Thịnh hành',
    howItWorks: 'Cách hoạt động',
  },
  home: {
    trendingTitle: 'Trò chơi thịnh hành',
    trendingSubtitle: 'Chọn một trò chơi để mở trang riêng và phần thưởng hiện có.',
    emptyGames: 'Hiện chưa có trò chơi nào. Vui lòng quay lại sau.',
    heroEyebrow: 'Cổng game nhanh và đơn giản',
    heroTitle: 'Trung tâm thống nhất cho trang game & phần thưởng',
    heroSubtitle:
      'Khám phá trò chơi nổi bật, chọn nền tảng và truy cập các trang phần thưởng riêng một cách nhanh chóng.',
    startWith: 'Bắt đầu với {game}',
    exploreHow: 'Cách hoạt động',
    heroFallbackSubtitle: 'Trải nghiệm nhanh và nhẹ cho mọi trò chơi',
    feature1Title: 'Hai bước nhanh gọn',
    feature1Body:
      'Chọn nền tảng và gói yêu thích ở bước đầu, sau đó kiểm tra lại trước khi tiếp tục.',
    feature2Title: 'Trang riêng cho từng game',
    feature2Body:
      'Mỗi trò chơi đều có trang riêng được tối ưu mượt mà cho cả điện thoại và máy tính.',
    feature3Title: 'Không cần mật khẩu',
    feature3Body:
      'Chúng tôi không bao giờ yêu cầu mật khẩu hay thông tin đăng nhập riêng tư—chỉ cần chọn và tiếp tục.',
    footerTagline: 'Trung tâm trò chơi thịnh hành và phần thưởng',
  },
  roblox: {
    offerBadge: 'Ưu đãi đang mở & mới nhất',
    pageTitle: 'Trung tâm quà tặng & phần thưởng {game}',
    pageSubtitle:
      'Nhập tên người dùng, chọn nền tảng và gói phù hợp để tiếp tục bước chuẩn bị.',
    stepUsername: 'Tên người dùng hoặc ID',
    usernamePlaceholder: 'VD: Alex_Builder99',
    errEmpty: 'Vui lòng nhập tên người dùng hoặc ID trước khi tiếp tục.',
    errTooShort: 'Tên người dùng phải có ít nhất 3 ký tự.',
    stepPlatform: 'Chọn nền tảng',
    platformGroupLabel: 'Chọn nền tảng chơi game',
    platforms: {
      android: 'Điện thoại / máy tính bảng',
      iphone: 'Thiết bị iOS',
      pc: 'Windows / Mac',
    },
    stepPackage: 'Chọn gói quà',
    packageGroupLabel: 'Chọn gói phần thưởng',
    packages: {
      'rbx-400': {
        label: 'Gói Khởi Đầu',
        description: 'Phù hợp để trải nghiệm nhanh các vật phẩm cơ bản',
      },
      'rbx-800': {
        label: 'Gói Tiêu Chuẩn',
        description: 'Lựa chọn cân bằng với tốc độ xử lý nhanh',
      },
      'rbx-1700': {
        label: 'Gói Phổ Biến Nhất',
        description: 'Giá trị tốt nhất kèm ưu tiên chuẩn bị',
      },
      'rbx-4500': {
        label: 'Gói Pro',
        description: 'Số dư lớn để mở vật phẩm và thế giới cao cấp',
      },
      'rbx-10000': {
        label: 'Gói Ultimate',
        description: 'Gói lớn nhất dành cho game thủ và nhà sáng tạo',
      },
    },
    continueBtn: 'Tiếp tục ngay',
    faqTitle: 'Câu hỏi thường gặp (FAQ)',
    faqs: {
      'how-it-works': {
        question: 'Làm sao để nhận gói sau khi chọn?',
        answer:
          'Nhập chính xác tên người dùng, chọn thiết bị và gói rồi nhấn "Tiếp tục ngay". Bạn sẽ chuyển sang trang chuẩn bị để mở nút cuối cùng.',
      },
      'which-username': {
        question: 'Tôi có cần nhập mật khẩu không?',
        answer:
          'Không bao giờ nhập mật khẩu. Chỉ cần tên người dùng công khai hoặc ID hồ sơ.',
      },
      'change-selection': {
        question: 'Tôi có thể đổi nền tảng hoặc gói không?',
        answer:
          'Có, bạn có thể thay đổi tự do trước khi tiếp tục hoặc quay lại từ bước sau.',
      },
      'data-privacy': {
        question: 'Lựa chọn của tôi có được giữ riêng tư không?',
        answer:
          'Có. Thông tin chỉ được lưu tạm trong lượt truy cập hiện tại và tự xóa khi bạn đóng tab.',
      },
    },
  },
  robloxNext: {
    titlePreparing: 'Đang chuẩn bị gói đã chọn',
    titleReady: 'Lựa chọn của bạn đã sẵn sàng',
    subtitlePreparing: 'Vui lòng chờ vài giây trong khi chúng tôi hoàn tất thông tin.',
    subtitleReady: 'Đã xác minh xong. Bạn có thể chuyển sang trang cuối.',
    summaryUser: 'Người dùng',
    summaryPlatform: 'Nền tảng',
    summaryPackage: 'Gói',
    noSelectionTitle: 'Chưa chọn gói nào',
    noSelectionBody:
      'Vui lòng quay lại bước trước để nhập tên người dùng và chọn nền tảng, gói.',
    goBackSelect: 'Chọn gói',
    progressLabelPreparing: 'Tiến độ',
    progressLabelReady: 'Sẵn sàng tiếp tục',
    progressAria: 'Tiến độ chuẩn bị gói',
    steps: {
      save: {
        title: 'Lưu lựa chọn',
        description: 'Ghi nhận tên người dùng và nền tảng đã chọn',
      },
      prepare: {
        title: 'Chuẩn bị gói',
        description: 'Thiết lập chi tiết gói phần thưởng yêu cầu',
      },
      verify: {
        title: 'Kiểm tra dữ liệu',
        description: 'Đảm bảo mọi thông tin đã đầy đủ',
      },
      ready: {
        title: 'Sẵn sàng chuyển trang',
        description: 'Mọi thứ đã sẵn sàng cho bước tiếp theo',
      },
    },
    statusDone: 'Hoàn tất',
    statusActive: 'Đang xử lý...',
    statusPending: 'Đang chờ',
    continueToOffer: 'Chuyển đến trang',
    newTabHint: 'Trang sẽ mở trong thẻ mới.',
    waitHint: 'Nút tiếp tục sẽ xuất hiện khi tiến độ đạt 100%.',
  },
  notFound: {
    title: 'Không tìm thấy trang',
    description: 'Trang bạn mở hiện không khả dụng.',
  },
  inAppBrowser: {
    eyebrow: 'Đang mở trong {app}',
    title: 'Mở bằng trình duyệt thiết bị',
    subtitle: 'Để trải nghiệm mượt hơn và liên kết ổn định, hãy mở trang này bằng Chrome hoặc Safari.',
    genericAppName: 'ứng dụng này',
    openInBrowser: 'Mở bằng trình duyệt',
    copyLink: 'Sao chép liên kết',
    linkCopied: 'Đã sao chép',
    copyFailed: 'Không thể sao chép. Hãy chọn từ thanh địa chỉ.',
    continueHere: 'Vẫn tiếp tục tại đây',
    closeAria: 'Đóng hộp thoại',
    iosStepsTitle: 'Cách mở bằng Safari',
    iosStep1: 'Nhấn nút menu (•••) hoặc biểu tượng chia sẻ ở góc màn hình.',
    iosStep2: 'Chọn "Mở bằng trình duyệt" hoặc "Mở bằng Safari".',
    androidFallbackHint: 'Nếu không tự mở, hãy sao chép liên kết và dán vào Chrome.',
    otherStepsHint: 'Sao chép liên kết bên dưới và mở bằng trình duyệt của bạn.',
  },
};

export const th: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — ศูนย์รวมเกมและรางวัล',
    siteDescription:
      'ค้นพบเกมยอดนิยมและหน้ารางวัลเฉพาะในพอร์ทัลที่รวดเร็วและใช้งานง่าย',
  },
  common: {
    openGame: 'เปิด {game}',
    backToGames: 'กลับไปหน้าเกม',
    editSelections: 'แก้ไขตัวเลือก',
    backToHome: 'กลับหน้าแรก',
    selectLanguage: 'เลือกภาษา',
    loadingGame: 'กำลังโหลดเกม...',
    loadErrorTitle: 'ไม่สามารถโหลดเกมได้',
    required: 'จำเป็น',
    stepOf: 'ขั้นตอน {current} จาก {total}',
    directEntry: 'เปิดเลย',
    gamesAvailableSingular: 'มี {count} เกม',
    gamesAvailablePlural: 'มี {count} เกม',
  },
  nav: {
    trending: 'เกมมาแรง',
    howItWorks: 'วิธีการทำงาน',
  },
  home: {
    trendingTitle: 'เกมยอดนิยม',
    trendingSubtitle: 'เลือกเกมเพื่อไปยังหน้าเฉพาะและดูรางวัลที่เปิดอยู่',
    emptyGames: 'ยังไม่มีเกมเปิดให้บริการในขณะนี้ กรุณากลับมาใหม่ภายหลัง',
    heroEyebrow: 'พอร์ทัลเกมที่รวดเร็วและใช้งานง่าย',
    heroTitle: 'ศูนย์รวมหน้าเกมและรางวัลในที่เดียว',
    heroSubtitle:
      'ค้นพบเกมยอดนิยม เลือกแพลตฟอร์ม และเข้าถึงหน้ารางวัลเฉพาะได้อย่างรวดเร็วและราบรื่น',
    startWith: 'เริ่มต้นกับ {game}',
    exploreHow: 'วิธีการทำงาน',
    heroFallbackSubtitle: 'ประสบการณ์ที่รวดเร็วและเบาสบายสำหรับทุกเกม',
    feature1Title: 'สองขั้นตอนที่รวดเร็ว',
    feature1Body:
      'เลือกแพลตฟอร์มและแพ็กเกจที่ต้องการในขั้นแรก แล้วตรวจสอบตัวเลือกก่อนดำเนินการต่อ',
    feature2Title: 'หน้าเฉพาะสำหรับแต่ละเกม',
    feature2Body:
      'แต่ละเกมมาพร้อมหน้าเฉพาะที่ออกแบบให้ใช้งานลื่นไหลทั้งบนมือถือและคอมพิวเตอร์',
    feature3Title: 'ไม่ต้องใช้รหัสผ่าน',
    feature3Body:
      'เราไม่เคยขอรหัสผ่านหรือข้อมูลเข้าสู่ระบบส่วนตัว เพียงเลือกตัวเลือกและดำเนินการต่อ',
    footerTagline: 'ศูนย์รวมเกมยอดนิยมและรางวัลของคุณ',
  },
  roblox: {
    offerBadge: 'ข้อเสนอพร้อมใช้งานล่าสุด',
    pageTitle: 'ศูนย์ของขวัญและรางวัล {game}',
    pageSubtitle:
      'กรอกชื่อผู้ใช้ เลือกแพลตฟอร์ม และเลือกแพ็กเกจเพื่อดำเนินการเตรียมข้อมูล',
    stepUsername: 'ชื่อผู้ใช้หรือ ID',
    usernamePlaceholder: 'เช่น Alex_Builder99',
    errEmpty: 'กรุณากรอกชื่อผู้ใช้หรือ ID ก่อนดำเนินการต่อ',
    errTooShort: 'ชื่อผู้ใช้ต้องมีอย่างน้อย 3 ตัวอักษร',
    stepPlatform: 'เลือกแพลตฟอร์ม',
    platformGroupLabel: 'เลือกแพลตฟอร์มการเล่น',
    platforms: {
      android: 'มือถือ / แท็บเล็ต',
      iphone: 'อุปกรณ์ iOS',
      pc: 'Windows / Mac',
    },
    stepPackage: 'เลือกแพ็กเกจ',
    packageGroupLabel: 'เลือกแพ็กเกจรางวัล',
    packages: {
      'rbx-400': {
        label: 'แพ็กเริ่มต้น',
        description: 'เหมาะสำหรับเริ่มต้นอย่างรวดเร็วและไอเทมพื้นฐาน',
      },
      'rbx-800': {
        label: 'แพ็กมาตรฐาน',
        description: 'ตัวเลือกสมดุลพร้อมการเตรียมที่รวดเร็ว',
      },
      'rbx-1700': {
        label: 'แพ็กยอดนิยม',
        description: 'คุ้มค่าที่สุดพร้อมลำดับความสำคัญ',
      },
      'rbx-4500': {
        label: 'แพ็ก Pro',
        description: 'ยอดเยอะสำหรับปลดล็อกไอเทมและโลกพรีเมียม',
      },
      'rbx-10000': {
        label: 'แพ็ก Ultimate',
        description: 'แพ็กใหญ่ที่สุดสำหรับผู้เล่นและครีเอเตอร์',
      },
    },
    continueBtn: 'ดำเนินการต่อ',
    faqTitle: 'คำถามที่พบบ่อย (FAQ)',
    faqs: {
      'how-it-works': {
        question: 'รับแพ็กเกจได้อย่างไรหลังจากเลือกแล้ว?',
        answer:
          'กรอกชื่อผู้ใช้ให้ถูกต้อง เลือกอุปกรณ์และแพ็กเกจ จากนั้นกด "ดำเนินการต่อ" เพื่อไปยังหน้าเตรียมลิงก์สุดท้าย',
      },
      'which-username': {
        question: 'ต้องกรอกรหัสผ่านหรือไม่?',
        answer:
          'ไม่ต้องกรอกรหัสผ่านเด็ดขาด ใช้เพียงชื่อผู้ใช้สาธารณะหรือ ID โปรไฟล์เท่านั้น',
      },
      'change-selection': {
        question: 'สามารถเปลี่ยนแพลตฟอร์มหรือแพ็กเกจได้ไหม?',
        answer:
          'ได้ สามารถสลับเลือกได้อิสระก่อนดำเนินการต่อ หรือย้อนกลับจากหน้าถัดไปได้เสมอ',
      },
      'data-privacy': {
        question: 'ตัวเลือกของฉันเป็นส่วนตัวหรือไม่?',
        answer:
          'ใช่ ข้อมูลจะถูกเก็บไว้ชั่วคราวเฉพาะระหว่างการเยี่ยมชมครั้งนี้ และจะถูกลบเมื่อปิดแท็บ',
      },
    },
  },
  robloxNext: {
    titlePreparing: 'กำลังเตรียมแพ็กเกจที่เลือก',
    titleReady: 'ตัวเลือกของคุณพร้อมแล้ว',
    subtitlePreparing: 'กรุณารอสักครู่ระหว่างที่เรากำลังสรุปข้อมูล',
    subtitleReady: 'ตรวจสอบเรียบร้อยแล้ว คุณสามารถไปยังหน้าสุดท้ายได้ทันที',
    summaryUser: 'ผู้ใช้',
    summaryPlatform: 'แพลตฟอร์ม',
    summaryPackage: 'แพ็กเกจ',
    noSelectionTitle: 'ยังไม่ได้เลือกแพ็กเกจ',
    noSelectionBody:
      'กรุณากลับไปขั้นตอนก่อนหน้าเพื่อกรอกชื่อผู้ใช้และเลือกแพลตฟอร์มกับแพ็กเกจ',
    goBackSelect: 'เลือกแพ็กเกจ',
    progressLabelPreparing: 'ความคืบหน้า',
    progressLabelReady: 'พร้อมดำเนินการต่อ',
    progressAria: 'ความคืบหน้าการเตรียมแพ็กเกจ',
    steps: {
      save: {
        title: 'บันทึกตัวเลือก',
        description: 'บันทึกชื่อผู้ใช้และแพลตฟอร์มที่เลือก',
      },
      prepare: {
        title: 'เตรียมแพ็กเกจ',
        description: 'ตั้งค่ารายละเอียดแพ็กเกจรางวัลที่ต้องการ',
      },
      verify: {
        title: 'ตรวจสอบข้อมูล',
        description: 'ตรวจสอบความครบถ้วนของข้อมูลทั้งหมด',
      },
      ready: {
        title: 'พร้อมไปยังลิงก์',
        description: 'ทุกอย่างพร้อมสำหรับขั้นตอนถัดไปแล้ว',
      },
    },
    statusDone: 'เสร็จสิ้น',
    statusActive: 'กำลังทำ...',
    statusPending: 'รอดำเนินการ',
    continueToOffer: 'ไปยังหน้าปลายทาง',
    newTabHint: 'หน้านี้จะเปิดในแท็บใหม่',
    waitHint: 'ปุ่มจะปรากฏขึ้นเมื่อความคืบหน้าถึง 100%',
  },
  notFound: {
    title: 'ไม่พบหน้านี้',
    description: 'หน้าที่คุณเปิดไม่พร้อมใช้งานในขณะนี้',
  },
  inAppBrowser: {
    eyebrow: 'กำลังเปิดใน {app}',
    title: 'เปิดในเบราว์เซอร์ของอุปกรณ์',
    subtitle: 'เพื่อการใช้งานที่ลื่นไหลและลิงก์ทำงานได้สมบูรณ์ กรุณาเปิดหน้านี้ใน Chrome หรือ Safari',
    genericAppName: 'แอปนี้',
    openInBrowser: 'เปิดในเบราว์เซอร์',
    copyLink: 'คัดลอกลิงก์',
    linkCopied: 'คัดลอกลิงก์แล้ว',
    copyFailed: 'คัดลอกไม่สำเร็จ กรุณาคัดลอกจากแถบที่อยู่',
    continueHere: 'ดำเนินการต่อที่นี่',
    closeAria: 'ปิดหน้าต่าง',
    iosStepsTitle: 'วิธีเปิดใน Safari',
    iosStep1: 'แตะปุ่มเมนู (•••) หรือไอคอนแชร์ที่มุมหน้าจอ',
    iosStep2: 'เลือก "เปิดในเบราว์เซอร์" หรือ "เปิดใน Safari"',
    androidFallbackHint: 'หากไม่เปิดอัตโนมัติ ให้คัดลอกลิงก์แล้วนำไปวางใน Chrome',
    otherStepsHint: 'คัดลอกลิงก์ด้านล่างแล้วเปิดในเบราว์เซอร์ที่คุณใช้งานประจำ',
  },
};

export const hi: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — गेमिंग और रिवॉर्ड पोर्टल',
    siteDescription:
      'एक तेज़ और सरल पोर्टल पर ट्रेंडिंग गेम्स और समर्पित रिवॉर्ड पेज खोजें।',
  },
  common: {
    openGame: '{game} खोलें',
    backToGames: 'गेम्स पर लौटें',
    editSelections: 'चयन बदलें',
    backToHome: 'होम पर जाएं',
    selectLanguage: 'भाषा चुनें',
    loadingGame: 'गेम लोड हो रहा है...',
    loadErrorTitle: 'गेम लोड नहीं हो सका',
    required: 'अनिवार्य',
    stepOf: 'चरण {current} / {total}',
    directEntry: 'अभी खोलें',
    gamesAvailableSingular: '{count} गेम उपलब्ध',
    gamesAvailablePlural: '{count} गेम्स उपलब्ध',
  },
  nav: {
    trending: 'ट्रेंडिंग',
    howItWorks: 'कैसे काम करता है',
  },
  home: {
    trendingTitle: 'ट्रेंडिंग गेम्स',
    trendingSubtitle: 'किसी गेम का समर्पित पेज और रिवॉर्ड देखने के लिए उसे चुनें।',
    emptyGames: 'अभी कोई गेम उपलब्ध नहीं है। कृपया बाद में फिर देखें।',
    heroEyebrow: 'तेज़ और सरल गेमिंग पोर्टल',
    heroTitle: 'गेम पेजों और रिवॉर्ड का एक ही केंद्र',
    heroSubtitle:
      'ट्रेंडिंग गेम्स खोजें, अपना प्लेटफ़ॉर्म चुनें और आसान अनुभव के साथ समर्पित रिवॉर्ड पेज खोलें।',
    startWith: '{game} के साथ शुरू करें',
    exploreHow: 'कैसे काम करता है',
    heroFallbackSubtitle: 'हर गेम के लिए तेज़ और हल्का अनुभव',
    feature1Title: 'दो आसान चरण',
    feature1Body:
      'पहले चरण में प्लेटफ़ॉर्म और पसंदीदा पैकेज चुनें, फिर आगे बढ़ने से पहले अपना चयन जांचें।',
    feature2Title: 'हर गेम के लिए समर्पित पेज',
    feature2Body:
      'हर गेम का अपना खास पेज है जो मोबाइल और कंप्यूटर दोनों पर स्मूथ चलता है।',
    feature3Title: 'पासवर्ड की ज़रूरत नहीं',
    feature3Body:
      'हम कभी भी पासवर्ड या निजी लॉगिन जानकारी नहीं मांगते—बस विकल्प चुनें और आगे बढ़ें।',
    footerTagline: 'ट्रेंडिंग गेम्स और रिवॉर्ड का आपका केंद्र',
  },
  roblox: {
    offerBadge: 'उपलब्ध और अपडेटेड ऑफ़र',
    pageTitle: '{game} गिफ्ट्स और रिवॉर्ड सेंटर',
    pageSubtitle:
      'तेज़ तैयारी के लिए अपना यूज़रनेम लिखें, प्लेटफ़ॉर्म चुनें और पैकेज सेलेक्ट करें।',
    stepUsername: 'यूज़रनेम या ID',
    usernamePlaceholder: 'उदाहरण: Alex_Builder99',
    errEmpty: 'कृपया आगे बढ़ने से पहले यूज़रनेम या ID दर्ज करें।',
    errTooShort: 'यूज़रनेम कम से कम 3 अक्षरों का होना चाहिए।',
    stepPlatform: 'अपना प्लेटफ़ॉर्म चुनें',
    platformGroupLabel: 'गेमिंग प्लेटफ़ॉर्म चुनें',
    platforms: {
      android: 'फ़ोन या टैबलेट',
      iphone: 'iOS डिवाइस',
      pc: 'Windows / Mac',
    },
    stepPackage: 'अपना पैकेज चुनें',
    packageGroupLabel: 'रिवॉर्ड पैकेज चुनें',
    packages: {
      'rbx-400': {
        label: 'स्टार्टर पैक',
        description: 'तेज़ शुरुआत और सरल आइटम्स के लिए उपयुक्त',
      },
      'rbx-800': {
        label: 'स्टैंडर्ड पैक',
        description: 'तेज़ तैयारी वाला संतुलित विकल्प',
      },
      'rbx-1700': {
        label: 'सबसे लोकप्रिय पैक',
        description: 'प्राथमिकता तैयारी के साथ सबसे बेहतर वैल्यू',
      },
      'rbx-4500': {
        label: 'प्रो पैक',
        description: 'प्रीमियम आइटम्स और दुनिया अनलॉक करने के लिए बड़ा पैक',
      },
      'rbx-10000': {
        label: 'अल्टीमेट पैक',
        description: 'खिलाड़ियों और क्रिएटर्स के लिए सबसे बड़ा पैकेज',
      },
    },
    continueBtn: 'अभी जारी रखें',
    faqTitle: 'अक्सर पूछे जाने वाले सवाल (FAQ)',
    faqs: {
      'how-it-works': {
        question: 'पैकेज चुनने के बाद वह कैसे मिलेगा?',
        answer:
          'अपना सही यूज़रनेम दर्ज करें, डिवाइस और पैकेज चुनें और "अभी जारी रखें" दबाएं। अगले पेज पर तैयारी पूरी होने के बाद अंतिम बटन दिखेगा।',
      },
      'which-username': {
        question: 'क्या मुझे पासवर्ड डालना होगा?',
        answer:
          'कभी पासवर्ड न डालें। केवल आपका सार्वजनिक यूज़रनेम या प्रोफ़ाइल ID पर्याप्त है।',
      },
      'change-selection': {
        question: 'क्या मैं प्लेटफ़ॉर्म या पैकेज बदल सकता हूँ?',
        answer:
          'हाँ, आप आगे बढ़ने से पहले या अगले पेज से वापस आकर कभी भी बदलाव कर सकते हैं।',
      },
      'data-privacy': {
        question: 'क्या मेरी पसंद निजी रहती है?',
        answer:
          'हाँ, यह केवल आपकी वर्तमान विज़िट के दौरान अस्थायी रूप से सहेजी जाती है और टैब बंद करते ही हट जाती है।',
      },
    },
  },
  robloxNext: {
    titlePreparing: 'आपका पैकेज तैयार हो रहा है',
    titleReady: 'आपका चयन तैयार है',
    subtitlePreparing: 'कृपया कुछ सेकंड प्रतीक्षा करें, हम विवरण पूरा कर रहे हैं।',
    subtitleReady: 'सत्यापन पूरा हुआ। अब आप अंतिम पेज पर जा सकते हैं।',
    summaryUser: 'यूज़र',
    summaryPlatform: 'प्लेटफ़ॉर्म',
    summaryPackage: 'पैकेज',
    noSelectionTitle: 'अभी कोई पैकेज नहीं चुना गया',
    noSelectionBody:
      'कृपया पिछले चरण पर जाकर यूज़रनेम दर्ज करें और प्लेटफ़ॉर्म व पैकेज चुनें।',
    goBackSelect: 'पैकेज चुनें',
    progressLabelPreparing: 'प्रगति',
    progressLabelReady: 'जारी रखने के लिए तैयार',
    progressAria: 'पैकेज तैयारी की प्रगति',
    steps: {
      save: {
        title: 'चयन सहेजना',
        description: 'आपका यूज़रनेम और चुना गया प्लेटफ़ॉर्म दर्ज हो रहा है',
      },
      prepare: {
        title: 'पैकेज तैयार करना',
        description: 'रिवॉर्ड पैक का विवरण सेट किया जा रहा है',
      },
      verify: {
        title: 'डेटा जांचना',
        description: 'सभी दर्ज जानकारी की पूर्णता जांची जा रही है',
      },
      ready: {
        title: 'आगे बढ़ने को तैयार',
        description: 'अगले चरण के लिए सब कुछ तैयार है',
      },
    },
    statusDone: 'पूर्ण',
    statusActive: 'जारी...',
    statusPending: 'प्रतीक्षा',
    continueToOffer: 'पेज पर जाएं',
    newTabHint: 'पेज नए टैब में खुलेगा।',
    waitHint: '100% पूरा होते ही आगे बढ़ने का बटन दिखाई देगा।',
  },
  notFound: {
    title: 'पेज नहीं मिला',
    description: 'आपने जो पेज खोला है वह अभी उपलब्ध नहीं है।',
  },
  inAppBrowser: {
    eyebrow: 'आप {app} के अंदर ब्राउज़ कर रहे हैं',
    title: 'अपने डिवाइस के ब्राउज़र में खोलें',
    subtitle: 'बेहतर अनुभव और सभी लिंक सही से काम करने के लिए इस पेज को Chrome या Safari में खोलें।',
    genericAppName: 'इस ऐप',
    openInBrowser: 'ब्राउज़र में खोलें',
    copyLink: 'लिंक कॉपी करें',
    linkCopied: 'लिंक कॉपी हो गया',
    copyFailed: 'कॉपी नहीं हो सका। एड्रेस बार से कॉपी करें।',
    continueHere: 'यहीं जारी रखें',
    closeAria: 'विंडो बंद करें',
    iosStepsTitle: 'Safari में कैसे खोलें',
    iosStep1: 'कोने में मेनू बटन (•••) या शेयर आइकन पर टैप करें।',
    iosStep2: '"ब्राउज़र में खोलें" या "Safari में खोलें" चुनें।',
    androidFallbackHint: 'अगर अपने आप न खुले, तो लिंक कॉपी करके Chrome में पेस्ट करें।',
    otherStepsHint: 'नीचे दिया लिंक कॉपी करें और अपने पसंदीदा ब्राउज़र में खोलें।',
  },
};

export const ko: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — 게임 및 리워드 포털',
    siteDescription:
      '빠르고 간편한 포털에서 인기 게임과 전용 리워드 페이지를 만나보세요.',
  },
  common: {
    openGame: '{game} 열기',
    backToGames: '게임 목록으로',
    editSelections: '선택 수정',
    backToHome: '홈으로 돌아가기',
    selectLanguage: '언어 선택',
    loadingGame: '게임 불러오는 중...',
    loadErrorTitle: '게임을 불러올 수 없습니다',
    required: '필수',
    stepOf: '{current} / {total} 단계',
    directEntry: '바로 열기',
    gamesAvailableSingular: '{count}개 게임 이용 가능',
    gamesAvailablePlural: '{count}개 게임 이용 가능',
  },
  nav: {
    trending: '인기 게임',
    howItWorks: '이용 방법',
  },
  home: {
    trendingTitle: '인기 게임',
    trendingSubtitle: '게임을 선택해 전용 페이지와 이용 가능한 리워드를 확인하세요.',
    emptyGames: '현재 이용 가능한 게임이 없습니다. 잠시 후 다시 확인해 주세요.',
    heroEyebrow: '빠르고 간편한 게임 포털',
    heroTitle: '게임 페이지와 리워드를 위한 통합 허브',
    heroSubtitle:
      '인기 게임을 살펴보고 플랫폼을 선택해 전용 리워드 페이지로 쉽고 빠르게 이동하세요.',
    startWith: '{game} 시작하기',
    exploreHow: '이용 방법',
    heroFallbackSubtitle: '모든 게임을 위한 빠르고 가벼운 경험',
    feature1Title: '간편한 2단계 진행',
    feature1Body:
      '첫 단계에서 플랫폼과 원하는 패키지를 고른 뒤, 이동 전 선택 내용을 확인하세요.',
    feature2Title: '게임별 전용 페이지',
    feature2Body:
      '각 게임은 모바일과 PC 모두에서 부드럽게 작동하도록 맞춤 구성되어 있습니다.',
    feature3Title: '비밀번호 입력 없음',
    feature3Body:
      '비밀번호나 민감한 로그인 정보는 절대 요구하지 않습니다. 원하는 옵션을 골라 바로 진행하세요.',
    footerTagline: '인기 게임과 리워드를 위한 허브',
  },
  roblox: {
    offerBadge: '이용 가능한 최신 혜택',
    pageTitle: '{game} 선물 및 리워드 센터',
    pageSubtitle:
      '사용자 이름을 입력하고 플랫폼과 패키지를 선택해 준비 단계로 진행하세요.',
    stepUsername: '사용자 이름 또는 ID',
    usernamePlaceholder: '예: Alex_Builder99',
    errEmpty: '계속하기 전에 사용자 이름 또는 ID를 입력해 주세요.',
    errTooShort: '사용자 이름은 3자 이상이어야 합니다.',
    stepPlatform: '플랫폼 선택',
    platformGroupLabel: '게임 플랫폼 선택',
    platforms: {
      android: '휴대폰 / 태블릿',
      iphone: 'iOS 기기',
      pc: 'Windows / Mac',
    },
    stepPackage: '패키지 선택',
    packageGroupLabel: '리워드 패키지 선택',
    packages: {
      'rbx-400': {
        label: '스타터 팩',
        description: '가벼운 시작과 기본 아이템에 적합합니다',
      },
      'rbx-800': {
        label: '스탠다드 팩',
        description: '빠르게 준비되는 균형 잡힌 선택입니다',
      },
      'rbx-1700': {
        label: '인기 팩',
        description: '우선 준비가 제공되는 최고의 가성비입니다',
      },
      'rbx-4500': {
        label: '프로 팩',
        description: '프리미엄 아이템과 월드를 위한 넉넉한 구성입니다',
      },
      'rbx-10000': {
        label: '얼티밋 팩',
        description: '열정적인 플레이어와 크리에이터를 위한 최대 패키지입니다',
      },
    },
    continueBtn: '지금 계속하기',
    faqTitle: '자주 묻는 질문 (FAQ)',
    faqs: {
      'how-it-works': {
        question: '패키지를 선택한 뒤 어떻게 받나요?',
        answer:
          '정확한 사용자 이름과 기기, 패키지를 선택한 후 "지금 계속하기"를 누르면 준비 화면을 거쳐 최종 버튼이 표시됩니다.',
      },
      'which-username': {
        question: '비밀번호를 입력해야 하나요?',
        answer:
          '비밀번호는 절대 입력하지 마세요. 공개 사용자 이름이나 프로필 ID만 있으면 됩니다.',
      },
      'change-selection': {
        question: '플랫폼이나 패키지를 바꿀 수 있나요?',
        answer:
          '네, 계속하기 전이나 다음 단계에서 돌아와 언제든 자유롭게 변경할 수 있습니다.',
      },
      'data-privacy': {
        question: '선택 정보는 안전하게 보호되나요?',
        answer:
          '네, 현재 방문 중에만 임시로 유지되며 탭을 닫으면 자동으로 삭제됩니다.',
      },
    },
  },
  robloxNext: {
    titlePreparing: '선택한 패키지 준비 중',
    titleReady: '이동을 위한 준비가 끝났습니다',
    subtitlePreparing: '세부 정보를 마무리하는 동안 잠시만 기다려 주세요.',
    subtitleReady: '확인이 완료되었습니다. 이제 최종 페이지로 이동할 수 있습니다.',
    summaryUser: '사용자',
    summaryPlatform: '플랫폼',
    summaryPackage: '패키지',
    noSelectionTitle: '선택된 패키지가 없습니다',
    noSelectionBody:
      '이전 단계로 돌아가 사용자 이름을 입력하고 플랫폼과 패키지를 선택해 주세요.',
    goBackSelect: '패키지 선택',
    progressLabelPreparing: '진행률',
    progressLabelReady: '계속할 준비 완료',
    progressAria: '패키지 준비 진행률',
    steps: {
      save: {
        title: '선택 저장',
        description: '사용자 이름과 선택한 플랫폼 기록',
      },
      prepare: {
        title: '패키지 준비',
        description: '요청한 리워드 패키지 정보 구성',
      },
      verify: {
        title: '데이터 확인',
        description: '입력된 정보가 모두 완료되었는지 검토',
      },
      ready: {
        title: '이동 준비 완료',
        description: '다음 단계로 넘어갈 준비가 완료되었습니다',
      },
    },
    statusDone: '완료',
    statusActive: '진행 중...',
    statusPending: '대기 중',
    continueToOffer: '페이지로 이동',
    newTabHint: '새 탭에서 페이지가 열립니다.',
    waitHint: '진행률이 100%가 되면 이동 버튼이 표시됩니다.',
  },
  notFound: {
    title: '페이지를 찾을 수 없습니다',
    description: '요청하신 페이지는 현재 이용할 수 없습니다.',
  },
  inAppBrowser: {
    eyebrow: '{app}에서 열람 중입니다',
    title: '기기 브라우저에서 열기',
    subtitle: '더 원활한 이용과 안정적인 링크 연결을 위해 Chrome 또는 Safari에서 열어주세요.',
    genericAppName: '이 앱',
    openInBrowser: '브라우저에서 열기',
    copyLink: '링크 복사',
    linkCopied: '링크가 복사되었습니다',
    copyFailed: '복사하지 못했습니다. 주소창에서 복사해주세요.',
    continueHere: '그냥 여기서 계속하기',
    closeAria: '창 닫기',
    iosStepsTitle: 'Safari에서 여는 방법',
    iosStep1: '모서리의 메뉴(•••) 또는 공유 아이콘을 누르세요.',
    iosStep2: '“브라우저에서 열기” 또는 “Safari에서 열기”를 선택하세요.',
    androidFallbackHint: '자동으로 열리지 않으면 링크를 복사해 Chrome에 붙여넣으세요.',
    otherStepsHint: '아래 링크를 복사하여 기본 브라우저에서 열어주세요.',
  },
};

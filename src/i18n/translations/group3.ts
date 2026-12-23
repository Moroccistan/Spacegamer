import type { TranslationDict } from '../types';

export const pl: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Portal Gier i Nagród',
    siteDescription:
      'Lekki i skalowalny portal z popularnymi grami oraz osobnymi stronami nagród, takimi jak Roblox.',
  },
  common: {
    openGame: 'Otwórz {game}',
    backToGames: 'Wróć do gier',
    editSelections: 'Edytuj wybór',
    backToHome: 'Wróć na stronę główną',
    selectLanguage: 'Wybierz język',
    loadingGame: 'Ładowanie danych gry...',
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
    trendingSubtitle: 'Wybierz grę, aby otworzyć jej osobną stronę i nagrody.',
    emptyGames: 'W pliku danych nie ma obecnie żadnych gier.',
    heroEyebrow: 'Szybki i niezależny portal gier',
    heroTitle: 'Jedno miejsce dla stron gier i nagród',
    heroSubtitle:
      'Każda gra ma własną stronę i niezależny projekt z czystymi adresami, zarządzany przez lokalny plik JSON bez serwera.',
    startWith: 'Rozpocznij z {game}',
    exploreHow: 'Jak to działa',
    heroFallbackSubtitle: 'Szybkie i lekkie wrażenia w każdej grze',
    feature1Title: 'Przejrzyste dwa kroki',
    feature1Body:
      'Gracz wybiera platformę i pakiet w pierwszym kroku, a potem przechodzi przez ekran przygotowania przed końcowym linkiem.',
    feature2Title: 'Niezależne układy gier',
    feature2Body:
      'Każda trasa prowadzi do osobnego komponentu, co ułatwia dodawanie gier o zupełnie innym wyglądzie.',
    feature3Title: 'Statyczny katalog JSON',
    feature3Body:
      'Karty gier i linki docelowe pochodzą bezpośrednio z lokalnego pliku JSON z obsługą Cloudflare Pages.',
    footerTagline: 'Lekki wielostronicowy portal gier',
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
        question: 'Gdzie zapisywane są moje wybory?',
        answer:
          'Są przechowywane tymczasowo w przeglądarce (sessionStorage) i usuwane po zamknięciu karty.',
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
        description: 'Konfigurowanie szczegółów wybranej nagrody',
      },
      verify: {
        title: 'Weryfikacja danych',
        description: 'Sprawdzanie kompletności wpisanych informacji',
      },
      ready: {
        title: 'Gotowe do przejścia',
        description: 'Końcowy link został pomyślnie przygotowany',
      },
    },
    statusDone: 'Gotowe',
    statusActive: 'Trwa...',
    statusPending: 'Oczekuje',
    continueToOffer: 'Przejdź do strony',
    newTabHint: 'Link docelowy otworzy się w nowej karcie.',
    waitHint: 'Przycisk pojawi się po osiągnięciu 100%.',
  },
  notFound: {
    title: 'Nie znaleziono strony',
    description: 'Link jest niedostępny lub ta gra nie została jeszcze dodana.',
  },
};

export const vi: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — Cổng Trò Chơi & Phần Thưởng',
    siteDescription:
      'Cổng game nhẹ và dễ mở rộng với các trò chơi thịnh hành và trang phần thưởng độc lập như Roblox.',
  },
  common: {
    openGame: 'Mở {game}',
    backToGames: 'Quay lại trò chơi',
    editSelections: 'Chỉnh sửa lựa chọn',
    backToHome: 'Về trang chủ',
    selectLanguage: 'Chọn ngôn ngữ',
    loadingGame: 'Đang tải dữ liệu trò chơi...',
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
    emptyGames: 'Hiện chưa có trò chơi nào trong tệp dữ liệu.',
    heroEyebrow: 'Cổng game nhanh và độc lập',
    heroTitle: 'Trung tâm thống nhất cho trang game & phần thưởng',
    heroSubtitle:
      'Mỗi trò chơi có trang và giao diện độc lập với đường dẫn sạch, quản lý hoàn toàn bằng tệp JSON tĩnh không cần máy chủ.',
    startWith: 'Bắt đầu với {game}',
    exploreHow: 'Cách hoạt động',
    heroFallbackSubtitle: 'Trải nghiệm nhanh và nhẹ cho mọi trò chơi',
    feature1Title: 'Quy trình 2 bước rõ ràng',
    feature1Body:
      'Người chơi chọn nền tảng và gói ở bước đầu, sau đó qua trang chuẩn bị trước liên kết cuối cùng.',
    feature2Title: 'Thiết kế độc lập từng game',
    feature2Body:
      'Mỗi đường dẫn gắn với một thành phần riêng biệt để dễ dàng thêm game mới với phong cách khác nhau.',
    feature3Title: 'Danh mục JSON tĩnh',
    feature3Body:
      'Thẻ trò chơi và liên kết đích được đọc trực tiếp từ tệp JSON cục bộ, tương thích tốt với Cloudflare Pages.',
    footerTagline: 'Cổng game đa trang gọn nhẹ',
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
        question: 'Lựa chọn của tôi được lưu ở đâu?',
        answer:
          'Thông tin chỉ được lưu tạm trong trình duyệt bằng sessionStorage và tự xóa khi đóng tab.',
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
        description: 'Liên kết cuối cùng đã sẵn sàng',
      },
    },
    statusDone: 'Hoàn tất',
    statusActive: 'Đang xử lý...',
    statusPending: 'Đang chờ',
    continueToOffer: 'Chuyển đến trang',
    newTabHint: 'Liên kết đích sẽ mở trong thẻ mới.',
    waitHint: 'Nút tiếp tục sẽ xuất hiện khi tiến độ đạt 100%.',
  },
  notFound: {
    title: 'Không tìm thấy trang',
    description: 'Liên kết bạn mở không tồn tại hoặc trò chơi này chưa được thêm.',
  },
};

export const th: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — ศูนย์รวมเกมและรางวัล',
    siteDescription:
      'พอร์ทัลเกมน้ำหนักเบาที่ขยายได้ พร้อมเกมยอดนิยมและหน้ารางวัลแยกอิสระอย่าง Roblox',
  },
  common: {
    openGame: 'เปิด {game}',
    backToGames: 'กลับไปหน้าเกม',
    editSelections: 'แก้ไขตัวเลือก',
    backToHome: 'กลับหน้าแรก',
    selectLanguage: 'เลือกภาษา',
    loadingGame: 'กำลังโหลดข้อมูลเกม...',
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
    emptyGames: 'ยังไม่มีเกมในไฟล์ข้อมูลขณะนี้',
    heroEyebrow: 'พอร์ทัลเกมที่รวดเร็วและอิสระ',
    heroTitle: 'ศูนย์รวมหน้าเกมและรางวัลในที่เดียว',
    heroSubtitle:
      'แต่ละเกมมีหน้าและดีไซน์แยกอิสระพร้อมลิงก์สะอาด จัดการข้อมูลผ่านไฟล์ JSON ในเครื่องโดยไม่ต้องมีเซิร์ฟเวอร์',
    startWith: 'เริ่มต้นกับ {game}',
    exploreHow: 'วิธีการทำงาน',
    heroFallbackSubtitle: 'ประสบการณ์ที่รวดเร็วและเบาสบายสำหรับทุกเกม',
    feature1Title: 'ขั้นตอน 2 สเต็ปชัดเจน',
    feature1Body:
      'ผู้เล่นเลือกแพลตฟอร์มและแพ็กเกจในขั้นแรก จากนั้นผ่านหน้าเตรียมข้อมูลก่อนไปยังลิงก์ปลายทาง',
    feature2Title: 'ดีไซน์อิสระแต่ละเกม',
    feature2Body:
      'ทุกเส้นทางเชื่อมต่อกับคอมโพเนนต์แยก ทำให้เพิ่มเกมใหม่ด้วยดีไซน์ต่างกันได้ทันที',
    feature3Title: 'แคตตาล็อก JSON แบบคงที่',
    feature3Body:
      'การ์ดเกมและลิงก์ปลายทางโหลดตรงจากไฟล์ JSON รองรับ Cloudflare Pages เต็มรูปแบบ',
    footerTagline: 'พอร์ทัลเกมหลายหน้าน้ำหนักเบา',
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
        question: 'ตัวเลือกของฉันถูกเก็บไว้ที่ไหน?',
        answer:
          'เก็บไว้ชั่วคราวในเบราว์เซอร์ของคุณผ่าน sessionStorage และจะถูกลบเมื่อปิดแท็บ',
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
        description: 'ลิงก์ปลายทางพร้อมใช้งานเรียบร้อยแล้ว',
      },
    },
    statusDone: 'เสร็จสิ้น',
    statusActive: 'กำลังทำ...',
    statusPending: 'รอดำเนินการ',
    continueToOffer: 'ไปยังหน้าปลายทาง',
    newTabHint: 'ลิงก์ปลายทางจะเปิดในแท็บใหม่',
    waitHint: 'ปุ่มจะปรากฏขึ้นเมื่อความคืบหน้าถึง 100%',
  },
  notFound: {
    title: 'ไม่พบหน้านี้',
    description: 'ลิงก์ที่คุณเปิดไม่พร้อมใช้งานหรือยังไม่ได้เพิ่มเกมนี้',
  },
};

export const hi: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — गेमिंग और रिवॉर्ड पोर्टल',
    siteDescription:
      'ट्रेंडिंग गेम्स और Roblox जैसे अलग रिवॉर्ड पेज के साथ हल्का व स्केलेबल गेमिंग पोर्टल।',
  },
  common: {
    openGame: '{game} खोलें',
    backToGames: 'गेम्स पर लौटें',
    editSelections: 'चयन बदलें',
    backToHome: 'होम पर जाएं',
    selectLanguage: 'भाषा चुनें',
    loadingGame: 'गेम डेटा लोड हो रहा है...',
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
    trendingSubtitle: 'किसी गेम का स्वतंत्र पेज और रिवॉर्ड देखने के लिए उसे चुनें।',
    emptyGames: 'डेटा फ़ाइल में अभी कोई गेम मौजूद नहीं है।',
    heroEyebrow: 'तेज़ और स्वतंत्र गेमिंग पोर्टल',
    heroTitle: 'गेम पेजों और रिवॉर्ड का एक ही केंद्र',
    heroSubtitle:
      'हर गेम का अपना स्वतंत्र पेज और डिज़ाइन साफ़ URL के साथ चलता है, जिसे बिना सर्वर के स्थानीय JSON फ़ाइल से चलाया जाता है।',
    startWith: '{game} के साथ शुरू करें',
    exploreHow: 'कैसे काम करता है',
    heroFallbackSubtitle: 'हर गेम के लिए तेज़ और हल्का अनुभव',
    feature1Title: 'स्पष्ट दो-चरण प्रक्रिया',
    feature1Body:
      'खिलाड़ी पहले चरण में प्लेटफ़ॉर्म और पैकेज चुनते हैं, फिर अंतिम लिंक से पहले तैयारी स्क्रीन देखते हैं।',
    feature2Title: 'स्वतंत्र गेम लेआउट',
    feature2Body:
      'हर रूट एक अलग कॉम्पोनेंट से जुड़ा है ताकि नए गेम्स बिल्कुल अलग डिज़ाइन में जोड़े जा सकें।',
    feature3Title: 'स्टैटिक JSON कैटलॉग',
    feature3Body:
      'गेम कार्ड और अंतिम लिंक सीधे लोकल JSON फ़ाइल से आते हैं और Cloudflare Pages को पूरी तरह सपोर्ट करते हैं।',
    footerTagline: 'हल्का मल्टी-पेज गेमिंग पोर्टल',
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
        question: 'मेरी पसंद कहाँ सेव होती है?',
        answer:
          'यह अस्थायी रूप से आपके ब्राउज़र के sessionStorage में रहती है और टैब बंद करते ही हट जाती है।',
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
        description: 'अंतिम लिंक सफलतापूर्वक तैयार हो गया है',
      },
    },
    statusDone: 'पूर्ण',
    statusActive: 'जारी...',
    statusPending: 'प्रतीक्षा',
    continueToOffer: 'पेज पर जाएं',
    newTabHint: 'कॉन्फ़िगर किया गया लिंक नए टैब में खुलेगा।',
    waitHint: '100% पूरा होते ही आगे बढ़ने का बटन दिखाई देगा।',
  },
  notFound: {
    title: 'पेज नहीं मिला',
    description: 'आपने जो लिंक खोला है वह उपलब्ध नहीं है या यह गेम अभी जोड़ा नहीं गया है।',
  },
};

export const ko: TranslationDict = {
  meta: {
    siteTitle: 'Spacestan Games Hub — 게임 및 리워드 포털',
    siteDescription:
      '인기 게임과 Roblox 같은 독립 리워드 페이지를 제공하는 가볍고 확장 가능한 게임 포털입니다.',
  },
  common: {
    openGame: '{game} 열기',
    backToGames: '게임 목록으로',
    editSelections: '선택 수정',
    backToHome: '홈으로 돌아가기',
    selectLanguage: '언어 선택',
    loadingGame: '게임 데이터를 불러오는 중...',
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
    emptyGames: '현재 데이터 파일에 등록된 게임이 없습니다.',
    heroEyebrow: '빠르고 독립적인 게임 포털',
    heroTitle: '게임 페이지와 리워드를 위한 통합 허브',
    heroSubtitle:
      '각 게임은 깔끔한 URL과 독립적인 디자인으로 운영되며, 백엔드 없이 로컬 JSON 파일 하나로 손쉽게 관리됩니다.',
    startWith: '{game} 시작하기',
    exploreHow: '이용 방법',
    heroFallbackSubtitle: '모든 게임을 위한 빠르고 가벼운 경험',
    feature1Title: '명확한 2단계 흐름',
    feature1Body:
      '첫 단계에서 플랫폼과 패키지를 선택한 뒤, 최종 링크 이동 전 준비 화면을 거칩니다.',
    feature2Title: '게임별 독립 레이아웃',
    feature2Body:
      '각 경로가 독립 컴포넌트에 연결되어 새로운 게임을 완전히 다른 디자인으로 추가할 수 있습니다.',
    feature3Title: '정적 JSON 카탈로그',
    feature3Body:
      '게임 카드와 이동 링크가 로컬 JSON 파일에서 바로 로드되며 Cloudflare Pages를 완벽 지원합니다.',
    footerTagline: '가벼운 멀티페이지 게임 포털',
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
        question: '선택 정보는 어디에 저장되나요?',
        answer:
          '브라우저의 sessionStorage에 임시 저장되며 탭을 닫으면 자동으로 삭제됩니다.',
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
        description: '최종 이동 링크가 준비되었습니다',
      },
    },
    statusDone: '완료',
    statusActive: '진행 중...',
    statusPending: '대기 중',
    continueToOffer: '페이지로 이동',
    newTabHint: '설정된 링크가 새 탭에서 열립니다.',
    waitHint: '진행률이 100%가 되면 이동 버튼이 표시됩니다.',
  },
  notFound: {
    title: '페이지를 찾을 수 없습니다',
    description: '요청하신 링크를 사용할 수 없거나 아직 추가되지 않은 게임입니다.',
  },
};

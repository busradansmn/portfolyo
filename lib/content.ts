// Sitedeki bütün yazılar burada. Metin değiştirmek için yalnızca bu dosyayı düzenle.
export type Lang = 'tr' | 'en';
export type NoteKey = 'own' | 'real' | 'corp' | 'rep';

export interface Copy extends Record<NoteKey, string> {
  /** Üst menü: projeler, hakkımda, araç kutum, deneyim, kodun ötesi, iletişim */
  nav: string[];
  hint: string;
  open: string;
  close: string;
  next: string;
  code: string;
  tech: string;
  year: string;
  /** Bölüm başlıkları */
  h: string[];
  meet: string;
  copy: string;
  copied: string;
  meetp: string;
  /** Girişteki karşılama: selam, cümle, unvan */
  hello: [string, string, string];
  /** Hakkımda'nın dört adımı: [büyük yazı, paragraf] */
  me: [string, string][];
  /** Çekmeceler: [başlık, içindekiler, açıklama]. Plakalardaki yazılar görselin içinde. */
  kit: [string, string, string][];
  /** Deneyim ve eğitim: [tarih, yer, unvan, maddeler] */
  road: [string, string, string, string[]][];
  beyond: [string, string][];
}

export const EMAIL = 'bsr.dnsmn.44@gmail.com';
export const GITHUB = 'https://github.com/busradansmn';
export const LINKEDIN = 'https://www.linkedin.com/in/b%C3%BC%C5%9Fra-dan%C4%B1%C5%9Fman-181b8424a/';

export const TEXT: Record<Lang, Copy> = {
  tr: {
    nav: ['Projeler', 'Hakkımda', 'Araç kutum', 'Deneyim', 'Kodun ötesi', 'İletişim'],
    hint: 'Kaydır',
    open: 'Projeyi aç',
    close: 'Kapat',
    next: 'Sıradaki',
    code: 'Kodu GitHub’da gör',
    tech: 'Teknoloji',
    year: 'Başlangıç',
    h: ['Biraz da benden bahsedelim', 'Araç kutum', 'Deneyim ve eğitim', 'Kodun ötesinde'],
    meet: 'Tanışalım',
    copy: 'E-postayı kopyala',
    copied: 'Kopyalandı',
    meetp:
      'Yeni projeler, güzel fikirler ve birlikte üretebileceğim insanlarla tanışmaya her zaman açığım. Flutter ve mobil geliştirme alanındaki fırsatları konuşmaktan mutluluk duyarım. Ankara’dayım, farklı şehirlerdeki fırsatlara da açığım.',
    hello: [
      'Merhaba',
      'Fikirleri, insanların keyifle kullanabileceği mobil deneyimlere dönüştürüyor ve her gün biraz daha fazlasını öğreniyorum.',
      'Flutter Developer'
    ],
    me: [
      ['Merhaba! Ben Büşra.', ''],
      ['', 'Yeni şeyler keşfetmeyi, fikirler üretmeyi ve aklımdaki bir düşüncenin zamanla gerçek bir ürüne dönüşmesini çok seviyorum.'],
      [
        '',
        'Bir süredir Flutter ile uygulamalar geliştiriyor; tasarımdan kullanıcı deneyimine, kodun arkasındaki mantıktan en küçük detaylara kadar her aşamada yeni şeyler öğreniyorum.'
      ],
      ['', 'Burası da biraz benim dünyam. Ürettiklerimi, öğrendiklerimi ve yol boyunca keşfettiklerimi paylaşmak için hazırladım.']
    ],
    kit: [
      ['Dil ve arayüz', 'Flutter, Dart, Material 3, Python, C', 'Ekranları tek kod tabanından, Material 3 diliyle kuruyorum.'],
      ['Mimari', 'Riverpod, MVVM, Provider, Clean Architecture', 'Arayüzü, durumu ve veriyi ayrı katmanlarda tutuyorum.'],
      ['Servisler', 'REST API, Gemini API, TCP Socket, SOAP', 'Uygulamayı sunucuya, yapay zekâya ve diğer cihazlara bağlıyorum.'],
      ['Veri', 'Supabase, Firebase, Firestore, PostgreSQL', 'Kullanıcı verisini bulutta güvenle saklıyorum.'],
      ['Kalite', 'Git, CI/CD, Postman, Birim test', 'Hataları kullanıcıdan önce yakalamaya çalışıyorum.']
    ],
    road: [
      [
        'Eylül 2021',
        'Necmettin Erbakan Üniversitesi',
        'Bilgisayar Mühendisliği, lisans',
        ['Mobil Programlama, Nesneye Dayalı Programlama, Veri Yapıları ve Veritabanı Sistemleri dersleri.']
      ],
      [
        'Eylül 2024 – Mayıs 2025',
        'MEPSAN Ar-Ge Merkezi',
        'Mobil yazılım geliştirme stajyeri',
        [
          'Flutter, MVVM ve Riverpod ile kurumsal mobil uygulamalar geliştirdim.',
          'REST API entegrasyonuyla 50’den fazla kullanıcı için akıcı bir veri akışı kurdum.',
          'Birim testleri yazdım, kod incelemelerine katıldım.'
        ]
      ],
      [
        'Mayıs 2025',
        'Mezuniyet',
        'Bilgisayar mühendisi',
        ['Stajımı ve üniversiteyi aynı ay tamamladım.', 'TCP socket ile çalışan gerçek zamanlı Chat uygulamasını geliştirdim.']
      ],
      [
        '2026, bugün',
        'Kendi ürünlerim',
        'Ekinos ve Atlas of Architecture',
        [
          'Yerel üreticiler için Ekinos’u, mimarlar için yapay zekâ destekli Atlas’ı geliştiriyorum.',
          'Flutter ve Dart açık kaynak projelerine katkı veriyorum.'
        ]
      ]
    ],
    beyond: [
      ['Topluluk', 'Flutter Türkiye ve Flutter Ankara topluluklarının gündemini yakından takip ediyorum.'],
      ['Açık kaynak', 'Flutter ve Dart projelerinde hata düzeltmelerine ve dokümantasyona katkı veriyorum.'],
      ['Merak', 'C# ve .NET öğreniyorum. Yapay zekâ destekli geliştirme araçlarını ve mobil mimarideki yenilikleri izliyorum.']
    ],
    own: 'Ekranlar, uygulamanın kaynak kodundaki arayüzden hazırlandı. İçindeki veriler örnektir.',
    real: 'Ekranlar uygulamanın kendisinden.',
    corp: 'Kurumsal bir uygulama olduğu için gerçek ekranlar paylaşılmıyor. Buradakiler temsilidir.',
    rep: 'Ekranlar temsilidir.'
  },
  en: {
    nav: ['Projects', 'About', 'Toolbox', 'Experience', 'Beyond code', 'Contact'],
    hint: 'Scroll',
    open: 'Open project',
    close: 'Close',
    next: 'Next',
    code: 'See the code on GitHub',
    tech: 'Technology',
    year: 'Started',
    h: ['A little about me', 'My toolbox', 'Experience and education', 'Beyond code'],
    meet: 'Let’s connect',
    copy: 'Copy e-mail',
    copied: 'Copied',
    meetp:
      'I’m always open to new projects, good ideas and meeting people I can build with. I’d be happy to talk about opportunities in Flutter and mobile development. I’m based in Ankara and open to opportunities in other cities too.',
    hello: ['Hello', 'I turn ideas into mobile experiences people enjoy using, and I learn a little more every day.', 'Flutter Developer'],
    me: [
      ['Hi! I’m Büşra.', ''],
      ['', 'I love discovering new things, coming up with ideas, and watching a thought in my head slowly become a real product.'],
      [
        '',
        'I’ve been building apps with Flutter for a while now, and I learn something new at every step: from design to user experience, from the logic behind the code to the smallest details.'
      ],
      ['', 'This is a little piece of my world. I made it to share what I build, what I learn and what I discover along the way.']
    ],
    kit: [
      [
        'Language and interface',
        'Flutter, Dart, Material 3, Python, C',
        'I build screens from one codebase, in the language of Material 3.'
      ],
      ['Architecture', 'Riverpod, MVVM, Provider, Clean Architecture', 'I keep interface, state and data in separate layers.'],
      ['Services', 'REST API, Gemini API, TCP Socket, SOAP', 'I connect the app to servers, to AI and to other devices.'],
      ['Data', 'Supabase, Firebase, Firestore, PostgreSQL', 'I keep user data safe in the cloud.'],
      ['Quality', 'Git, CI/CD, Postman, Unit testing', 'I try to catch bugs before users do.']
    ],
    road: [
      [
        'September 2021',
        'Necmettin Erbakan University',
        'BSc in Computer Engineering',
        ['Courses in Mobile Programming, Object-Oriented Programming, Data Structures and Database Systems.']
      ],
      [
        'September 2024 – May 2025',
        'MEPSAN R&D Center',
        'Mobile software development intern',
        [
          'Built corporate mobile apps with Flutter, MVVM and Riverpod.',
          'Integrated REST APIs to give 50+ users a smooth flow of data.',
          'Wrote unit tests and took part in code reviews.'
        ]
      ],
      [
        'May 2025',
        'Graduation',
        'Computer engineer',
        ['Finished my internship and my degree in the same month.', 'Built Chat, a real-time messaging app over TCP sockets.']
      ],
      [
        '2026, today',
        'My own products',
        'Ekinos and Atlas of Architecture',
        [
          'Building Ekinos for local producers and Atlas, an AI assistant for architects.',
          'Contributing to open-source Flutter and Dart projects.'
        ]
      ]
    ],
    beyond: [
      ['Community', 'I closely follow the Flutter Türkiye and Flutter Ankara communities.'],
      ['Open source', 'I contribute bug fixes and documentation to Flutter and Dart projects.'],
      ['Curiosity', 'I’m learning C# and .NET, and I keep an eye on AI-assisted development tools and new ideas in mobile architecture.']
    ],
    own: 'Screens prepared from the interface in the app’s source code, with sample data.',
    real: 'Screens from the app itself.',
    corp: 'This is a corporate app, so its real screens are not shared. These are illustrative.',
    rep: 'Screens are illustrative.'
  }
};

/** Dev yıllar: yıl, rakamların içindeki görsel, görselin konumu, parlaklık */
export const YEARS: { year: string; image: string; x: string; y: number; bright: number }[] = [
  { year: '2021', image: 'a-hero', x: '50%', y: 88, bright: 1.7 },
  { year: '2024', image: 'gorev', x: '50%', y: 40, bright: 1.55 },
  { year: '2025', image: 'b-hero', x: '50%', y: 55, bright: 1.5 },
  { year: '2026', image: 'ekinos', x: '50%', y: 62, bright: 1.35 }
];

export interface Project {
  id: string;
  year: number;
  tech: string;
  /** GitHub deposunun adı; yoksa düğme görünmez */
  repo?: string;
  /** public/images içindeki ekran görüntüleri */
  shots: string[];
  /** Görüntülerde telefon çerçevesi zaten varsa true */
  framed?: boolean;
  note: NoteKey;
  /** [ad, açıklama, maddeler] */
  tr: [string, string, string[]];
  en: [string, string, string[]];
}

export const PROJECTS: Project[] = [
  {
    id: 'ekinos',
    year: 2026,
    tech: 'Flutter, Riverpod, Supabase, Material 3',
    repo: 'Ekinos-app',
    shots: ['ek1', 'ek2', 'ek3'],
    note: 'own',
    tr: [
      'Ekinos',
      'Yerel üreticiyle tüketiciyi buluşturan toplu alım uygulaması. Sipariş arttıkça birim fiyat düşer.',
      ['Aynı hesapla alıcı ve üretici modu', 'Toplanan miktara göre değişen fiyat', 'Teslim noktası seçimi ve sipariş takibi']
    ],
    en: [
      'Ekinos',
      'A group-buying app that connects local producers with buyers. The more people order, the lower the price.',
      ['Buyer and producer modes in one account', 'Prices that change with the amount collected', 'Pickup points and order tracking']
    ]
  },
  {
    id: 'atlas',
    year: 2026,
    tech: 'Flutter, Riverpod, Firebase, Gemini API',
    repo: 'Atlas-of-Architecture',
    shots: ['at1', 'at2', 'at3', 'at4'],
    framed: true,
    note: 'real',
    tr: [
      'Atlas',
      'Atlas of Architecture: mimarlık öğrencileri ve profesyoneller için yapay zekâ destekli soru-cevap uygulaması.',
      ['Mimari kavramlar ve proje süreçleri için yapay zekâ sohbeti', 'Mimarlık haberleri akışı', 'Üyelikle veya misafir olarak kullanım']
    ],
    en: [
      'Atlas',
      'Atlas of Architecture: an AI question-and-answer app for architecture students and professionals.',
      ['AI chat about architectural concepts and project stages', 'Architecture news feed', 'Use it with an account or as a guest']
    ]
  },
  {
    id: 'chat',
    year: 2025,
    tech: 'Dart, Flutter, TCP Socket, Riverpod',
    repo: 'Tcp-Server-Chatapp',
    shots: ['ch1', 'ch2', 'ch3'],
    note: 'real',
    tr: [
      'Chat',
      'Aynı ağdaki ekiplerin gerçek zamanlı mesajlaştığı uygulama. Mesajlar TCP socket üzerinden akar.',
      ['Bir telefon sunucu olur, diğerleri ona bağlanır', 'Aynı anda birden çok kullanıcı', 'Bağlantı koparsa anında bildirim']
    ],
    en: [
      'Chat',
      'Real-time messaging for teams on the same network. Messages travel over a TCP socket.',
      ['One phone acts as the server, the others join', 'Several users at the same time', 'Instant notice if the connection drops']
    ]
  },
  {
    id: 'gorev',
    year: 2024,
    tech: 'Flutter, MVVM, REST API',
    shots: ['go1', 'go2'],
    note: 'corp',
    tr: [
      'Görev',
      'Şirket içi temizlik ve görev takip uygulaması. Kâğıttaki günlük iş akışını telefona taşır.',
      ['Günlük görev listesi ve durum takibi', 'Modüler, sürdürülebilir mimari', 'Birim testleri ve arayüz iyileştirmeleri']
    ],
    en: [
      'Görev',
      'An in-house cleaning and task tracking app that moves the daily routine onto the phone.',
      ['Daily task list with status', 'Modular, maintainable architecture', 'Unit tests and interface improvements']
    ]
  },
  {
    id: 'gelistir',
    year: 2024,
    tech: 'Flutter, Firebase',
    shots: ['ge1', 'ge2'],
    note: 'rep',
    tr: [
      'Geliştir',
      'Kendini Geliştir: kişisel gelişim ve günlük planlama uygulaması.',
      ['Günlük plan ve alışkanlık takibi', 'Firebase ile korunan kullanıcı verisi', 'Sade ve erişilebilir arayüz']
    ],
    en: [
      'Geliştir',
      'Kendini Geliştir (“improve yourself”): a personal growth and daily planning app.',
      ['Daily plan and habit tracking', 'User data protected with Firebase', 'Simple, accessible interface']
    ]
  }
];

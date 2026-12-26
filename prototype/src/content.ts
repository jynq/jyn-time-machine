export type Language = 'pl' | 'en'
export type Era = '1998' | '2008' | '2013' | 'today'
export type Device = 'computer' | 'phone'

export const ERAS: Era[] = ['1998', '2008', '2013', 'today']
export const PRODUCT_KEYS = ['rye', 'butter', 'cheese', 'poppy', 'challah', 'cheesecake'] as const
export type ProductKey = (typeof PRODUCT_KEYS)[number]

const pl = {
  app: {
    title: 'Wehikuł czasu strony',
    lead: 'Ta sama piekarnia, te same ceny, cztery epoki internetu.',
    home: 'JYN, strona główna',
    language: 'Język',
    toDark: 'Włącz ciemny motyw',
    toLight: 'Włącz jasny motyw',
    slider: 'Rok strony',
    device: 'Urządzenie',
    devices: { computer: 'Komputer', phone: 'Telefon' },
    changes: 'Co się zmieniło?',
    close: 'Zamknij',
    quizOpen: 'Z którego roku jest Twoja strona?',
    quizShort: 'A Twoja strona?',
    stage: 'Strona piekarni',
    show: 'Pokaż na stronie',
  },
  eras: { '1998': '1998', '2008': '2008', '2013': '2013', today: 'dziś' },
  bakery: {
    name: 'Piekarnia Pod Kłosem',
    headline: 'Chleb na zakwasie, codziennie od szóstej rano',
    about: 'Zaczyn dokarmiamy każdego dnia, a ciasto rośnie całą noc. Dlatego nasz chleb jest dobry także pojutrze.',
    productsTitle: 'Nasze pieczywo',
    products: {
      rye: ['Chleb żytni', '9 zł'],
      butter: ['Bułka maślana', '3 zł'],
      cheese: ['Drożdżówka z serem', '6 zł'],
      poppy: ['Rogal z makiem', '7 zł'],
      challah: ['Chałka', '12 zł'],
      cheesecake: ['Sernik, kawałek', '14 zł'],
    } as Record<ProductKey, [string, string]>,
    facts: ['Na własnym zakwasie', 'Mąka z młyna obok', 'Pieczemy od 1987 roku'],
    hoursTitle: 'Godziny otwarcia',
    hours: [
      ['Poniedziałek do piątku', '6:00–18:00'],
      ['Sobota', '6:00–14:00'],
      ['Niedziela', 'zamknięte'],
    ],
    contactTitle: 'Kontakt',
    address: 'ul. Młyńska 4',
    phone: '555 010 198',
    email: 'chleb@podklosem.example',
    call: 'Zadzwoń',
    see: 'Zobacz pieczywo',
  },
  decor: {
    welcome: 'WITAJ NA STRONIE PIEKARNI POD KŁOSEM!!!',
    visitor: 'Jesteś gościem nr',
    guestbook: 'Księga gości',
    mail: 'Napisz do nas',
    fresh: 'NOWOŚĆ!',
    best: 'Najlepiej oglądać w rozdzielczości 800×600',
    building: 'Strona w budowie',
    loading: 'Wypiekamy stronę',
    skip: 'Pomiń intro',
    replay: 'Powtórz intro',
    more: 'Więcej',
    menu: 'Menu',
    previous: 'Poprzedni slajd',
    next: 'Następny slajd',
    open: 'Otwarte teraz',
    closed: 'Teraz zamknięte',
  },
  notes: {
    '1998': [
      [
        'tables',
        'Układ z tabelek',
        'Tak ustawiało się rzeczy obok siebie, innego sposobu prawie nie było. Szerokość była jedna, bo monitory też były podobne.',
      ],
      ['counter', 'Licznik odwiedzin', 'Cała wiedza o ruchu na stronie. Liczba rosła, a właściciel się cieszył.'],
      ['guestbook', 'Księga gości', 'Opinie klientów, zanim pojawiły się mapy i gwiazdki.'],
    ],
    '2008': [
      ['gloss', 'Połysk i odbicia', 'Przyciski udawały szkło. Dzięki temu od razu było widać, co da się kliknąć.'],
      [
        'intro',
        'Intro z przyciskiem „Pomiń”',
        'Za pierwszym razem robiło wrażenie. Za drugim klient szukał już tylko przycisku.',
      ],
      [
        'tables',
        'Wszystko w jednej ramce',
        'Strona pasowała do monitora w biurze. O telefonach mało kto jeszcze myślał.',
      ],
    ],
    '2013': [
      ['carousel', 'Wielka karuzela', 'Każdy chciał być na górze strony, więc na górę trafili wszyscy, po kolei.'],
      ['icons', 'Ikony w kółkach', 'Połysk zniknął, zostały czyste kolory. Strona zrobiła się spokojniejsza.'],
      [
        'tables',
        'Kolumny, które się składają',
        'Na telefonie układają się jedna pod drugą. Strony zaczęły pasować do kieszeni.',
      ],
    ],
    today: [
      ['status', 'Najważniejsze od razu', 'Czy jest otwarte, co jest i za ile. Klient nie musi niczego szukać.'],
      ['call', 'Najpierw telefon', 'Duże przyciski pod kciukiem i numer, który dzwoni po dotknięciu.'],
      ['headline', 'Tryb ciemny', 'Strona dopasowuje się do ustawień gościa. Przełącz motyw i zobacz.'],
    ],
  } as Record<Era, [string, string, string][]>,
  phoneNotes: {
    '1998': 'Telefon pomniejsza całą stronę, żeby się zmieściła. Bez powiększania palcami ani rusz.',
    '2008': 'Wciąż wersja na duży monitor, tylko w miniaturze.',
    '2013': 'Pierwsza, która układa się na telefonie. Trzeba tylko długo przewijać.',
    today: 'Godziny, ceny i telefon są od razu pod kciukiem.',
  } as Record<Era, string>,
  quiz: {
    progress: 'Pytanie',
    of: 'z',
    again: 'Jeszcze raz',
    back: 'Wróć do piekarni',
    contact: 'Porozmawiajmy o Twojej stronie',
    contactUrl: 'https://jyn.com.pl/#kontakt',
    questions: [
      [
        'Jak Twoja strona wygląda na telefonie?',
        'Trzeba ją powiększać palcami',
        'Widać całą, tylko malutką',
        'Mieści się, ale długo się przewija',
        'Wygodnie, wszystko pod kciukiem',
      ],
      [
        'Co widać zaraz po wejściu?',
        'Powitanie i licznik odwiedzin',
        'Animację albo film',
        'Duże zdjęcia, które same się zmieniają',
        'To, po co klient przyszedł',
      ],
      [
        'Kiedy ostatnio zmieniały się na niej ceny?',
        'Nie pamiętam',
        'Przy poprzednim remoncie',
        'W zeszłym roku',
        'W tym miesiącu',
      ],
      ['Co zdążysz zrobić, zanim się otworzy?', 'Kawę', 'Nalać wody', 'Mrugnąć dwa razy', 'Nic'],
      [
        'Jak klient się z Tobą kontaktuje?',
        'Wpisuje się do księgi gości',
        'Przepisuje adres e-mail z obrazka',
        'Wypełnia długi formularz',
        'Dotyka numeru i dzwoni',
      ],
    ],
    results: {
      '1998': [
        'Twoja strona jest z 1998 roku',
        'Pamięta dźwięk modemu i ma prawo być z tego dumna. Po odświeżeniu znów będzie wizytówką, a nie pamiątką.',
      ],
      '2008': [
        'Twoja strona jest z 2008 roku',
        'Błyszczy się jak telefon z klapką. Miło popatrzeć, tylko trudno z niej zadzwonić.',
      ],
      '2013': [
        'Twoja strona jest z 2013 roku',
        'Solidny rocznik. Karuzela wciąż się kręci, tylko mało kto na nią wsiada.',
      ],
      today: [
        'Twoja strona jest na czasie',
        'Wehikuł nie ma tu nic do roboty. Możesz spokojnie wracać do pieczenia chleba.',
      ],
    } as Record<Era, [string, string]>,
  },
}

export type Texts = typeof pl

const en: Texts = {
  app: {
    title: 'Website time machine',
    lead: 'The same bakery, the same prices, four eras of the web.',
    home: 'JYN, home page',
    language: 'Language',
    toDark: 'Switch to dark theme',
    toLight: 'Switch to light theme',
    slider: 'Year of the website',
    device: 'Device',
    devices: { computer: 'Computer', phone: 'Phone' },
    changes: 'What changed?',
    close: 'Close',
    quizOpen: 'What year is your website from?',
    quizShort: 'And your website?',
    stage: 'Bakery website',
    show: 'Show on the page',
  },
  eras: { '1998': '1998', '2008': '2008', '2013': '2013', today: 'today' },
  bakery: {
    name: 'Pod Kłosem Bakery',
    headline: 'Sourdough bread, every day from six in the morning',
    about:
      'We feed the starter every day and let the dough rise all night. That is why our bread is still good the day after tomorrow.',
    productsTitle: 'Our bread',
    products: {
      rye: ['Rye bread', '9 zł'],
      butter: ['Butter roll', '3 zł'],
      cheese: ['Sweet cheese bun', '6 zł'],
      poppy: ['Poppy seed crescent', '7 zł'],
      challah: ['Challah', '12 zł'],
      cheesecake: ['Cheesecake, slice', '14 zł'],
    },
    facts: ['Our own sourdough', 'Flour from the mill next door', 'Baking since 1987'],
    hoursTitle: 'Opening hours',
    hours: [
      ['Monday to Friday', '6:00–18:00'],
      ['Saturday', '6:00–14:00'],
      ['Sunday', 'closed'],
    ],
    contactTitle: 'Contact',
    address: 'ul. Młyńska 4',
    phone: '555 010 198',
    email: 'chleb@podklosem.example',
    call: 'Call us',
    see: 'See our bread',
  },
  decor: {
    welcome: 'WELCOME TO THE POD KŁOSEM BAKERY PAGE!!!',
    visitor: 'You are visitor no.',
    guestbook: 'Guestbook',
    mail: 'E-mail us',
    fresh: 'NEW!',
    best: 'Best viewed in 800×600',
    building: 'Under construction',
    loading: 'Baking the page',
    skip: 'Skip intro',
    replay: 'Replay intro',
    more: 'More',
    menu: 'Menu',
    previous: 'Previous slide',
    next: 'Next slide',
    open: 'Open now',
    closed: 'Closed now',
  },
  notes: {
    '1998': [
      [
        'tables',
        'A layout made of tables',
        'That was how you put things side by side, and there was hardly another way. One width was enough, because monitors were alike too.',
      ],
      [
        'counter',
        'Visitor counter',
        'Everything anyone knew about the traffic. The number went up and the owner was happy.',
      ],
      ['guestbook', 'Guestbook', 'Customer reviews, before maps and stars came along.'],
    ],
    '2008': [
      ['gloss', 'Gloss and reflections', 'Buttons pretended to be glass, so you could see at once what was clickable.'],
      [
        'intro',
        'An intro with a Skip button',
        'Impressive the first time. The second time, visitors only looked for the button.',
      ],
      [
        'tables',
        'Everything in one frame',
        'The page fitted the office monitor. Few people were thinking about phones yet.',
      ],
    ],
    '2013': [
      ['carousel', 'The big carousel', 'Everyone wanted the top of the page, so everyone got it, one after another.'],
      ['icons', 'Icons in circles', 'The gloss was gone and clean colours stayed. The page became calmer.'],
      ['tables', 'Columns that fold', 'On a phone they stack one under another. Websites began to fit in a pocket.'],
    ],
    today: [
      [
        'status',
        'The important things first',
        'Whether it is open, what they have and for how much. Nobody has to search.',
      ],
      ['call', 'Phone first', 'Big buttons under your thumb and a number that dials when you tap it.'],
      ['headline', 'Dark mode', 'The page follows the visitor’s settings. Switch the theme and see.'],
    ],
  },
  phoneNotes: {
    '1998': 'The phone shrinks the whole page to make it fit. You cannot read it without zooming in.',
    '2008': 'Still the version for a big monitor, only in miniature.',
    '2013': 'The first one that adapts to a phone. It just takes a lot of scrolling.',
    today: 'Hours, prices and the phone number are right under your thumb.',
  },
  quiz: {
    progress: 'Question',
    of: 'of',
    again: 'Try again',
    back: 'Back to the bakery',
    contact: 'Let’s talk about your website',
    contactUrl: 'https://jyn.com.pl/en/#contact',
    questions: [
      [
        'How does your website look on a phone?',
        'You have to pinch to zoom in',
        'All of it is there, only tiny',
        'It fits, but you scroll forever',
        'Comfortable, all under your thumb',
      ],
      [
        'What do people see first?',
        'A welcome and a visitor counter',
        'An animation or a video',
        'Big pictures that change by themselves',
        'What they came for',
      ],
      [
        'When did its prices last change?',
        'I do not remember',
        'During the previous redesign',
        'Last year',
        'This month',
      ],
      ['What can you do before it opens?', 'Make coffee', 'Pour some water', 'Blink twice', 'Nothing'],
      [
        'How do customers contact you?',
        'They sign the guestbook',
        'They retype an e-mail from a picture',
        'They fill in a long form',
        'They tap the number and call',
      ],
    ],
    results: {
      '1998': [
        'Your website is from 1998',
        'It remembers the sound of a modem and has every right to be proud. A refresh will make it a business card again, not a souvenir.',
      ],
      '2008': ['Your website is from 2008', 'It shines like a flip phone. Nice to look at, only hard to call from.'],
      '2013': ['Your website is from 2013', 'A solid vintage. The carousel still turns, only hardly anyone gets on.'],
      today: [
        'Your website is up to date',
        'The time machine has nothing to do here. You can go back to baking bread.',
      ],
    },
  },
}

export const TEXTS: Record<Language, Texts> = { pl, en }

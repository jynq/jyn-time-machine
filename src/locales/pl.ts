import type { ProductId } from '../bakery/bakery'
import type { EraId } from '../eras/eras'

type Note = { spot: string; title: string; text: string }

export const pl = {
  title: 'Wehikuł czasu strony',
  lead: 'Ta sama piekarnia, te same ceny, cztery epoki internetu.',
  home: 'JYN, strona główna',
  rights: 'Wszelkie prawa zastrzeżone.',
  language: 'Język',
  toDark: 'Włącz ciemny motyw',
  toLight: 'Włącz jasny motyw',
  lever: 'Rok strony',
  device: 'Urządzenie',
  devices: { computer: 'Komputer', phone: 'Telefon' },
  screen: 'Strona piekarni',
  today: 'dziś',
  changes: 'Co się zmieniło?',
  onPhone: 'Na telefonie',
  bakery: {
    name: 'Piekarnia Pod Kłosem',
    headline: 'Chleb na zakwasie, codziennie od szóstej rano',
    about: 'Zaczyn dokarmiamy każdego dnia, a ciasto rośnie całą noc. Dlatego nasz chleb jest dobry także pojutrze.',
    productsTitle: 'Nasze pieczywo',
    products: {
      rye: 'Chleb żytni',
      butter: 'Bułka maślana',
      cheese: 'Drożdżówka z serem',
      poppy: 'Rogal z makiem',
      challah: 'Chałka',
      cheesecake: 'Sernik, kawałek',
    } satisfies Record<ProductId, string>,
    facts: ['Na własnym zakwasie', 'Mąka z młyna obok', 'Pieczemy od 1987 roku'],
    hoursTitle: 'Godziny otwarcia',
    days: { weekdays: 'Poniedziałek do piątku', saturday: 'Sobota', sunday: 'Niedziela' },
    closed: 'zamknięte',
    contactTitle: 'Kontakt',
  },
  year1998: {
    welcome: 'WITAJ NA STRONIE PIEKARNI POD KŁOSEM!!!',
    visitor: 'Jesteś gościem nr',
    guestbook: 'Księga gości',
    guests: [
      ['Zosia', 'Pierwszy raz w internecie i od razu chleb! :-)'],
      ['Marek', 'Pozdrowienia z kafejki internetowej!!!'],
    ],
    mail: 'Napisz do nas',
    fresh: 'NOWOŚĆ!',
    building: 'Strona w budowie',
    best: 'Najlepiej oglądać w rozdzielczości 800×600',
    pause: 'Zatrzymaj obrazek',
    play: 'Uruchom obrazek',
  },
  year2008: {
    loading: 'Wypiekamy stronę',
    skip: 'Pomiń intro',
    replay: 'Powtórz intro',
    see: 'Zobacz pieczywo',
  },
  year2013: {
    menu: 'Menu',
    carousel: 'Karuzela',
    previous: 'Poprzedni slajd',
    next: 'Następny slajd',
    pause: 'Zatrzymaj karuzelę',
    play: 'Uruchom karuzelę',
    see: 'Zobacz pieczywo',
  },
  modern: {
    open: 'Otwarte teraz',
    closed: 'Teraz zamknięte',
    call: 'Zadzwoń',
  },
  notes: {
    '1998': [
      {
        spot: 'layout',
        title: 'Układ z tabelek',
        text: 'Tak ustawiało się rzeczy obok siebie, innego sposobu prawie nie było. Szerokość była jedna, bo monitory też były podobne.',
      },
      {
        spot: 'counter',
        title: 'Licznik odwiedzin',
        text: 'Cała wiedza o ruchu na stronie. Liczba rosła, a właściciel się cieszył.',
      },
      { spot: 'guestbook', title: 'Księga gości', text: 'Opinie klientów, zanim pojawiły się mapy i gwiazdki.' },
    ],
    '2008': [
      {
        spot: 'gloss',
        title: 'Połysk i odbicia',
        text: 'Przyciski udawały szkło. Dzięki temu od razu było widać, co da się kliknąć.',
      },
      {
        spot: 'intro',
        title: 'Intro z przyciskiem „Pomiń”',
        text: 'Za pierwszym razem robiło wrażenie. Za drugim klient szukał już tylko przycisku.',
      },
      {
        spot: 'frame',
        title: 'Wszystko w jednej ramce',
        text: 'Strona pasowała do monitora w biurze. O telefonach mało kto jeszcze myślał.',
      },
    ],
    '2013': [
      {
        spot: 'carousel',
        title: 'Wielka karuzela',
        text: 'Każdy chciał być na górze strony, więc na górę trafili wszyscy, po kolei.',
      },
      {
        spot: 'icons',
        title: 'Ikony w kółkach',
        text: 'Połysk zniknął, zostały czyste kolory. Strona zrobiła się spokojniejsza.',
      },
      {
        spot: 'columns',
        title: 'Kolumny, które się składają',
        text: 'Na telefonie układają się jedna pod drugą. Strony zaczęły pasować do kieszeni.',
      },
    ],
    today: [
      {
        spot: 'status',
        title: 'Najważniejsze od razu',
        text: 'Czy jest otwarte, co jest i za ile. Klient nie musi niczego szukać.',
      },
      {
        spot: 'call',
        title: 'Najpierw telefon',
        text: 'Duże przyciski pod kciukiem i numer, który dzwoni po dotknięciu.',
      },
      {
        spot: 'theme',
        title: 'Tryb ciemny',
        text: 'Strona dopasowuje się do ustawień gościa. Przełącz motyw i zobacz.',
      },
    ],
  } satisfies Record<EraId, Note[]>,
  phoneNotes: {
    '1998': 'Telefon pomniejsza całą stronę, żeby się zmieściła. Bez powiększania palcami ani rusz.',
    '2008': 'Wciąż wersja na duży monitor, tylko w miniaturze.',
    '2013': 'Pierwsza, która układa się na telefonie. Trzeba tylko długo przewijać.',
    today: 'Godziny, ceny i telefon są od razu pod kciukiem.',
  } satisfies Record<EraId, string>,
  quiz: {
    open: 'Z którego roku jest Twoja strona?',
    progress: 'Pytanie',
    of: 'z',
    close: 'Zamknij',
    again: 'Jeszcze raz',
    contact: 'Porozmawiajmy o Twojej stronie',
    contactUrl: 'https://jyn.com.pl/#kontakt',
    questions: [
      {
        question: 'Jak Twoja strona wygląda na telefonie?',
        answers: [
          'Trzeba ją powiększać palcami',
          'Widać całą, tylko malutką',
          'Mieści się, ale długo się przewija',
          'Wygodnie, wszystko pod kciukiem',
        ],
      },
      {
        question: 'Co widać zaraz po wejściu?',
        answers: [
          'Powitanie i licznik odwiedzin',
          'Animację albo film',
          'Duże zdjęcia, które same się zmieniają',
          'To, po co klient przyszedł',
        ],
      },
      {
        question: 'Kiedy ostatnio zmieniały się na niej ceny?',
        answers: ['Nie pamiętam', 'Przy poprzednim remoncie', 'W zeszłym roku', 'W tym miesiącu'],
      },
      { question: 'Co zdążysz zrobić, zanim się otworzy?', answers: ['Kawę', 'Nalać wody', 'Mrugnąć dwa razy', 'Nic'] },
      {
        question: 'Jak klient się z Tobą kontaktuje?',
        answers: [
          'Wpisuje się do księgi gości',
          'Przepisuje adres e-mail z obrazka',
          'Wypełnia długi formularz',
          'Dotyka numeru i dzwoni',
        ],
      },
    ],
    results: {
      '1998': {
        title: 'Twoja strona jest z 1998 roku',
        text: 'Pamięta dźwięk modemu i ma prawo być z tego dumna. Po odświeżeniu znów będzie wizytówką, a nie pamiątką.',
      },
      '2008': {
        title: 'Twoja strona jest z 2008 roku',
        text: 'Błyszczy się jak telefon z klapką. Miło popatrzeć, tylko trudno z niej zadzwonić.',
      },
      '2013': {
        title: 'Twoja strona jest z 2013 roku',
        text: 'Solidny rocznik. Karuzela wciąż się kręci, tylko mało kto na nią wsiada.',
      },
      today: {
        title: 'Twoja strona jest na czasie',
        text: 'Wehikuł nie ma tu nic do roboty. Możesz spokojnie wracać do pieczenia chleba.',
      },
    } satisfies Record<EraId, { title: string; text: string }>,
  },
}

export type Texts = typeof pl

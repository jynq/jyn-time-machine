import type { ProductId } from '../bakery/bakery'

export const pl = {
  title: 'Wehikuł czasu strony',
  lead: 'Ta sama piekarnia, te same ceny, cztery epoki internetu.',
  home: 'JYN, strona główna',
  language: 'Język',
  toDark: 'Włącz ciemny motyw',
  toLight: 'Włącz jasny motyw',
  lever: 'Rok strony',
  device: 'Urządzenie',
  devices: { computer: 'Komputer', phone: 'Telefon' },
  screen: 'Strona piekarni',
  today: 'dziś',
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
  modern: {
    open: 'Otwarte teraz',
    closed: 'Teraz zamknięte',
    call: 'Zadzwoń',
  },
}

export type Texts = typeof pl

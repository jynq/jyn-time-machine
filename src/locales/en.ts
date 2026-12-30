import type { Texts } from './pl'

export const en: Texts = {
  title: 'Website time machine',
  lead: 'The same bakery, the same prices, four eras of the web.',
  home: 'JYN, home page',
  rights: 'All rights reserved.',
  language: 'Language',
  toDark: 'Switch to dark theme',
  toLight: 'Switch to light theme',
  lever: 'Year of the website',
  device: 'Device',
  devices: { computer: 'Computer', phone: 'Phone' },
  screen: 'Bakery website',
  today: 'today',
  changes: 'What changed?',
  onPhone: 'On the phone',
  bakery: {
    name: 'Pod Kłosem Bakery',
    headline: 'Sourdough bread, every day from six in the morning',
    about:
      'We feed the starter every day and let the dough rise all night. That is why our bread is still good the day after tomorrow.',
    productsTitle: 'Our bread',
    products: {
      rye: 'Rye bread',
      butter: 'Butter roll',
      cheese: 'Sweet cheese bun',
      poppy: 'Poppy seed crescent',
      challah: 'Challah',
      cheesecake: 'Cheesecake, slice',
    },
    facts: ['Our own sourdough', 'Flour from the mill next door', 'Baking since 1987'],
    hoursTitle: 'Opening hours',
    days: { weekdays: 'Monday to Friday', saturday: 'Saturday', sunday: 'Sunday' },
    closed: 'closed',
    contactTitle: 'Contact',
  },
  year1998: {
    welcome: 'WELCOME TO THE POD KŁOSEM BAKERY PAGE!!!',
    visitor: 'You are visitor no.',
    guestbook: 'Guestbook',
    guests: [
      ['Zosia', 'My first time on the Internet and I found bread! :-)'],
      ['Marek', 'Greetings from an Internet cafe!!!'],
    ],
    mail: 'E-mail us',
    fresh: 'NEW!',
    building: 'Under construction',
    best: 'Best viewed in 800×600',
    pause: 'Pause the picture',
    play: 'Play the picture',
  },
  year2008: {
    loading: 'Baking the page',
    skip: 'Skip intro',
    replay: 'Replay intro',
    see: 'See our bread',
  },
  year2013: {
    menu: 'Menu',
    carousel: 'Carousel',
    previous: 'Previous slide',
    next: 'Next slide',
    pause: 'Pause the carousel',
    play: 'Play the carousel',
    see: 'See our bread',
  },
  modern: {
    open: 'Open now',
    closed: 'Closed now',
    call: 'Call us',
  },
  notes: {
    '1998': [
      {
        spot: 'layout',
        title: 'A layout made of tables',
        text: 'That was how you put things side by side, and there was hardly another way. One width was enough, because monitors were alike too.',
      },
      {
        spot: 'counter',
        title: 'Visitor counter',
        text: 'Everything anyone knew about the traffic. The number went up and the owner was happy.',
      },
      { spot: 'guestbook', title: 'Guestbook', text: 'Customer reviews, before maps and stars came along.' },
    ],
    '2008': [
      {
        spot: 'gloss',
        title: 'Gloss and reflections',
        text: 'Buttons pretended to be glass, so you could see at once what was clickable.',
      },
      {
        spot: 'intro',
        title: 'An intro with a Skip button',
        text: 'Impressive the first time. The second time, visitors only looked for the button.',
      },
      {
        spot: 'frame',
        title: 'Everything in one frame',
        text: 'The page fitted the office monitor. Few people were thinking about phones yet.',
      },
    ],
    '2013': [
      {
        spot: 'carousel',
        title: 'The big carousel',
        text: 'Everyone wanted the top of the page, so everyone got it, one after another.',
      },
      {
        spot: 'icons',
        title: 'Icons in circles',
        text: 'The gloss was gone and clean colours stayed. The page became calmer.',
      },
      {
        spot: 'columns',
        title: 'Columns that fold',
        text: 'On a phone they stack one under another. Websites began to fit in a pocket.',
      },
    ],
    today: [
      {
        spot: 'status',
        title: 'The important things first',
        text: 'Whether it is open, what they have and for how much. Nobody has to search.',
      },
      {
        spot: 'call',
        title: 'Phone first',
        text: 'Big buttons under your thumb and a number that dials when you tap it.',
      },
      { spot: 'theme', title: 'Dark mode', text: 'The page follows the visitor’s settings. Switch the theme and see.' },
    ],
  },
  phoneNotes: {
    '1998': 'The phone shrinks the whole page to make it fit. You cannot read it without zooming in.',
    '2008': 'Still the version for a big monitor, only in miniature.',
    '2013': 'The first one that adapts to a phone. It just takes a lot of scrolling.',
    today: 'Hours, prices and the phone number are right under your thumb.',
  },
  quiz: {
    open: 'What year is your website from?',
    progress: 'Question',
    of: 'of',
    close: 'Close',
    again: 'Try again',
    contact: 'Let’s talk about your website',
    contactUrl: 'https://jyn.com.pl/en/#contact',
    questions: [
      {
        question: 'How does your website look on a phone?',
        answers: [
          'You have to pinch to zoom in',
          'All of it is there, only tiny',
          'It fits, but you scroll forever',
          'Comfortable, all under your thumb',
        ],
      },
      {
        question: 'What do people see first?',
        answers: [
          'A welcome and a visitor counter',
          'An animation or a video',
          'Big pictures that change by themselves',
          'What they came for',
        ],
      },
      {
        question: 'When did its prices last change?',
        answers: ['I do not remember', 'During the previous redesign', 'Last year', 'This month'],
      },
      {
        question: 'What can you do before it opens?',
        answers: ['Make coffee', 'Pour some water', 'Blink twice', 'Nothing'],
      },
      {
        question: 'How do customers contact you?',
        answers: [
          'They sign the guestbook',
          'They retype an e-mail from a picture',
          'They fill in a long form',
          'They tap the number and call',
        ],
      },
    ],
    results: {
      '1998': {
        title: 'Your website is from 1998',
        text: 'It remembers the sound of a modem and has every right to be proud. A refresh will make it a business card again, not a souvenir.',
      },
      '2008': {
        title: 'Your website is from 2008',
        text: 'It shines like a flip phone. Nice to look at, only hard to call from.',
      },
      '2013': {
        title: 'Your website is from 2013',
        text: 'A solid vintage. The carousel still turns, only hardly anyone gets on.',
      },
      today: {
        title: 'Your website is up to date',
        text: 'The time machine has nothing to do here. You can go back to baking bread.',
      },
    },
  },
}

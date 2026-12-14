/**
 * All the content of the site lives in this file.
 *
 * To add a new profession, copy one object in PROFESSIONS and change the text.
 * The service card, the tab in "Опит, образование и умения" and the option
 * in the contact form are created from it automatically.
 */

export type IconName = 'code' | 'build' | 'camera';

export interface Entry {
  title: string;
  /** Second line: company or school, and the period. */
  place: string;
  /** Optional links shown under the entry, e.g. certificates (path under /public or a URL). */
  links?: { label: string; url: string }[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Profession {
  /** Used in the share link: ?career=<id> */
  id: string;
  /** Tab label and contact form option. */
  label: string;
  icon: IconName;
  service: {
    title: string;
    text: string;
    items: string[];
  };
  work: Entry[];
  education: Entry[];
  skills: SkillGroup[];
}

export interface Photo {
  /** Path under /public */
  src: string;
  alt: string;
}

export const SITE = {
  name: 'Martin Petrov',
  eyebrow: 'Твоят go-to guy',
  headline: ['Един човек.', 'Много решения.'],
  intro:
    'Програмист, строителен инженер и фотограф. ' +
    'Кажи ми от какво имаш нужда и ще го направим бързо и както трябва.',
  avatar: 'avatar.svg',
  url: 'https://martpetrov.github.io/CV_M_Petrov/',
  shortUrl: 'martpetrov.github.io/CV_M_Petrov',
  qr: 'qr-site.svg',
  location: 'София, България',
  linkedin: 'https://linkedin.com/in/martin-petrov-02383a221',
  instagram: { url: 'https://www.instagram.com/mggraphys/', handle: '@mggraphys' },
  /** Web3Forms access key: messages arrive in Martin's inbox, the address stays hidden. */
  web3formsKey: 'c23ac27c-71a7-45ce-8f52-ab1b1ce06346',
};

export const PROFESSIONS: Profession[] = [
  {
    id: 'it',
    label: 'Програмиране',
    icon: 'code',
    service: {
      title: 'Програмиране',
      text: 'Уебсайтове и приложения, автоматизация и поддръжка на системи.',
      items: [
        'Сайт-визитка или онлайн магазин',
        'Java / Spring и Angular приложения',
        'Автоматизация на рутинни задачи',
      ],
    },
    work: [
      { title: 'Software Engineer', place: 'PaySafe · 02/2026 – сега' },
      { title: 'Software Development Engineer', place: 'Amadeus IT Group · 2022 – 2026' },
    ],
    education: [
      { title: 'Курсове в Udemy и Code with Mosh', place: '10/2024 – сега' },
      { title: 'Java Web Development', place: 'SoftUni · 2021 – 2024' },
    ],
    skills: [
      { title: 'Технологии', items: ['Java', 'Spring', 'Angular', 'TypeScript', 'MySQL'] },
      { title: 'DevOps и инструменти', items: ['Docker', 'Git', 'Jenkins'] },
    ],
  },
  {
    id: 'construction',
    label: 'Строителство',
    icon: 'build',
    service: {
      title: 'Строителство и геодезия',
      text: 'Инженерство, геодезически измервания и ремонтни работи.',
      items: [
        'Пътни и транспортни проекти, чертежи в AutoCAD / Civil 3D',
        'Геодезически измервания и трасиране с GNSS',
        'Строително-монтажни работи: боядисване, редене на ламинат',
      ],
    },
    work: [
      { title: 'Главен експерт', place: 'Агенция „Пътна инфраструктура“ · 2022' },
      { title: 'Пътен инженер', place: 'Автомагистрали ЕАД · 2019 – 2021' },
    ],
    education: [
      {
        title: 'Инженер „Транспортно строителство“ – специализация „Транспортни съоръжения“',
        place: 'Университет по архитектура, строителство и геодезия · 2012 – 2018',
      },
      {
        title: 'Геодезист (трета степен на професионална квалификация)',
        place:
          'Професионална гимназия по строителство, архитектура и геодезия „Любор Байер“, ' +
          'Стара Загора · 2007 – 2012',
      },
    ],
    skills: [
      { title: 'Проектиране', items: ['AutoCAD', 'Civil 3D'] },
      { title: 'Геодезия', items: ['Геодезически измервания', 'GNSS измервания и трасиране'] },
      { title: 'СМР', items: ['Боядисване', 'Редене на ламинат'] },
      { title: 'Офис', items: ['Excel', 'Word'] },
    ],
  },
  {
    id: 'photo',
    label: 'Фотография',
    icon: 'camera',
    service: {
      title: 'Фотография',
      text: 'Полупрофесионални фотосесии на достъпна цена.',
      items: [
        'Портретна или семейна фотосесия',
        'Събития, рождени дни, партита',
        'Архитектура, природа, снимки за обяви',
      ],
    },
    work: [
      {
        title: 'Фотограф (полупрофесионален)',
        place: 'MG graphy’s · портрети, събития, архитектура, природа',
      },
    ],
    education: [
      {
        title: 'LinkedIn Learning · 5 курса по фотография (около 11 часа)',
        place: 'Сертификати · 09 – 10/2026',
        links: [
          { label: 'Introduction to Photography', url: 'certificates/introduction-to-photography.pdf' },
          { label: 'The Traveling Photographer: The Basics', url: 'certificates/traveling-photographer.pdf' },
          { label: 'Exposure (part 1)', url: 'certificates/exposure-part-1.pdf' },
          { label: 'Exposure (part 2)', url: 'certificates/exposure-part-2.pdf' },
          { label: 'Lenses', url: 'certificates/lenses.pdf' },
        ],
      },
    ],
    skills: [
      {
        title: 'Фотография',
        items: ['Портрет', 'Събития', 'Архитектура', 'Природа', 'Обработка на снимки'],
      },
    ],
  },
];

export const PORTFOLIO = {
  brand: 'MG graphy’s',
  logo: 'photos/mggraphys-logo.webp',
  /** The first photo is shown wide. */
  photos: [
    { src: 'photos/church.webp', alt: 'Готическа църква с червени тухли' },
    { src: 'photos/elephants-mural.webp', alt: 'Стенопис със слонове и хипопотам' },
    { src: 'photos/clock-tower.webp', alt: 'Часовникова кула' },
    { src: 'photos/road-signs-mural.webp', alt: 'Стенопис с пътни знаци' },
    { src: 'photos/castle.webp', alt: 'Замък с часовникова кула' },
    { src: 'photos/wall-writing.webp', alt: 'Надпис на стена' },
    { src: 'photos/stone-detail.webp', alt: 'Детайл от камък' },
  ] as Photo[],
};

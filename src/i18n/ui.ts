export const languages = ['en', 'uk'] as const;
export type Lang = (typeof languages)[number];

export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'uk' : 'en');

const en = {
  siteName: 'Mykola Zarichniuk',
  languageName: 'English',
  skipLink: 'Skip to main content',
  primaryNav: 'Primary',
  toDarkTheme: 'Switch to dark theme',
  toLightTheme: 'Switch to light theme',
  experience: 'Experience',
  blog: 'Blog',
  present: 'present',
  concurrent: 'alongside my main job',
  stack: 'Stack',
  education: 'Education',
  fullExperience: 'Full technical experience',
  allPosts: 'All posts',
  backToBlog: 'Back to Blog',
  noPosts: 'No posts yet.',
  onlyInOtherLanguage: 'In Ukrainian',
  readInOtherLanguage: 'Read in Ukrainian',
  notFoundTitle: 'Page not found',
  notFoundText: 'There is no page at this address.',
  goHome: 'Go to the home page',
  copyright: 'Code: MIT License. Text and photos: all rights reserved.',
};

// Typed against the English strings, so a missing translation fails the type check.
const uk: typeof en = {
  siteName: 'Микола Зарічнюк',
  languageName: 'Українська',
  skipLink: 'Перейти до основного вмісту',
  primaryNav: 'Основна',
  toDarkTheme: 'Увімкнути темну тему',
  toLightTheme: 'Увімкнути світлу тему',
  experience: 'Досвід',
  blog: 'Блог',
  present: 'дотепер',
  concurrent: 'паралельно з основною роботою',
  stack: 'Стек',
  education: 'Освіта',
  fullExperience: 'Детальний технічний досвід',
  allPosts: 'Усі дописи',
  backToBlog: 'Назад до блогу',
  noPosts: 'Дописів поки немає.',
  onlyInOtherLanguage: 'Англійською',
  readInOtherLanguage: 'Читати англійською',
  notFoundTitle: 'Сторінку не знайдено',
  notFoundText: 'За цією адресою сторінки немає.',
  goHome: 'Перейти на головну сторінку',
  copyright: 'Код: ліцензія MIT. Тексти й фото: усі права захищено.',
};

export const ui: Record<Lang, typeof en> = { en, uk };

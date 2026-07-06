import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import translationTR from './locales/tr.json';
import translationEN from './locales/en.json';
import translationDE from './locales/de.json';
import translationRU from './locales/ru.json';

const resources = {
  tr: { translation: translationTR },
  en: { translation: translationEN },
  de: { translation: translationDE },
  ru: { translation: translationRU }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'tr', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;

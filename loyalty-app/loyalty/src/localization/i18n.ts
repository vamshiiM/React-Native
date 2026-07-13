import * as Localization from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    lng: Localization.locale.split('-')[0], // e.g. 'en' or 'fr'
    resources: {
      en: {
        translation: {
          welcome: 'Welcome',
          login: 'Login',
        },
      },
      fr: {
        translation: {
          welcome: 'Bienvenue',
          login: 'Connexion',
        },
      },
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;

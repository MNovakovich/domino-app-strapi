import type { StrapiApp } from '@strapi/strapi/admin';
import en from './extensions/translations/en.json';
//@ts-ignore
import Logo from './extensions/img/logo.png';
export default {
  config: {
    auth: {
      logo: Logo,
    },
    menu: {
      logo: Logo,
    },
    head: {
      favicon: 'public/logo.svg',
    },
    translations: {
      en
    },

    locales: [
      // 'ar',
      // 'fr',
      // 'cs',
      // 'de',
      // 'dk',
      // 'es',
      // 'he',
      // 'id',
      // 'it',
      // 'ja',
      // 'ko',
      // 'ms',
      // 'nl',
      // 'no',
      // 'pl',
      // 'pt-BR',
      // 'pt',
      // 'ru',
      // 'sk',
      // 'sv',
      // 'th',
      // 'tr',
      // 'uk',
      // 'vi',
      // 'zh-Hans',
      // 'zh',
    ],
  },

  bootstrap(app: StrapiApp) {
    console.log(app);
  },
};

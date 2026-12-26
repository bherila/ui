import type { Messages } from '../locale';

/** Every text of `AppSwitcher`. */
export interface AppSwitcherCopy {
  trigger: string;
  title: string;
  all: string;
  account: string;
}

export const appSwitcherMessages: Messages<AppSwitcherCopy> = {
  en: { trigger: 'Switch apps', title: 'Your applications', all: 'All applications', account: 'Account and security' },
  es: { trigger: 'Cambiar de aplicación', title: 'Tus aplicaciones', all: 'Todas las aplicaciones', account: 'Cuenta y seguridad' },
  fr: { trigger: 'Changer d’application', title: 'Vos applications', all: 'Toutes les applications', account: 'Compte et sécurité' },
  'zh-Hans': { trigger: '切换应用', title: '你的应用', all: '所有应用', account: '账户与安全' },
  'zh-Hant': { trigger: '切換應用程式', title: '你的應用程式', all: '所有應用程式', account: '帳戶與安全性' },
};

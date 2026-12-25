import type { Messages } from '../locale';

interface Guidance {
  title: string;
  body: string;
}

/** The buttons of `AuthBrowserHelp`. `messages` replaces the titles and bodies. */
export interface AuthBrowserHelpActionsCopy {
  openInTab: string;
  copyLink: string;
  linkCopied: string;
  copyBlocked: string;
  reload: string;
}

interface BrowserHelpMessages extends AuthBrowserHelpActionsCopy {
  automated: Guidance;
  framed: Guidance;
  inApp: (app: string | undefined) => Guidance;
  cookies: Guidance;
  storage: Guidance;
}

export const browserHelpMessages: Messages<BrowserHelpMessages> = {
  en: {
    automated: {
      title: 'This page was opened automatically',
      body: 'Email security scanners and link previews can open sign-in links before you do, which may use them up. If your link no longer works, request a new one and open it yourself.',
    },
    framed: {
      title: 'This page is shown inside another page',
      body: 'Signing in may not work in a preview or embedded view. Open this page in its own browser tab.',
    },
    inApp: (app) => ({
      title: app ? `You are using ${app}'s built-in browser` : 'You are using an in-app browser',
      body: 'Signing in may not work here, and you may not stay signed in. Open this page in your usual browser: use the app\'s menu and choose to open in the browser, or copy the link and paste it there.',
    }),
    cookies: {
      title: 'Cookies are blocked',
      body: 'Signing in needs cookies for this site. Allow cookies in your browser settings, then reload this page.',
    },
    storage: {
      title: 'This browser is blocking site storage',
      body: 'Some sign-in steps may not work in a private or restricted window. If you have trouble, try a regular browser window.',
    },
    openInTab: 'Open in a new tab',
    copyLink: 'Copy link',
    linkCopied: 'Link copied',
    copyBlocked: 'Copying was blocked. Copy the address from the address bar instead.',
    reload: 'Reload',
  },
  es: {
    automated: {
      title: 'Esta página se abrió automáticamente',
      body: 'Los filtros de seguridad del correo y las vistas previas de enlaces pueden abrir los enlaces de inicio de sesión antes que tú y dejarlos usados. Si tu enlace ya no funciona, pide uno nuevo y ábrelo tú.',
    },
    framed: {
      title: 'Esta página se muestra dentro de otra',
      body: 'Es posible que no puedas iniciar sesión en una vista previa o integrada. Abre esta página en su propia pestaña del navegador.',
    },
    inApp: (app) => ({
      title: app ? `Estás usando el navegador integrado de ${app}` : 'Estás usando el navegador integrado de una aplicación',
      body: 'Es posible que aquí no puedas iniciar sesión o que la sesión no se mantenga. Abre esta página en tu navegador habitual: usa el menú de la aplicación y elige abrirla en el navegador, o copia el enlace y pégalo allí.',
    }),
    cookies: {
      title: 'Las cookies están bloqueadas',
      body: 'Para iniciar sesión hacen falta las cookies de este sitio. Permite las cookies en los ajustes del navegador y vuelve a cargar esta página.',
    },
    storage: {
      title: 'Este navegador bloquea el almacenamiento del sitio',
      body: 'Es posible que algunos pasos del inicio de sesión no funcionen en una ventana privada o restringida. Si tienes problemas, prueba con una ventana normal.',
    },
    openInTab: 'Abrir en una pestaña nueva',
    copyLink: 'Copiar enlace',
    linkCopied: 'Enlace copiado',
    copyBlocked: 'No se pudo copiar. Copia la dirección desde la barra de direcciones.',
    reload: 'Volver a cargar',
  },
  fr: {
    automated: {
      title: 'Cette page a été ouverte automatiquement',
      body: 'Les outils de sécurité des e-mails et les aperçus de liens peuvent ouvrir les liens de connexion avant vous et les rendre inutilisables. Si votre lien ne fonctionne plus, demandez-en un nouveau et ouvrez-le vous-même.',
    },
    framed: {
      title: 'Cette page est affichée dans une autre page',
      body: 'La connexion peut ne pas fonctionner dans un aperçu ou un affichage intégré. Ouvrez cette page dans son propre onglet.',
    },
    inApp: (app) => ({
      title: app ? `Vous utilisez le navigateur intégré de ${app}` : 'Vous utilisez le navigateur intégré d’une application',
      body: 'La connexion peut ne pas fonctionner ici, ou ne pas être conservée. Ouvrez cette page dans votre navigateur habituel\u00a0: dans le menu de l’application, choisissez l’ouverture dans le navigateur, ou copiez le lien et collez-le dans celui-ci.',
    }),
    cookies: {
      title: 'Les cookies sont bloqués',
      body: 'La connexion nécessite les cookies de ce site. Autorisez les cookies dans les réglages de votre navigateur, puis rechargez cette page.',
    },
    storage: {
      title: 'Ce navigateur bloque le stockage du site',
      body: 'Certaines étapes de la connexion peuvent ne pas fonctionner dans une fenêtre privée ou restreinte. En cas de problème, essayez une fenêtre normale.',
    },
    openInTab: 'Ouvrir dans un nouvel onglet',
    copyLink: 'Copier le lien',
    linkCopied: 'Lien copié',
    copyBlocked: 'La copie a été bloquée. Copiez plutôt l’adresse depuis la barre d’adresse.',
    reload: 'Recharger',
  },
  'zh-Hans': {
    automated: {
      title: '此页面是自动打开的',
      body: '邮件安全扫描和链接预览可能会在你之前打开登录链接，使链接失效。如果你的链接已无法使用，请重新获取一个并亲自打开。',
    },
    framed: {
      title: '此页面显示在另一个页面中',
      body: '在预览或嵌入视图中可能无法登录。请在单独的浏览器标签页中打开此页面。',
    },
    inApp: (app) => ({
      title: app ? `你正在使用 ${app} 的内置浏览器` : '你正在使用应用内置浏览器',
      body: '在这里可能无法登录，也可能无法保持登录状态。请在你常用的浏览器中打开此页面：使用应用菜单选择在浏览器中打开，或复制链接并粘贴到浏览器中。',
    }),
    cookies: {
      title: 'Cookie 已被阻止',
      body: '登录需要此网站的 Cookie。请在浏览器设置中允许 Cookie，然后重新加载此页面。',
    },
    storage: {
      title: '此浏览器阻止了网站存储',
      body: '在无痕窗口或受限窗口中，部分登录步骤可能无法使用。如果遇到问题，请尝试使用普通浏览器窗口。',
    },
    openInTab: '在新标签页中打开',
    copyLink: '复制链接',
    linkCopied: '链接已复制',
    copyBlocked: '复制被阻止。请改为从地址栏复制地址。',
    reload: '重新加载',
  },
  'zh-Hant': {
    automated: {
      title: '此頁面是自動開啟的',
      body: '電子郵件安全掃描和連結預覽可能會在你之前開啟登入連結，使連結失效。如果你的連結已無法使用，請重新索取一個並親自開啟。',
    },
    framed: {
      title: '此頁面顯示在另一個頁面中',
      body: '在預覽或內嵌檢視中可能無法登入。請在單獨的瀏覽器分頁中開啟此頁面。',
    },
    inApp: (app) => ({
      title: app ? `你正在使用 ${app} 的內建瀏覽器` : '你正在使用應用程式內建瀏覽器',
      body: '在這裡可能無法登入，也可能無法保持登入狀態。請在你常用的瀏覽器中開啟此頁面：使用應用程式選單選擇在瀏覽器中開啟，或複製連結並貼到瀏覽器中。',
    }),
    cookies: {
      title: 'Cookie 已被封鎖',
      body: '登入需要此網站的 Cookie。請在瀏覽器設定中允許 Cookie，然後重新載入此頁面。',
    },
    storage: {
      title: '此瀏覽器封鎖了網站儲存空間',
      body: '在無痕視窗或受限視窗中，部分登入步驟可能無法使用。如果遇到問題，請改用一般瀏覽器視窗。',
    },
    openInTab: '在新分頁中開啟',
    copyLink: '複製連結',
    linkCopied: '已複製連結',
    copyBlocked: '複製遭到封鎖。請改從網址列複製網址。',
    reload: '重新載入',
  },
};

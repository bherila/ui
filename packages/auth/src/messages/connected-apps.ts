import type { Messages } from '../locale';

/** Every text of `ConnectedAppsSection`. Pass any of them in `copy` to replace it. */
export interface ConnectedAppsSectionCopy {
  /** The heading and the list's accessible name. */
  title: string;
  description: string;
  loading: string;
  empty: string;
  /** What is known about an app: it registered itself, you registered it, or the site provides it. */
  dynamic: string;
  userRegistered: string;
  firstParty: string;
  /** In front of the list of permissions. */
  permissions: string;
  noPermissions: string;
  /** In front of the addresses the app returns to, such as "claude.ai". */
  returnsTo: string;
  /** When the app was last given a token. The server does not record each use. */
  lastIssued: (when: string) => string;
  disconnect: string;
  disconnectLabel: (name: string) => string;
  /** Announced, and passed to `onSuccess`. */
  disconnected: (name: string) => string;
  tryAgain: string;
  /** Shown when the server refuses without saying why. */
  forbidden: string;
  notFound: string;
  failed: string;
}

export const connectedAppsMessages: Messages<ConnectedAppsSectionCopy> = {
  en: {
    title: 'Connected apps',
    description: 'Apps and agents that can use your account. Disconnecting one ends its access from its next request. You can connect it again later.',
    loading: 'Loading connected apps...',
    empty: 'No apps are connected.',
    dynamic: 'The app chose this name',
    userRegistered: 'Registered by a person here',
    firstParty: 'Provided by this site',
    permissions: 'Can use:',
    noPermissions: 'No permissions recorded',
    returnsTo: 'Returns to:',
    lastIssued: (when) => `Access last renewed ${when}`,
    disconnect: 'Disconnect',
    disconnectLabel: (name) => `Disconnect ${name}`,
    disconnected: (name) => `${name} disconnected.`,
    tryAgain: 'Try again',
    forbidden: 'You do not have permission to do that.',
    notFound: 'Connected apps are not available here.',
    failed: 'That action could not be completed.',
  },
  es: {
    title: 'Aplicaciones conectadas',
    description: 'Aplicaciones y agentes que pueden usar tu cuenta. Al desconectar uno, pierde el acceso desde su siguiente solicitud. Puedes volver a conectarlo más adelante.',
    loading: 'Cargando las aplicaciones conectadas…',
    empty: 'No hay aplicaciones conectadas.',
    dynamic: 'La aplicación eligió este nombre',
    userRegistered: 'Registrada por una persona aquí',
    firstParty: 'Proporcionada por este sitio',
    permissions: 'Puede usar:',
    noPermissions: 'Sin permisos registrados',
    returnsTo: 'Vuelve a:',
    lastIssued: (when) => `Última renovación del acceso: ${when}`,
    disconnect: 'Desconectar',
    disconnectLabel: (name) => `Desconectar ${name}`,
    disconnected: (name) => `Se desconectó ${name}.`,
    tryAgain: 'Reintentar',
    forbidden: 'No tienes permiso para hacer eso.',
    notFound: 'Las aplicaciones conectadas no están disponibles aquí.',
    failed: 'No se pudo completar la acción.',
  },
  fr: {
    title: 'Applications connectées',
    description: 'Applications et agents qui peuvent utiliser votre compte. Une application déconnectée perd son accès dès sa requête suivante. Vous pourrez la reconnecter plus tard.',
    loading: 'Chargement des applications connectées…',
    empty: 'Aucune application n’est connectée.',
    dynamic: 'L’application a choisi ce nom',
    userRegistered: 'Enregistrée ici par une personne',
    firstParty: 'Fournie par ce site',
    permissions: 'Peut utiliser\u00a0:',
    noPermissions: 'Aucune autorisation enregistrée',
    returnsTo: 'Renvoie vers\u00a0:',
    lastIssued: (when) => `Dernier renouvellement de l’accès\u00a0: ${when}`,
    disconnect: 'Déconnecter',
    disconnectLabel: (name) => `Déconnecter ${name}`,
    disconnected: (name) => `${name}\u00a0: application déconnectée.`,
    tryAgain: 'Réessayer',
    forbidden: 'Vous n’avez pas l’autorisation de faire cela.',
    notFound: 'Les applications connectées ne sont pas disponibles ici.',
    failed: 'Cette action n’a pas pu être effectuée.',
  },
  'zh-Hans': {
    title: '已连接的应用',
    description: '可以使用你账户的应用和代理。断开连接后，该应用从下一次请求起就无法再访问。你以后可以重新连接。',
    loading: '正在加载已连接的应用…',
    empty: '没有已连接的应用。',
    dynamic: '此名称由应用自行选择',
    userRegistered: '由用户在此注册',
    firstParty: '由本网站提供',
    permissions: '可使用：',
    noPermissions: '没有权限记录',
    returnsTo: '返回到：',
    lastIssued: (when) => `上次续订访问权限：${when}`,
    disconnect: '断开连接',
    disconnectLabel: (name) => `断开 ${name} 的连接`,
    disconnected: (name) => `已断开 ${name} 的连接。`,
    tryAgain: '重试',
    forbidden: '你没有执行此操作的权限。',
    notFound: '此处无法使用已连接的应用。',
    failed: '无法完成此操作。',
  },
  'zh-Hant': {
    title: '已連線的應用程式',
    description: '可以使用你帳戶的應用程式和代理程式。中斷連線後，該應用程式從下一次要求起就無法再存取。你之後可以重新連線。',
    loading: '正在載入已連線的應用程式…',
    empty: '沒有已連線的應用程式。',
    dynamic: '此名稱由應用程式自行選擇',
    userRegistered: '由使用者在此註冊',
    firstParty: '由本網站提供',
    permissions: '可使用：',
    noPermissions: '沒有權限記錄',
    returnsTo: '返回到：',
    lastIssued: (when) => `上次續訂存取權限：${when}`,
    disconnect: '中斷連線',
    disconnectLabel: (name) => `中斷 ${name} 的連線`,
    disconnected: (name) => `已中斷 ${name} 的連線。`,
    tryAgain: '再試一次',
    forbidden: '你沒有執行此操作的權限。',
    notFound: '此處無法使用已連線的應用程式。',
    failed: '無法完成此操作。',
  },
};

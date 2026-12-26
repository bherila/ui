import type { Messages } from '../locale';

/** Every text of `ApiCredentialsSection` outside the scope picker. Pass any of them in `copy` to replace it. */
export interface ApiCredentialsSectionCopy {
  title: string;
  description: string;
  creationUnavailable: string;
  /** The heading and the list's accessible name. */
  tokensTitle: string;
  tokenName: string;
  expiresAfter: string;
  createToken: string;
  mcpConnection: string;
  expires: (when: string) => string;
  revoke: string;
  revokeLabel: (name: string) => string;
  appsTitle: string;
  appName: string;
  redirectUris: string;
  clientType: string;
  confidentialOption: string;
  publicOption: string;
  registerApp: string;
  confidential: string;
  public: string;
  mayRequest: string;
  delete: string;
  deleteLabel: (name: string) => string;
  apiToken: string;
  clientId: string;
  clientSecret: string;
  /** A name in front of its value, such as "Client ID:". */
  valueLabel: (label: string) => string;
  tokenIssued: (name: string) => string;
  appIssued: (name: string) => string;
  done: string;
  copy: string;
  copied: string;
  /** The copy button's accessible name, before and after. */
  copyLabel: (label: string) => string;
  copiedLabel: (label: string) => string;
  /** Announced after a copy. */
  copiedStatus: (label: string) => string;
  copyUnavailable: string;
  /** Passed to `onSuccess`. */
  tokenCreated: string;
  tokenRevoked: string;
  appRegistered: string;
  appDeleted: string;
  /** Shown when the server refuses without saying why. */
  forbidden: string;
  notFound: string;
  failed: string;
}

export const apiCredentialsMessages: Messages<ApiCredentialsSectionCopy> = {
  en: {
    title: 'API access',
    description: 'Connect apps that use the API. Register an OAuth app for apps that sign you in, or create an API token for apps that ask for a key. Each carries only the permissions you choose, and never more than your own access.',
    creationUnavailable: 'Creating new credentials is unavailable right now. You can still revoke existing ones.',
    tokensTitle: 'API tokens',
    tokenName: 'Token name',
    expiresAfter: 'Expires after',
    createToken: 'Create API token',
    mcpConnection: 'MCP connection',
    expires: (when) => `expires ${when}`,
    revoke: 'Revoke',
    revokeLabel: (name) => `Revoke ${name}`,
    appsTitle: 'OAuth apps',
    appName: 'App name',
    redirectUris: 'Redirect URIs (one per line)',
    clientType: 'Client type',
    confidentialOption: 'Confidential: the app keeps a client secret on its server',
    publicOption: 'Public: no secret, PKCE only',
    registerApp: 'Register OAuth app',
    confidential: 'confidential',
    public: 'public',
    mayRequest: 'May request:',
    delete: 'Delete',
    deleteLabel: (name) => `Delete ${name}`,
    apiToken: 'API token',
    clientId: 'Client ID',
    clientSecret: 'Client secret',
    valueLabel: (label) => `${label}:`,
    tokenIssued: (name) => `API token “${name}” created. Copy it now: it will not be shown again.`,
    appIssued: (name) => `OAuth app “${name}” registered. Copy it now: it will not be shown again.`,
    done: 'Done',
    copy: 'Copy',
    copied: 'Copied',
    copyLabel: (label) => `Copy ${label}`,
    copiedLabel: (label) => `Copied ${label}`,
    copiedStatus: (label) => `${label} copied`,
    copyUnavailable: 'Copying is unavailable here; select the text and copy it manually.',
    tokenCreated: 'API token created.',
    tokenRevoked: 'API token revoked.',
    appRegistered: 'OAuth app registered.',
    appDeleted: 'OAuth app deleted and its tokens revoked.',
    forbidden: 'You do not have permission to do that.',
    notFound: 'That credential no longer exists, or creating credentials is unavailable right now.',
    failed: 'That action could not be completed.',
  },
  es: {
    title: 'Acceso a la API',
    description: 'Conecta aplicaciones que usan la API. Registra una aplicación OAuth si la aplicación inicia sesión por ti, o crea un token de API si pide una clave. Cada credencial tiene solo los permisos que elijas, y nunca más acceso que tú.',
    creationUnavailable: 'Ahora mismo no se pueden crear credenciales. Sí puedes revocar las que ya existen.',
    tokensTitle: 'Tokens de API',
    tokenName: 'Nombre del token',
    expiresAfter: 'Caduca después de',
    createToken: 'Crear token de API',
    mcpConnection: 'Conexión MCP',
    expires: (when) => `caduca: ${when}`,
    revoke: 'Revocar',
    revokeLabel: (name) => `Revocar ${name}`,
    appsTitle: 'Aplicaciones OAuth',
    appName: 'Nombre de la aplicación',
    redirectUris: 'URI de redirección (una por línea)',
    clientType: 'Tipo de cliente',
    confidentialOption: 'Confidencial: la aplicación guarda un secreto de cliente en su servidor',
    publicOption: 'Pública: sin secreto, solo PKCE',
    registerApp: 'Registrar aplicación OAuth',
    confidential: 'confidencial',
    public: 'pública',
    mayRequest: 'Puede solicitar:',
    delete: 'Eliminar',
    deleteLabel: (name) => `Eliminar ${name}`,
    apiToken: 'Token de API',
    clientId: 'ID de cliente',
    clientSecret: 'Secreto de cliente',
    valueLabel: (label) => `${label}:`,
    tokenIssued: (name) => `Se creó el token de API «${name}». Cópialo ahora: no se volverá a mostrar.`,
    appIssued: (name) => `Se registró la aplicación OAuth «${name}». Copia los datos ahora: no se volverán a mostrar.`,
    done: 'Listo',
    copy: 'Copiar',
    copied: 'Copiado',
    copyLabel: (label) => `Copiar: ${label}`,
    copiedLabel: (label) => `Copiado: ${label}`,
    copiedStatus: (label) => `Copiado: ${label}`,
    copyUnavailable: 'Aquí no se puede copiar automáticamente; selecciona el texto y cópialo tú.',
    tokenCreated: 'Token de API creado.',
    tokenRevoked: 'Token de API revocado.',
    appRegistered: 'Aplicación OAuth registrada.',
    appDeleted: 'Aplicación OAuth eliminada y sus tokens revocados.',
    forbidden: 'No tienes permiso para hacer eso.',
    notFound: 'Esa credencial ya no existe, o ahora mismo no se pueden crear credenciales.',
    failed: 'No se pudo completar la acción.',
  },
  fr: {
    title: 'Accès à l’API',
    description: 'Connectez des applications qui utilisent l’API. Enregistrez une application OAuth si l’application vous connecte elle-même, ou créez un jeton d’API si elle demande une clé. Chaque identifiant ne porte que les autorisations que vous choisissez, et jamais plus que votre propre accès.',
    creationUnavailable: 'La création d’identifiants est indisponible pour le moment. Vous pouvez toujours révoquer ceux qui existent.',
    tokensTitle: 'Jetons d’API',
    tokenName: 'Nom du jeton',
    expiresAfter: 'Expire au bout de',
    createToken: 'Créer un jeton d’API',
    mcpConnection: 'Connexion MCP',
    expires: (when) => `expire\u00a0: ${when}`,
    revoke: 'Révoquer',
    revokeLabel: (name) => `Révoquer ${name}`,
    appsTitle: 'Applications OAuth',
    appName: 'Nom de l’application',
    redirectUris: 'URI de redirection (une par ligne)',
    clientType: 'Type de client',
    confidentialOption: 'Confidentielle\u00a0: l’application garde un secret client sur son serveur',
    publicOption: 'Publique\u00a0: sans secret, PKCE uniquement',
    registerApp: 'Enregistrer une application OAuth',
    confidential: 'confidentielle',
    public: 'publique',
    mayRequest: 'Peut demander\u00a0:',
    delete: 'Supprimer',
    deleteLabel: (name) => `Supprimer ${name}`,
    apiToken: 'Jeton d’API',
    clientId: 'ID client',
    clientSecret: 'Secret client',
    valueLabel: (label) => `${label}\u00a0:`,
    tokenIssued: (name) => `Le jeton d’API «\u00a0${name}\u00a0» a été créé. Copiez-le maintenant\u00a0: il ne sera plus affiché.`,
    appIssued: (name) => `L’application OAuth «\u00a0${name}\u00a0» a été enregistrée. Copiez ces valeurs maintenant\u00a0: elles ne seront plus affichées.`,
    done: 'Terminé',
    copy: 'Copier',
    copied: 'Copié',
    copyLabel: (label) => `Copier\u00a0: ${label}`,
    copiedLabel: (label) => `Copié\u00a0: ${label}`,
    copiedStatus: (label) => `Copié\u00a0: ${label}`,
    copyUnavailable: 'La copie automatique n’est pas disponible ici\u00a0; sélectionnez le texte et copiez-le vous-même.',
    tokenCreated: 'Jeton d’API créé.',
    tokenRevoked: 'Jeton d’API révoqué.',
    appRegistered: 'Application OAuth enregistrée.',
    appDeleted: 'Application OAuth supprimée et ses jetons révoqués.',
    forbidden: 'Vous n’avez pas l’autorisation de faire cela.',
    notFound: 'Cet identifiant n’existe plus, ou la création d’identifiants est indisponible pour le moment.',
    failed: 'Cette action n’a pas pu être effectuée.',
  },
  'zh-Hans': {
    title: 'API 访问',
    description: '连接使用 API 的应用。如果应用会让你登录，请注册 OAuth 应用；如果应用需要密钥，请创建 API 令牌。每个凭据只拥有你选择的权限，绝不会超出你自己的访问权限。',
    creationUnavailable: '目前无法创建新凭据。你仍然可以撤销现有凭据。',
    tokensTitle: 'API 令牌',
    tokenName: '令牌名称',
    expiresAfter: '有效期',
    createToken: '创建 API 令牌',
    mcpConnection: 'MCP 连接',
    expires: (when) => `到期时间：${when}`,
    revoke: '撤销',
    revokeLabel: (name) => `撤销 ${name}`,
    appsTitle: 'OAuth 应用',
    appName: '应用名称',
    redirectUris: '重定向 URI（每行一个）',
    clientType: '客户端类型',
    confidentialOption: '机密：应用在其服务器上保存客户端密钥',
    publicOption: '公开：没有密钥，仅使用 PKCE',
    registerApp: '注册 OAuth 应用',
    confidential: '机密',
    public: '公开',
    mayRequest: '可请求：',
    delete: '删除',
    deleteLabel: (name) => `删除 ${name}`,
    apiToken: 'API 令牌',
    clientId: '客户端 ID',
    clientSecret: '客户端密钥',
    valueLabel: (label) => `${label}：`,
    tokenIssued: (name) => `API 令牌“${name}”已创建。请立即复制：之后不会再显示。`,
    appIssued: (name) => `OAuth 应用“${name}”已注册。请立即复制以下信息：之后不会再显示。`,
    done: '完成',
    copy: '复制',
    copied: '已复制',
    copyLabel: (label) => `复制 ${label}`,
    copiedLabel: (label) => `已复制 ${label}`,
    copiedStatus: (label) => `已复制 ${label}`,
    copyUnavailable: '此处无法自动复制；请选中文本并手动复制。',
    tokenCreated: 'API 令牌已创建。',
    tokenRevoked: 'API 令牌已撤销。',
    appRegistered: 'OAuth 应用已注册。',
    appDeleted: 'OAuth 应用已删除，其令牌已撤销。',
    forbidden: '你没有执行此操作的权限。',
    notFound: '该凭据已不存在，或目前无法创建凭据。',
    failed: '无法完成此操作。',
  },
  'zh-Hant': {
    title: 'API 存取',
    description: '連接使用 API 的應用程式。如果應用程式會讓你登入，請註冊 OAuth 應用程式；如果應用程式需要金鑰，請建立 API 權杖。每個憑證只擁有你選擇的權限，絕不會超出你自己的存取權限。',
    creationUnavailable: '目前無法建立新憑證。你仍然可以撤銷現有憑證。',
    tokensTitle: 'API 權杖',
    tokenName: '權杖名稱',
    expiresAfter: '有效期限',
    createToken: '建立 API 權杖',
    mcpConnection: 'MCP 連線',
    expires: (when) => `到期時間：${when}`,
    revoke: '撤銷',
    revokeLabel: (name) => `撤銷 ${name}`,
    appsTitle: 'OAuth 應用程式',
    appName: '應用程式名稱',
    redirectUris: '重新導向 URI（每行一個）',
    clientType: '用戶端類型',
    confidentialOption: '機密：應用程式在其伺服器上保存用戶端密碼',
    publicOption: '公開：沒有密碼，僅使用 PKCE',
    registerApp: '註冊 OAuth 應用程式',
    confidential: '機密',
    public: '公開',
    mayRequest: '可要求：',
    delete: '刪除',
    deleteLabel: (name) => `刪除 ${name}`,
    apiToken: 'API 權杖',
    clientId: '用戶端 ID',
    clientSecret: '用戶端密碼',
    valueLabel: (label) => `${label}：`,
    tokenIssued: (name) => `API 權杖「${name}」已建立。請立即複製：之後不會再顯示。`,
    appIssued: (name) => `OAuth 應用程式「${name}」已註冊。請立即複製以下資訊：之後不會再顯示。`,
    done: '完成',
    copy: '複製',
    copied: '已複製',
    copyLabel: (label) => `複製 ${label}`,
    copiedLabel: (label) => `已複製 ${label}`,
    copiedStatus: (label) => `已複製 ${label}`,
    copyUnavailable: '此處無法自動複製；請選取文字並手動複製。',
    tokenCreated: 'API 權杖已建立。',
    tokenRevoked: 'API 權杖已撤銷。',
    appRegistered: 'OAuth 應用程式已註冊。',
    appDeleted: 'OAuth 應用程式已刪除，其權杖已撤銷。',
    forbidden: '你沒有執行此操作的權限。',
    notFound: '該憑證已不存在，或目前無法建立憑證。',
    failed: '無法完成此操作。',
  },
};

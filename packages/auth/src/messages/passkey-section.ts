import type { Messages } from '../locale';

/** Every text of `PasskeySection`. Pass any of them in `copy` to replace it. */
export interface PasskeySectionCopy {
  /** The card's title and the list's accessible name. */
  title: string;
  description: string;
  unsupported: string;
  loading: string;
  empty: string;
  /** The accessible name of a passkey's delete button. */
  deleteLabel: (name: string) => string;
  nameLabel: string;
  add: string;
  adding: string;
  /** The `signInAgain` link and the notices above it, unless `signInAgain` has its own. */
  signInAgain: string;
  signInAgainToAdd: string;
  signInAgainToRemove: string;
  confirmTitle: string;
  confirmToAdd: string;
  confirmToRemove: (name: string) => string;
  currentPassword: string;
  confirmWithPassword: string;
  confirmWithPasskey: string;
  cancel: string;
  /** Passed to `onSuccess`. */
  added: string;
  removed: string;
  /** Passed to `onError`. */
  loadFailed: string;
  addFailed: string;
  deleteFailed: string;
  confirmAgain: string;
}

export const passkeySectionMessages: Messages<PasskeySectionCopy> = {
  en: {
    title: 'Passkeys',
    description: 'Manage passkeys for passwordless login.',
    unsupported: 'Your browser does not support passkeys.',
    loading: 'Loading passkeys...',
    empty: 'No passkeys registered yet.',
    deleteLabel: (name) => `Delete passkey “${name}”`,
    nameLabel: 'Passkey name',
    add: 'Add Passkey',
    adding: 'Registering...',
    signInAgain: 'Sign in again',
    signInAgainToAdd: 'Adding a passkey needs a recent sign-in. You will come straight back here.',
    signInAgainToRemove: 'Removing a passkey needs a recent sign-in. You will come straight back here.',
    confirmTitle: 'Confirm your identity',
    confirmToAdd: 'Confirm your identity to add a passkey. Use your password or an existing passkey.',
    confirmToRemove: (name) => `Confirm your identity to remove “${name}”. Use your password or an existing passkey.`,
    currentPassword: 'Current password',
    confirmWithPassword: 'Confirm password and continue',
    confirmWithPasskey: 'Use existing passkey',
    cancel: 'Cancel',
    added: 'Passkey registered successfully.',
    removed: 'Passkey removed.',
    loadFailed: 'Failed to load passkeys',
    addFailed: 'Passkey registration failed',
    deleteFailed: 'Failed to delete passkey',
    confirmAgain: 'Confirmation is still required. Try again or sign in again.',
  },
  es: {
    title: 'Llaves de acceso',
    description: 'Gestiona las llaves de acceso para iniciar sesión sin contraseña.',
    unsupported: 'Tu navegador no admite llaves de acceso.',
    loading: 'Cargando llaves de acceso…',
    empty: 'Aún no hay ninguna llave de acceso registrada.',
    deleteLabel: (name) => `Eliminar la llave de acceso «${name}»`,
    nameLabel: 'Nombre de la llave de acceso',
    add: 'Añadir llave de acceso',
    adding: 'Registrando…',
    signInAgain: 'Volver a iniciar sesión',
    signInAgainToAdd: 'Para añadir una llave de acceso tienes que haber iniciado sesión hace poco. Después volverás directamente aquí.',
    signInAgainToRemove: 'Para eliminar una llave de acceso tienes que haber iniciado sesión hace poco. Después volverás directamente aquí.',
    confirmTitle: 'Confirma tu identidad',
    confirmToAdd: 'Confirma tu identidad para añadir una llave de acceso. Usa tu contraseña o una llave de acceso que ya tengas.',
    confirmToRemove: (name) => `Confirma tu identidad para eliminar «${name}». Usa tu contraseña o una llave de acceso que ya tengas.`,
    currentPassword: 'Contraseña actual',
    confirmWithPassword: 'Confirmar contraseña y continuar',
    confirmWithPasskey: 'Usar una llave de acceso existente',
    cancel: 'Cancelar',
    added: 'Llave de acceso registrada.',
    removed: 'Llave de acceso eliminada.',
    loadFailed: 'No se pudieron cargar las llaves de acceso',
    addFailed: 'No se pudo registrar la llave de acceso',
    deleteFailed: 'No se pudo eliminar la llave de acceso',
    confirmAgain: 'Todavía hace falta la confirmación. Vuelve a intentarlo o inicia sesión de nuevo.',
  },
  fr: {
    title: 'Clés d’accès',
    description: 'Gérez vos clés d’accès pour vous connecter sans mot de passe.',
    unsupported: 'Votre navigateur ne prend pas en charge les clés d’accès.',
    loading: 'Chargement des clés d’accès…',
    empty: 'Aucune clé d’accès enregistrée pour l’instant.',
    deleteLabel: (name) => `Supprimer la clé d’accès «\u00a0${name}\u00a0»`,
    nameLabel: 'Nom de la clé d’accès',
    add: 'Ajouter une clé d’accès',
    adding: 'Enregistrement…',
    signInAgain: 'Se reconnecter',
    signInAgainToAdd: 'L’ajout d’une clé d’accès exige une connexion récente. Vous reviendrez directement ici.',
    signInAgainToRemove: 'La suppression d’une clé d’accès exige une connexion récente. Vous reviendrez directement ici.',
    confirmTitle: 'Confirmez votre identité',
    confirmToAdd: 'Confirmez votre identité pour ajouter une clé d’accès. Utilisez votre mot de passe ou une clé d’accès existante.',
    confirmToRemove: (name) => `Confirmez votre identité pour supprimer «\u00a0${name}\u00a0». Utilisez votre mot de passe ou une clé d’accès existante.`,
    currentPassword: 'Mot de passe actuel',
    confirmWithPassword: 'Confirmer le mot de passe et continuer',
    confirmWithPasskey: 'Utiliser une clé d’accès existante',
    cancel: 'Annuler',
    added: 'Clé d’accès enregistrée.',
    removed: 'Clé d’accès supprimée.',
    loadFailed: 'Impossible de charger les clés d’accès',
    addFailed: 'L’enregistrement de la clé d’accès a échoué',
    deleteFailed: 'Impossible de supprimer la clé d’accès',
    confirmAgain: 'La confirmation est toujours requise. Réessayez ou reconnectez-vous.',
  },
  'zh-Hans': {
    title: '通行密钥',
    description: '管理用于免密码登录的通行密钥。',
    unsupported: '你的浏览器不支持通行密钥。',
    loading: '正在加载通行密钥…',
    empty: '尚未注册通行密钥。',
    deleteLabel: (name) => `删除通行密钥“${name}”`,
    nameLabel: '通行密钥名称',
    add: '添加通行密钥',
    adding: '正在注册…',
    signInAgain: '重新登录',
    signInAgainToAdd: '添加通行密钥需要你最近登录过。登录后会直接返回此处。',
    signInAgainToRemove: '移除通行密钥需要你最近登录过。登录后会直接返回此处。',
    confirmTitle: '确认你的身份',
    confirmToAdd: '请确认你的身份以添加通行密钥。你可以使用密码或现有的通行密钥。',
    confirmToRemove: (name) => `请确认你的身份以移除“${name}”。你可以使用密码或现有的通行密钥。`,
    currentPassword: '当前密码',
    confirmWithPassword: '确认密码并继续',
    confirmWithPasskey: '使用现有的通行密钥',
    cancel: '取消',
    added: '通行密钥已注册。',
    removed: '通行密钥已移除。',
    loadFailed: '无法加载通行密钥',
    addFailed: '通行密钥注册失败',
    deleteFailed: '无法删除通行密钥',
    confirmAgain: '仍需确认身份。请重试或重新登录。',
  },
  'zh-Hant': {
    title: '密碼金鑰',
    description: '管理用於免密碼登入的密碼金鑰。',
    unsupported: '你的瀏覽器不支援密碼金鑰。',
    loading: '正在載入密碼金鑰…',
    empty: '尚未註冊密碼金鑰。',
    deleteLabel: (name) => `刪除密碼金鑰「${name}」`,
    nameLabel: '密碼金鑰名稱',
    add: '新增密碼金鑰',
    adding: '正在註冊…',
    signInAgain: '重新登入',
    signInAgainToAdd: '新增密碼金鑰需要你最近登入過。登入後會直接返回此處。',
    signInAgainToRemove: '移除密碼金鑰需要你最近登入過。登入後會直接返回此處。',
    confirmTitle: '確認你的身分',
    confirmToAdd: '請確認你的身分以新增密碼金鑰。你可以使用密碼或現有的密碼金鑰。',
    confirmToRemove: (name) => `請確認你的身分以移除「${name}」。你可以使用密碼或現有的密碼金鑰。`,
    currentPassword: '目前的密碼',
    confirmWithPassword: '確認密碼並繼續',
    confirmWithPasskey: '使用現有的密碼金鑰',
    cancel: '取消',
    added: '密碼金鑰已註冊。',
    removed: '密碼金鑰已移除。',
    loadFailed: '無法載入密碼金鑰',
    addFailed: '密碼金鑰註冊失敗',
    deleteFailed: '無法刪除密碼金鑰',
    confirmAgain: '仍需確認身分。請再試一次或重新登入。',
  },
};

/** The texts of `PasskeyLoginButton`. */
export interface PasskeyLoginButtonCopy {
  signIn: string;
  verifying: string;
  failed: string;
}

export const passkeyLoginMessages: Messages<PasskeyLoginButtonCopy> = {
  en: { signIn: 'Sign in with Passkey', verifying: 'Verifying...', failed: 'Passkey login failed' },
  es: { signIn: 'Iniciar sesión con llave de acceso', verifying: 'Verificando…', failed: 'No se pudo iniciar sesión con la llave de acceso' },
  fr: { signIn: 'Se connecter avec une clé d’accès', verifying: 'Vérification…', failed: 'La connexion par clé d’accès a échoué' },
  'zh-Hans': { signIn: '使用通行密钥登录', verifying: '正在验证…', failed: '通行密钥登录失败' },
  'zh-Hant': { signIn: '使用密碼金鑰登入', verifying: '正在驗證…', failed: '密碼金鑰登入失敗' },
};

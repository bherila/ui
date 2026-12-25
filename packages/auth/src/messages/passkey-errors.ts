import type { Messages } from '../locale';

/** Why a passkey could not be used or added, and the name a new one gets. */
interface PasskeyErrorMessages {
  signInOptionsFailed: string;
  signInFailed: string;
  noneSelected: string;
  /** The person closed the browser's prompt, or it timed out. */
  dismissed: string;
  alreadyRegistered: string;
  confirmFirst: string;
  passwordNotConfirmed: string;
  confirmOptionsFailed: string;
  confirmFailed: string;
  noneAvailable: string;
  registerOptionsFailed: string;
  createFailed: string;
  registerFailed: string;
  passkey: string;
  deviceName: (browser: string, system: string) => string;
  unknownBrowser: string;
  unknownSystem: string;
}

export const passkeyErrorMessages: Messages<PasskeyErrorMessages> = {
  en: {
    signInOptionsFailed: 'Failed to get authentication options',
    signInFailed: 'Authentication failed',
    noneSelected: 'No passkey selected',
    dismissed: 'The passkey request was closed or timed out. Please try again.',
    alreadyRegistered: 'This device already has a passkey for your account.',
    confirmFirst: 'Confirm your identity before adding a passkey.',
    passwordNotConfirmed: 'Password confirmation failed',
    confirmOptionsFailed: 'Failed to get confirmation options',
    confirmFailed: 'Passkey confirmation failed',
    noneAvailable: 'No existing passkey is available for this account.',
    registerOptionsFailed: 'Failed to get registration options',
    createFailed: 'Failed to create credential',
    registerFailed: 'Registration failed',
    passkey: 'Passkey',
    deviceName: (browser, system) => `Passkey (${browser} on ${system})`,
    unknownBrowser: 'Unknown Browser',
    unknownSystem: 'Unknown OS',
  },
  es: {
    signInOptionsFailed: 'No se pudieron obtener las opciones de inicio de sesión',
    signInFailed: 'No se pudo iniciar sesión',
    noneSelected: 'No se seleccionó ninguna llave de acceso',
    dismissed: 'La solicitud de la llave de acceso se cerró o caducó. Vuelve a intentarlo.',
    alreadyRegistered: 'Este dispositivo ya tiene una llave de acceso para tu cuenta.',
    confirmFirst: 'Confirma tu identidad antes de añadir una llave de acceso.',
    passwordNotConfirmed: 'No se pudo confirmar la contraseña',
    confirmOptionsFailed: 'No se pudieron obtener las opciones de confirmación',
    confirmFailed: 'No se pudo confirmar la llave de acceso',
    noneAvailable: 'Esta cuenta no tiene ninguna llave de acceso disponible.',
    registerOptionsFailed: 'No se pudieron obtener las opciones de registro',
    createFailed: 'No se pudo crear la llave de acceso',
    registerFailed: 'No se pudo registrar la llave de acceso',
    passkey: 'Llave de acceso',
    deviceName: (browser, system) => `Llave de acceso (${browser} en ${system})`,
    unknownBrowser: 'navegador desconocido',
    unknownSystem: 'sistema desconocido',
  },
  fr: {
    signInOptionsFailed: 'Impossible d’obtenir les options de connexion',
    signInFailed: 'La connexion a échoué',
    noneSelected: 'Aucune clé d’accès sélectionnée',
    dismissed: 'La demande de clé d’accès a été fermée ou a expiré. Veuillez réessayer.',
    alreadyRegistered: 'Cet appareil a déjà une clé d’accès pour votre compte.',
    confirmFirst: 'Confirmez votre identité avant d’ajouter une clé d’accès.',
    passwordNotConfirmed: 'La confirmation du mot de passe a échoué',
    confirmOptionsFailed: 'Impossible d’obtenir les options de confirmation',
    confirmFailed: 'La confirmation par clé d’accès a échoué',
    noneAvailable: 'Aucune clé d’accès n’est disponible pour ce compte.',
    registerOptionsFailed: 'Impossible d’obtenir les options d’enregistrement',
    createFailed: 'Impossible de créer la clé d’accès',
    registerFailed: 'L’enregistrement de la clé d’accès a échoué',
    passkey: 'Clé d’accès',
    deviceName: (browser, system) => `Clé d’accès (${browser} sur ${system})`,
    unknownBrowser: 'navigateur inconnu',
    unknownSystem: 'système inconnu',
  },
  'zh-Hans': {
    signInOptionsFailed: '无法获取登录选项',
    signInFailed: '登录失败',
    noneSelected: '未选择通行密钥',
    dismissed: '通行密钥请求已关闭或超时。请重试。',
    alreadyRegistered: '此设备已有你账户的通行密钥。',
    confirmFirst: '添加通行密钥前，请先确认你的身份。',
    passwordNotConfirmed: '密码确认失败',
    confirmOptionsFailed: '无法获取确认选项',
    confirmFailed: '通行密钥确认失败',
    noneAvailable: '此账户没有可用的通行密钥。',
    registerOptionsFailed: '无法获取注册选项',
    createFailed: '无法创建通行密钥',
    registerFailed: '通行密钥注册失败',
    passkey: '通行密钥',
    deviceName: (browser, system) => `通行密钥（${system} 上的 ${browser}）`,
    unknownBrowser: '未知浏览器',
    unknownSystem: '未知系统',
  },
  'zh-Hant': {
    signInOptionsFailed: '無法取得登入選項',
    signInFailed: '登入失敗',
    noneSelected: '未選取密碼金鑰',
    dismissed: '密碼金鑰要求已關閉或逾時。請再試一次。',
    alreadyRegistered: '此裝置已有你帳戶的密碼金鑰。',
    confirmFirst: '新增密碼金鑰前，請先確認你的身分。',
    passwordNotConfirmed: '密碼確認失敗',
    confirmOptionsFailed: '無法取得確認選項',
    confirmFailed: '密碼金鑰確認失敗',
    noneAvailable: '此帳戶沒有可用的密碼金鑰。',
    registerOptionsFailed: '無法取得註冊選項',
    createFailed: '無法建立密碼金鑰',
    registerFailed: '密碼金鑰註冊失敗',
    passkey: '密碼金鑰',
    deviceName: (browser, system) => `密碼金鑰（${system} 上的 ${browser}）`,
    unknownBrowser: '未知的瀏覽器',
    unknownSystem: '未知的系統',
  },
};

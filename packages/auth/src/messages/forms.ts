import type { Messages } from '../locale';

/** Every text of `LoginForm`. `rememberMeLabel` has its own prop. */
export interface LoginFormCopy {
  title: string;
  email: string;
  password: string;
  submit: string;
  submitting: string;
  /** Passed to `onError` when the server did not say why. */
  failed: string;
  passkeyFailed: string;
}

interface LoginMessages extends LoginFormCopy {
  rememberMe: string;
}

export const loginMessages: Messages<LoginMessages> = {
  en: { title: 'Sign In', email: 'Email', password: 'Password', rememberMe: 'Keep me signed in', submit: 'Sign In', submitting: 'Signing in...', failed: 'Login failed', passkeyFailed: 'Passkey login failed' },
  es: { title: 'Iniciar sesión', email: 'Correo electrónico', password: 'Contraseña', rememberMe: 'Mantener la sesión iniciada', submit: 'Iniciar sesión', submitting: 'Iniciando sesión…', failed: 'No se pudo iniciar sesión', passkeyFailed: 'No se pudo iniciar sesión con la llave de acceso' },
  fr: { title: 'Connexion', email: 'E-mail', password: 'Mot de passe', rememberMe: 'Garder ma session ouverte', submit: 'Se connecter', submitting: 'Connexion…', failed: 'La connexion a échoué', passkeyFailed: 'La connexion par clé d’accès a échoué' },
  'zh-Hans': { title: '登录', email: '电子邮件', password: '密码', rememberMe: '保持登录状态', submit: '登录', submitting: '正在登录…', failed: '登录失败', passkeyFailed: '通行密钥登录失败' },
  'zh-Hant': { title: '登入', email: '電子郵件', password: '密碼', rememberMe: '保持登入狀態', submit: '登入', submitting: '正在登入…', failed: '登入失敗', passkeyFailed: '密碼金鑰登入失敗' },
};

interface SignupMessages {
  title: string;
  submitting: string;
  failed: string;
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export const signupMessages: Messages<SignupMessages> = {
  en: { title: 'Create Account', submitting: 'Creating account...', failed: 'Signup failed', name: 'Name', email: 'Email', password: 'Password', confirmPassword: 'Confirm Password' },
  es: { title: 'Crear cuenta', submitting: 'Creando la cuenta…', failed: 'No se pudo crear la cuenta', name: 'Nombre', email: 'Correo electrónico', password: 'Contraseña', confirmPassword: 'Confirmar contraseña' },
  fr: { title: 'Créer un compte', submitting: 'Création du compte…', failed: 'La création du compte a échoué', name: 'Nom', email: 'E-mail', password: 'Mot de passe', confirmPassword: 'Confirmer le mot de passe' },
  'zh-Hans': { title: '创建账户', submitting: '正在创建账户…', failed: '创建账户失败', name: '姓名', email: '电子邮件', password: '密码', confirmPassword: '确认密码' },
  'zh-Hant': { title: '建立帳戶', submitting: '正在建立帳戶…', failed: '建立帳戶失敗', name: '姓名', email: '電子郵件', password: '密碼', confirmPassword: '確認密碼' },
};

/** Every text of `PasswordResetRequestForm`. */
export interface PasswordResetRequestFormCopy {
  email: string;
  submit: string;
  submitting: string;
  failed: string;
}

export const passwordResetRequestMessages: Messages<PasswordResetRequestFormCopy> = {
  en: { email: 'Email', submit: 'Send Reset Link', submitting: 'Sending...', failed: 'Password reset request failed' },
  es: { email: 'Correo electrónico', submit: 'Enviar enlace de restablecimiento', submitting: 'Enviando…', failed: 'No se pudo solicitar el restablecimiento de la contraseña' },
  fr: { email: 'E-mail', submit: 'Envoyer le lien de réinitialisation', submitting: 'Envoi…', failed: 'La demande de réinitialisation du mot de passe a échoué' },
  'zh-Hans': { email: '电子邮件', submit: '发送重置链接', submitting: '正在发送…', failed: '请求重置密码失败' },
  'zh-Hant': { email: '電子郵件', submit: '傳送重設連結', submitting: '正在傳送…', failed: '要求重設密碼失敗' },
};

/** The texts of `ResetPasswordForm` that have no prop of their own. */
export interface ResetPasswordFormCopy {
  email: string;
  submit: string;
  submitting: string;
  failed: string;
  mismatch: string;
  tooShort: (minimum: number) => string;
}

interface ResetPasswordMessages extends ResetPasswordFormCopy {
  password: string;
  confirmPassword: string;
}

export const resetPasswordMessages: Messages<ResetPasswordMessages> = {
  en: {
    email: 'Email', password: 'Password', confirmPassword: 'Confirm Password', submit: 'Reset Password', submitting: 'Resetting...', failed: 'Password reset failed',
    mismatch: 'Passwords do not match.',
    tooShort: (minimum) => `Password must be at least ${minimum} characters long.`,
  },
  es: {
    email: 'Correo electrónico', password: 'Contraseña', confirmPassword: 'Confirmar contraseña', submit: 'Restablecer contraseña', submitting: 'Restableciendo…', failed: 'No se pudo restablecer la contraseña',
    mismatch: 'Las contraseñas no coinciden.',
    tooShort: (minimum) => `La contraseña debe tener al menos ${minimum} ${minimum === 1 ? 'carácter' : 'caracteres'}.`,
  },
  fr: {
    email: 'E-mail', password: 'Mot de passe', confirmPassword: 'Confirmer le mot de passe', submit: 'Réinitialiser le mot de passe', submitting: 'Réinitialisation…', failed: 'La réinitialisation du mot de passe a échoué',
    mismatch: 'Les mots de passe ne correspondent pas.',
    tooShort: (minimum) => `Le mot de passe doit contenir au moins ${minimum} ${minimum < 2 ? 'caractère' : 'caractères'}.`,
  },
  'zh-Hans': {
    email: '电子邮件', password: '密码', confirmPassword: '确认密码', submit: '重置密码', submitting: '正在重置…', failed: '重置密码失败',
    mismatch: '两次输入的密码不一致。',
    tooShort: (minimum) => `密码至少需要 ${minimum} 个字符。`,
  },
  'zh-Hant': {
    email: '電子郵件', password: '密碼', confirmPassword: '確認密碼', submit: '重設密碼', submitting: '正在重設…', failed: '重設密碼失敗',
    mismatch: '兩次輸入的密碼不一致。',
    tooShort: (minimum) => `密碼至少需要 ${minimum} 個字元。`,
  },
};

/** Every text of `ChangePasswordForm`. */
export interface ChangePasswordFormCopy {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
  submit: string;
  submitting: string;
  failed: string;
  mismatch: string;
}

export const changePasswordMessages: Messages<ChangePasswordFormCopy> = {
  en: { currentPassword: 'Current Password', newPassword: 'New Password', confirmPassword: 'Confirm New Password', submit: 'Change Password', submitting: 'Changing...', failed: 'Password change failed', mismatch: 'New passwords do not match.' },
  es: { currentPassword: 'Contraseña actual', newPassword: 'Nueva contraseña', confirmPassword: 'Confirmar nueva contraseña', submit: 'Cambiar contraseña', submitting: 'Cambiando…', failed: 'No se pudo cambiar la contraseña', mismatch: 'Las contraseñas nuevas no coinciden.' },
  fr: { currentPassword: 'Mot de passe actuel', newPassword: 'Nouveau mot de passe', confirmPassword: 'Confirmer le nouveau mot de passe', submit: 'Modifier le mot de passe', submitting: 'Modification…', failed: 'La modification du mot de passe a échoué', mismatch: 'Les nouveaux mots de passe ne correspondent pas.' },
  'zh-Hans': { currentPassword: '当前密码', newPassword: '新密码', confirmPassword: '确认新密码', submit: '更改密码', submitting: '正在更改…', failed: '更改密码失败', mismatch: '两次输入的新密码不一致。' },
  'zh-Hant': { currentPassword: '目前的密碼', newPassword: '新密碼', confirmPassword: '確認新密碼', submit: '變更密碼', submitting: '正在變更…', failed: '變更密碼失敗', mismatch: '兩次輸入的新密碼不一致。' },
};

interface EmailCodeMessages {
  title: string;
  description: (digits: number) => string;
  code: string;
  submit: string;
  submitting: string;
  resend: string;
  resending: string;
  resent: string;
  failed: string;
  resendFailed: string;
  /** `TwoFactorForm` only. */
  signInTitle: string;
  notMe: string;
  reported: string;
  reportFailed: string;
  testCode: string;
}

export const emailCodeMessages: Messages<EmailCodeMessages> = {
  en: {
    title: 'Enter your verification code',
    description: (digits) => `Enter the ${digits}-digit code sent to your email address.`,
    code: 'Verification Code',
    submit: 'Verify Code',
    submitting: 'Verifying...',
    resend: 'Send a new code',
    resending: 'Sending...',
    resent: 'A new verification code has been sent.',
    failed: 'Verification failed',
    resendFailed: 'Could not resend verification code',
    signInTitle: 'Verify Your Login',
    notMe: 'This was not me',
    reported: 'This login attempt has been reported.',
    reportFailed: 'Could not report the login attempt',
    testCode: 'Dev mode: use 999999 to bypass 2FA.',
  },
  es: {
    title: 'Introduce tu código de verificación',
    description: (digits) => `Introduce el código de ${digits} dígitos que enviamos a tu correo electrónico.`,
    code: 'Código de verificación',
    submit: 'Verificar código',
    submitting: 'Verificando…',
    resend: 'Enviar un código nuevo',
    resending: 'Enviando…',
    resent: 'Se ha enviado un nuevo código de verificación.',
    failed: 'No se pudo verificar el código',
    resendFailed: 'No se pudo reenviar el código de verificación',
    signInTitle: 'Verifica tu inicio de sesión',
    notMe: 'No he sido yo',
    reported: 'Se ha notificado este intento de inicio de sesión.',
    reportFailed: 'No se pudo notificar el intento de inicio de sesión',
    testCode: 'Modo de desarrollo: usa 999999 para omitir la verificación en dos pasos.',
  },
  fr: {
    title: 'Saisissez votre code de vérification',
    description: (digits) => `Saisissez le code à ${digits} chiffres envoyé à votre adresse e-mail.`,
    code: 'Code de vérification',
    submit: 'Vérifier le code',
    submitting: 'Vérification…',
    resend: 'Envoyer un nouveau code',
    resending: 'Envoi…',
    resent: 'Un nouveau code de vérification a été envoyé.',
    failed: 'La vérification a échoué',
    resendFailed: 'Impossible de renvoyer le code de vérification',
    signInTitle: 'Vérifiez votre connexion',
    notMe: 'Ce n’était pas moi',
    reported: 'Cette tentative de connexion a été signalée.',
    reportFailed: 'Impossible de signaler la tentative de connexion',
    testCode: 'Mode développement\u00a0: utilisez 999999 pour passer la vérification en deux étapes.',
  },
  'zh-Hans': {
    title: '输入验证码',
    description: (digits) => `请输入发送到你电子邮箱的 ${digits} 位验证码。`,
    code: '验证码',
    submit: '验证',
    submitting: '正在验证…',
    resend: '发送新验证码',
    resending: '正在发送…',
    resent: '新验证码已发送。',
    failed: '验证失败',
    resendFailed: '无法重新发送验证码',
    signInTitle: '验证你的登录',
    notMe: '不是我本人操作',
    reported: '已报告此次登录尝试。',
    reportFailed: '无法报告此次登录尝试',
    testCode: '开发模式：使用 999999 跳过两步验证。',
  },
  'zh-Hant': {
    title: '輸入驗證碼',
    description: (digits) => `請輸入傳送到你電子信箱的 ${digits} 位數驗證碼。`,
    code: '驗證碼',
    submit: '驗證',
    submitting: '正在驗證…',
    resend: '傳送新驗證碼',
    resending: '正在傳送…',
    resent: '新驗證碼已傳送。',
    failed: '驗證失敗',
    resendFailed: '無法重新傳送驗證碼',
    signInTitle: '驗證你的登入',
    notMe: '不是我本人操作',
    reported: '已回報此次登入嘗試。',
    reportFailed: '無法回報此次登入嘗試',
    testCode: '開發模式：使用 999999 略過兩步驟驗證。',
  },
};

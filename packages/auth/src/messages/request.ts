import type { Messages } from '../locale';

/** What went wrong with a request, when the server did not say it itself. */
interface RequestMessages {
  /** `wait` is a duration in the same language, such as "2 minutes". */
  rateLimited: (wait: string | null) => string;
  unexpectedResponse: string;
  failed: string;
  unreachable: string;
  sessionExpired: string;
}

export const requestMessages: Messages<RequestMessages> = {
  en: {
    rateLimited: (wait) => (wait === null ? 'Too many attempts. Please wait a moment and try again.' : `Too many attempts. Please try again in ${wait}.`),
    unexpectedResponse: 'The server returned an unexpected response. Please try again.',
    failed: 'Request failed',
    unreachable: 'The server could not be reached. Check the connection and try again.',
    sessionExpired: 'Your session has expired. Reload the page and sign in again.',
  },
  es: {
    rateLimited: (wait) => (wait === null ? 'Demasiados intentos. Espera un momento y vuelve a intentarlo.' : `Demasiados intentos. Vuelve a intentarlo dentro de ${wait}.`),
    unexpectedResponse: 'El servidor devolvió una respuesta inesperada. Vuelve a intentarlo.',
    failed: 'No se pudo completar la solicitud',
    unreachable: 'No se pudo conectar con el servidor. Comprueba la conexión y vuelve a intentarlo.',
    sessionExpired: 'Tu sesión ha caducado. Vuelve a cargar la página e inicia sesión de nuevo.',
  },
  fr: {
    rateLimited: (wait) => (wait === null ? 'Trop de tentatives. Patientez un instant, puis réessayez.' : `Trop de tentatives. Réessayez dans ${wait}.`),
    unexpectedResponse: 'Le serveur a renvoyé une réponse inattendue. Veuillez réessayer.',
    failed: 'La requête a échoué',
    unreachable: 'Impossible de joindre le serveur. Vérifiez la connexion, puis réessayez.',
    sessionExpired: 'Votre session a expiré. Rechargez la page, puis reconnectez-vous.',
  },
  'zh-Hans': {
    rateLimited: (wait) => (wait === null ? '尝试次数过多。请稍候再试。' : `尝试次数过多。请在${wait}后重试。`),
    unexpectedResponse: '服务器返回了意外的响应。请重试。',
    failed: '请求失败',
    unreachable: '无法连接到服务器。请检查网络连接后重试。',
    sessionExpired: '你的会话已过期。请重新加载页面并再次登录。',
  },
  'zh-Hant': {
    rateLimited: (wait) => (wait === null ? '嘗試次數過多。請稍候再試。' : `嘗試次數過多。請在 ${wait}後再試一次。`),
    unexpectedResponse: '伺服器傳回了非預期的回應。請再試一次。',
    failed: '要求失敗',
    unreachable: '無法連線到伺服器。請檢查網路連線，然後再試一次。',
    sessionExpired: '你的工作階段已過期。請重新載入頁面並再次登入。',
  },
};

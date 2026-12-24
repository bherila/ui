import { KeyRound } from 'lucide-react';
import * as React from 'react';

import { resolveAuthButtonComponent } from './components';
import { useMessages } from './locale';
import { passkeyLoginMessages, type PasskeyLoginButtonCopy } from './messages/passkey-section';
import { PasskeyAuthenticationContext, usePasskeyAuthentication } from './passkey-authentication';
import type { AuthButtonComponentInput, AuthEndpointConfig, AuthJsonResponse } from './types';
import { isAbortError } from './webauthn-utils';

interface PasskeyLoginButtonProps {
  endpoints?: AuthEndpointConfig;
  components: AuthButtonComponentInput;
  className?: string;
  disabled?: boolean;
  remember?: boolean | (() => boolean);
  onSuccess?: (redirectUrl: string, result: AuthJsonResponse) => void;
  onError?: (message: string) => void;
  /** Replaces any of the texts, which otherwise follow the page's language. */
  copy?: Partial<PasskeyLoginButtonCopy>;
}

export function PasskeyLoginButton({ endpoints = {}, components, className, disabled = false, remember, onSuccess, onError, copy }: PasskeyLoginButtonProps) {
  const { locale, text } = useMessages(passkeyLoginMessages, copy);
  const { Button } = resolveAuthButtonComponent(components);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const localAuthentication = usePasskeyAuthentication();
  const authentication = React.useContext(PasskeyAuthenticationContext) ?? localAuthentication;
  const inFlight = React.useRef(false);
  const mounted = React.useRef(true);
  const callbacks = React.useRef({ onSuccess, onError, remember });
  React.useLayoutEffect(() => {
    callbacks.current = { onSuccess, onError, remember };
  });
  React.useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (inFlight.current) void authentication.cancel();
    };
  }, [authentication]);

  async function handlePasskeyLogin() {
    if (disabled || inFlight.current) return;
    inFlight.current = true;
    setError(null);
    setLoading(true);

    try {
      const { redirectUrl, result } = await authentication.authenticate({
        endpoints,
        locale,
        remember: () => {
          const choice = callbacks.current.remember;
          return typeof choice === 'function' ? choice() : choice ?? false;
        },
      });
      if (!mounted.current) return;
      if (callbacks.current.onSuccess) {
        callbacks.current.onSuccess(redirectUrl, result);
      } else {
        window.location.href = redirectUrl;
      }
    } catch (caughtError: unknown) {
      if (!mounted.current || isAbortError(caughtError)) {
        return;
      }

      const message = caughtError instanceof Error ? caughtError.message : text.failed;
      if (callbacks.current.onError) callbacks.current.onError(message);
      else setError(message);
    } finally {
      inFlight.current = false;
      if (mounted.current) setLoading(false);
    }
  }

  if (typeof window === 'undefined' || !window.PublicKeyCredential) {
    return null;
  }

  return (
    <div className={className}>
      {error ? <p role="alert" className="mb-2 text-sm text-destructive">{error}</p> : null}
      <Button type="button" variant="outline" className="w-full" disabled={disabled || loading} onClick={handlePasskeyLogin}>
        <KeyRound aria-hidden="true" />
        {loading ? text.verifying : text.signIn}
      </Button>
    </div>
  );
}

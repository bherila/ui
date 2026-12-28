import * as React from 'react';

import type { ApiCredentialRequest, ApiCredentialScope } from './api-credentials-section';
import { resolveAuthComponents } from './components';
import { credentialRequest } from './credential-request';
import { dateLocale, messagesFor, useMessages } from './locale';
import { connectedAppsMessages, type ConnectedAppsSectionCopy } from './messages/connected-apps';
import { requestMessages } from './messages/request';
import type { AuthComponentInput } from './types';
import { useListFocus } from './use-list-focus';

/** One row of `GET /account/api-credentials/connections`: an OAuth client holding a live grant. */
export interface ConnectedApp {
  id: string;
  /** Chosen by whoever registered the client, so it proves nothing about who runs it. */
  name: string;
  kind: 'dynamic' | 'user_registered' | 'first_party' | (string & {});
  scopes: string[];
  redirect_uris: string[];
  created_at: string | null;
  /** When a token was last issued. The server does not record each use. */
  last_issued_at: string | null;
  /** The finished URL to `DELETE`; this component assembles none. */
  revoke_href: string;
}

export interface ConnectedAppsSectionProps {
  /** The connections URL (GET). Defaults to auth-laravel's `/account/api-credentials/connections`. */
  url?: string;
  components: AuthComponentInput;
  /** Descriptions for the scopes an app holds, such as the `scopes` of the credential index. A scope without one shows its id. */
  scopes?: readonly ApiCredentialScope[];
  csrfToken?: string;
  /** Replaces the built-in `fetch` for every request; `csrfToken` is then the app's to send. */
  request?: ApiCredentialRequest;
  onSuccess?: (message: string) => void;
  onError?: (field: string, message: string) => void;
  /** Replaces any of the texts. They otherwise follow the page's language. */
  copy?: Partial<ConnectedAppsSectionCopy>;
}

const strings = (value: unknown): string[] => (Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === 'string') : []);
const nullableString = (value: unknown): string | null => (typeof value === 'string' ? value : null);

/**
 * Reads the connections response into rows that are safe to render, or `null` if it is not a list.
 * A row without an id, a name or a disconnect URL is refused with the whole list: leaving it out
 * would hide an app that still has access.
 */
export function connectedAppsFrom(value: unknown): ConnectedApp[] | null {
  if (!Array.isArray(value)) return null;
  const apps: ConnectedApp[] = [];
  for (const row of value as unknown[]) {
    if (typeof row !== 'object' || row === null) return null;
    const { id, name, kind, scopes, redirect_uris, created_at, last_issued_at, revoke_href } = row as Record<string, unknown>;
    if (typeof id !== 'string' || typeof name !== 'string' || typeof revoke_href !== 'string') return null;
    apps.push({
      id,
      name,
      kind: typeof kind === 'string' ? kind : '',
      scopes: strings(scopes),
      redirect_uris: strings(redirect_uris),
      created_at: nullableString(created_at),
      last_issued_at: nullableString(last_issued_at),
      revoke_href,
    });
  }
  return apps;
}

/** Where an app returns to, once each: the host of a web address, or the scheme of a desktop app's own. */
function destinations(uris: string[]): string[] {
  return [...new Set(uris.map((uri) => {
    try {
      const { host, protocol } = new URL(uri);
      return protocol === 'https:' || protocol === 'http:' ? host : `${protocol}//${host}`;
    } catch {
      return uri;
    }
  }))];
}

/**
 * The OAuth apps and agents that can use the signed-in person's account now, the ones that
 * registered themselves included, each with a button that ends its access. Personal API tokens and
 * the apps a person registered are in `ApiCredentialsSection`.
 */
export function ConnectedAppsSection({
  url = '/account/api-credentials/connections',
  components,
  scopes = [],
  csrfToken,
  request,
  onSuccess,
  onError,
  copy,
}: ConnectedAppsSectionProps) {
  const { locale, text } = useMessages(connectedAppsMessages, copy);
  const { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } = resolveAuthComponents(components);
  const [apps, setApps] = React.useState<ConnectedApp[] | null>(null);
  const [loadError, setLoadError] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [announcement, setAnnouncement] = React.useState('');
  const [pending, setPending] = React.useState<string[]>([]);
  const [list, keepFocus] = useListFocus(apps ?? []);

  // Read through a ref, so that an inline function from the parent never loads the list again.
  const context = React.useRef({ url, csrfToken, request, onError, onSuccess, words: { text, locale } });
  context.current = { url, csrfToken, request, onError, onSuccess, words: { text, locale } };
  // Only the newest request may update the view: a slow answer must not bring back another
  // account's apps, or one that was just disconnected.
  const generation = React.useRef(0);

  const load = React.useCallback(async () => {
    generation.current += 1;
    const mine = generation.current;
    const { url: from, csrfToken: token, request: send, words } = context.current;
    const result = await credentialRequest<unknown>('GET', from, undefined, words, token, send);
    if (mine !== generation.current) return;
    const rows = result.ok ? connectedAppsFrom(result.data) : null;
    if (rows !== null) {
      setApps(rows);
      setLoadError(null);
      return;
    }
    const message = result.ok ? messagesFor(requestMessages, words.locale).unexpectedResponse : result.message;
    setLoadError(message);
    context.current.onError?.('connected-apps', message);
  }, []);

  React.useEffect(() => {
    setApps(null);
    setLoadError(null);
    setError(null);
    setAnnouncement('');
    setPending([]);
    void load();
    return () => {
      generation.current += 1;
    };
  }, [url, load]);

  async function disconnect(app: ConnectedApp) {
    if (pending.includes(app.id)) return;
    const from = url;
    setPending((current) => [...current, app.id]);
    setAnnouncement('');
    const result = await credentialRequest('DELETE', app.revoke_href, undefined, { text, locale }, csrfToken, request);
    if (context.current.url !== from) return;
    setPending((current) => current.filter((id) => id !== app.id));
    if (!result.ok) {
      // Shown here as well: onError is optional, and a silent failure leaves an app connected
      // that the person believes is gone.
      setError(result.message);
      context.current.onError?.('connected-apps', result.message);
      return;
    }
    setError(null);
    keepFocus();
    // Gone at once, even if the refresh that follows fails: it must not look still connected.
    setApps((current) => current?.filter(({ id }) => id !== app.id) ?? null);
    setAnnouncement(text.disconnected(app.name));
    context.current.onSuccess?.(text.disconnected(app.name));
    await load();
  }

  const kinds: Partial<Record<string, string>> = { dynamic: text.dynamic, user_registered: text.userRegistered, first_party: text.firstParty };
  const descriptions = new Map(scopes.map((scope) => [scope.id, scope.description]));
  const when = (iso: string) => {
    const date = new Date(iso);
    return Number.isNaN(date.getTime()) ? iso : date.toLocaleString(dateLocale(locale));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{text.title}</CardTitle>
        <CardDescription>{text.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div style={{ display: 'grid', gap: '0.75rem', minWidth: 0, overflowWrap: 'anywhere' }}>
          {loadError !== null && (
            <div>
              <p role="alert">{loadError}</p>
              <Button type="button" variant="outline" onClick={() => void load()}>{text.tryAgain}</Button>
            </div>
          )}
          {error !== null && <p role="alert">{error}</p>}
          {/* Always present, so that screen readers announce what is put in it. */}
          <p role="status" style={{ margin: 0 }}>{apps === null && loadError === null ? text.loading : announcement}</p>
          {apps !== null && (
            <>
              {apps.length === 0 && <p>{text.empty}</p>}
              <ul ref={list} tabIndex={-1} role="list" aria-label={text.title} style={{ display: 'grid', gap: '1rem', listStyle: 'none', padding: 0, margin: 0, minWidth: 0 }}>
                {apps.map((app) => (
                  <li key={app.id} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1rem', alignItems: 'flex-start', justifyContent: 'space-between', minWidth: 0 }}>
                    <div style={{ flex: '1 1 16rem', minWidth: 0 }}>
                      <strong>{app.name}</strong>
                      {kinds[app.kind] !== undefined && <> · {kinds[app.kind]}</>}
                      {app.redirect_uris.length > 0 && (
                        <div>
                          {text.returnsTo} {destinations(app.redirect_uris).join(', ')}
                        </div>
                      )}
                      {app.last_issued_at !== null && <div>{text.lastIssued(when(app.last_issued_at))}</div>}
                      {app.scopes.length === 0 ? (
                        <div>{text.noPermissions}</div>
                      ) : (
                        <div>
                          {text.permissions}
                          <ul style={{ margin: 0, paddingInlineStart: '1.25rem', listStyle: 'disc' }}>
                            {app.scopes.map((scope) => (
                              <li key={scope}>{descriptions.get(scope) ?? <code>{scope}</code>}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    <Button type="button" variant="outline" aria-label={text.disconnectLabel(app.name)} disabled={pending.includes(app.id)} onClick={() => void disconnect(app)}>
                      {text.disconnect}
                    </Button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

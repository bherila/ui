// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { ApiCredentialRequest, ApiCredentialRequestResult } from '../api-credentials-section';
import { ConnectedAppsSection, connectedAppsFrom, type ConnectedApp } from '../connected-apps-section';
import type { AuthComponentSet } from '../types';

const components: AuthComponentSet = {
  Button: ({ variant: _variant, size: _size, ...props }) => <button {...props} />,
  Card: (props) => <div {...props} />,
  CardContent: (props) => <div {...props} />,
  CardDescription: (props) => <div {...props} />,
  CardHeader: (props) => <div {...props} />,
  CardTitle: (props) => <div {...props} />,
  Input: (props) => <input {...props} />,
  Label: (props) => <label {...props} />,
};

function app(id: string, overrides: Partial<ConnectedApp> = {}): ConnectedApp {
  return {
    id,
    name: `App ${id}`,
    kind: 'dynamic',
    scopes: ['items:read'],
    redirect_uris: ['https://app.example.com/callback'],
    created_at: '2026-01-02T03:04:05Z',
    last_issued_at: '2026-02-03T04:05:06Z',
    revoke_href: `/connections/${id}`,
    ...overrides,
  };
}

const ok = (payload: unknown): ApiCredentialRequestResult => ({ ok: true, status: 200, payload });
const list = (...apps: ConnectedApp[]) => ok({ data: apps });

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('ConnectedAppsSection', () => {
  it('lists each app with what it can use, where it returns to and what is known of it', async () => {
    const request = vi.fn<ApiCredentialRequest>().mockResolvedValue(list(
      app('a', { scopes: ['items:read', 'items:write'], redirect_uris: ['https://app.example.com/one', 'https://app.example.com/two', 'desktop://oauth/callback'] }),
      app('b', { kind: 'first_party', scopes: [], last_issued_at: null }),
      app('c', { kind: 'something_new' }),
    ));
    render(<ConnectedAppsSection components={components} request={request} scopes={[{ id: 'items:read', description: 'Read your items' }]} />);

    const rows = within(await screen.findByRole('list', { name: 'Connected apps' })).getAllByRole('button').map((button) => button.closest('li')!);
    expect(request).toHaveBeenCalledWith('GET', '/account/api-credentials/connections', undefined);
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('The app chose this name');
    expect(rows[0].textContent).toContain('Returns to: app.example.com, desktop://oauth');
    expect(rows[0].textContent).toContain('Read your items');
    expect(rows[0].textContent).toContain('items:write');
    expect(rows[0].textContent).toContain('Access last renewed ');
    expect(rows[1].textContent).toContain('Provided by this site');
    expect(rows[1].textContent).toContain('No permissions recorded');
    expect(rows[1].textContent).not.toContain('Access last renewed');
    expect(rows[2].textContent).toContain('App c');
    expect(rows[2].textContent).not.toContain('something_new');
  });

  it('disconnects one app, says so, keeps the focus and leaves the others', async () => {
    const onSuccess = vi.fn();
    const request = vi.fn<ApiCredentialRequest>()
      .mockResolvedValueOnce(list(app('a'), app('b')))
      .mockResolvedValueOnce(ok({ data: { revoked: true, revoked_access_tokens: 1 } }))
      .mockResolvedValueOnce(list(app('b')));
    render(<ConnectedAppsSection components={components} request={request} onSuccess={onSuccess} />);

    const button = await screen.findByRole('button', { name: 'Disconnect App a' });
    button.focus();
    fireEvent.click(button);
    fireEvent.click(button);

    await waitFor(() => expect(screen.queryByText('App a')).toBeNull());
    expect(request).toHaveBeenCalledWith('DELETE', '/connections/a', undefined);
    await waitFor(() => expect(request).toHaveBeenCalledTimes(3));
    expect(screen.getByRole('button', { name: 'Disconnect App b' })).toBeTruthy();
    expect(screen.getByRole('status').textContent).toBe('App a disconnected.');
    expect(onSuccess).toHaveBeenCalledWith('App a disconnected.');
    expect(document.activeElement).toBe(screen.getByRole('list', { name: 'Connected apps' }));
  });

  it('keeps an app in the list when it could not be disconnected', async () => {
    const onError = vi.fn();
    const request = vi.fn<ApiCredentialRequest>()
      .mockResolvedValueOnce(list(app('a')))
      .mockResolvedValueOnce({ ok: false, status: 500, message: 'It broke.' });
    render(<ConnectedAppsSection components={components} request={request} onError={onError} />);

    fireEvent.click(await screen.findByRole('button', { name: 'Disconnect App a' }));
    expect((await screen.findByRole('alert')).textContent).toBe('It broke.');
    expect(onError).toHaveBeenCalledWith('connected-apps', 'It broke.');
    expect((screen.getByRole('button', { name: 'Disconnect App a' }) as HTMLButtonElement).disabled).toBe(false);
  });

  it('does not show a disconnected app again when the refresh fails', async () => {
    const request = vi.fn<ApiCredentialRequest>()
      .mockResolvedValueOnce(list(app('a')))
      .mockResolvedValueOnce(ok(null))
      .mockResolvedValueOnce({ ok: false, status: 503, message: 'Unavailable.' });
    render(<ConnectedAppsSection components={components} request={request} />);

    fireEvent.click(await screen.findByRole('button', { name: 'Disconnect App a' }));
    expect((await screen.findByRole('alert')).textContent).toBe('Unavailable.');
    expect(screen.queryByText('App a')).toBeNull();
  });

  it('says when no app is connected, and never says so when the list could not be read', async () => {
    const request = vi.fn<ApiCredentialRequest>()
      .mockResolvedValueOnce(ok({ data: [{ id: 'a', name: 'No way to disconnect it' }] }))
      .mockResolvedValueOnce(list());
    render(<ConnectedAppsSection components={components} request={request} />);

    expect((await screen.findByRole('alert')).textContent).toContain('unexpected response');
    expect(screen.queryByText('No apps are connected.')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByText('No apps are connected.')).toBeTruthy();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('drops the answer for a previous account', async () => {
    let first: (result: ApiCredentialRequestResult) => void = () => {};
    const request = vi.fn<ApiCredentialRequest>((_method, url) => url === '/one'
      ? new Promise((resolve) => { first = resolve; })
      : Promise.resolve(list(app('two'))));
    const { rerender } = render(<ConnectedAppsSection url="/one" components={components} request={request} />);
    rerender(<ConnectedAppsSection url="/two" components={components} request={request} />);
    await screen.findByText('App two');
    await act(async () => first(list(app('one'))));
    expect(screen.queryByText('App one')).toBeNull();
  });

  it('sends the session cookie and the CSRF token without an injected client', async () => {
    const answer = (body: unknown) => new Response(JSON.stringify(body), { status: 200, headers: { 'Content-Type': 'application/json' } });
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(answer({ data: [app('a')] }))
      .mockResolvedValueOnce(answer({ data: { revoked: true } }))
      .mockResolvedValueOnce(answer({ data: [] }));
    vi.stubGlobal('fetch', fetchMock);
    render(<ConnectedAppsSection components={components} csrfToken="synthetic-csrf" />);

    fireEvent.click(await screen.findByRole('button', { name: 'Disconnect App a' }));
    await screen.findByText('No apps are connected.');
    expect(fetchMock.mock.calls[1][0]).toBe('/connections/a');
    expect(fetchMock.mock.calls[1][1]).toMatchObject({ method: 'DELETE', credentials: 'same-origin', headers: { 'X-CSRF-TOKEN': 'synthetic-csrf' } });
  });
});

describe('connectedAppsFrom', () => {
  it('refuses a list with a row that cannot be shown and disconnected', () => {
    expect(connectedAppsFrom(null)).toBeNull();
    expect(connectedAppsFrom([app('a'), null])).toBeNull();
    expect(connectedAppsFrom([{ ...app('a'), revoke_href: undefined }])).toBeNull();
  });

  it('reads optional fields of the wrong type as absent', () => {
    expect(connectedAppsFrom([{ ...app('a'), kind: 1, scopes: 'x', redirect_uris: [1, 'https://a.example'], created_at: 5, last_issued_at: undefined }])).toEqual([
      { ...app('a'), kind: '', scopes: [], redirect_uris: ['https://a.example'], created_at: null, last_issued_at: null },
    ]);
  });
});

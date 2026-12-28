// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  ApiCredentialsSection, AppSwitcher, authenticateWithPasskey, AuthBrowserHelp, ChangePasswordForm, describeDuration, EmailCodeForm,
  getDefaultPasskeyName, InvitationTree, LocaleProvider, LoginForm, PasskeyLoginButton, PasskeySection, PasswordResetRequestForm,
  registerPasskey, ResetPasswordForm, ScopePicker, SignInHistory, SignupForm, TwoFactorForm, ViewAsBanner,
  type ApiCredentialIndex, type AuthBrowserIssueKind,
} from '../index';
import { defaultRateLimitMessage } from '../auth-request';
import { dateLocale } from '../locale';
import { appSwitcherMessages } from '../messages/app-switcher';
import { apiCredentialsMessages } from '../messages/api-credentials';
import { browserHelpMessages } from '../messages/browser-help';
import * as formMessages from '../messages/forms';
import { connectedAppsMessages } from '../messages/connected-apps';
import { invitationTreeMessages } from '../messages/invitation-tree';
import { passkeyErrorMessages } from '../messages/passkey-errors';
import { passkeyLoginMessages, passkeySectionMessages } from '../messages/passkey-section';
import { requestMessages } from '../messages/request';
import { scopePickerMessages } from '../messages/scope-picker';
import { signInHistoryMessages } from '../messages/sign-in-history';
import { viewAsBannerMessages } from '../messages/view-as-banner';
import type { AuthComponentSet } from '../types';

const components: AuthComponentSet = {
  Button: ({ variant: _variant, ...props }) => <button {...props} />,
  Card: (props) => <div {...props} />,
  CardContent: (props) => <div {...props} />,
  CardDescription: (props) => <div {...props} />,
  CardHeader: (props) => <div {...props} />,
  CardTitle: (props) => <div {...props} />,
  Input: (props) => <input {...props} />,
  Label: (props) => <label {...props} />,
};

const json = (status: number, body: unknown, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...headers } });

/** A browser in one language, whatever the page's is. */
function browser(languages: string[], credentials: object = {}) {
  vi.stubGlobal('navigator', Object.create(navigator, {
    languages: { value: languages }, userAgent: { value: 'Firefox Linux' }, credentials: { value: credentials },
  }));
}

beforeEach(() => vi.stubGlobal('PublicKeyCredential', class {}));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  document.documentElement.lang = '';
});

/** What a person can read or hear: the text and the attributes that name things. */
function words(root: Element): string {
  const named = Array.from(root.querySelectorAll('*'), (element) => ['aria-label', 'title', 'placeholder'].map((name) => element.getAttribute(name) ?? '').join(' '));
  return [root.textContent, ...named].join(' ');
}

const scopes = [{ id: '1', description: '一' }, { id: '2', description: '二' }, { id: '3', description: '三' }];
const index: ApiCredentialIndex = {
  scopes, token_lifetimes: ['P30D', 'P1Y'], issue_token_href: '/t', register_app_href: '/a',
  tokens: [{ id: '1', name: '甲', scopes: ['1'], created_at: null, expires_at: '2026-12-24T12:00:00Z', revoke_href: '/t/1', connection: true }],
  apps: [
    { id: '2', name: '乙', confidential: true, redirect_uris: [], scopes: ['1'], created_at: null, delete_href: '/a/2' },
    { id: '3', name: '丙', confidential: false, redirect_uris: [], scopes: ['1'], created_at: null, delete_href: '/a/3' },
  ],
};
const groups = [{ id: 'g', label: '丁', description: null, sensitive: true, scopes: ['1', '2'] }];
const audit = {
  current_page: 1, last_page: 2,
  data: Object.keys(signInHistoryMessages.en.events).map((event, id) => ({
    id, event, auth_method: ['password', 'passkey', 'two_factor'][id % 3], succeeded: id % 2 === 0, is_suspicious: true, ip_address: '1.2.3.4', created_at: '2026-12-24T12:00:00Z', location: '一',
  })),
};
const issues = (['automated', 'framed', 'in-app-browser', 'cookies-disabled', 'storage-unavailable'] as AuthBrowserIssueKind[]).map((kind) => ({ kind }));
const viewAs = { actor_name: '甲', user_name: '乙', reason: '丙', expires_at: '2026-12-24T12:00:00Z', read_only: true, sign_out_url: '/logout' };

const every: Array<[string, React.ReactElement, string]> = [
  ['PasskeySection', <PasskeySection components={components} />, '甲'],
  ['PasskeyLoginButton', <PasskeyLoginButton components={{ Button: components.Button }} />, ''],
  ['ApiCredentialsSection', <ApiCredentialsSection indexUrl="/index" components={components} links={[{ label: '戊', url: '/' }]} />, '乙'],
  ['ScopePicker', <ScopePicker idPrefix="s" scopes={scopes} groups={groups} presets={[{ id: 'p', label: '己', description: '庚', scopes: ['3'] }]} implications={{ 1: ['3'] }} selected={['1', '3']} onChange={() => {}} components={components} />, ''],
  ['ScopePicker, flat', <ScopePicker idPrefix="s" scopes={scopes} selected={[]} onChange={() => {}} components={components} />, ''],
  ['InvitationTree', <InvitationTree members={[{ id: 1, parent: null, label: '甲' }, { id: 2, parent: 1, label: '乙' }]} />, ''],
  ['AppSwitcher', <AppSwitcher components={{ Button: components.Button }} config={{ providerUrl: 'http://127.0.0.1' }} />, ''],
  ['SignInHistory', <SignInHistory components={components} events="all" />, '1.2.3.4'],
  ['AuthBrowserHelp', <AuthBrowserHelp components={components} issues={issues} />, ''],
  ['ViewAsBanner', <ViewAsBanner components={components} viewAs={viewAs} csrfToken="t" now={() => Date.parse('2026-12-24T11:59:00Z')} />, ''],
  ['LoginForm', <LoginForm components={components} enablePasskeys enablePasskeyAutofill={false} />, ''],
  ['SignupForm', <SignupForm components={components} />, ''],
  ['PasswordResetRequestForm', <PasswordResetRequestForm components={components} />, ''],
  ['ResetPasswordForm', <ResetPasswordForm components={components} />, ''],
  ['ChangePasswordForm', <ChangePasswordForm components={components} />, ''],
  ['EmailCodeForm', <EmailCodeForm components={components} submitUrl="/v" resendUrl="/r" />, ''],
  ['TwoFactorForm', <TwoFactorForm components={components} attemptToken="t" appEnv="local" />, ''],
];

describe('every component', () => {
  // Chinese shows a text that was left in English, because it has no Latin letters of its own.
  it.each(every)('%s has no English left in Chinese', async (_name, element, loaded) => {
    browser(['en-US']);
    vi.stubGlobal('fetch', vi.fn(async (url: string) => json(200, url === '/index' ? { data: index } : url.includes('audit') ? audit : [{ id: 1, name: '甲', created_at: '2026-12-24T12:00:00Z' }])));
    for (const lang of ['zh-Hans', 'zh-Hant']) {
      document.documentElement.lang = lang;
      const { container } = render(element);
      if (loaded) await screen.findAllByText(loaded, { exact: false });
      container.querySelectorAll('button[aria-expanded="false"]').forEach((button) => fireEvent.click(button));
      const text = words(container);
      expect(text).toMatch(/\p{Script=Han}/u);
      expect(text.replace(/\b(API|OAuth|MCP|PKCE|URI|ID|IP|Cookie|Firefox|Linux)\b/g, '').match(/[A-Za-z]{2,}/g)).toBeNull();
      cleanup();
    }
  });

  it('keeps an application\'s own words', () => {
    document.documentElement.lang = 'fr';
    render(<InvitationTree members={[]} copy={{ find: 'Chercher' }} />);
    screen.getByLabelText('Chercher');
    screen.getByRole('region', { name: 'Arbre des invitations' });
  });

  it('follows a provider before the page', () => {
    document.documentElement.lang = 'fr';
    render(<LocaleProvider locale="es-MX"><ChangePasswordForm components={components} /></LocaleProvider>);
    screen.getByRole('button', { name: 'Cambiar contraseña' });
  });

  it('is in English where there is no translation', () => {
    document.documentElement.lang = 'da';
    render(<ChangePasswordForm components={components} />);
    screen.getByRole('button', { name: 'Change Password' });
  });
});

it('has different words in every language', () => {
  // Words that really are the same in two of the languages, or are names.
  const same = new Set(['Passkeys', 'Sensible', 'Email', 'E-mail', 'Client ID']);
  const texts = (value: unknown): string[] => (typeof value === 'string' ? [value] : value !== null && typeof value === 'object' ? Object.values(value).flatMap(texts) : []);
  const catalogs: object[] = [
    apiCredentialsMessages, appSwitcherMessages, browserHelpMessages, connectedAppsMessages, invitationTreeMessages, passkeyErrorMessages, passkeyLoginMessages, passkeySectionMessages,
    requestMessages, scopePickerMessages, signInHistoryMessages, viewAsBannerMessages, ...Object.values(formMessages),
  ];
  for (const catalog of catalogs) {
    const { en, ...others } = catalog as Record<string, object>;
    const english = new Set(texts(en));
    for (const messages of Object.values(others)) {
      expect(texts(messages).filter((text) => text.trim() === '' || (english.has(text) && !same.has(text)))).toEqual([]);
    }
  }
});

describe('numbers', () => {
  it.each([
    ['en', '4 hours', '1 year 6 months'],
    ['es', '4 horas', '1 año 6 meses'],
    ['fr-CA', '4 heures', '1 an 6 mois'],
    ['zh-CN', '4小时', '1年6个月'],
    ['zh-TW', '4 小時', '1 年6 個月'],
    ['da', '4 hours', '1 year 6 months'],
  ])('writes durations in %s', (locale, hours, mixed) => {
    // Which spaces it puts in, if any, depends on the browser's version.
    const plain = (text: string) => text.replace(/\s/g, '');
    expect(plain(describeDuration('PT4H', locale))).toBe(plain(hours));
    expect(plain(describeDuration('P1Y6M', locale))).toBe(plain(mixed));
    expect(describeDuration('soon', locale)).toBe('soon');
  });

  it('has the right plural after a count', () => {
    expect(scopePickerMessages.es.willRequest(1)).toBe('Esta credencial solicitará 1 permiso:');
    expect(scopePickerMessages.es.willRequest(2)).toBe('Esta credencial solicitará 2 permisos:');
    expect(scopePickerMessages.fr.willRequest(1)).toBe('Cet identifiant demandera 1 autorisation\u00a0:');
    expect(invitationTreeMessages.fr.referrals('0', 0)).toBe('0 invitation au total');
    expect(invitationTreeMessages.es.referrals('0', 0)).toBe('0 invitaciones en total');
  });

  it('names the wait of a rate limit', () => {
    expect(defaultRateLimitMessage(1, 'es')).toBe('Demasiados intentos. Vuelve a intentarlo dentro de 1 segundo.');
    expect(defaultRateLimitMessage(90, 'fr')).toBe('Trop de tentatives. Réessayez dans 2 minutes.');
    expect(defaultRateLimitMessage(null, 'zh-Hans')).toBe('尝试次数过多。请稍候再试。');
  });
});

describe('dates', () => {
  it.each([
    ['fr', ['en-US'], 'fr'],
    ['en', ['fr-FR', 'en-GB', 'en-US'], 'en-GB'],
    ['es', ['es-MX'], 'es-MX'],
    ['en-CA', ['en-US'], 'en-CA'],
    ['zh-Hant', ['zh-CN', 'zh-HK'], 'zh-HK'],
    ['zh-Hans', ['zh-TW'], 'zh-Hans'],
  ])('are in the page\'s language: "%s" for a browser in %s', (page, languages, expected) => {
    browser(languages);
    expect(dateLocale(page)).toBe(expected);
  });

  it('do not follow a browser in another language', async () => {
    browser(['en-US']);
    document.documentElement.lang = 'fr';
    vi.stubGlobal('fetch', vi.fn(async () => json(200, audit)));
    render(<SignInHistory components={components} />);
    expect((await screen.findAllByText(/^24\/12\/2026/)).length).toBeGreaterThan(0);
  });
});

describe('passkey errors', () => {
  const refused = (name: string) => vi.fn(async () => { throw new DOMException('A sentence for developers.', name); });
  const options = { challenge: 'AA', user: { id: 'AA' } };

  it('explains a closed prompt in the page\'s language and keeps the error\'s name', async () => {
    document.documentElement.lang = 'es';
    browser(['en-US'], { get: refused('NotAllowedError') });
    vi.stubGlobal('fetch', vi.fn(async () => json(200, options)));
    await expect(authenticateWithPasskey()).rejects.toMatchObject({ name: 'NotAllowedError', message: 'La solicitud de la llave de acceso se cerró o caducó. Vuelve a intentarlo.' });
  });

  it('explains a device that already has a passkey', async () => {
    browser(['en-US'], { create: refused('InvalidStateError') });
    vi.stubGlobal('fetch', vi.fn(async () => json(200, options)));
    await expect(registerPasskey({ locale: 'fr' })).rejects.toMatchObject({ name: 'InvalidStateError', message: 'Cet appareil a déjà une clé d’accès pour votre compte.' });
  });

  it('leaves an abort and an unknown error alone', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => json(200, options)));
    for (const name of ['AbortError', 'SecurityError']) {
      browser(['en-US'], { get: refused(name) });
      await expect(authenticateWithPasskey()).rejects.toMatchObject({ name, message: 'A sentence for developers.' });
    }
  });

  it('uses the server\'s own message first', async () => {
    document.documentElement.lang = 'fr';
    browser(['en-US']);
    vi.stubGlobal('fetch', vi.fn(async () => json(400, { message: 'Le serveur explique.' })));
    await expect(registerPasskey()).rejects.toThrow('Le serveur explique.');
    vi.stubGlobal('fetch', vi.fn(async () => json(400, {})));
    await expect(registerPasskey()).rejects.toThrow('Impossible d’obtenir les options d’enregistrement');
  });

  it('names a new passkey after the browser', () => {
    browser(['en-US']);
    expect(getDefaultPasskeyName('en')).toBe('Passkey (Firefox on Linux)');
    expect(getDefaultPasskeyName('zh-Hant')).toBe('密碼金鑰（Linux 上的 Firefox）');
  });

  it('asks once for a list that cannot be loaded, also when the error renders the parent', async () => {
    const load = vi.fn(async () => { throw new TypeError('offline'); });
    vi.stubGlobal('fetch', load);
    function Page() {
      const [errors, setErrors] = React.useState<string[]>([]);
      return <><p>{errors.length} errors</p><PasskeySection components={components} onError={(_field, message) => setErrors((current) => [...current, message])} /></>;
    }
    render(<Page />);
    await screen.findByText('1 errors');
    await act(async () => {});
    expect(load).toHaveBeenCalledTimes(1);
  });

  it('does not load the list again for a copy that is written inline', async () => {
    const load = vi.fn(async () => json(200, []));
    vi.stubGlobal('fetch', load);
    const { rerender } = render(<PasskeySection components={components} copy={{ title: 'A' }} />);
    await screen.findByText('No passkeys registered yet.');
    rerender(<PasskeySection components={components} copy={{ title: 'B' }} />);
    await act(async () => {});
    await waitFor(() => screen.getByText('B'));
    expect(load).toHaveBeenCalledTimes(1);
  });
});

import { afterEach, expect, it, vi } from 'vitest';
import { installOffer, isAppleMobile, isInstalled, watchInstall } from '../react/pwa';

const cleanups: (() => void)[] = [];
afterEach(() => {
  for (const stop of cleanups.splice(0)) stop();
  vi.unstubAllGlobals();
});

function offer(
  prompt: ReturnType<typeof vi.fn> = vi.fn(async () => ({ outcome: 'accepted' })),
  userChoice?: Promise<unknown>,
) {
  const event = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), { prompt, userChoice });
  window.dispatchEvent(event);
  return event;
}

function button() {
  const current = installOffer.get();
  if (current.kind !== 'button') throw new Error('Expected an install button');
  return current;
}

it('can capture an offer before rendering and prompts only once, directly on click', async () => {
  cleanups.push(watchInstall());
  expect(installOffer.get().kind).toBe('help');
  const event = offer();
  expect(event.defaultPrevented).toBe(true);
  expect(event.prompt).not.toHaveBeenCalled();
  const { install } = button();
  const changes: string[] = [];
  cleanups.push(installOffer.subscribe(() => changes.push(installOffer.get().kind)));
  const result = install();
  expect(event.prompt).toHaveBeenCalledOnce();
  await Promise.all([result, install()]);
  expect(event.prompt).toHaveBeenCalledOnce();
  expect(changes).toEqual(['pending', 'installed']);
});

it('returns to help after a dismissal, rejection or thrown error and can receive a fresh offer', async () => {
  cleanups.push(watchInstall());
  for (const prompt of [
    vi.fn(async () => ({ outcome: 'dismissed' })),
    vi.fn(async () => { throw new Error('unavailable'); }),
    vi.fn(() => { throw new Error('unavailable'); }),
  ]) {
    offer(prompt);
    await button().install();
    expect(installOffer.get().kind).toBe('help');
  }
});

it('uses userChoice when prompt resolves without a result', async () => {
  cleanups.push(watchInstall());
  offer(vi.fn(async () => undefined), Promise.resolve({ outcome: 'accepted' }));
  await button().install();
  expect(installOffer.get().kind).toBe('installed');
});

it('ignores stale clicks and a late dismissal after appinstalled', async () => {
  cleanups.push(watchInstall());
  const old = offer();
  const stale = button();
  offer(vi.fn(async () => ({ outcome: 'dismissed' })));
  await stale.install();
  expect(old.prompt).not.toHaveBeenCalled();
  const result = button().install();
  window.dispatchEvent(new Event('appinstalled'));
  await result;
  expect(installOffer.get().kind).toBe('installed');
});

it('leaves a newer offer intact if an older dialog settles later', async () => {
  cleanups.push(watchInstall());
  offer();
  const result = button().install();
  offer();
  const fresh = button();
  await result;
  expect(installOffer.get()).toBe(fresh);
});

it('keeps listeners until the final cleanup and drops old prompts', async () => {
  const stop = watchInstall();
  const last = watchInstall();
  cleanups.push(stop, last);
  stop();
  stop();
  const event = offer();
  const stale = button();
  last();
  expect(offer().defaultPrevented).toBe(false);
  cleanups.push(watchInstall());
  await stale.install();
  expect(event.prompt).not.toHaveBeenCalled();
  expect(installOffer.get().kind).toBe('help');
});

it('detects an installed window and recognizes touch iPads with a desktop user agent', () => {
  expect(isAppleMobile('iPhone', 1)).toBe(true);
  expect(isAppleMobile('Macintosh', 5)).toBe(true);
  expect(isAppleMobile('Macintosh', 0)).toBe(false);
  vi.stubGlobal('navigator', { standalone: true });
  expect(isInstalled()).toBe(true);
  vi.stubGlobal('navigator', {});
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: query === '(display-mode: standalone)' }));
  cleanups.push(watchInstall());
  expect(installOffer.get().kind).toBe('installed');
  expect(offer().defaultPrevented).toBe(false);
});

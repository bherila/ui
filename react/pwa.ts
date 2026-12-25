export type InstallOffer =
  | { kind: 'help' }
  | { kind: 'button'; install: () => Promise<void> }
  | { kind: 'pending' }
  | { kind: 'installed' };

type Choice = { outcome: 'accepted' | 'dismissed' };
interface InstallPrompt extends Event {
  prompt(): Promise<Choice | void>;
  userChoice?: Promise<Choice>;
}

export function isInstalled(): boolean {
  return typeof window !== 'undefined' && (
    window.matchMedia?.('(display-mode: standalone)').matches === true
    || (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

/** iPads can identify themselves as desktop Macs. */
export function isAppleMobile(
  agent = globalThis.navigator?.userAgent ?? '',
  touches = globalThis.navigator?.maxTouchPoints ?? 0,
): boolean {
  return /iPhone|iPad|iPod/.test(agent) || (/Macintosh/.test(agent) && touches > 1);
}

const help: InstallOffer = { kind: 'help' };
let current: InstallOffer = help;
const listeners = new Set<() => void>();

export const installOffer = {
  get: (): InstallOffer => current,
  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
  },
};

function publish(next: InstallOffer): void {
  if (current === next) return;
  current = next;
  for (const listener of listeners) listener();
}

function installed(): void {
  publish({ kind: 'installed' });
}

function available(event: Event): void {
  if (current.kind === 'installed') return;
  event.preventDefault();
  const prompt = event as InstallPrompt;
  const button: InstallOffer = {
    kind: 'button',
    async install() {
      // Consume this event once, even across remounts or rapid clicks.
      if (current !== button) return;
      const pending: InstallOffer = { kind: 'pending' };
      publish(pending);
      let accepted = false;
      try {
        const choice = await prompt.prompt() ?? await prompt.userChoice;
        accepted = choice?.outcome === 'accepted';
      } catch {
        // The browser can withdraw an offer before the user clicks.
      }
      // A newer event, appinstalled or cleanup may have superseded this dialog.
      if (installOffer.get() === pending) publish(accepted ? { kind: 'installed' } : help);
    },
  };
  publish(button);
}

let watchers = 0;

/** Start before rendering. The last caller to stop releases the captured browser event. */
export function watchInstall(): () => void {
  if (typeof window === 'undefined') return () => {};
  if (++watchers === 1) {
    window.addEventListener('beforeinstallprompt', available);
    window.addEventListener('appinstalled', installed);
    if (isInstalled()) installed();
  }
  let active = true;
  return () => {
    if (!active) return;
    active = false;
    if (--watchers === 0) {
      window.removeEventListener('beforeinstallprompt', available);
      window.removeEventListener('appinstalled', installed);
      publish(help);
    }
  };
}

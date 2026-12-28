import * as React from 'react';

import { isFocusLost } from './focus';

/** After a row is removed with its focused button, moves the focus to the list instead of losing it. */
export function useListFocus(rows: readonly unknown[]) {
  const list = React.useRef<HTMLUListElement>(null);
  const removed = React.useRef(false);
  React.useEffect(() => {
    if (!removed.current) return;
    removed.current = false;
    if (isFocusLost()) list.current?.focus();
  }, [rows]);

  return [list, () => { removed.current = true; }] as const;
}

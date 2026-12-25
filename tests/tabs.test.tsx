import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, expect, it } from 'vitest';

import { Tabs } from '../react';

afterEach(cleanup);

const ITEMS = [{ id: 'access', label: 'Access' }, { id: 'profile', label: 'Profile' }, { id: 'sign-in', label: 'Sign-in' }] as const;

function Example({ dir }: { dir?: 'rtl' }) {
  const [value, setValue] = useState<(typeof ITEMS)[number]['id']>('access');

  return <div style={{ direction: dir }}><Tabs label="Alex" idPrefix="person" items={ITEMS} value={value} onChange={setValue} /></div>;
}

function press(key: string, modifiers = {}): string | null {
  fireEvent.keyDown(document.activeElement!, { key, ...modifiers });
  const selected = screen.getByRole('tab', { selected: true });
  expect(document.activeElement).toBe(selected);
  expect(screen.getAllByRole('tab').filter((tab) => tab.tabIndex === 0)).toEqual([selected]);

  return selected.textContent;
}

it('moves with the keyboard and wraps around', () => {
  render(<Example />);
  screen.getByRole('tab', { name: 'Access' }).focus();

  expect(['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowLeft', 'Home', 'End'].map((key) => press(key)))
    .toEqual(['Profile', 'Sign-in', 'Access', 'Sign-in', 'Access', 'Sign-in']);
});

it('follows the text direction', () => {
  render(<Example dir="rtl" />);
  screen.getByRole('tab', { name: 'Access' }).focus();

  expect([press('ArrowLeft'), press('ArrowRight')]).toEqual(['Profile', 'Access']);
});

it('leaves the browser its own shortcuts', () => {
  render(<Example />);
  screen.getByRole('tab', { name: 'Access' }).focus();

  expect(press('ArrowRight', { altKey: true })).toBe('Access');
});

it('selects the tab that is clicked', () => {
  render(<Example />);
  fireEvent.click(screen.getByRole('tab', { name: 'Profile' }));

  expect(screen.getByRole('tab', { selected: true }).textContent).toBe('Profile');
});

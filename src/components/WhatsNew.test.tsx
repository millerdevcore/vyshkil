import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { WhatsNew } from './WhatsNew';

const announcement = { id: 'first', message: 'Оновили застосунок.' };

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

it('remembers dismissal across visits and shows the next announcement', () => {
  const first = render(<WhatsNew announcement={announcement} />);
  expect(screen.getByText(announcement.message)).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Закрити повідомлення' }));
  expect(screen.queryByRole('region')).toBeNull();
  first.unmount();

  const next = render(<WhatsNew announcement={announcement} />);
  expect(screen.queryByRole('region')).toBeNull();
  next.rerender(<WhatsNew announcement={{ id: 'second', message: 'Нова тема' }} />);
  expect(screen.getByText('Нова тема')).toBeVisible();
});

it('dismisses the announcement when following its link', () => {
  const linked = { ...announcement, link: { to: '/about', label: 'Докладніше' } };
  const view = render(
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<WhatsNew announcement={linked} />} />
        <Route path="/about" element={<p>Про застосунок</p>} />
      </Routes>
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByRole('link', { name: 'Докладніше' }));
  expect(screen.getByText('Про застосунок')).toBeVisible();
  view.unmount();
  render(<MemoryRouter><WhatsNew announcement={linked} /></MemoryRouter>);
  expect(screen.queryByRole('region')).toBeNull();
});

it('can be dismissed even if browser storage is blocked', () => {
  const blocked = () => { throw new Error('Storage unavailable'); };
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
  render(<WhatsNew announcement={announcement} />);
  fireEvent.click(screen.getByRole('button'));
  expect(screen.queryByRole('region')).toBeNull();
});

import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { WhatsNew } from './WhatsNew';

const announcement = { id: 'first', items: [{ message: 'Оновили застосунок.' }] };

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

it('remembers dismissal across visits and shows the next announcement', () => {
  const first = render(<WhatsNew announcement={announcement} />);
  expect(screen.getByText(announcement.items[0].message)).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Закрити повідомлення' }));
  expect(screen.queryByRole('region')).toBeNull();
  first.unmount();

  const next = render(<WhatsNew announcement={announcement} />);
  expect(screen.queryByRole('region')).toBeNull();
  next.rerender(<WhatsNew announcement={{ id: 'second', items: [{ message: 'Нова тема' }] }} />);
  expect(screen.getByText('Нова тема')).toBeVisible();
});

it('dismisses the announcement when following its link', () => {
  const linked = { ...announcement, items: [{ ...announcement.items[0], link: { to: '/about', label: 'Докладніше' } }] };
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

it('keeps both links available after opening one until the release is dismissed', () => {
  const release = {
    id: 'combined',
    items: [
      { message: 'Нова тема', link: { to: '/topic/leadership', label: 'До теми' } },
      { message: 'Офлайн', link: { to: '/about', label: 'Як установити' } },
    ],
  };
  const banner = <MemoryRouter><WhatsNew announcement={release} /></MemoryRouter>;
  const first = render(banner);
  fireEvent.click(screen.getByRole('link', { name: 'До теми' }));
  first.unmount();
  const next = render(banner);
  expect(screen.getByRole('link', { name: 'Як установити' })).toHaveAttribute('href', '/about');
  expect(screen.getAllByRole('link')).toHaveLength(2);
  fireEvent.click(screen.getByRole('button'));
  next.unmount();
  render(banner);
  expect(screen.queryByRole('region')).toBeNull();
});

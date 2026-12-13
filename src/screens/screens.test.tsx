import { describe, it, expect, beforeEach, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { PrayerScreen } from './PrayerScreen';
import { HomeScreen } from './HomeScreen';
import { TopicScreen } from './TopicScreen';
import { topics } from '../data';
import { loadProgress } from '../lib/progress';

beforeEach(() => localStorage.clear());

describe('PrayerScreen', () => {
  it('keeps prayer lines together and splits paragraphs only at standalone dashes', () => {
    render(<MemoryRouter><PrayerScreen /></MemoryRouter>);
    const paragraphs = screen.getAllByRole('paragraph');
    expect(paragraphs[0].textContent).toMatch(/^Україно,\nСвята Мати Героїв,/);
    expect(paragraphs[1].textContent).toMatch(/^Нехай душа моя/);
    expect(paragraphs[1]).toHaveTextContent('бо Ти - все щастя моє.');
    expect(screen.queryByText('-')).not.toBeInTheDocument();
  });
});

describe('HomeScreen', () => {
  it('links to the prayer in the header and app information in the footer', () => {
    render(<MemoryRouter><HomeScreen /></MemoryRouter>);
    const prayer = screen.getByRole('link', { name: 'Молитва' });
    const about = screen.getByRole('link', { name: 'Про застосунок' });
    expect(prayer.closest('header')).toBeInTheDocument();
    expect(prayer).toHaveAttribute('href', '/prayer');
    expect(about.closest('footer')).toBeInTheDocument();
    expect(about).toHaveAttribute('href', '/about');
  });

  it('lists every topic title and the final-test entry', () => {
    render(<MemoryRouter><HomeScreen /></MemoryRouter>);
    for (const t of topics) {
      expect(screen.getByText(t.title)).toBeInTheDocument();
    }
    expect(screen.getByText(/Фінальний тест/i)).toBeInTheDocument();
  });
});

describe('TopicScreen', () => {
  function renderTopic() {
    const first = topics[0];
    return render(
      <MemoryRouter initialEntries={[`/topic/${first.id}`]}>
        <Routes><Route path="/topic/:id" element={<TopicScreen />} /></Routes>
      </MemoryRouter>,
    );
  }

  it('renders the topic material and a quiz link', () => {
    renderTopic();
    expect(screen.getByRole('heading', { name: topics[0].title })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Пройти квіз/i })).toBeInTheDocument();
  });

  it('marks a topic as read only after scrolling to the bottom', () => {
    const height = vi.spyOn(document.documentElement, 'scrollHeight', 'get')
      .mockReturnValue(window.innerHeight + 1000);
    try {
      renderTopic();
      expect(loadProgress().topicsRead).toEqual({});
      vi.stubGlobal('scrollY', 500);
      fireEvent.scroll(window);
      expect(loadProgress().topicsRead).toEqual({});
      vi.stubGlobal('scrollY', 1000);
      fireEvent.scroll(window);
      expect(loadProgress().topicsRead).toEqual({ [topics[0].id]: true });
    } finally {
      height.mockRestore();
      vi.unstubAllGlobals();
    }
  });
});

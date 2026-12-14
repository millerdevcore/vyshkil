import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Announcement } from '../data/whatsNew';

const storageKey = 'scaryquiz.dismissedAnnouncement';

function loadDismissedId() {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

export function WhatsNew({ announcement }: { announcement: Announcement }) {
  const [dismissedId, setDismissedId] = useState(loadDismissedId);
  const { id, items } = announcement;
  if (dismissedId === id) return null;

  function dismiss() {
    setDismissedId(id);
    try {
      localStorage.setItem(storageKey, id);
    } catch {
      // The banner can still be closed when storage is unavailable.
    }
  }

  return (
    <section className="whats-new" aria-labelledby="whats-new-title">
      <div>
        <h2 id="whats-new-title">Що нового</h2>
        {items.map(({ message, link }) => (
          <p key={message}>
            {message}{' '}
            {link && (
              <Link to={link.to} onClick={items.length === 1 ? dismiss : undefined}>
                {link.label}
              </Link>
            )}
          </p>
        ))}
      </div>
      <button type="button" aria-label="Закрити повідомлення" onClick={dismiss}>×</button>
    </section>
  );
}

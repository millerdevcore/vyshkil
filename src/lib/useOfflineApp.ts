import { useEffect, useState } from 'react';

export function useOfflineApp() {
  const [ready, setReady] = useState(false);
  const [waiting, setWaiting] = useState<ServiceWorker | null>(null);

  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;

    const { serviceWorker } = navigator;
    const events = new AbortController();
    const { signal } = events;

    serviceWorker.register('./sw.js').then((registration) => {
      if (signal.aborted) return;
      const check = () => setWaiting(registration.waiting);
      const watchInstall = () => {
        registration.installing?.addEventListener('statechange', check, { signal });
        check();
      };
      registration.addEventListener('updatefound', watchInstall, { signal });
      watchInstall();
      serviceWorker.ready.then(() => {
        if (!signal.aborted) setReady(true);
      });

      // Installed apps can stay open across deployments.
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && navigator.onLine) registration.update().catch(() => {});
      }, { signal });
    }).catch((error) => console.warn('Offline setup failed', error));

    return () => events.abort();
  }, []);

  function update() {
    // Only the tab that explicitly accepted the update should reload.
    navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
    waiting?.postMessage({ type: 'SKIP_WAITING' });
  }

  return { ready, update: waiting ? update : undefined };
}

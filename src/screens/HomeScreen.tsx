import { Link } from 'react-router-dom';
import { topics } from '../data';
import { loadProgress } from '../lib/progress';
import { FINAL_QUESTIONS_PER_TOPIC } from '../lib/types';
import { Screen } from '../components/Screen';
import { WhatsNew } from '../components/WhatsNew';
import { whatsNew } from '../data/whatsNew';
import chevron from '../assets/chevron.svg';

export function HomeScreen({ ready, update }: { ready?: boolean; update?: () => void }) {
  const progress = loadProgress();
  const readCount = topics.filter((t) => progress.topicsRead[t.id]).length;
  const pct = topics.length > 0 ? Math.round((readCount / topics.length) * 100) : 0;

  return (
    <Screen wide>
      <header className="home__header">
        <div className="home__unit">
          <img src={chevron} alt="" />
          122 ОБЗ
        </div>
        <Link className="prayer-link" to="/prayer">Молитва</Link>
      </header>

      {update ? (
        <section className="whats-new app-update" aria-label="Оновлення">
          <h2>Доступна нова версія</h2>
          <button className="btn-secondary" type="button" onClick={update}>Оновити</button>
        </section>
      ) : whatsNew && <WhatsNew announcement={whatsNew} />}

      <div className="home__splash">
        <div className="home__course">Базовий курс</div>
        <h1 className="h1 home__brand">Вишкіл</h1>
        <p className="home__tagline">
          Перелік інформації для військовослужбовців · самопідготовка
        </p>
      </div>

      <div className="home__content">
        <section>
          <div className="progress-card__head">
            <h2>Прогрес курсу</h2>
            <span>Прочитано тем · <b>{readCount}</b> / {topics.length}</span>
          </div>
          <div className="pbar">
            <div className="pbar__fill" style={{ width: `${pct}%` }} />
          </div>

          <ul className="topics">
            {topics.map((t, index) => {
              const read = !!progress.topicsRead[t.id];
              const best = progress.quizBest[t.id];
              return (
                <li key={t.id}>
                  <Link className="topic-card" to={`/topic/${t.id}`}>
                    <span className="topic-card__index" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="topic-card__title">{t.title}</span>
                    <span className="topic-card__meta">
                      {read ? <span className="topic-card__read">✓ Прочитано</span> : 'Не прочитано'}
                      {best != null && <span>Квіз: {best}%</span>}
                    </span>
                    <svg className="arrow" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M2 12h19m-8-8 8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <Link className="final-card" to="/final">
          <div className="final-card__body">
            <h2>Фінальний тест</h2>
            <p>{topics.length * FINAL_QUESTIONS_PER_TOPIC} питань з усіх {topics.length} тем · вперемішку</p>
            {progress.finalBest > 0 && (
              <div className="final-card__best">Найкращий результат: {progress.finalBest}%</div>
            )}
          </div>
          <span className="cta">Перевір себе
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 16 15 3M4 3h11v11" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </span>
        </Link>
      </div>

      <footer className="home__footer">
        {ready && <div className="offline-ready" role="status">✓ Доступно офлайн</div>}
        <Link className="about-link" to="/about">Про застосунок</Link>
      </footer>
    </Screen>
  );
}

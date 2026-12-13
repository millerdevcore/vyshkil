import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Screen } from './Screen';
import chevron from '../assets/chevron.svg';

export function InfoScreen({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Screen>
      <Link className="back" to="/">‹ Меню</Link>
      <header className="info__header">
        <img src={chevron} alt="Шеврон 122 ОБЗ" />
        <h1>{title}</h1>
      </header>
      {children}
    </Screen>
  );
}

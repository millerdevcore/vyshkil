import { InfoScreen } from '../components/InfoScreen';

export function AboutScreen() {
  return (
    <InfoScreen title="Про застосунок">
      <p className="about-box">
        Навчальний застосунок на основі «Базового переліку інформації для
        військовослужбовців 122 ОБЗ». 4 теми з квізами для самоконтролю. Працює
        офлайн, прогрес — на цьому пристрої.
      </p>
    </InfoScreen>
  );
}

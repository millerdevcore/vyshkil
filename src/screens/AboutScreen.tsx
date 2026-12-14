import { InfoScreen } from '../components/InfoScreen';

export function AboutScreen() {
  return (
    <InfoScreen title="Про застосунок">
      <p className="about-box">
        Навчальний застосунок на основі «Базового переліку інформації для
        військовослужбовців 122 ОБЗ» та матеріалів про обов’язки сержанта.
        Кожна тема має квіз для самоконтролю. Застосунок працює
        офлайн, прогрес — на цьому пристрої.
      </p>
    </InfoScreen>
  );
}

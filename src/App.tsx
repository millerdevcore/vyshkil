import { useOfflineApp } from './lib/useOfflineApp';
import { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HomeScreen } from './screens/HomeScreen';
import { TopicScreen } from './screens/TopicScreen';
import { QuizScreen } from './screens/QuizScreen';
import { FinalTestScreen } from './screens/FinalTestScreen';
import { AboutScreen } from './screens/AboutScreen';
import { PrayerScreen } from './screens/PrayerScreen';
import './styles/app.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const offline = useOfflineApp();
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomeScreen {...offline} />} />
        <Route path="/topic/:id" element={<TopicScreen />} />
        <Route path="/quiz/:id" element={<QuizScreen />} />
        <Route path="/final" element={<FinalTestScreen />} />
        <Route path="/prayer" element={<PrayerScreen />} />
        <Route path="/about" element={<AboutScreen />} />
      </Routes>
    </HashRouter>
  );
}

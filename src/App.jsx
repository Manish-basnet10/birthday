/* ============================================
   APP — Main application shell orchestrating
   the cinematic birthday journey
   ============================================ */
import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';

/* Effects */
import StarrySky from './components/effects/StarrySky';
import FloatingHearts from './components/effects/FloatingHearts';
import RosePetals from './components/effects/RosePetals';
import Fireflies from './components/effects/Fireflies';
import CursorTrail from './components/effects/CursorTrail';
import CinematicOverlay from './components/effects/CinematicOverlay';

/* Audio */
import { AudioProvider } from './components/audio/AudioManager';
import FloatingMusicControl from './components/audio/FloatingMusicControl';

/* Pages */
import LoadingScreen from './pages/LoadingScreen';
import IntroScreen from './pages/IntroScreen';
import MemoryJourney from './pages/MemoryJourney';
import ProposalScreen from './pages/ProposalScreen';
import CelebrationScreen from './pages/CelebrationScreen';

/* Journey states */
const SCREENS = {
  LOADING: 'loading',
  INTRO: 'intro',
  MEMORIES: 'memories',
  PROPOSAL: 'proposal',
  CELEBRATION: 'celebration',
};

function App() {
  const [screen, setScreen] = useState(SCREENS.LOADING);
  const [starIntensity, setStarIntensity] = useState(1);

  const handleLoadingComplete = useCallback(() => {
    setScreen(SCREENS.INTRO);
  }, []);

  const handleStart = useCallback(() => {
    setScreen(SCREENS.MEMORIES);
  }, []);

  const handleMemoriesComplete = useCallback(() => {
    setStarIntensity(1.5); // More stars for proposal
    setScreen(SCREENS.PROPOSAL);
  }, []);

  const handleYes = useCallback(() => {
    setStarIntensity(2); // Maximum stars for celebration
    setScreen(SCREENS.CELEBRATION);
  }, []);

  return (
    <AudioProvider>
      <div className="relative min-h-screen overflow-hidden bg-deep-black">
        {/* ===== Background Effects Layer ===== */}
        <StarrySky intensity={starIntensity} />
        <FloatingHearts count={screen === SCREENS.CELEBRATION ? 30 : 12} />
        <RosePetals count={screen === SCREENS.CELEBRATION ? 30 : 15} />
        <Fireflies count={screen === SCREENS.PROPOSAL || screen === SCREENS.CELEBRATION ? 40 : 25} />
        <CursorTrail />
        <CinematicOverlay />

        {/* ===== Page Content ===== */}
        <AnimatePresence mode="wait">
          {screen === SCREENS.LOADING && (
            <LoadingScreen key="loading" onComplete={handleLoadingComplete} />
          )}
          {screen === SCREENS.INTRO && (
            <IntroScreen key="intro" onStart={handleStart} />
          )}
          {screen === SCREENS.MEMORIES && (
            <MemoryJourney key="memories" onComplete={handleMemoriesComplete} />
          )}
          {screen === SCREENS.PROPOSAL && (
            <ProposalScreen key="proposal" onYes={handleYes} />
          )}
          {screen === SCREENS.CELEBRATION && (
            <CelebrationScreen key="celebration" />
          )}
        </AnimatePresence>

        {/* ===== Floating Music Control ===== */}
        <FloatingMusicControl />
      </div>
    </AudioProvider>
  );
}

export default App;

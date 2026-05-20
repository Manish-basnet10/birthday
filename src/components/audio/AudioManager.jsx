/* ============================================
   AUDIO MANAGER — Context provider for all
   audio: background music, crossfades, SFX
   ============================================ */
import { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react';
import { Howl, Howler } from 'howler';
import theme from '../../config/theme';

const AudioContext = createContext(null);

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    return {
      isPlaying: false,
      volume: 0.4,
      currentTrack: null,
      play: () => {},
      pause: () => {},
      toggle: () => {},
      setVolume: () => {},
      playTrack: () => {},
      crossfadeTo: () => {},
      playSFX: () => {},
      progress: 0,
    };
  }
  return context;
};

export const AudioProvider = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(theme.audio.defaultVolume);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [progress, setProgress] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);

  const tracksRef = useRef({});
  const sfxRef = useRef({});
  const currentHowlRef = useRef(null);
  const progressIntervalRef = useRef(null);

  // Initialize audio tracks
  useEffect(() => {
    // Load music tracks
    Object.entries(theme.audio.tracks).forEach(([key, src]) => {
      tracksRef.current[key] = new Howl({
        src: [src],
        volume: volume,
        loop: true,
        preload: true,
        html5: true,
        onloaderror: () => {
          console.warn(`Audio track "${key}" could not be loaded from ${src}. Add your audio file to public/audio/`);
        },
      });
    });

    // Load SFX
    Object.entries(theme.audio.sfx).forEach(([key, src]) => {
      sfxRef.current[key] = new Howl({
        src: [src],
        volume: Math.min(volume * 1.5, 1),
        preload: true,
        onloaderror: () => {
          // SFX errors are silent — they're optional
        },
      });
    });

    // Load saved volume
    const savedVol = localStorage.getItem('birthday-volume');
    if (savedVol) setVolumeState(parseFloat(savedVol));

    return () => {
      Howler.unload();
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Track progress updates
  const startProgressTracking = useCallback((howl) => {
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    progressIntervalRef.current = setInterval(() => {
      if (howl && howl.playing()) {
        const dur = howl.duration();
        const seek = howl.seek();
        setProgress(dur > 0 ? seek / dur : 0);
      }
    }, 500);
  }, []);

  const play = useCallback(() => {
    if (currentHowlRef.current) {
      currentHowlRef.current.play();
      setIsPlaying(true);
      startProgressTracking(currentHowlRef.current);
    }
  }, [startProgressTracking]);

  const pause = useCallback(() => {
    if (currentHowlRef.current) {
      currentHowlRef.current.pause();
      setIsPlaying(false);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    }
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) pause();
    else play();
  }, [isPlaying, play, pause]);

  const setVolume = useCallback((vol) => {
    setVolumeState(vol);
    Howler.volume(vol);
    localStorage.setItem('birthday-volume', vol.toString());
  }, []);

  const playTrack = useCallback((trackName) => {
    const howl = tracksRef.current[trackName];
    if (!howl) return;

    // Stop current
    if (currentHowlRef.current) {
      currentHowlRef.current.stop();
    }

    howl.volume(volume);
    howl.play();
    currentHowlRef.current = howl;
    setCurrentTrack(trackName);
    setIsPlaying(true);
    startProgressTracking(howl);
  }, [volume, startProgressTracking]);

  const crossfadeTo = useCallback((trackName, duration = theme.timing.musicCrossfade) => {
    const newHowl = tracksRef.current[trackName];
    if (!newHowl) return;

    const oldHowl = currentHowlRef.current;
    const steps = 30;
    const stepTime = duration / steps;

    // Start new track silently
    newHowl.volume(0);
    newHowl.play();

    let step = 0;
    const fadeInterval = setInterval(() => {
      step++;
      const ratio = step / steps;

      if (oldHowl) oldHowl.volume(volume * (1 - ratio));
      newHowl.volume(volume * ratio);

      if (step >= steps) {
        clearInterval(fadeInterval);
        if (oldHowl) oldHowl.stop();
        newHowl.volume(volume);
        currentHowlRef.current = newHowl;
        setCurrentTrack(trackName);
        setIsPlaying(true);
        startProgressTracking(newHowl);
      }
    }, stepTime);
  }, [volume, startProgressTracking]);

  const playSFX = useCallback((sfxName) => {
    const sfx = sfxRef.current[sfxName];
    if (sfx) {
      sfx.volume(Math.min(volume * 1.5, 1));
      sfx.play();
    }
  }, [volume]);

  // First interaction handler
  const handleFirstInteraction = useCallback(() => {
    if (!hasInteracted) {
      setHasInteracted(true);
      playTrack('intro');
    }
  }, [hasInteracted, playTrack]);

  const value = {
    isPlaying,
    volume,
    currentTrack,
    progress,
    hasInteracted,
    play,
    pause,
    toggle,
    setVolume,
    playTrack,
    crossfadeTo,
    playSFX,
    handleFirstInteraction,
  };

  return (
    <AudioContext.Provider value={value}>
      {children}
    </AudioContext.Provider>
  );
};

export default AudioProvider;

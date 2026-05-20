/* ============================================
   ROMANTIC BIRTHDAY — THEME CONFIGURATION
   Easy to customize: change colors, fonts, 
   timings, and audio paths here.
   ============================================ */

export const theme = {
  colors: {
    deepBlack: '#0a0618',
    darkNavy: '#1a0f2e',
    midnight: '#110b20',
    softPink: '#f8c1d8',
    hotPink: '#ff9ec8',
    roseGold: '#e8b4a3',
    roseMuted: '#d4a5a5',
    purpleStart: '#9b6ef0',
    purpleEnd: '#c026d3',
    heartRed: '#ff4d6d',
    gold: '#ffd700',
    white: 'rgba(255, 255, 255, 0.9)',
    whiteFull: '#ffffff',
  },

  fonts: {
    script: "'Dancing Script', cursive",
    serif: "'Playfair Display', Georgia, serif",
    sans: "'Inter', system-ui, sans-serif",
  },

  /* Timing in milliseconds */
  timing: {
    typewriterSpeed: 60,
    typewriterDelay: 500,
    cardTransitionDuration: 800,
    musicCrossfade: 2500,
    celebrationDelay: 500,
    proposalLineDelay: 2000,
  },

  /* Audio file paths — using public domain classical music */
  audio: {
    tracks: {
      intro: 'https://upload.wikimedia.org/wikipedia/commons/e/eb/Beethoven_Moonlight_1st_movement.ogg', // Beethoven Moonlight Sonata
      emotional: 'https://upload.wikimedia.org/wikipedia/commons/b/be/Clair_de_lune_%28Claude_Debussy%29_Suite_bergamasque.ogg', // Debussy Clair de Lune
      celebration: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Mozart_-_Eine_kleine_Nachtmusik_-_1._Allegro.ogg', // Mozart Eine kleine Nachtmusik
    },
    sfx: {
      sparkle: '/audio/sfx-sparkle.mp3',
      heartPop: '/audio/sfx-heart-pop.mp3',
      whoosh: '/audio/sfx-whoosh.mp3',
      confetti: '/audio/sfx-confetti.mp3',
    },
    defaultVolume: 0.4,
  },

  /* Particle counts — lower for mobile performance */
  particles: {
    stars: { desktop: 200, mobile: 80 },
    hearts: { desktop: 15, mobile: 8 },
    petals: { desktop: 20, mobile: 10 },
    fireflies: { desktop: 30, mobile: 15 },
  },
};

export default theme;

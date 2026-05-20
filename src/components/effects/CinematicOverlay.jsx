/* ============================================
   CINEMATIC OVERLAY — Film grain + vignette
   for cinematic atmosphere
   ============================================ */

const CinematicOverlay = () => {
  return (
    <>
      {/* Film grain */}
      <div className="film-grain" aria-hidden="true" />
      {/* Vignette */}
      <div className="vignette" aria-hidden="true" />
    </>
  );
};

export default CinematicOverlay;

import { useEffect, useRef } from 'react';
import { startSupernova } from '../lib/supernova';
import { prefersReducedMotion } from '../lib/scenes';

// Fundo de ecrã inteiro com a supernova (WebGL) e o grão de filme.
export default function SupernovaCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => startSupernova(canvasRef.current, { reducedMotion: prefersReducedMotion() }), []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="supernova-canvas"
        aria-hidden="true"
      />
      <div
        className="grain"
        aria-hidden="true"
      />
    </>
  );
}

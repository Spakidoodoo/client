// src/hooks/useWavesurfer.js
import { useEffect, useRef } from 'react';
import WaveSurfer from 'wavesurfer.js';

export const useWavesurfer = (containerRef, trackUrl, onReady) => {
  const wavesurferRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ws = WaveSurfer.create({
      container: containerRef.current,
      waveColor: '#ddd',
      progressColor: '#ff4c4c',
      cursorColor: '#333',
      height: 80,
      responsive: true,
    });

    ws.load(trackUrl);

    ws.on('ready', () => {
      if (onReady) onReady(ws);
    });

    wavesurferRef.current = ws;

    return () => {
      ws.destroy();
    };
  }, [trackUrl, containerRef, onReady]);

  return wavesurferRef;
};

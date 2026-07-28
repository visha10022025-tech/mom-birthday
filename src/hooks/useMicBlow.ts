"use client";
import { useCallback, useRef, useState } from "react";

export function useMicBlow(onBlow: () => void) {
  const [listening, setListening] = useState(false);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const rafRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stop = useCallback(() => {
    setListening(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  const start = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      setListening(true);
      setPermissionDenied(false);

      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);

      let sustained = 0;
      function tick() {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        if (avg > 35) {
          sustained += 1;
        } else {
          sustained = Math.max(0, sustained - 1);
        }
        if (sustained > 6) {
          onBlow();
          stop();
          ctx.close();
          return;
        }
        rafRef.current = requestAnimationFrame(tick);
      }
      tick();
    } catch {
      setPermissionDenied(true);
      setListening(false);
    }
  }, [onBlow, stop]);

  return { start, stop, listening, permissionDenied };
}

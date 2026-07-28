"use client";
import { useEffect, useState } from "react";

export function useTypewriter(text: string, active: boolean, speed = 22) {
  const [output, setOutput] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!active) {
      setOutput("");
      setDone(false);
      return;
    }
    let i = 0;
    setOutput("");
    setDone(false);
    const interval = setInterval(() => {
      i++;
      setOutput(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, active, speed]);

  return { output, done };
}

import { useState, useEffect } from "react";

export function useCountdown(hours = 24) {
  const [end] = useState(() => {
    const stored = localStorage.getItem("thyme-countdown-end");
    if (stored) return parseInt(stored);
    const e = Date.now() + hours * 60 * 60 * 1000;
    localStorage.setItem("thyme-countdown-end", e.toString());
    return e;
  });

  const [timeLeft, setTimeLeft] = useState(() => Math.max(0, end - Date.now()));

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(Math.max(0, end - Date.now())), 1000);
    return () => clearInterval(id);
  }, [end]);

  const h = Math.floor(timeLeft / 3600000);
  const m = Math.floor((timeLeft % 3600000) / 60000);
  const s = Math.floor((timeLeft % 60000) / 1000);

  return { hours: h, minutes: m, seconds: s, expired: timeLeft <= 0 };
}

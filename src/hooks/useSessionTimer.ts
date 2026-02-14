import { useEffect, useState } from "react";

const SESSION_KEY = "session_start_time";

/* ---------- Main Hook ---------- */

export const useSessionTimer = () => {
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    let startTime = localStorage.getItem(SESSION_KEY);

    // If no session start time exists, create one
    if (!startTime) {
      startTime = Date.now().toString();
      localStorage.setItem(SESSION_KEY, startTime);
    }

    const interval = setInterval(() => {
      const diff = Date.now() - Number(startTime);
      setDuration(diff);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return duration;
};

/* ---------- Clear Session ---------- */

export const clearSessionTimer = () => {
  localStorage.removeItem(SESSION_KEY);
};

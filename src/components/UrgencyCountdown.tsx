import { useEffect, useState } from "react";

const INITIAL_SECONDS = 5 * 60;

export function formatCountdown(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function UrgencyCountdown() {
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);

  useEffect(() => {
    const endAt = Date.now() + INITIAL_SECONDS * 1000;
    const timerId = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      setSecondsLeft(remaining);
      if (remaining === 0) {
        window.clearInterval(timerId);
      }
    }, 1000);

    return () => window.clearInterval(timerId);
  }, []);

  if (secondsLeft === 0) {
    return (
      <div
        className="urgency-countdown urgency-countdown--ended"
        role="status"
        aria-live="polite"
      >
        <span className="urgency-countdown__dot" aria-hidden="true" />
        <span className="urgency-countdown__label">
          Últimas vagas disponíveis agora
        </span>
      </div>
    );
  }

  return (
    <div
      className="urgency-countdown"
      role="timer"
      aria-live="off"
      aria-label="Vagas liberadas no grupo por tempo limitado"
    >
      <span className="urgency-countdown__dot" aria-hidden="true" />
      <span className="urgency-countdown__label">
        Vagas liberadas no grupo por:
      </span>
      <strong className="urgency-countdown__time">
        {formatCountdown(secondsLeft)}
      </strong>
    </div>
  );
}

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

  const ended = secondsLeft === 0;
  const [minutes, seconds] = formatCountdown(secondsLeft).split(":");
  const progress = (secondsLeft / INITIAL_SECONDS) * 100;

  return (
    <div
      className={`urgency-countdown${ended ? " urgency-countdown--ended" : ""}`}
      role={ended ? "status" : "timer"}
      aria-live={ended ? "polite" : "off"}
    >
      <p className="urgency-countdown__title">
        <span aria-hidden="true">⚡</span>{" "}
        {ended ? "Últimas vagas disponíveis agora" : "Grupo com vagas abertas"}
      </p>

      <div className="urgency-countdown__row">
        <span className="urgency-countdown__label">
          {ended ? "Entre agora antes que feche" : "Entre antes que feche:"}
        </span>
        {!ended && (
          <span
            className="urgency-countdown__clock"
            aria-label={`${Number(minutes)} minutos e ${Number(seconds)} segundos`}
          >
            <span className="urgency-countdown__block" aria-hidden="true">
              <strong>{minutes}</strong>
              <small>min</small>
            </span>
            <span className="urgency-countdown__sep" aria-hidden="true">:</span>
            <span className="urgency-countdown__block" aria-hidden="true">
              <strong>{seconds}</strong>
              <small>seg</small>
            </span>
          </span>
        )}
      </div>

      <div className="urgency-countdown__bar" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

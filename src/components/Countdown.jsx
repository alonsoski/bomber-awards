import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { getTimeLeft, pad2 } from '../utils/countdown.js';

// Objetivo: 1 de enero de 2027 a las 20:00, hora local de quien visita la página.
const TARGET_DATE = new Date(2027, 0, 1, 20, 0, 0);
const TARGET_LABEL = '1 de enero · 20:00 hrs';

const UNITS = [
  { key: 'days', label: 'Días' },
  { key: 'hours', label: 'Horas' },
  { key: 'minutes', label: 'Minutos' },
  { key: 'seconds', label: 'Segundos' },
];

function useCountdown(target) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(target));

  useEffect(() => {
    const tick = () => setTimeLeft(getTimeLeft(target));
    tick();
    const intervalId = window.setInterval(tick, 1000);
    return () => window.clearInterval(intervalId);
  }, [target]);

  return timeLeft;
}

export default function Countdown() {
  const timeLeft = useCountdown(TARGET_DATE);
  const finished = Object.values(timeLeft).every((value) => value === 0);
  const summary = finished
    ? 'La cuenta regresiva para el 1 de enero a las 20:00 horas ha terminado.'
    : `Faltan ${timeLeft.days} días, ${timeLeft.hours} horas, ${timeLeft.minutes} minutos y ${timeLeft.seconds} segundos para el 1 de enero a las 20:00 horas.`;

  return (
    <div className="countdown">
      <div className="countdown__header">
        <span className="eyebrow">Cuenta Regresiva</span>
        <span className="countdown__target">
          <Icon name="hourglass_top" className="countdown__target-icon" />
          {TARGET_LABEL}
        </span>
      </div>

      <div className="countdown__panel" aria-hidden="true">
        {UNITS.map((unit) => (
          <div key={unit.key} className="countdown__unit">
            <span className="countdown__value">{pad2(timeLeft[unit.key])}</span>
            <span className="countdown__label">{unit.label}</span>
          </div>
        ))}
      </div>

      <p className="sr-only" role="timer" aria-live="off">
        {summary}
      </p>
    </div>
  );
}

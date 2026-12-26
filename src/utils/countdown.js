/**
 * Devuelve el tiempo restante hasta `target` desglosado en días, horas,
 * minutos y segundos. Si la fecha objetivo ya pasó, todo queda en cero.
 */
export function getTimeLeft(target, now = Date.now()) {
  const remainingMs = Math.max(0, target.getTime() - now);
  const totalSeconds = Math.ceil(remainingMs / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

/** Rellena con un cero a la izquierda: 5 -> "05". */
export function pad2(value) {
  return String(value).padStart(2, '0');
}

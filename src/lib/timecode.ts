const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");

/** Formats seconds as a SMPTE-style timecode: HH:MM:SS:FF */
export function timecode(seconds: number, fps = 24) {
  const s = Math.max(0, seconds || 0);
  const h = s / 3600;
  const m = (s % 3600) / 60;
  const sec = s % 60;
  const f = (s % 1) * fps;
  return `${pad(h)}:${pad(m)}:${pad(sec)}:${pad(f)}`;
}

/** Short form MM:SS for player durations */
export function shortTime(seconds: number) {
  const s = Math.max(0, seconds || 0);
  return `${pad(s / 60)}:${pad(s % 60)}`;
}

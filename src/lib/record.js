/* A song as a record: one dot for every second, spiraling out from the label, with a bigger dot
   on each minute. Five minutes reaches the rim. Used by the page at build time and in the browser. */
const TURN = Math.PI * (3 - Math.sqrt(5));

export function record(ms) {
  const seconds = Math.min(1200, Math.floor(ms / 1000)), full = Math.max(300, seconds);
  let dots = "", minutes = "";
  for (let i = 1; i <= seconds; i++) {
    const r = Math.sqrt(38 ** 2 + (121 ** 2 - 38 ** 2) * (i / full));
    const dot = `M${(128 + r * Math.sin(i * TURN)).toFixed(1)} ${(128 - r * Math.cos(i * TURN)).toFixed(1)}h0`;
    if (i % 60) dots += dot;
    else minutes += dot;
  }
  return { dots, minutes };
}

export const length = (ms) => {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

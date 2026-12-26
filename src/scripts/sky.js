/* Ventura: the real sun, over the real forecast. Dragging the sun moves through today. */
const TZ = "America/Los_Angeles", LAT = 34.2805, LON = -119.2945;
const card = document.querySelector("#sky"), $ = (s) => card.querySelector(s);
const range = $("input"), back = $("button");
let picked = null, forecast = null, failed = false;

/* Colors live in tokens.css, one list per height of the sun */
const css = getComputedStyle(document.documentElement);
const rgb = (hex) => {
  const h = hex.length === 4 ? "#" + [...hex.slice(1)].map((c) => c + c).join("") : hex; // the build shortens some
  return [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16));
};
const SKIES = [[-1, "night"], [-0.35, "dusk"], [0.04, "sunset"], [0.42, "low"], [1, "noon"]]
  .map(([height, name]) => [height, css.getPropertyValue(`--sky-${name}`).trim().split(/\s+/).map(rgb)]);

/* WMO weather codes: the word, the drawing, and how gray it makes the day */
const weather = (n) =>
  n < 2 ? ["Clear", "clear", 0] : n === 2 ? ["Partly cloudy", "some", 0.15] : n === 3 ? ["Cloudy", "cloudy", 0.55]
  : n < 50 ? ["Foggy", "fog", 0.6] : n < 58 ? ["Drizzle", "rain", 0.6] : n < 70 || (n >= 80 && n < 83) ? ["Rain", "rain", 0.7]
  : n < 90 ? ["Snow", "cloudy", 0.6] : ["Storms", "rain", 0.8];

const say = (min) => {
  const x = Math.round(min), h = Math.floor(x / 60) % 24;
  return `${h % 12 || 12}:${String(x % 60).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
};

/* The date and time in Ventura, wherever the visitor is */
function clock() {
  const now = new Date();
  const t = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: TZ, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" })
    .formatToParts(now).map((p) => [p.type, Number(p.value)]));
  const zone = Math.round((Date.UTC(t.year, t.month - 1, t.day, t.hour, t.minute) - now) / 36e5);
  return { ...t, zone, minutes: t.hour * 60 + t.minute, date: [t.year, t.month, t.day].map((n) => String(n).padStart(2, "0")).join("-") };
}

/* Sunrise and sunset, in minutes after midnight. Worked out here, so it holds when the forecast is down. */
function sunTimes({ year, month, day, zone }) {
  const rad = Math.PI / 180, n = (Date.UTC(year, month - 1, day) - Date.UTC(year, 0, 0)) / 864e5;
  const b = (2 * Math.PI * (n - 81)) / 364, eot = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
  const tilt = 23.44 * rad * Math.sin((2 * Math.PI * (284 + n)) / 365);
  const half = (Math.acos((Math.sin(-0.833 * rad) - Math.sin(LAT * rad) * Math.sin(tilt)) / (Math.cos(LAT * rad) * Math.cos(tilt))) / rad) * 4;
  const noon = 720 - 4 * LON - eot + 60 * zone;
  return { rise: noon - half, set: noon + half };
}

/* The forecast at a minute of today: the current reading when it's now, otherwise between the two nearest hours */
function at(m, date) {
  if (!forecast) return null;
  if (picked === null) return { temp: forecast.current.temperature_2m, code: forecast.current.weather_code };
  const { time, temperature_2m: temps, weather_code: codes } = forecast.hourly;
  const i = time.indexOf(`${date}T${String(Math.floor(m / 60)).padStart(2, "0")}:00`);
  if (i < 0) return null;
  const f = (m % 60) / 60, next = temps[i + 1] ?? temps[i];
  return { temp: temps[i] + (next - temps[i]) * f, code: codes[f < 0.5 ? i : Math.min(i + 1, codes.length - 1)] };
}

function draw() {
  const t = clock(), { rise, set } = sunTimes(t), m = picked ?? t.minutes;
  const lo = Math.round(rise - 40), hi = Math.round(set + 40);
  const p = (m - rise) / (set - rise), up = p >= 0 && p <= 1, sunny = m >= lo && m <= hi;
  const now = at(m, t.date), [word, look, gray] = now ? weather(now.code) : ["", "clear", 0];

  /* Colors for this height of the sun, duller under cloud */
  const e = up ? Math.sin(Math.PI * p) : -Math.min(1, Math.min(Math.abs(m - rise), Math.abs(m - set)) / 70);
  let i = 0;
  while (i < SKIES.length - 2 && e > SKIES[i + 1][0]) i++;
  const f = Math.max(0, Math.min(1, (e - SKIES[i][0]) / (SKIES[i + 1][0] - SKIES[i][0])));
  const colors = SKIES[i][1].map((from, c) => {
    const mix = from.map((v, k) => v + (SKIES[i + 1][1][c][k] - v) * f), l = mix[0] * 0.3 + mix[1] * 0.59 + mix[2] * 0.11;
    return mix.map((v) => Math.round(v + (l - v) * gray));
  });
  colors.forEach((c, k) => card.style.setProperty(`--sky-${k + 1}`, `rgb(${c.join(" ")})`));
  const light = colors[0].map((v) => v / 255).map((v) => (v <= 0.04 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, k) => a + v * [0.2126, 0.7152, 0.0722][k], 0);
  card.style.setProperty("--sky-ink", `var(--sky-ink-${light > 0.182 ? "day" : "night"})`);

  /* The sun sits under the finger that drags it. After dark, the moon waits on the side the sun left by. */
  card.style.setProperty("--x", (sunny ? (m - lo) / (hi - lo) : m < rise ? 0.04 : 0.96).toFixed(4));
  card.style.setProperty("--y", (!sunny ? 0.86 : up ? Math.sin(Math.PI * p) : -Math.min(1, Math.min(Math.abs(m - rise), Math.abs(m - set)) / 20)).toFixed(4));
  card.style.setProperty("--shine", up ? (0.85 * (1 - gray)).toFixed(2) : "0.3");
  card.dataset.look = look;

  const sun = m < rise ? `Sunrise at ${say(rise)}.` : m < set ? `Sunset at ${say(set)}.` : `The sun set at ${say(set)}.`;
  $("h2").textContent = `Ventura, ${say(m)}`;
  $(".temp").textContent = now ? `${Math.round(now.temp)}°` : "";
  $(".line").textContent = now ? `${word}. ${sun}` : failed ? `${sun} The forecast isn’t available right now.` : sun;

  range.min = lo;
  range.max = hi;
  if (picked === null) range.value = m;
  range.setAttribute("aria-valuetext", now ? `${say(m)}, ${Math.round(now.temp)} degrees, ${word.toLowerCase()}` : say(m));
  back.hidden = picked === null;
}

range.addEventListener("input", () => { picked = Number(range.value); draw(); });
back.addEventListener("click", () => { picked = null; draw(); range.focus({ preventScroll: true }); });
setInterval(() => { if (picked === null) draw(); }, 30000);
draw();
card.classList.add("ready");

const load = () =>
  fetch(`https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,weather_code&hourly=temperature_2m,weather_code&temperature_unit=fahrenheit&timezone=${encodeURIComponent(TZ)}&forecast_days=2`)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
    .then((data) => { forecast = data; failed = false; })
    .catch(() => { failed = !forecast; })
    .then(draw);
load();
setInterval(load, 30 * 60000);

/* Links from older versions of the site */
if (["#experience", "#about", "#stack", "#glance"].includes(location.hash)) location.replace("#work");

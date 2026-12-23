/* Ventura, live from Open-Meteo. Also sends old homepage links to their new home on /work/. */
if (["#experience", "#about", "#contact", "#stack", "#glance"].includes(location.hash)) location.replace("/work/" + location.hash);

const $ = (s) => document.querySelector(s);
const TZ = "America/Los_Angeles";
const hour = +new Intl.DateTimeFormat("en-US", { timeZone: TZ, hour: "numeric", hourCycle: "h23" }).format(new Date());
const today = new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date());
const night = hour < 6 || hour >= 18;

/* WMO weather codes, in plain words */
const word = (n) =>
  n < 2 ? "Clear" : n === 2 ? "Partly cloudy" : n === 3 ? "Cloudy" : n < 50 ? "Foggy" : n < 58 ? "Drizzle" : n < 70 || (n >= 80 && n < 83) ? "Rain" : n < 80 || n < 90 ? "Snow" : "Storms";

function show({ current, daily }) {
  const days = daily.time.map((date, i) => ({
    date,
    high: Math.round(daily.temperature_2m_max[i]),
    low: Math.round(daily.temperature_2m_min[i]),
    sky: word(daily.weather_code[i]),
  })).filter((d) => d.date >= today);
  if (!days.length) throw new Error("no forecast");
  const sky = word(current.weather_code);
  $("#wt").textContent = `${sky === "Clear" && !night ? "Sunny" : sky} in Ventura`;
  $("#temp").textContent = `${Math.round(current.temperature_2m)}°`;
  $("#wd").replaceChildren(`High ${days[0].high}°`, document.createElement("br"), `Low ${days[0].low}°`);
  $("#days").replaceChildren(...days.slice(1, 6).map((d) => {
    const li = document.createElement("li"), span = document.createElement("span");
    li.textContent = `${new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short" }).format(new Date(d.date))} ${d.high}°`;
    span.textContent = d.sky;
    li.append(span);
    return li;
  }));
}

fetch("https://api.open-meteo.com/v1/forecast?latitude=34.2805&longitude=-119.2945&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&temperature_unit=fahrenheit&timezone=America%2FLos_Angeles&forecast_days=6")
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
  .then(show)
  .catch(() => { $("#wd").textContent = "The forecast isn’t available right now."; });

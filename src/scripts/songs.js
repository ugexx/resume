/* Swaps in the last four songs played, from /api/songs. If it can't answer, the page keeps the songs it was built with. */
import { record, length } from "../lib/record.js";

const list = document.querySelector("#songs");

function show(songs) {
  [...list.children].forEach((li, i) => {
    const song = songs[i];
    li.hidden = !song;
    if (!song) return;
    const $ = (s) => li.querySelector(s), { dots, minutes } = record(song.ms);
    $("a").href = song.url;
    $("img").src = song.cover;
    $("img").alt = `Album cover: ${song.album}`;
    $(".dots").setAttribute("d", dots);
    $(".minutes").setAttribute("d", minutes);
    $("b").textContent = song.title;
    $(".artist").textContent = song.artist;
    $(".length").textContent = length(song.ms);
  });
  document.querySelector("#songs-note").textContent = "The last four songs I played, one dot for every second.";
}

fetch("/api/songs")
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
  .then(({ songs }) => { if (songs?.length) show(songs); })
  .catch(() => {});

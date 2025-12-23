let startTime = 0;
let elapsedTime = 0;
let running = false;
let lapCount = 1;
const display = document.getElementById("display");
const laps = document.getElementById("laps");
function formatTime(time) {
  const ms = Math.floor((time % 1000) / 10);
  const s = Math.floor((time / 1000) % 60);
  const m = Math.floor((time / 60000) % 60);
  const h = Math.floor(time / 3600000);
  return (
    String(h).padStart(2, "0") + ":" +
    String(m).padStart(2, "0") + ":" +
    String(s).padStart(2, "0") + "." +
    String(ms).padStart(2, "0")
  );
}
function update() {
  if (!running) return;
  elapsedTime = Date.now() - startTime;
  display.textContent = formatTime(elapsedTime);
  requestAnimationFrame(update);
}
function start() {
  if (!running) {
    running = true;
    startTime = Date.now() - elapsedTime;
    requestAnimationFrame(update);
  }
}
function pause() {
  running = false; 
}
function reset() {
  running = false;
  elapsedTime = 0;
  lapCount = 1;
  display.textContent = "00:00:00.00";
  laps.innerHTML = "";
}
function lap() {
  if (!running) return;
  const li = document.createElement("li");
  li.textContent = `Lap ${lapCount}: ${formatTime(elapsedTime)}`;
  laps.appendChild(li);
  lapCount++;
}

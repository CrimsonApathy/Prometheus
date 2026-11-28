/* ===== EDIT YOUR MENU HERE ===== */
const SETTINGS = {
  title: "Menu",      // big heading at the top
  showDate: true,     // today's date next to the title
  showHints: true     // keyboard hint bar at the bottom
};

/* Each button needs a label and desc (the text in the panel on the right).
   Optional:
     link: "https://example.com"          -> opens that page when chosen
     onSelect: (item) => { ...your code } -> runs your own code when chosen
   With neither, a popup just shows the button name. */
const MENU_ITEMS = [
  { label: "Items",  desc: "Check what you're carrying and use it on the spot." },
  { label: "Skills", desc: "Review your abilities and pick the ones to bring along." },
  { label: "Equip",  desc: "Change your gear to get ready for the next fight." },
  { label: "Status", desc: "See your level, stats, and progress at a glance." },
  { label: "Social", desc: "Spend time with friends to grow stronger bonds." },
  { label: "Config", desc: "Adjust the game's settings to how you like to play." }
  // Example with a link:
  // { label: "GitHub", desc: "Visit my profile.", link: "https://github.com" },
  // Example with your own code:
  // { label: "Hello", desc: "Say hi.", onSelect: () => alert("Hello!") },
];
/* ================================= */

const $ = id => document.getElementById(id);
const menu = $("menu"), info = $("info"), wipe = $("wipe"), toast = $("toast");
const tilts = [-4, -2, -5, -3, -4.5, -2.5];   // rotation of each button
const shifts = [0, 26, 8, 34, 14, 40];        // sideways offset of each button
let current = -1, busy = false;

$("title").textContent = SETTINGS.title;
$("hints").style.display = SETTINGS.showHints ? "" : "none";
if (SETTINGS.showDate) {
  const d = new Date();
  $("date").innerHTML = (d.getMonth() + 1) + "/" + d.getDate() +
    "<b>" + d.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase() + "</b>";
} else $("date").style.display = "none";

MENU_ITEMS.forEach((item, i) => {
  const li = document.createElement("li");
  li.style.setProperty("--i", i);
  li.style.setProperty("--rot", tilts[i % tilts.length] + "deg");
  li.style.setProperty("--x", shifts[i % shifts.length] + "px");
  li.innerHTML = '<span class="pointer"></span><button class="item" type="button"></button>';
  const btn = li.querySelector("button");
  btn.textContent = item.label;
  btn.addEventListener("mouseenter", () => select(i));
  btn.addEventListener("focus", () => select(i));
  btn.addEventListener("click", () => activate(i));
  menu.appendChild(li);
});

function select(i) {
  const n = MENU_ITEMS.length;
  i = (i + n) % n;
  if (i === current) return;
  current = i;
  [...menu.children].forEach((li, k) => li.classList.toggle("active", k === i));
  const item = MENU_ITEMS[i];
  $("infoTitle").textContent = item.label;
  $("infoDesc").textContent = item.desc || "";
  $("ghost").textContent = item.label;
  info.classList.remove("pop"); void info.offsetWidth; info.classList.add("pop");
}

function activate(i) {
  if (busy) return;
  busy = true;
  const item = MENU_ITEMS[i];
  wipe.classList.remove("go"); void wipe.offsetWidth; wipe.classList.add("go");
  setTimeout(() => {
    if (item.link) { window.location.href = item.link; return; }
    if (typeof item.onSelect === "function") item.onSelect(item);
    else {
      toast.textContent = item.label + " selected";
      toast.classList.remove("show"); void toast.offsetWidth; toast.classList.add("show");
    }
  }, 380);
  setTimeout(() => { busy = false; }, 900);
}

addEventListener("keydown", e => {
  if (["ArrowDown", "s", "S"].includes(e.key)) { select(current + 1); e.preventDefault(); }
  else if (["ArrowUp", "w", "W"].includes(e.key)) { select(current - 1); e.preventDefault(); }
  else if (e.key === "Enter" || e.key === " ") { activate(current); e.preventDefault(); }
});

select(0);
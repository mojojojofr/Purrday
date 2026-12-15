const $ = (s) => document.querySelector(s);
const pages = [
  [
    "Today",
    "Today",
    "Start with one thing.",
    "Your cat greets you with the next task on your schedule. See the habits you still want to do and start a focus session in one tap.",
    "Pick a name for your cat during setup. We called ours Miso.",
    "#ffdbcb",
  ],
  [
    "Planner",
    "Planner",
    "Give each task a time.",
    "Drop tasks into the inbox or choose a start time and duration. Add subtasks, flag priorities and repeat plans on just the weekdays you want.",
    "See your day in time blocks. Upcoming skips empty days, so the next plan is easy to find.",
    "#f7e1a2",
  ],
  [
    "Focus",
    "Timer",
    "Set your own rhythm.",
    "Turn the two dials to choose how long to focus and how long to rest. Start with a task or use free focus for an unplanned session.",
    "Try 25 minutes of sketching followed by a five-minute break.",
    "#d3e7cd",
  ],
  [
    "Walk",
    "Focus",
    "Miso walks while you work.",
    "The screen clears down to your cat and the countdown. Turn on the optional music or work in silence.",
    "Plan and habit reminders stay quiet during focus. Slide left if you need to stop early.",
    "#ffc6b6",
  ],
  [
    "Rest",
    "Breaks",
    "Time to stretch.",
    "When focus ends, your cat curls up and the rest timer starts. Read a little cat fact while you take a breather.",
    "When you’re ready, start another round or return to Today.",
    "#fff0af",
  ],
  [
    "Habits",
    "Habits",
    "Build a routine that fits.",
    "Pick an emoji and choose specific days or a weekly goal. Set a daily target for habits you repeat, like drinking water.",
    "Tap to log progress, check your streak, and add a separate reminder if you need one.",
    "#d3e7cd",
  ],
  [
    "Journal",
    "Journal",
    "Keep a few words for yourself.",
    "Choose a mood, answer a morning or evening prompt, or jot something down in Notes.",
    "Look back through History to see what was on your mind on a particular day.",
    "#ffdbcb",
  ],
  [
    "Night",
    "Dark mode",
    "A white cat after dark.",
    "Choose Dark from your profile or let Purrday match your phone. Miso changes color so the timer stays easy to follow.",
    "Your sessions and routines stay the same, whichever theme you prefer.",
    "#c7bce9",
  ],
];
let index = 0;
function show(i) {
  index = (i + pages.length) % pages.length;
  const [file, label, title, a, b, color] = pages[index];
  $("#screen").src = "media/" + file + ".png";
  $("#screen").alt = "Purrday " + label + " screen";
  $(".description h3").textContent = title;
  $(".description p").textContent = a;
  $(".description p+p").textContent = b;
  $(".demo").style.setProperty("--halo", color);
  $(".controls span").textContent = index + 1 + " / " + pages.length;
  [...$(".tabs").children].forEach((button, j) =>
    button.setAttribute("aria-pressed", j === index),
  );
}
pages.forEach((page, i) => {
  const el = document.createElement("button");
  el.textContent = page[1];
  el.onclick = () => show(i);
  $(".tabs").append(el);
});
show(0);
$(".controls button").onclick = () => show(index - 1);
$(".controls button:last-child").onclick = () => show(index + 1);
function menu(open) {
  $("#nav").classList.toggle("open", open);
  $(".menu").setAttribute("aria-expanded", open);
  $(".menu").textContent = open ? "×" : "☰";
}
$(".menu").onclick = () => menu(!$("#nav").classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!e.target.closest(".menu")) menu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu(false);
});
document
  .querySelectorAll("[data-get]")
  .forEach((el) => (el.onclick = () => $("dialog").showModal()));
const audio = new Audio();
document.querySelectorAll("[data-sound]").forEach(
  (el) =>
    (el.onclick = async () => {
      $(".playing")?.classList.remove("playing");
      audio.src = "media/" + el.dataset.sound + ".wav";
      el.classList.add("playing");
      audio.onended = () => el.classList.remove("playing");
      try {
        await audio.play();
      } catch {
        el.classList.remove("playing");
      }
    }),
);
$("#copy").onclick = async () => {
  const text = $(".coffee strong");
  try {
    await navigator.clipboard.writeText(text.textContent);
    $("#copy").textContent = "Copied ✓";
    setTimeout(() => ($("#copy").textContent = "Copy UPI ID"), 2200);
  } catch {
    window.getSelection().selectAllChildren(text);
    $(".coffee span").textContent = " ID selected. Copy it to your UPI app.";
  }
};

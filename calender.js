const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

let currentDate = new Date();
let displayMonth = currentDate.getMonth();
let displayYear = currentDate.getFullYear();

function renderWeekdays() {
  document.querySelector(".calendar-weekdays").innerHTML = weekdays
    .map((d) => `<div>${d}</div>`)
    .join("");
}

function renderCalendar(month, year) {
  document.getElementById(
    "month-year"
  ).textContent = `${months[month]} ${year}`;
  const grid = document.querySelector(".calendar-grid");
  grid.innerHTML = "";
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  // Add empty slots for previous month's days to align
  for (let i = 0; i < firstDay; i++) grid.innerHTML += `<div></div>`;
  // Fill actual days
  for (let day = 1; day <= daysInMonth; day++) {
    const isToday =
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear();
    grid.innerHTML += `<div class="${isToday ? "today" : ""}">${day}</div>`;
  }
}

document.getElementById("prev-month").onclick = function () {
  displayMonth--;
  if (displayMonth < 0) {
    displayMonth = 11;
    displayYear--;
  }
  renderCalendar(displayMonth, displayYear);
};
document.getElementById("next-month").onclick = function () {
  displayMonth++;
  if (displayMonth > 11) {
    displayMonth = 0;
    displayYear++;
  }
  renderCalendar(displayMonth, displayYear);
};

renderWeekdays();
renderCalendar(displayMonth, displayYear);

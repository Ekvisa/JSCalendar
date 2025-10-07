const monthsNames = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];
const daysOfWeek = ["пн", "вт", "ср", "чт", "пт", "сб", "вс"];

function getByID(id) {
  return document.getElementById(id);
}

let date = new Date();
let curMonth = date.getMonth();
let curYear = date.getFullYear();
let curDay = date.getDate();
const calendar = getByID("dates");

function showCurMonth() {
  showMonth(curYear, curMonth);
}

function showMonth(year, month) {
  getByID("month").textContent = `${monthsNames[month]} ${year}`;
  let firstDayOfMonth = new Date(year, month, 7).getDay(); // день недели седьмого (т.к. неделя с пн) дня текущего месяца, от 0 до 6
  let lastDayOfMonth = new Date(year, month + 1, 0).getDate(); // число нулевого дня следующего месяца, т.е. последнего день текущего
  let lastDayOfPrevMonth = new Date(year, month, 0).getDate(); // число нулевого дня текущего месяца, т.к. последнего дня предыдущего
  console.log(lastDayOfPrevMonth);

  for (let i = 1; i <= lastDayOfMonth; i++) {
    // Дни предыдущего месяца:
    if (i === 1) {
      let prevMonthDay = lastDayOfPrevMonth - firstDayOfMonth + 1;
      for (let j = 0; j < firstDayOfMonth; j++) {
        let day = document.createElement("li");
        day.textContent = prevMonthDay;
        day.classList.add("inactive");
        calendar.append(day);
        prevMonthDay++;
      }
    }
    // Дни текущего месяца:
    let day = document.createElement("li");
    day.textContent = i;
    day.addEventListener("click", () => {
      paintday(day);
    });
    allDays.push(day);
    if (i === curDay && month === curMonth && year === curYear) {
      day.classList.add("today");
    }
    calendar.append(day);
    // Дни следующего месяца:
    if (i === lastDayOfMonth) {
      let remainDays = new Date(year, month, i).getDay();

      let counter = 1;

      for (remainDays; remainDays < 7; remainDays += 1) {
        let day = document.createElement("li");
        day.textContent = counter;
        day.classList.add("inactive");
        calendar.append(day);
        counter++;
      }
    }
  }
}

let counter = 0;
let allDays = [];
let clickedDays = [];
let betweenDays = [];
function paintday(day) {
  if (counter > 1) {
    counter = 0;
    clickedDays.forEach((item) => (item.style.backgroundColor = "inherit"));
    clickedDays = [];
    betweenDays.forEach((item) => (item.style.backgroundColor = "inherit"));
    betweenDays = [];
  }
  if (clickedDays.length && +day.textContent < +clickedDays[0].textContent) {
    return;
  }
  clickedDays.push(day);
  if (counter === 1) {
    let first = allDays.indexOf(clickedDays[0]);
    let last = allDays.indexOf(clickedDays[1]);
    betweenDays = allDays.slice(first + 1, last);
    betweenDays.forEach((item) => (item.style.backgroundColor = "pink"));
  }

  day.style.backgroundColor = "red";
  counter++;
}

function createCalendar() {
  getByID("next").addEventListener("click", nextMonth);
  getByID("prev").addEventListener("click", prevMonth);
  let title = getByID("week");
  daysOfWeek.forEach((item) => {
    let day = document.createElement("li");
    day.textContent = item;
    title.append(day);
  });
  showCurMonth();
}

function nextMonth() {
  if (curMonth === 11) {
    curMonth = 0;
    curYear++;
  } else curMonth++;
  clearBlock();
  showCurMonth();
}

function prevMonth() {
  console.log("day");
  if (curMonth === 0) {
    curMonth = 11;
    curYear--;
  } else curMonth--;
  clearBlock();
  showCurMonth();
}

function clearBlock() {
  getByID("dates").innerHTML = "";
}

createCalendar();

let showCalendar = false;
getByID("hide").addEventListener("click", () => {
  const calendar = getByID("calendar");
  if (showCalendar) {
    calendar.style.display = "none";
  } else {
    calendar.style.display = "block";
  }
  showCalendar = !showCalendar;
});

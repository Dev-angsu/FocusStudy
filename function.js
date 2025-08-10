// Movable windows logic
document.querySelectorAll(".window").forEach((win) => {
  let isMoving = false,
    offset = {};
  const header = win.querySelector(".window-header");
  header.addEventListener("mousedown", (e) => {
    isMoving = true;
    offset = {
      x: win.offsetLeft - e.clientX,
      y: win.offsetTop - e.clientY,
    };
    document.body.style.userSelect = "none";
  });
  document.addEventListener("mousemove", (e) => {
    if (!isMoving) return;
    win.style.left = e.clientX + offset.x + "px";
    win.style.top = e.clientY + offset.y + "px";
  });
  document.addEventListener("mouseup", () => {
    isMoving = false;
    document.body.style.userSelect = "";
  });
});

// Dock Button Logic
function toggleWindow(id) {
  const win = document.getElementById(id);
  win.classList.toggle("hidden");
}

// Clock Widget
function updateClock() {
  const now = new Date();
  let pad = (n) => (n < 10 ? "0" + n : n);
  document.getElementById("clock-widget").innerHTML = `<b>${pad(
    now.getHours()
  )}:${pad(now.getMinutes())}:${pad(now.getSeconds())} pm</b><br>${pad(
    now.getDate()
  )}/${pad(now.getMonth() + 1)}/${now.getFullYear()}<br>${
    [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ][now.getDay()]
  }`;
}
setInterval(updateClock, 1000);
updateClock();

// --- Stopwatch Logic ---
let stopwatchRunning = false,
  stopwatchStart = 0,
  stopwatchElapsed = 0,
  todayTotal = 0,
  intervalId = null;

function startStopwatch() {
  if (stopwatchRunning) return;
  stopwatchRunning = true;
  stopwatchStart = Date.now() - stopwatchElapsed;
  intervalId = setInterval(() => {
    stopwatchElapsed = Date.now() - stopwatchStart;
    document.getElementById("stopwatch-time").textContent =
      msToTime(stopwatchElapsed);
  }, 100);
}
function resetStopwatch() {
  if (stopwatchRunning) {
    stopwatchRunning = false;
    clearInterval(intervalId);
    todayTotal += stopwatchElapsed;
  }
  stopwatchElapsed = 0;
  document.getElementById("stopwatch-time").textContent = "00:00:00";
  document.getElementById("stopwatch-total").textContent = msToTime(todayTotal);
}
function msToTime(ms) {
  let sec = Math.floor(ms / 1000),
    min = Math.floor(sec / 60),
    hr = Math.floor(min / 60);
  sec %= 60;
  min %= 60;
  return (
    (hr < 10 ? "0" : "") +
    hr +
    ":" +
    (min < 10 ? "0" : "") +
    min +
    ":" +
    (sec < 10 ? "0" : "") +
    sec
  );
}

function toggleVideo() {
  var video = document.getElementById("background-video");
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
}

let selectedBg = "chill.mp4"; // default for video option

function selectBgOption(el, bg) {
  document
    .querySelectorAll(".bg-option")
    .forEach((opt) => opt.classList.remove("selected"));
  el.classList.add("selected");
  selectedBg = bg;
}

function applyBgChange() {
  if (selectedBg.endsWith(".mp4")) {
    removeBgVideo();
    let vid = document.createElement("video");
    vid.id = "bg-video";
    vid.src = selectedBg;
    vid.autoplay = true;
    vid.muted = true;
    vid.loop = true;
    vid.playsInline = true;
    Object.assign(vid.style, {
      position: "fixed",
      top: "0",
      left: "0",
      minWidth: "100vw",
      minHeight: "100vh",
      objectFit: "cover",
      zIndex: "-1",
      pointerEvents: "none",
    });
    document.body.style.backgroundImage = "none";
    document.body.appendChild(vid);
  } else {
    removeBgVideo();
    document.body.style.backgroundImage = `url('${selectedBg}')`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundPosition = "center center";
  }
  toggleWindow("bgbox-window");
}

function removeBgVideo() {
  const oldVid = document.getElementById("bg-video");
  if (oldVid) oldVid.parentNode.removeChild(oldVid);
}

// Basic close for current window
document.querySelectorAll(".mac-btn.close").forEach((btn) => {
  btn.onclick = function () {
    btn.closest(".window").classList.add("hidden");
  };
});

// Minimize or maximize actions can be added similarly

//quotes
$.ajax({
  method: "GET",
  url: "https://api.api-ninjas.com/v1/quotes",
  headers: { "X-Api-Key": "RclWb7fTta2IW9Fsiv5WxQ==UPqkUy8DkF1gaI5p" },
  contentType: "application/json",
  success: function (result) {
    console.log(result);
  },
  error: function ajaxError(jqXHR) {
    console.error("Error: ", jqXHR.responseText);
  },
});

let windowOpens = {}; // Track if opened to position only the first time

function toggleWindow(id) {
  const win = document.getElementById(id);

  if (win.classList.contains("hidden")) {
    // Open (and reposition if first time)
    if (!windowOpens[id]) {
      // Example: open at increasingly staggered positions
      const baseTop = 100,
        baseLeft = 100,
        offset = 40;
      let openCount = Object.keys(windowOpens).length;
      win.style.top = baseTop + offset * openCount + "px";
      win.style.left = baseLeft + offset * openCount + "px";
      windowOpens[id] = true;
    }
    win.classList.remove("hidden");
  } else {
    win.classList.add("hidden");
  }
}

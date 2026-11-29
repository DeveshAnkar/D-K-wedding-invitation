/* ========================================
   DEVESH & KETAKI WEDDING INVITATION
   Interactive Script
   ======================================== */

// -------------------------------------------------------
// 1. IST COUNTDOWN TIMER
// Wedding: 26 January 2027, 08:45:00 IST (UTC+5:30)
// UTC equivalent: 26 Jan 2027 03:15:00 UTC
// -------------------------------------------------------

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

// 26 Jan 2027 08:45:00 IST => 26 Jan 2027 03:15:00 UTC
const WEDDING_UTC_TIMESTAMP = Date.UTC(2027, 0, 26, 3, 15, 0);

const countdownEls = {
  years: document.getElementById("cYears"),
  months: document.getElementById("cMonths"),
  days: document.getElementById("cDays"),
  hours: document.getElementById("cHours"),
  minutes: document.getElementById("cMinutes"),
  seconds: document.getElementById("cSeconds"),
};

function pad(n) {
  return String(Math.max(0, n)).padStart(2, "0");
}

// Compute difference between user's browser local now and the wedding
// target moment (both evaluated in local time => correct across timezones).
function getCountdown() {
  const now = new Date();
  const target = new Date(WEDDING_UTC_TIMESTAMP);

  let years = target.getFullYear() - now.getFullYear();
  let months = target.getMonth() - now.getMonth();
  let days = target.getDate() - now.getDate();
  let hours = target.getHours() - now.getHours();
  let minutes = target.getMinutes() - now.getMinutes();
  let seconds = target.getSeconds() - now.getSeconds();

  if (seconds < 0) { seconds += 60; minutes -= 1; }
  if (minutes < 0) { minutes += 60; hours -= 1; }
  if (hours < 0) { hours += 24; days -= 1; }
  if (days < 0) {
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
    months -= 1;
  }
  if (months < 0) { months += 12; years -= 1; }

  const totalMs = WEDDING_UTC_TIMESTAMP - now.getTime();
  if (totalMs <= 0) {
    return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return { years, months, days, hours, minutes, seconds };
}

function updateCountdown() {
  const c = getCountdown();
  countdownEls.years.textContent = pad(c.years);
  countdownEls.months.textContent = pad(c.months);
  countdownEls.days.textContent = pad(c.days);
  countdownEls.hours.textContent = pad(c.hours);
  countdownEls.minutes.textContent = pad(c.minutes);
  countdownEls.seconds.textContent = pad(c.seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);


// -------------------------------------------------------
// 2. SMOOTH SCROLL NAVIGATION
// -------------------------------------------------------

const scrollBtn = document.getElementById("scrollToCouple");
if (scrollBtn) {
  scrollBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.getElementById("sectionCouple");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

// Map link click tracking
const mapLinks = document.querySelectorAll(".map-link");
mapLinks.forEach((link) => {
  link.addEventListener("click", () => {
    // Could send analytics here
    console.log("Opening Google Maps for navigation");
  });
});


// -------------------------------------------------------
// 3. AOS (Animate On Scroll) INIT
// -------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  AOS.init({
    duration: 800,
    once: true,
    offset: 80,
    easing: "ease-out",
  });
});


// -------------------------------------------------------
// 4. FLOATING MARIGOLD FLOWERS
// -------------------------------------------------------

const flowerEmojis = ["🌸", "🪔", "🌿", "🎋", "💮", "🥀"];
const flowerContainer = document.getElementById("floatingFlowers");

function spawnFlower() {
  const flower = document.createElement("div");
  flower.className = "flower";
  flower.textContent = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];

  const left = Math.random() * 100;
  flower.style.left = left + "vw";

  const duration = 6 + Math.random() * 6;
  flower.style.animationDuration = duration + "s";
  flower.style.animationDelay = Math.random() * 2 + "s";

  flowerContainer.appendChild(flower);

  setTimeout(() => {
    flower.remove();
  }, duration * 1000 + 2000);
}

setInterval(spawnFlower, 900);
for (let i = 0; i < 8; i++) {
  setTimeout(spawnFlower, i * 400);
}


// -------------------------------------------------------
// 5. BACKGROUND AUDIO TOGGLE
// -------------------------------------------------------

const audio = document.getElementById("bgAudio");
const audioToggle = document.getElementById("audioToggle");
let audioPlaying = false;

audioToggle.addEventListener("click", () => {
  if (audioPlaying) {
    audio.pause();
    audioToggle.textContent = "🔇 मंगल ध्वनी बंद करा";
  } else {
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay blocked; user just interacted, retry
        audio.play().catch(() => {});
      });
    }
    audioToggle.textContent = "🔊 मंगल ध्वनी चालू आहे";
  }
  audioPlaying = !audioPlaying;
});


// -------------------------------------------------------
// 6. RSVP FORM
// -------------------------------------------------------

const rsvpSubmit = document.getElementById("rsvpSubmit");
const rsvpForm = document.querySelector(".rsvp-form-card");
const rsvpSuccess = document.getElementById("rsvpSuccess");

if (rsvpSubmit) {
  rsvpSubmit.addEventListener("click", () => {
    const name = document.getElementById("rsvpName").value.trim();
    const attendance = document.getElementById("rsvpAttendance").value;
    const message = document.getElementById("rsvpMessage").value.trim();

    if (!name) {
      alert("कृपया तुमचे नाव भरा.");
      return;
    }

    rsvpSubmit.textContent = "पाठवले जात आहे...";
    rsvpSubmit.disabled = true;

    setTimeout(() => {
      rsvpForm.style.display = "none";
      rsvpSuccess.style.display = "block";
      rsvpSubmit.textContent = "प्रतिसाद पाठवा";
      rsvpSubmit.disabled = false;
    }, 1200);
  });
}

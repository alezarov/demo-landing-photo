const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelectorAll(".nav__link");
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery__item");
const scrollLinks = document.querySelectorAll("[data-scroll-target]");

const applicationForm = document.getElementById("applicationForm");
const appSubmitBtn = document.getElementById("appSubmitBtn");
const appConsent = document.getElementById("appConsent");
const appMessengerRadios = document.querySelectorAll('input[name="messenger"]');

const dateInput = document.getElementById("dateInput");
const calendarBtn = document.getElementById("calendarBtn");
const calendar = document.getElementById("calendar");
const calendarTitle = document.getElementById("calendarTitle");
const calendarDays = document.getElementById("calendarDays");
const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");

let currentDate = new Date();
let selectedDate = null;

const updateAppSubmitState = () => {
  if (!appSubmitBtn) return;
  const messengerChecked = Array.from(appMessengerRadios).some((radio) => radio.checked);
  const consentChecked = appConsent ? appConsent.checked : false;
  appSubmitBtn.disabled = !(messengerChecked && consentChecked);
};

const renderCalendar = () => {
  if (!calendar || !calendarTitle || !calendarDays) return;
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthNames = [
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
  calendarTitle.textContent = `${monthNames[month]} ${year}`;
  calendarDays.innerHTML = "";

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const firstDayIndex = (firstDay.getDay() + 6) % 7;

  for (let i = 0; i < firstDayIndex; i++) {
    const empty = document.createElement("div");
    calendarDays.appendChild(empty);
  }

  for (let day = 1; day <= lastDay.getDate(); day++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "calendar__day";
    btn.textContent = day;
    const isToday =
      day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear();
    if (isToday) btn.classList.add("is-today");
    if (selectedDate && selectedDate.getFullYear() === year && selectedDate.getMonth() === month && selectedDate.getDate() === day) {
      btn.classList.add("is-selected");
    }
    btn.addEventListener("click", () => {
      selectedDate = new Date(year, month, day);
      if (dateInput) {
        const dd = String(day).padStart(2, "0");
        const mm = String(month + 1).padStart(2, "0");
        const yyyy = year;
        dateInput.value = `${dd}.${mm}.${yyyy}`;
      }
      calendar.classList.remove("is-open");
      renderCalendar();
    });
    calendarDays.appendChild(btn);
  }
};

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("is-open");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (nav) nav.classList.remove("is-open");
  });
});

scrollLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("data-scroll-target");
    if (!targetId) return;
    const target = document.getElementById(targetId);
    if (target) {
      event.preventDefault();
      if (nav) nav.classList.remove("is-open");
      target.scrollIntoView({ behavior: "smooth", block: "start" });

      const packageValue = link.getAttribute("data-package");
      if (packageValue) {
        setTimeout(() => {
          const packageRadios = document.querySelectorAll('input[name="package"]');
          packageRadios.forEach((radio) => {
            radio.checked = radio.value === packageValue;
          });
        }, 400);
      }
    }
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("is-active"));
    button.classList.add("is-active");

    const filter = button.dataset.filter;

    galleryItems.forEach((item) => {
      if (filter === "all") {
        item.classList.remove("is-hidden");
        return;
      }

      if (item.dataset.category === filter) {
        item.classList.remove("is-hidden");
      } else {
        item.classList.add("is-hidden");
      }
    });
  });
});

if (appMessengerRadios.length > 0) {
  appMessengerRadios.forEach((radio) => {
    radio.addEventListener("change", updateAppSubmitState);
  });
}

if (appConsent) {
  appConsent.addEventListener("change", updateAppSubmitState);
}

updateAppSubmitState();

if (calendarBtn && calendar) {
  calendarBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    calendar.classList.toggle("is-open");
    renderCalendar();
  });
}

if (prevMonthBtn) {
  prevMonthBtn.addEventListener("click", () => {
    currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
    renderCalendar();
  });
}

if (nextMonthBtn) {
  nextMonthBtn.addEventListener("click", () => {
    currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
    renderCalendar();
  });
}

document.addEventListener("click", (event) => {
  if (calendar && calendarBtn && !calendar.contains(event.target) && !calendarBtn.contains(event.target)) {
    calendar.classList.remove("is-open");
  }
});

renderCalendar();

if (applicationForm) {
  applicationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(applicationForm);
    const name = formData.get("name");
    const packageValue = formData.get("package");
    const dateValue = formData.get("date");
    const messengerValue = formData.get("messenger");

    let message = "Здравствуйте. ";
    if (name && String(name).trim() !== "") {
      message += `Я ${String(name).trim()}. `;
    }
    message += "Хочу обсудить свою съёмку.";

    if (packageValue) {
      message += ` Пакет «${packageValue}».`;
    }

    if (dateValue && String(dateValue).trim() !== "") {
      message += ` Желаемая дата съёмки: ${String(dateValue).trim()}.`;
    }

    let url = "";
    if (messengerValue === "telegram") {
      url = `https://t.me/?text=${encodeURIComponent(message)}`;
    } else if (messengerValue === "whatsapp") {
      url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    } else if (messengerValue === "instagram") {
      url = `https://ig.me/m/?text=${encodeURIComponent(message)}`;
    }

    if (url) {
      window.open(url, "_blank", "noopener");
    } else {
      alert(message);
    }

    if (appConsent) {
      appConsent.checked = false;
    }
    updateAppSubmitState();
  });
}

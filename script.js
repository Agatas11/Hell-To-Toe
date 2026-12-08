// Agata Świrska, Jane Munywoki
// The starting theme is set by the small script in <head> (HTT-02),
// so this file only handles the buttons and the booking form.

/* ---------- Theme toggle (HTT-02, HTT-05) ---------- */
const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const themeLabel = themeToggle.querySelector(".theme-label");
const themeIcon = themeToggle.querySelector(".theme-icon");

function updateThemeButton() {
  // The label says what clicking will do.
  const isDark = root.dataset.theme === "dark";
  themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
  themeIcon.textContent = isDark ? "☀" : "☾";
}

updateThemeButton();

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = nextTheme;
  updateThemeButton();

  try {
    localStorage.setItem("theme", nextTheme);
  } catch (error) {
    // Storage can be blocked (e.g. private browsing). The theme still changes for this visit.
  }
});

/* ---------- Mobile menu (HTT-09) ---------- */
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const menuLinks = document.querySelectorAll("#main-menu a");

function setMenuOpen(isOpen) {
  header.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "Close" : "Menu";
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

// Choosing a link closes the menu
menuLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

// Escape closes the menu and puts focus back on the button
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && header.classList.contains("menu-open")) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

/* ---------- Booking form (HTT-08) ---------- */
const form = document.querySelector("#booking-form");
const successMessage = document.querySelector("#form-success");
const dateInput = document.querySelector("#date");
const photoInput = document.querySelector("#photo");
const photoPreview = document.querySelector("#photo-preview");
const MAX_PHOTO_SIZE = 5 * 1024 * 1024; // 5 MB

// The earliest drop-off day is today
function toDateValue(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}
dateInput.min = toDateValue(new Date());

// Returns an error message for a field, or "" if it's fine
function getError(field) {
  const value = field.value.trim();

  if (field.required && value === "") {
    const messages = {
      name: "Please enter your name.",
      email: "Please enter your email so we can reply.",
      service: "Please choose a service.",
      date: "Please pick a drop-off day.",
      message: "Please tell us what's wrong with your shoes.",
    };
    return messages[field.name];
  }

  if (field.name === "email" && field.validity.typeMismatch) {
    return "This doesn't look like an email address, e.g. name@example.com.";
  }

  if (field.name === "phone" && value !== "" && field.validity.patternMismatch) {
    return "Please enter a phone number with at least 9 digits.";
  }

  if (field.name === "message" && value.length < 10) {
    return "Please write a little more (at least 10 characters).";
  }

  if (field.name === "date" && value !== "") {
    const chosen = new Date(`${value}T12:00:00`);
    if (value < dateInput.min) {
      return "Please pick today or a later day.";
    }
    if (chosen.getDay() === 0) {
      return "We're closed on Sundays. Please pick another day.";
    }
  }

  if (field.name === "photo" && field.files.length > 0) {
    const file = field.files[0];
    if (!file.type.startsWith("image/")) {
      return "Please choose an image file.";
    }
    if (file.size > MAX_PHOTO_SIZE) {
      return "This photo is larger than 5 MB. Please choose a smaller one.";
    }
  }

  return "";
}

function showError(field) {
  const message = getError(field);
  const errorBox = document.querySelector(`#${field.id}-error`);

  errorBox.textContent = message;
  if (message) {
    field.setAttribute("aria-invalid", "true");
  } else {
    field.removeAttribute("aria-invalid");
  }
  return message === "";
}

const fields = form.querySelectorAll("input, select, textarea");

// Check a field when the visitor leaves it, and re-check while they fix it
fields.forEach((field) => {
  // (Empty fields are only flagged on submit, so tabbing past them doesn't nag.)
  field.addEventListener("blur", () => {
    if (field.value.trim() !== "" || field.getAttribute("aria-invalid") === "true") {
      showError(field);
    }
  });
  field.addEventListener("input", () => {
    if (field.getAttribute("aria-invalid") === "true") {
      showError(field);
    }
  });
});

// Show a small preview of the chosen photo
photoInput.addEventListener("change", () => {
  const isValid = showError(photoInput);
  const file = photoInput.files[0];

  if (photoPreview.src) {
    URL.revokeObjectURL(photoPreview.src);
  }

  if (file && isValid) {
    photoPreview.src = URL.createObjectURL(file);
    photoPreview.hidden = false;
  } else {
    photoPreview.removeAttribute("src");
    photoPreview.hidden = true;
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let firstInvalid = null;
  fields.forEach((field) => {
    if (!showError(field) && !firstInvalid) {
      firstInvalid = field;
    }
  });

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  // School project: there is no server, so we only pretend to send the form.
  form.hidden = true;
  successMessage.hidden = false;
  successMessage.focus();
});

// CraftHive practice site: JavaScript
// Each feature checks that its elements exist, so one file works on every page.

// The email the contact form sends to. Change it to a real address.
const CONTACT_EMAIL = "hello@example.com";

// Lets the CSS know JavaScript is running (the phone menu starts closed)
document.documentElement.classList.add("js");


/* ---------- 1. Mobile menu ---------- */
const menuButton = document.querySelector("#menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  // Pressing Escape closes the menu and puts focus back on the button
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
      siteNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.focus();
    }
  });
}


/* ---------- 2. Saved theme (light or dark) ---------- */
const themeButton = document.querySelector("#theme-toggle");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  if (themeButton) {
    themeButton.setAttribute("aria-pressed", String(theme === "dark"));
  }
}

function getSavedTheme() {
  try {
    return localStorage.getItem("theme");
  } catch (error) {
    return null; // storage can be blocked, so fall back to the default
  }
}

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(getSavedTheme() || (prefersDark ? "dark" : "light"));

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const newTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(newTheme);
    try {
      localStorage.setItem("theme", newTheme);
    } catch (error) {
      // ignore: the theme still changes, it just won't be remembered
    }
  });
}


/* ---------- 3. Gallery filter ---------- */
const filterButtons = document.querySelectorAll(".filter-button");
const galleryItems = document.querySelectorAll(".gallery-item");
const galleryStatus = document.querySelector("#gallery-status");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    let shown = 0;

    filterButtons.forEach((other) => {
      other.setAttribute("aria-pressed", String(other === button));
    });

    galleryItems.forEach((item) => {
      const matches = category === "all" || item.dataset.category === category;
      const visible = matches && !item.classList.contains("is-placeholder");
      item.hidden = !visible;
      if (visible) {
        shown++;
      }
    });

    if (galleryStatus) {
      galleryStatus.textContent = `Showing ${shown} ${shown === 1 ? "piece" : "pieces"}.`;
    }
  });
});


/* ---------- 4. Contact form validation ---------- */
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const reasonInput = document.querySelector("#reason");
  const messageInput = document.querySelector("#message");
  const formStatus = document.querySelector("#form-status");

  function showError(input, message) {
    document.querySelector(`#${input.id}-error`).textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  // Returns an error message, or "" when the field is fine
  function checkName() {
    return nameInput.value.trim() === "" ? "Please enter your name." : "";
  }

  function checkEmail() {
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
    return looksLikeEmail ? "" : "Please enter a valid email address.";
  }

  function checkMessage() {
    return messageInput.value.trim().length < 10 ? "Please write at least 10 characters." : "";
  }

  // Clear an error as soon as the person starts fixing it
  [nameInput, emailInput, messageInput].forEach((input) => {
    input.addEventListener("input", () => showError(input, ""));
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";

    const nameError = checkName();
    const emailError = checkEmail();
    const messageError = checkMessage();

    showError(nameInput, nameError);
    showError(emailInput, emailError);
    showError(messageInput, messageError);

    // Move focus to the first field with a problem
    if (nameError) { nameInput.focus(); return; }
    if (emailError) { emailInput.focus(); return; }
    if (messageError) { messageInput.focus(); return; }

    // All good: open the visitor's email app with the message filled in
    const subject = encodeURIComponent(`${reasonInput.value} (from ${nameInput.value.trim()})`);
    const body = encodeURIComponent(
      `${messageInput.value.trim()}\n\nName: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    formStatus.textContent = "Your email app should open with the message ready to send.";
  });
}


/* ---------- 5. Frame preview tool ---------- */
const photoInput = document.querySelector("#photo-input");

if (photoInput) {
  const colourSelect = document.querySelector("#frame-colour");
  const widthSelect = document.querySelector("#frame-width");
  const previewFrame = document.querySelector("#preview-frame");
  const previewImage = document.querySelector("#preview-image");
  const previewEmpty = document.querySelector("#preview-empty");
  const previewStatus = document.querySelector("#preview-status");
  let currentUrl = null;

  function updateFrame() {
    previewFrame.style.setProperty("--frame-color", colourSelect.value);
    previewFrame.style.setProperty("--frame-width", widthSelect.value);
  }

  colourSelect.addEventListener("change", updateFrame);
  widthSelect.addEventListener("change", updateFrame);

  photoInput.addEventListener("change", () => {
    const file = photoInput.files[0];
    previewStatus.textContent = "";

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      previewStatus.textContent = "Please choose an image file (for example a JPG or PNG).";
      return;
    }

    // Free the memory used by the previous photo
    if (currentUrl) {
      URL.revokeObjectURL(currentUrl);
    }

    // The photo is only shown in this browser. It is not uploaded anywhere.
    currentUrl = URL.createObjectURL(file);
    previewImage.src = currentUrl;
    previewImage.hidden = false;
    previewEmpty.hidden = true;
    previewStatus.textContent = "Photo added to the preview.";
  });

  updateFrame();
}
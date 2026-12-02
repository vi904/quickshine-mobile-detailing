// ==============================================================
// 1. DOM ELEMENTS
// ==============================================================
const menuButton = document.querySelector(".menu-toggle");
const menuContainer = document.querySelector(".header-menu");

const menuLinks = document.querySelectorAll(".header-menu a");
const navigationLinks = document.querySelectorAll("#primary-navigation a");

const formFeedback = document.querySelector("#form-feedback");
const btnResetForm = document.querySelector("#btn-reset-form");
const quoteForm = document.querySelector("#quote-form");

const fullNameInput = document.querySelector("#full-name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const vehicleTypeInput = document.querySelector("#vehicle-type");
const packageSelectInput = document.querySelector("#package-select");
const preferredDateInput = document.querySelector("#service-date");
const locationInput = document.querySelector("#location");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const vehicleError = document.querySelector("#vehicle-error");
const packageError = document.querySelector("#package-error");
const dateError = document.querySelector("#date-error");
const locationError = document.querySelector("#location-error");

const accordionBtns = document.querySelectorAll(".faq-question");

const allInternalLinks = document.querySelectorAll('a[href^="#"]');

// Smart Cross-Device Email Handler
const smartEmailLink = document.querySelector("#smart-email-link");

// ==============================================================
// 2. APPLICATION STATES
// ==============================================================
const DRAFT_KEY = "quickshine_quote_draft";

let isOpen = false;
let currentActiveLink = null;
let fadeTimer = null;

// ==============================================================
// 3. STATE ACTIONS
// ==============================================================
function openMenu() {
  isOpen = true;
  menuContainer.classList.add("is-open");
  menuButton.setAttribute("aria-expanded", "true");
  menuButton.setAttribute("aria-label", "Close navigation menu");
}

function closeMenu() {
  isOpen = false;
  menuContainer.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
}

function toggleMenu() {
  if (!isOpen) {
    openMenu();
  } else {
    closeMenu();
  }
}

function handleKeyDown(event) {
  if (isOpen && (event.key === "Escape" || event.key === "Esc")) {
    closeMenu();
    menuButton.focus(); // This line returns focus to the menuButton using the .focus() method
  }
}

function clearActiveNavLink() {
  if (fadeTimer) {
    clearTimeout(fadeTimer);
    fadeTimer = null;
  }
  if (currentActiveLink) {
    currentActiveLink.classList.remove("is-active");
    currentActiveLink = null;
  }
}

function activateNavLink(navLink) {
  if (!navLink) return;

  // Clear any existing active link and cancel its timer
  clearActiveNavLink();

  // Activate the new link
  currentActiveLink = navLink;
  currentActiveLink.classList.add("is-active");

  // Start fresh 5-second countdown to clear it
  fadeTimer = setTimeout(clearActiveNavLink, 5000);
}

function isValidEmail(email) {
  // Checks for: text + @ + text + . + text
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

function showError(inputElement, errorElement, message) {
  inputElement.classList.add("has-error");
  errorElement.textContent = message;
}

function clearError(inputElement, errorElement) {
  inputElement.classList.remove("has-error");
  errorElement.textContent = "";
}

function handleFormSubmit(event) {
  event.preventDefault();

  // Action state for form validation.
  let isFormValid = true;

  // Name Validation.
  if (fullNameInput.value.trim() === "") {
    isFormValid = false;
    showError(fullNameInput, nameError, "Please enter your full name.");
  } else {
    clearError(fullNameInput, nameError);
  }

  // Email vaidation.
  if (emailInput.value.trim() === "") {
    showError(emailInput, emailError, "Please enter your email.");
    isFormValid = false;
  } else if (!isValidEmail(emailInput.value.trim())) {
    isFormValid = false;
    showError(emailInput, emailError, "Please enter a valid email address.");
  } else {
    clearError(emailInput, emailError);
  }

  // Phone validation.
  if (phoneInput.value.trim() === "") {
    showError(phoneInput, phoneError, "Please enter your phone number.");
    isFormValid = false;
  } else {
    clearError(phoneInput, phoneError);
  }

  // Vehicle type validation
  if (vehicleTypeInput.value.trim() === "") {
    showError(vehicleTypeInput, vehicleError, "Please select a vehicle type.");
    isFormValid = false;
  } else {
    clearError(vehicleTypeInput, vehicleError);
  }

  // Package validation.
  if (packageSelectInput.value.trim() === "") {
    showError(packageSelectInput, packageError, "Please select a package.");
    isFormValid = false;
  } else {
    clearError(packageSelectInput, packageError);
  }

  // Date validation.
  if (preferredDateInput.value.trim() === "") {
    showError(preferredDateInput, dateError, "Please enter a date.");
    isFormValid = false;
  } else {
    clearError(preferredDateInput, dateError);
  }

  // Location validation.
  if (locationInput.value.trim() === "") {
    showError(
      locationInput,
      locationError,
      "Please enter a location or address.",
    );
    isFormValid = false;
  } else {
    clearError(locationInput, locationError);
  }

  // If all validation are passed.
  if (isFormValid) {
    quoteForm.style.display = "none";
    formFeedback.classList.remove("is-hidden");

    quoteForm.reset();
    localStorage.removeItem(DRAFT_KEY);
  }
}

function handleAnotherFormSubmit() {
  quoteForm.style.display = "flex";
  formFeedback.classList.add("is-hidden");
  quoteForm.reset();
}

function handleAccordionToggle(event) {
  const clickedButton = event.currentTarget;
  const faqItem = clickedButton.closest(".faq-item");

  // Toggle .is-open on the clicked card and grab the boolean result
  const isNowOpen = faqItem.classList.toggle("is-open");

  // Synchronize accessibility on the clicked button
  clickedButton.setAttribute("aria-expanded", isNowOpen);
}

function saveDraft() {
  const draft = {
    fullName: fullNameInput.value,
    email: emailInput.value,
    phone: phoneInput.value,
    vehicleType: vehicleTypeInput.value,
    packageSelect: packageSelectInput.value,
    serviceDate: preferredDateInput.value,
    location: locationInput.value,
    notes: document.querySelector("#notes")
      ? document.querySelector("#notes").value
      : "",
  };

  localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
}

function loadDraft() {
  const savedData = localStorage.getItem(DRAFT_KEY);
  if (!savedData) return; // Nothing saved, exit early

  try {
    const draft = JSON.parse(savedData);
    if (draft.fullName) fullNameInput.value = draft.fullName;
    if (draft.email) emailInput.value = draft.email;
    if (draft.phone) phoneInput.value = draft.phone;
    if (draft.vehicleType) vehicleTypeInput.value = draft.vehicleType;
    if (draft.packageSelect) packageSelectInput.value = draft.packageSelect;
    if (draft.serviceDate) preferredDateInput.value = draft.serviceDate;
    if (draft.location) locationInput.value = draft.location;

    const notesInput = document.querySelector("#notes");
    if (notesInput && draft.notes) notesInput.value = draft.notes;
  } catch (error) {
    console.error("Could not load form draft:", error);
  }
}

function initSmartEmail() {
  if (!smartEmailLink) return;

  smartEmailLink.addEventListener("click", (event) => {
    // Detect mobile or tablet devices
    const isMobileDevice = /Android|iPhone|iPad|iPod/i.test(
      navigator.userAgent,
    );

    if (!isMobileDevice) {
      // Laptop/Desktop: Prevent silent Windows failure and open Gmail web compose in a new tab
      event.preventDefault();
      window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=akandevictor89@gmail.com",
        "_blank",
      );
    }
    // If mobile/tablet: does nothing here, allowing the phone's native mailto: to open!
  });
}

// ==============================================================
// 4. EVENT LISTENERS
// ==============================================================
menuButton.addEventListener("click", toggleMenu);

menuLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

/* Here, no matter where the user's cursor or focus happens to be on the entire page
the  program can hear the Escape key press.*/
document.addEventListener("keydown", handleKeyDown);

// Connect all internal anchor links to the header navigation
allInternalLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const targetHref = link.getAttribute("href"); // e.g. "#services"

    // Find the corresponding link in the header navigation
    const matchingHeaderLink = document.querySelector(
      `#primary-navigation a[href="${targetHref}"]`,
    );

    // If there is a matching link in the header, activate its underline!
    if (matchingHeaderLink) {
      activateNavLink(matchingHeaderLink);
    } else {
      // If clicking a destination not in the header (like #quote),
      // immediately remove any existing underline!
      clearActiveNavLink();
    }
  });
});

quoteForm.addEventListener("submit", handleFormSubmit);

btnResetForm.addEventListener("click", handleAnotherFormSubmit);

accordionBtns.forEach((accordionBtn) => {
  accordionBtn.addEventListener("click", handleAccordionToggle);
});

// Event Bubbling for input and change events on the form to save draft data.
// Every time anything changes inside the form, the form hears it!
quoteForm.addEventListener("input", saveDraft);
quoteForm.addEventListener("change", saveDraft);

// Event Listeners with thier actions.
fullNameInput.addEventListener("input", () => {
  if (
    fullNameInput.classList.contains("has-error") &&
    fullNameInput.value.trim() !== ""
  ) {
    clearError(fullNameInput, nameError);
  }
});

locationInput.addEventListener("input", () => {
  if (
    locationInput.classList.contains("has-error") &&
    locationInput.value.trim() !== ""
  ) {
    clearError(locationInput, locationError);
  }
});

phoneInput.addEventListener("input", () => {
  if (
    phoneInput.classList.contains("has-error") &&
    phoneInput.value.trim() !== ""
  ) {
    clearError(phoneInput, phoneError);
  }
});

emailInput.addEventListener("input", () => {
  if (emailInput.classList.contains("has-error")) {
    if (
      emailInput.value.trim() !== "" &&
      isValidEmail(emailInput.value.trim())
    ) {
      clearError(emailInput, emailError);
    }
  }
});

vehicleTypeInput.addEventListener("change", () => {
  if (
    vehicleTypeInput.classList.contains("has-error") &&
    vehicleTypeInput.value.trim() !== ""
  ) {
    clearError(vehicleTypeInput, vehicleError);
  }
});

packageSelectInput.addEventListener("change", () => {
  if (
    packageSelectInput.classList.contains("has-error") &&
    packageSelectInput.value.trim() !== ""
  ) {
    clearError(packageSelectInput, packageError);
  }
});

preferredDateInput.addEventListener("change", () => {
  if (
    preferredDateInput.classList.contains("has-error") &&
    preferredDateInput.value.trim() !== ""
  ) {
    clearError(preferredDateInput, dateError);
  }
});

// ==============================================================
// 6. INITIALIZATION
// ==============================================================
loadDraft();
initSmartEmail();

const yearSpan = document.querySelector("#current-year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ==============================================================
// 1. CONSTANTS & CONFIGURATION
// ==============================================================
const DRAFT_KEY = "quickshine_quote_draft_v1.1";
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyKLptfJPON876B3qDFgl4fTCidTsI5UqSyYEMUGG2XtPjtr0lvjByb0Qg0Iz1Wu5ebuw/exec";
const BUSINESS_WHATSAPP_NUMBER = "2349115233089";

// ==============================================================
// 2. DOM ELEMENTS
// ==============================================================
const menuButton = document.querySelector(".menu-toggle");
const menuContainer = document.querySelector(".header-menu");

const menuLinks = document.querySelectorAll(".header-menu a");
const navigationLinks = document.querySelectorAll("#primary-navigation a");

const formFeedback = document.querySelector("#form-feedback");
const btnResetForm = document.querySelector("#btn-reset-form");
const quoteForm = document.querySelector("#quote-form");
const formSubmitBtn = document.querySelector(".form-submit-btn");
const btnWhatsAppConfirm = document.querySelector("#btn-whatsapp-confirm");

const fullNameInput = document.querySelector("#full-name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const vehicleTypeInput = document.querySelector("#vehicle-type");
const packageSelectInput = document.querySelector("#package-select");
const preferredDateInput = document.querySelector("#service-date");
const locationInput = document.querySelector("#location");
const notesInput = document.querySelector("#notes");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const vehicleError = document.querySelector("#vehicle-error");
const packageError = document.querySelector("#package-error");
const dateError = document.querySelector("#date-error");
const locationError = document.querySelector("#location-error");

const accordionBtns = document.querySelectorAll(".faq-question");
const allInternalLinks = document.querySelectorAll('a[href^="#"]');
const packageCtaButtons = document.querySelectorAll(".package-btn");
const smartEmailLink = document.querySelector("#smart-email-link");
const yearSpan = document.querySelector("#current-year");

// ==============================================================
// 3. APPLICATION STATE
// ==============================================================
let isOpen = false;
let currentActiveLink = null;
let fadeTimer = null;

// ==============================================================
// 4. NAVIGATION & ACTIVE STATE ACTIONS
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

// ==============================================================
// 5. VALIDATION HELPER FUNCTIONS
// ==============================================================
function isValidEmail(email) {
  // Checks for: text + @ + text + . + text
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

// Nigerian phone validation: local (080..., 091...) or international (+234...)
function isValidNigerianPhone(phone) {
  const cleaned = phone.replace(/[\s\-\(\)]/g, "");
  const nigerianPhonePattern = /^(?:\+?234|0)[789][01]\d{8}$/;
  return nigerianPhonePattern.test(cleaned);
}

// 1. Validates: Letters and spaces only. Hyphens allowed ONLY strictly between letters.
function isValidFullName(name) {
  const trimmed = name.trim();
  if (trimmed.length < 2) return false;

  // Regex breakdown:
  // ^[A-Za-z]+           -> Starts with letters
  // (?:-[A-Za-z]+)*      -> Allows hyphen followed immediately by letters (no trailing hyphen)
  // (?:\s+[A-Za-z]+...)* -> Allows space-separated words following the exact same pattern
  const namePattern =
    /^[A-Za-z]+(?:-[A-Za-z]+)*(?:\s+[A-Za-z]+(?:-[A-Za-z]+)*)*$/;
  return namePattern.test(trimmed);
}

// 2. Normalization: Collapses extra spaces and converts to proper Title Case
function normalizeName(name) {
  return name
    .trim()
    .replace(/\s+/g, " ") // Collapse multiple spaces into a single space
    .split(" ")
    .map((word) => {
      // Handles hyphenated words properly: "mary-jane" -> "Mary-Jane"
      return word
        .split("-")
        .map((part) =>
          part
            ? part.charAt(0).toUpperCase() + part.slice(1).toLowerCase()
            : "",
        )
        .join("-");
    })
    .join(" ");
}

function showError(inputElement, errorElement, message) {
  inputElement.classList.add("has-error");
  inputElement.setAttribute("aria-invalid", "true");
  errorElement.textContent = message;
}

function clearError(inputElement, errorElement) {
  inputElement.classList.remove("has-error");
  inputElement.removeAttribute("aria-invalid");
  errorElement.textContent = "";
}

// ==============================================================
// 6. LOCAL STORAGE PERSISTENCE (SAFE SERIALIZATION)
// ==============================================================
function saveDraft() {
  try {
    const draft = {
      fullName: fullNameInput.value,
      email: emailInput.value,
      phone: phoneInput.value,
      vehicleType: vehicleTypeInput.value,
      packageSelect: packageSelectInput.value,
      serviceDate: preferredDateInput.value,
      location: locationInput.value,
      notes: notesInput ? notesInput.value : "",
    };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch (error) {
    // Fail silently in restricted storage or private browsing mode
    console.warn("Storage quota exceeded or storage blocked:", error);
  }
}

function loadDraft() {
  try {
    const savedData = localStorage.getItem(DRAFT_KEY);
    if (!savedData) return; // Nothing saved, exit early

    const draft = JSON.parse(savedData);
    if (draft.fullName) fullNameInput.value = draft.fullName;
    if (draft.email) emailInput.value = draft.email;
    if (draft.phone) phoneInput.value = draft.phone;
    if (draft.vehicleType) vehicleTypeInput.value = draft.vehicleType;
    if (draft.packageSelect) packageSelectInput.value = draft.packageSelect;
    if (draft.serviceDate) preferredDateInput.value = draft.serviceDate;
    if (draft.location) locationInput.value = draft.location;
    if (notesInput && draft.notes) notesInput.value = draft.notes;
  } catch (error) {
    console.warn("Could not load form draft:", error);
  }
}

function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch (error) {
    console.warn("Could not remove draft:", error);
  }
}

// ==============================================================
// 7. FORM SUBMISSION & BACKEND INTEGRATION
// ==============================================================
async function handleFormSubmit(event) {
  event.preventDefault();

  let isFormValid = true;
  let firstInvalidInput = null;

  // 1. Full Name Validation with Normalization
  if (fullNameInput.value.trim() === "") {
    showError(fullNameInput, nameError, "Please enter your full name.");
    isFormValid = false;
    firstInvalidInput = firstInvalidInput || fullNameInput;
  } else if (!isValidFullName(fullNameInput.value)) {
    showError(
      fullNameInput,
      nameError,
      "Please enter letters only. Numbers and symbols are not allowed, and hyphens can only be between letters.",
    );
    isFormValid = false;
    firstInvalidInput = firstInvalidInput || fullNameInput;
  } else {
    // Client passed validation -> auto-normalize their casing immediately
    fullNameInput.value = normalizeName(fullNameInput.value);
    clearError(fullNameInput, nameError);
  }

  // 2. Email Validation
  if (emailInput.value.trim() === "") {
    showError(emailInput, emailError, "Please enter your email address.");
    isFormValid = false;
    firstInvalidInput = firstInvalidInput || emailInput;
  } else if (!isValidEmail(emailInput.value.trim())) {
    showError(emailInput, emailError, "Please enter a valid email address.");
    isFormValid = false;
    firstInvalidInput = firstInvalidInput || emailInput;
  } else {
    clearError(emailInput, emailError);
  }

  // 3. Nigerian Phone Validation
  if (phoneInput.value.trim() === "") {
    showError(phoneInput, phoneError, "Please enter your phone number.");
    isFormValid = false;
    firstInvalidInput = firstInvalidInput || phoneInput;
  } else if (!isValidNigerianPhone(phoneInput.value.trim())) {
    showError(
      phoneInput,
      phoneError,
      "Please enter a valid Nigerian phone number (e.g. 0911 523 3089 or +234...).",
    );
    isFormValid = false;
    firstInvalidInput = firstInvalidInput || phoneInput;
  } else {
    clearError(phoneInput, phoneError);
  }

  // 4. Vehicle Type Validation
  if (vehicleTypeInput.value.trim() === "") {
    showError(vehicleTypeInput, vehicleError, "Please select a vehicle type.");
    isFormValid = false;
    firstInvalidInput = firstInvalidInput || vehicleTypeInput;
  } else {
    clearError(vehicleTypeInput, vehicleError);
  }

  // 5. Package Selection Validation
  if (packageSelectInput.value.trim() === "") {
    showError(packageSelectInput, packageError, "Please select a package.");
    isFormValid = false;
    firstInvalidInput = firstInvalidInput || packageSelectInput;
  } else {
    clearError(packageSelectInput, packageError);
  }

  // 6. Date Validation (Must not be in the past)
  const todayStr = new Date().toISOString().split("T")[0];
  if (preferredDateInput.value.trim() === "") {
    showError(
      preferredDateInput,
      dateError,
      "Please choose your preferred date.",
    );
    isFormValid = false;
    firstInvalidInput = firstInvalidInput || preferredDateInput;
  } else if (preferredDateInput.value < todayStr) {
    showError(
      preferredDateInput,
      dateError,
      "Please select today or a future date.",
    );
    isFormValid = false;
    firstInvalidInput = firstInvalidInput || preferredDateInput;
  } else {
    clearError(preferredDateInput, dateError);
  }

  // 7. Service Location Validation
  if (locationInput.value.trim() === "") {
    showError(
      locationInput,
      locationError,
      "Please enter your service address in Lagos.",
    );
    isFormValid = false;
    firstInvalidInput = firstInvalidInput || locationInput;
  } else {
    clearError(locationInput, locationError);
  }

  // If validation failed, smoothly scroll to and focus the first error
  if (!isFormValid) {
    if (firstInvalidInput) {
      firstInvalidInput.scrollIntoView({ behavior: "smooth", block: "center" });
      firstInvalidInput.focus();
    }
    return;
  }

  // ==============================================================
  // ASYNCHRONOUS SUBMISSION TO GOOGLE APPS SCRIPT
  // ==============================================================
  const originalBtnText = formSubmitBtn.textContent;
  formSubmitBtn.disabled = true;
  formSubmitBtn.textContent = "Logging Your Request...";

  try {
    const formData = new FormData(quoteForm);

    // Send payload to Google Sheets & Email Dispatcher
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: formData,
      mode: "no-cors", // Google Apps Script redirects require no-cors for static client fetch
    });

    // Generate Dynamic WhatsApp Handoff Link
    const packageName =
      packageSelectInput.options[packageSelectInput.selectedIndex].text;
    const waMessage =
      `Hello QuickShine! I just submitted a quote request:%0A%0A` +
      `*Name:* ${encodeURIComponent(fullNameInput.value.trim())}%0A` +
      `*Package:* ${encodeURIComponent(packageName)}%0A` +
      `*Vehicle:* ${encodeURIComponent(vehicleTypeInput.value.toUpperCase())}%0A` +
      `*Date:* ${encodeURIComponent(preferredDateInput.value)}%0A` +
      `*Location:* ${encodeURIComponent(locationInput.value.trim())}%0A%0A` +
      `Looking forward to confirming my appointment!`;

    if (btnWhatsAppConfirm) {
      btnWhatsAppConfirm.href = `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${waMessage}`;
    }

    // Display confirmation feedback & clear stored draft
    quoteForm.style.display = "none";
    formFeedback.classList.remove("is-hidden");
    quoteForm.reset();
    clearDraft();
  } catch (error) {
    console.error("Submission error:", error);
    alert(
      "Notice: There was a network issue reaching the server, but your details were preserved. You can also chat directly on WhatsApp.",
    );
  } finally {
    formSubmitBtn.disabled = false;
    formSubmitBtn.textContent = originalBtnText;
  }
}

function handleAnotherFormSubmit() {
  quoteForm.style.display = "flex";
  formFeedback.classList.add("is-hidden");
  quoteForm.reset();
  clearDraft();
}

// ==============================================================
// 8. INTERACTIVE ACCORDION & PACKAGE CTAS
// ==============================================================
function handleAccordionToggle(event) {
  const clickedButton = event.currentTarget;
  const faqItem = clickedButton.closest(".faq-item");

  // Toggle .is-open on the clicked card and grab the boolean result
  const isNowOpen = faqItem.classList.toggle("is-open");

  // Synchronize accessibility on the clicked button
  clickedButton.setAttribute("aria-expanded", isNowOpen);
}

// Package CTA Button handler: pre-selects the dropdown in the form
function handlePackageCtaClick(event) {
  const button = event.currentTarget;
  const packageKey = button.getAttribute("data-package");
  if (!packageKey) return;

  packageSelectInput.value = packageKey;
  clearError(packageSelectInput, packageError);
  saveDraft();
}

// Smart Email Link Handler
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

// Package Selection Buttons (Pre-populates form)
packageCtaButtons.forEach((btn) => {
  btn.addEventListener("click", handlePackageCtaClick);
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

// Real-time inline error clearing on keystroke/change
fullNameInput.addEventListener("input", () => {
  if (fullNameInput.classList.contains("has-error")) {
    const val = fullNameInput.value.trim();
    if (val === "") {
      showError(fullNameInput, nameError, "Please enter your full name.");
    } else if (!isValidFullName(val)) {
      showError(
        fullNameInput,
        nameError,
        "Please enter letters only. Numbers and symbols are not allowed, and hyphens can only be between letters.",
      );
    } else {
      clearError(fullNameInput, nameError);
    }
  }
});

fullNameInput.addEventListener("blur", () => {
  if (isValidFullName(fullNameInput.value)) {
    fullNameInput.value = normalizeName(fullNameInput.value);
    saveDraft();
  }
});

emailInput.addEventListener("input", () => {
  // If the field is currently in an error state, validate as the user types
  if (emailInput.classList.contains("has-error")) {
    const val = emailInput.value.trim();
    if (val === "") {
      showError(emailInput, emailError, "Please enter your email address.");
    } else if (!isValidEmail(val)) {
      showError(emailInput, emailError, "Please enter a valid email address.");
    } else {
      clearError(emailInput, emailError);
    }
  }
});

phoneInput.addEventListener("input", () => {
  // If the field is currently in an error state, validate as the user types
  if (phoneInput.classList.contains("has-error")) {
    const val = phoneInput.value.trim();
    if (val === "") {
      showError(phoneInput, phoneError, "Please enter your phone number.");
    } else if (!isValidNigerianPhone(val)) {
      showError(
        phoneInput,
        phoneError,
        "Please enter a valid Nigerian phone number (e.g. 0911 523 3089 or +234...).",
      );
    } else {
      clearError(phoneInput, phoneError);
    }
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
  const todayStr = new Date().toISOString().split("T")[0];
  if (
    preferredDateInput.classList.contains("has-error") &&
    preferredDateInput.value >= todayStr
  ) {
    clearError(preferredDateInput, dateError);
  }
});

// ==============================================================
// 6. INITIALIZATION
// ==============================================================
loadDraft();
initSmartEmail();

// Set date picker minimum date to today (disables past dates)
if (preferredDateInput) {
  preferredDateInput.min = new Date().toISOString().split("T")[0];
}

// Dynamic Copyright Year
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ==================================================
// Registration Form Validation
// Day 27 - Forms & JavaScript Validation
// ==================================================
// All the behaviour is here. The HTML has no inline event handlers.


// ---------- SELECT THE ELEMENTS ----------
const registrationForm = document.querySelector("#registration-form");
const fullNameInput = document.querySelector("#full-name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirm-password");
const formMessage = document.querySelector("#form-message");

const allInputs = [fullNameInput, emailInput, passwordInput, confirmPasswordInput];
const minimumPasswordLength = 8;


// ---------- HELPER FUNCTIONS ----------

// Shows an error under one field. Each input has an error paragraph with the id "<input id>-error"
function showError(input, message) {
    document.querySelector("#" + input.id + "-error").textContent = message;
    input.setAttribute("aria-invalid", "true");   // the CSS turns the border red, and screen readers announce it
}

// Removes the error from one field
function clearError(input) {
    document.querySelector("#" + input.id + "-error").textContent = "";
    input.removeAttribute("aria-invalid");
}

// Returns true if the text looks like an email: something@something.something with no spaces
function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

// Shows a message for the whole form, in either the "success" or "error" style
function showFormMessage(message, type) {
    formMessage.textContent = message;   // textContent is safe: it never treats the text as HTML
    formMessage.classList.remove("message-success", "message-error");
    formMessage.classList.add("message-" + type);
}

// Hides the message for the whole form
function clearFormMessage() {
    formMessage.textContent = "";
    formMessage.classList.remove("message-success", "message-error");
}


// ---------- VALIDATION ----------
// Checks every field, shows an error for each one that fails, and returns true only if all are valid
function validateForm() {
    let isFormValid = true;

    // trim() removes spaces at the start and end, so "   " counts as empty
    const fullName = fullNameInput.value.trim();
    const email = emailInput.value.trim();
    // Passwords are not trimmed, because spaces can be part of a password
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    // Full name: required
    if (fullName === "") {
        showError(fullNameInput, "Please enter your full name.");
        isFormValid = false;
    } else {
        clearError(fullNameInput);
    }

    // Email: required, then it must look like an email
    if (email === "") {
        showError(emailInput, "Please enter your email address.");
        isFormValid = false;
    } else if (!isValidEmail(email)) {
        showError(emailInput, "Please enter a valid email address, like name@example.com.");
        isFormValid = false;
    } else {
        clearError(emailInput);
    }

    // Password: required, then it must be long enough
    if (password === "") {
        showError(passwordInput, "Please enter a password.");
        isFormValid = false;
    } else if (password.length < minimumPasswordLength) {
        showError(passwordInput, "The password must be at least " + minimumPasswordLength + " characters long.");
        isFormValid = false;
    } else {
        clearError(passwordInput);
    }

    // Confirm password: required, then it must match the password
    if (confirmPassword === "") {
        showError(confirmPasswordInput, "Please confirm your password.");
        isFormValid = false;
    } else if (confirmPassword !== password) {
        showError(confirmPasswordInput, "The passwords do not match.");
        isFormValid = false;
    } else {
        clearError(confirmPasswordInput);
    }

    return isFormValid;
}


// ---------- EVENT LISTENERS ----------

// Runs when the form is submitted (clicking the button or pressing Enter in a field)
registrationForm.addEventListener("submit", (event) => {
    // By default the browser reloads the page when a form is submitted.
    // preventDefault() stops that, so our messages stay on the screen.
    // There is no backend in this practice form, so we always prevent it.
    event.preventDefault();

    if (validateForm()) {
        const fullName = fullNameInput.value.trim();

        showFormMessage("Registration successful! Welcome, " + fullName + ".", "success");
        console.log("Valid form submitted for:", fullName, "|", emailInput.value.trim());   // never log passwords

        registrationForm.reset();   // empty the fields
    } else {
        showFormMessage("Please fix the errors above and try again.", "error");
    }
});

// While the user types in a field, remove that field's error so it does not stay on the screen
allInputs.forEach((input) => {
    input.addEventListener("input", () => {
        clearError(input);
        clearFormMessage();
    });
});

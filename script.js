const admissionForm = document.getElementById("admissionForm");
const formMessage = document.getElementById("formMessage");
const menuToggle = document.getElementById("menu-toggle");

admissionForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const fullName = document.getElementById("fullName");
  const email = document.getElementById("email");
  const mobile = document.getElementById("mobile");
  const program = document.getElementById("program");
  const description = document.getElementById("description");
  const errors = [];
  const invalidFields = [];

  [fullName, email, mobile, program, description].forEach((field) => {
    field.removeAttribute("aria-invalid");
  });

  const addError = (field, message) => {
    errors.push(message);
    invalidFields.push(field);
    field.setAttribute("aria-invalid", "true");
  };

  if (!fullName.value.trim()) {
    addError(fullName, "Enter your Full Name.");
  }

  const emailValue = email.value.trim();
  if (!emailValue) {
    addError(email, "Enter your Email Address.");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailValue)) {
    addError(email, "Enter a valid Email Address with a domain.");
  }

  const mobileValue = mobile.value.replace(/[\s()-]/g, "");
  if (!mobile.value.trim()) {
    addError(mobile, "Enter your Mobile Number.");
  } else if (!/^(?:03\d{9}|\+923\d{9})$/.test(mobileValue)) {
    addError(
      mobile,
      "Enter a valid Pakistani mobile number, e.g. 03XXXXXXXXX.",
    );
  }

  if (!program.value) {
    addError(program, "Select an Academic Program.");
  }

  if (!description.value.trim()) {
    addError(description, "Enter an Inquiry Description.");
  }

  if (errors.length > 0) {
    formMessage.hidden = false;
    formMessage.dataset.state = "error";
    formMessage.setAttribute("role", "alert");
    formMessage.textContent = `Please fix the following: ${errors.join(" ")}`;
    invalidFields[0].focus();
    return;
  }

  admissionForm.reset();
  formMessage.hidden = false;
  formMessage.dataset.state = "success";
  formMessage.setAttribute("role", "status");
  formMessage.textContent =
    "Thank you! Your inquiry details have been validated successfully.";
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.checked = false;
  });
});

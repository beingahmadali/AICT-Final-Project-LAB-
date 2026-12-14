const form = document.getElementById("admissionForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const program = document.getElementById("program");
  const description = document.getElementById("description").value.trim();
  const errors = [];

  if (!fullName) {
    errors.push("Full Name is required.");
  }

  if (!email) {
    errors.push("Email Address is required.");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push("Enter a valid Email Address.");
  }

  const normalizedMobile = mobile.replace(/[\s()-]/g, "");
  const pakistaniMobile = normalizedMobile.startsWith("+92")
    ? `0${normalizedMobile.slice(3)}`
    : normalizedMobile;

  if (!mobile) {
    errors.push("Mobile Number is required.");
  } else if (!/^03\d{9}$/.test(pakistaniMobile)) {
    errors.push("Enter a valid Pakistani mobile number, e.g. 03XXXXXXXXX.");
  }

  if (!program.value || program.selectedIndex === 0) {
    errors.push("Select an Academic Program.");
  }

  if (!description) {
    errors.push("Inquiry Description is required.");
  }

  if (errors.length > 0) {
    formMessage.hidden = false;
    formMessage.textContent = `Please fix the following: ${errors.join(" ")}`;
    formMessage.style.color = "#c0392b";
    formMessage.setAttribute("role", "alert");
    return;
  }

  form.reset();
  formMessage.hidden = false;
  formMessage.textContent =
    "Thank you! Your inquiry has been submitted successfully.";
  formMessage.style.color = "#217a45";
  formMessage.setAttribute("role", "status");
});

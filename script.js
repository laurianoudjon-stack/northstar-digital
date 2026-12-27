const menuToggle = document.querySelector("#menuToggle");
const primaryNav = document.querySelector("#primaryNav");
menuToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("#formStatus");
  if (!form.checkValidity()) {
    status.textContent = "Please enter a valid name, email address and message (at least 10 characters).";
    status.setAttribute("data-state", "error");
    form.reportValidity();
    return;
  }
  status.textContent = "Validation successful. This demonstration form does not send or store your information.";
  status.setAttribute("data-state", "success");
  form.reset();
});

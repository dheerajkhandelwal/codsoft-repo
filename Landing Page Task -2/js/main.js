// Navbar toggle
let menu = document.querySelector("#menu-btn");
let navbar = document.querySelector(".navbar");

menu.onclick = () => {
  navbar.classList.toggle("active");
};

// Testimonial auto-switch
let current = 0;
const testimonials = document.querySelectorAll(".testimonial");
setInterval(() => {
  testimonials[current].classList.remove("active");
  current = (current + 1) % testimonials.length;
  testimonials[current].classList.add("active");
}, 4000);

// Contact form validation
const form = document.querySelector(".contact-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.querySelector("input[type='text']").value.trim();
  const email = form.querySelector("input[type='email']").value.trim();
  const msg = form.querySelector("textarea").value.trim();

  if (!name || !email || !msg) {
    alert("⚠ Please fill in all fields.");
    return;
  }

  alert(`✅ Thanks ${name}, we received your message!`);
  form.reset();
});

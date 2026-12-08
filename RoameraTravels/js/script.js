const tours = [
  { name: "Araku Valley Escape", category: "Nature", duration: "2 days / 1 night", price: 3999, description: "Coffee plantations, green valleys and refreshing hill views.", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80" },
  { name: "Vizag Coastal Trip", category: "City", duration: "1 day", price: 1499, description: "Explore the coastline, beaches and lively city sights.", image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80" },
  { name: "Lambasingi Getaway", category: "Nature", duration: "2 days / 1 night", price: 3499, description: "A peaceful escape among misty hills and scenic viewpoints.", image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80" },
  { name: "Tirupati Tour", category: "Culture", duration: "1 day", price: 1999, description: "A thoughtfully planned visit to a famous spiritual destination.", image: "https://images.unsplash.com/photo-1606293926075-69a00dbfec2b?auto=format&fit=crop&w=900&q=80" },
  { name: "Hyderabad Explorer", category: "City", duration: "2 days / 1 night", price: 4299, description: "Discover historic landmarks, local food and city culture.", image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=900&q=80" },
  { name: "Horsley Hills Retreat", category: "Nature", duration: "2 days / 1 night", price: 3799, description: "Slow down with forest views and a relaxing hill retreat.", image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80" }
];

const packageGrid = document.getElementById("packageGrid");
const cartCount = document.getElementById("cartCount");
const cartMessage = document.getElementById("cartMessage");
let enquiryCount = 0;

function renderTours(filter = "All") {
  const visibleTours = filter === "All" ? tours : tours.filter(tour => tour.category === filter);
  packageGrid.innerHTML = "";
  visibleTours.forEach((tour) => {
    const card = document.createElement("article");
    card.className = "package-card";
    card.innerHTML = `
      <img src="${tour.image}" alt="${tour.name} destination scenery" loading="lazy">
      <div class="package-info">
        <span class="package-category">${tour.category} · ${tour.duration}</span>
        <h3>${tour.name}</h3>
        <p>${tour.description}</p>
        <div class="package-bottom">
          <span class="package-price">From ₹${tour.price.toLocaleString("en-IN")}</span>
          <button class="add-btn" type="button" data-name="${tour.name}">Enquire ↗</button>
        </div>
      </div>`;
    packageGrid.appendChild(card);
  });
}

renderTours();

document.getElementById("filterRow").addEventListener("click", (event) => {
  const button = event.target.closest(".filter-btn");
  if (!button) return;
  document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
  button.classList.add("active");
  renderTours(button.dataset.filter);
});

packageGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-btn");
  if (!button) return;
  enquiryCount += 1;
  cartCount.textContent = enquiryCount;
  cartMessage.textContent = `${button.dataset.name} added to your enquiry list. Complete the form below to tell us more.`;
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  document.getElementById("message").value = `I'm interested in the ${button.dataset.name}. Please share more details.`;
});

const hour = new Date().getHours();
document.getElementById("greeting").textContent =
  hour < 12 ? "Good morning, explorer!" :
  hour < 17 ? "Good afternoon, explorer!" : "Good evening, explorer!";

document.getElementById("currentYear").textContent = new Date().getFullYear();

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.getElementById("themeToggle").textContent = document.body.classList.contains("dark") ? "☀" : "☾";
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

document.querySelectorAll(".external-link").forEach(link => {
  link.addEventListener("click", (event) => {
    const confirmed = confirm("You are leaving the Roamera Travels demo website. Continue?");
    if (!confirmed) event.preventDefault();
  });
});

const form = document.getElementById("enquiryForm");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let valid = true;

  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("messageError").textContent = "";
  document.getElementById("formMessage").textContent = "";

  if (name.length < 3) {
    document.getElementById("nameError").textContent = "Please enter at least 3 characters.";
    valid = false;
  }
  if (!emailPattern.test(email)) {
    document.getElementById("emailError").textContent = "Please enter a valid email address.";
    valid = false;
  }
  if (message.length < 10) {
    document.getElementById("messageError").textContent = "Please enter at least 10 characters.";
    valid = false;
  }
  if (valid) {
    alert("Thank you! Your demo enquiry has been recorded on this page.");
    document.getElementById("formMessage").textContent = `Thanks, ${name}! This is a demo form; no message was sent to a server.`;
    form.reset();
  }
});

const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 300);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// One-time welcome message required for the lab task.
window.addEventListener("load", () => {
  alert("Welcome to Roamera Travels! Explore your next journey.");
}, { once: true });

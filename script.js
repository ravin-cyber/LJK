
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

// Membership enquiry through WhatsApp
document.getElementById("joinForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const constituency = document.getElementById("constituency").value;

  // Add the district team's WhatsApp number here.
  const whatsappNumber = "91XXXXXXXXXX";

  if (whatsappNumber.includes("X")) {
    alert("Please configure the official district WhatsApp number first.");
    return;
  }

  const message =
    `LJK Kanniyakumari enquiry\nName: ${name}\nMobile: ${phone}\nConstituency: ${constituency}`;

  window.open(
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
    "_blank"
  );
});

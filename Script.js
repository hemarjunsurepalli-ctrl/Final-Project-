// Button click function
function showAlert() {
  alert("Hello! Thanks for checking my project.");
}

// Contact form submit
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();
  alert("Your message has been sent successfully!");
});

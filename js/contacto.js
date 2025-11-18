document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Gracias por tu mensaje");
  this.reset();
});

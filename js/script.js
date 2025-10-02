// Demo: Kontaktformular melding
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Takk for meldingen! Vi kontakter deg snart.");
  this.reset();
});

const form = document.querySelector(".booking-form");
const confirmation = document.getElementById("booking-confirmation");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // hindrar sidan från att laddas om

  const name = document.getElementById("name").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const guests = document.getElementById("guests").value;

  confirmation.textContent = `Tack ${name}! Din bokning för ${guests} gäster den ${date} klockan ${time} har mottagits. Välkommen till Kafé Hörnet!`;

  form.reset(); // Tömmer formuläret efter bokningen
});

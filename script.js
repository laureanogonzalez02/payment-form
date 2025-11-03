const provincias = [
  "",
  "Buenos Aires",
  "Catamarca",
  "Chaco",
  "Chubut",
  "Córdoba",
  "Corrientes",
  "Entre Ríos",
  "Formosa",
  "Jujuy",
  "La Pampa",
  "La Rioja",
  "Mendoza",
  "Misiones",
  "Neuquén",
  "Río Negro",
  "Salta",
  "San Juan",
  "San Luis",
  "Santa Cruz",
  "Santa Fe",
  "Santiago del Estero",
  "Tierra del Fuego",
  "Tucumán",
  "CABA",
];

const form = document.querySelector("form");
const alertBox = document.getElementById("formErrorAlert");
const provinciaSelect = document.getElementById("billing-state");
const expirationMonth = document.getElementById("expiration-date");
const expirationYear = document.getElementById("expiration-year");

function showAlert(message) {
  alertBox.innerHTML = message;
  alertBox.classList.remove("d-none");
}

function hideAlert() {
  alertBox.classList.add("d-none");
  alertBox.textContent = "";
}

provincias.forEach((provincia) => {
  const option = document.createElement("option");
  option.value = provincia;
  option.textContent = provincia;
  provinciaSelect.appendChild(option);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let expirationMonthNumber = parseInt(expirationMonth.value, 10);
  let expirationYearNumber = parseInt(expirationYear.value, 10);
  let currentYear = parseInt(new Date().getFullYear());
  let currentMonth = parseInt(new Date().getMonth() + 1);

  if (
    Number.isNaN(expirationMonthNumber) ||
    Number.isNaN(expirationYearNumber)
  ) {
    showAlert("Please enter a valid expiration date");
    return;
  }

  if (
    expirationYearNumber < currentYear ||
    (expirationYearNumber == currentYear &&
      expirationMonthNumber < currentMonth)
  ) {
    showAlert("Your payment method is expired.");
    return;
  }

  if (provinciaSelect.value === "") {
    showAlert("Please select a valid state.");
    provinciaSelect.classList.add("is-invalid");
    provinciaSelect.focus();
    return;
  }

  hideAlert();
  provinciaSelect.classList.remove("is-invalid");
  alertBox.classList.replace("alert-danger", "alert-success");
  showAlert('<i class="fa-solid fa-thumbs-up"></i>');
});

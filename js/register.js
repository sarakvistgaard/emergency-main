// *********************** Form ******************************

// forhindre den automatiske pop-up

// const form = document.querySelector("#webform");

// function cancelPopup(event) {
//   // 1. forhindr standardopførslen

//   form.querySelector(":user-invalid").focus();
// }

// form.addEventListener("invalid", cancelPopup, true);

// sætter det i input over i summary felterne

const form = document.querySelector("#webform");

function handleSubmit(event) {
  // 1. forhindr standardopførslen
  event.preventDefault();
  // jeg opretter en konstant jeg kalder firstNameValue, og går ind i html dokumentet og vælger den som har id´en first_name, og tager dens value (altså det der er blevte skrevte i input felterne)
  const firstNameValue = document.querySelector("#first_name").value;

  //   jeg opretter en konstant og kalder den firstNameOutput, og går ind i html dokumentet og vælger outputtet af first_name
  const firstNameOutput = document.querySelector(".first_name_output");

  //   vælger output konstanten, og beder den om at ændre den til værdien af first_name (derfor gav det mening at lave de to konstanter, da det gør det nemmere at læse koden)
  firstNameOutput.textContent = firstNameValue;

  //  Hvis man ikkke havde lavet konstanterne, ville man også have kunne skrive det sådan: document.querySelector(".first_name_output").textContent = document.querySelector("#first_name").value;

  // lav det samme for de andre men inde i den her funktion:
  const lastNameValue = document.querySelector("#last_name").value;
  const lastNameOutput = document.querySelector(".last_name_output");
  lastNameOutput.textContent = lastNameValue;

  const emailValue = document.querySelector("#email").value;
  const emailOutput = document.querySelector(".email_output");
  emailOutput.textContent = emailValue;

  const textValue = document.querySelector("#text").value;
  const textOutput = document.querySelector(".text_output");
  textOutput.textContent = textValue;

  // 2. nustil formular
  form.reset();
}

form.addEventListener("submit", handleSubmit);

function cancelPopup(event) {
  console.log("cancelPopup");
  event.preventDefault();
  form.querySelector(":user-invalid").focus();
  form.querySelector(":user-invalid").classList.add("show");
}

form.addEventListener("invalid", cancelPopup, true);

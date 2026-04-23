const html = document.querySelector("html");
const btn = document.querySelector(".dark_light_btn");

function toogleTheme() {
  html.classList.toggle("dark");

  //   ændre så der står Light mode inde i knappen når den er trykket på darkmode

  if (btn.textContent === "Dark mode") {
    btn.textContent = "Light mode";
  } else {
    btn.textContent = "Dark mode";
  }
}

btn.addEventListener("click", toogleTheme);

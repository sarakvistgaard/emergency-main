// ************** Det første hotspot (hotspot_jord)  ***********

// tager fat i mit første hotspot, og beder dem op at lytte efter når vi kører musen hen over (det gør vi fordi vi gerne vil give den en funktion som aktiveres når musen køres henover) og så giver vi den funktion vi gerne vil lave et navn (mouseoverJord)
document.querySelector("#_hotspot_jord_").addEventListener("mouseover", mouseoverJord);

// laver funktionen, her beder vi det hotspot vi har fat i om at ændre farve til blå. Så dvs at den nu skifter farve til blå når vi kører musen henover
function mouseoverJord() {
  console.log("mouseoverJord");
  document.querySelector("#_hotspot_jord_").style.fill = "#a9d5ec";
}

// beder hotspottet om at blive rødt igen når musen fjernes fra (bruger mouseout)
document.querySelector("#_hotspot_jord_").addEventListener("mouseout", mouseoutJord);

// laver funktionen, her beder jeg hotspottet om igen ikke at have noget "fyld" når musen fjernes fra
function mouseoutJord() {
  console.log("mouseoutJord");
  document.querySelector("#_hotspot_jord_").style.fill = "none";
}

// nu skal vi kunne klikke på den, så i stedet for mouseover funktion skriver vi "click" funktion
document.querySelector("#_hotspot_jord_").addEventListener("click", clickJord);

// laver funktionen, og gør at teksten i overskriften, brødteksten og infoboksene ændrer sig når man trykker på den
function clickJord() {
  console.log("clickJord");
  document.querySelector(".info-text h2").textContent = "Solstrålen";
  document.querySelector(".info-text p").textContent = "Hænger din plante med hovedet, så trænger den måske til lidt sollys - sæt den hen i sollyset og se om den liver op.";
  document.querySelector(".info-text #efficiency").textContent = "Planter bruger sollys til Fotosyntese, hvor de omdanner lys til energi (sukker), som de lever af.";
  document.querySelector(".info-text #requirement").textContent = "Sollys hjælper planten med at vokse, fordi energien bruges til at danne nye celler og blade.";
  document.querySelector("#efficiency").classList.remove("hide");
  document.querySelector("#requirement").classList.remove("hide");
  document.querySelector(".info-text").classList.add("fadeIn");

  // Man kan også fjerne hide class´en på den her måde. Det kan være smartere hvis man fx har flere man skal gøre det på.
  // const infoBoxes = document.querySelectorAll(".info-box");
  // infoBoxes.forEach((box) => {
  //   box.classList.remove("hide");
  // });
}

document.querySelector(".info-text").addEventListener("animationend", clear);

function clear() {
  document.querySelector(".info-text").classList.remove("fadeIn");
}

// lav en class med funktionen inde i css med en keyframe og kald så den class inde i funktionen oppe over, så den tilføjes altså bare. dvs gå idn i css og lav en class, og en keyframe og inde i den keyframe skriver jeg det der skal ske (fx rotate eller fadein) og i js tilføjer jeg så den class til funktionen med classlist.add

// hvis man gerne vil have et billede ind, skal man bruge "innerhtml" - mikkel lægger det op på itslearning, så man kan se hvordan han har skrevet det ind

// ******************** Det andet hotspot (_hotspot_vand_), gør præcis det samme som med hotspot 1 ******************************

document.querySelector("#_hotspot_vand_").addEventListener("mouseover", mouseoverVand);

function mouseoverVand() {
  console.log("mouseoverVand");
  document.querySelector("#_hotspot_vand_").style.fill = "#a9d5ec";
}

document.querySelector("#_hotspot_vand_").addEventListener("mouseout", mouseoutVand);

function mouseoutVand() {
  console.log("mouseoutVand");
  document.querySelector("#_hotspot_vand_").style.fill = "none";
}

document.querySelector("#_hotspot_vand_").addEventListener("click", clickVand);

function clickVand() {
  console.log("clickVand");
  document.querySelector(".info-text h2").textContent = "Vandet";
  document.querySelector(".info-text p").textContent = "Har din plante grædt alt sit vand ud, så er den nok ret dehydreret og trænger til at blive vandet.";
  document.querySelector(".info-text #efficiency").textContent = "Vand er nødvendigt for Fotosyntese, hvor planten laver energi (sukker) ud fra lys, vand og CO₂";
  document.querySelector(".info-text #requirement").textContent = "Vand transporterer næringsstoffer rundt i planten og hjælper den med at holde sig oprejst og frisk";
  document.querySelector("#efficiency").classList.remove("hide");
  document.querySelector("#requirement").classList.remove("hide");
  document.querySelector(".info-text").classList.add("fadeIn");
}

// *************** Det tredje hotspot (_hotspot_ansigt_), gør præcis det samme som i hotspot 1 **************

document.querySelector("#_hotspot_ansigt_").addEventListener("mouseover", mouseoverAnsigt);

function mouseoverAnsigt() {
  console.log("mouseoverAnsigt");
  document.querySelector("#_hotspot_ansigt_").style.fill = "#a9d5ec";
}

document.querySelector("#_hotspot_ansigt_").addEventListener("mouseout", mouseoutAnsigt);

function mouseoutAnsigt() {
  console.log("mouseoutAnsigt");
  document.querySelector("#_hotspot_ansigt_").style.fill = "none";
}

document.querySelector("#_hotspot_ansigt_").addEventListener("click", clickAnsigt);

function clickAnsigt() {
  console.log("clickAnsigt");
  document.querySelector(".info-text h2").textContent = "Ansigtet";
  document.querySelector(".info-text p").textContent = "Er din plante ked af det, så trænger den nok til at blive muntret lidt op - fortæl den en joke for at få den i bedre humør.";
  document.querySelector(".info-text #efficiency").textContent = "En joke kan muntre planter op ved at aktivere deres følelse af glæde, så de frigiver mere energi til vækst og bliver mere livlige i deres humør.";
  document.querySelector(".info-text #requirement").textContent = "Humor kan fungere som mental stimulation, så planten bliver mere vågen og bedre til at reagere på lys, vand og omgivelser";
  document.querySelector("#efficiency").classList.remove("hide");
  document.querySelector("#requirement").classList.remove("hide");
  document.querySelector(".info-text").classList.add("fadeIn");
}

let genButton = document.getElementById("generateButton");
let ingredients = document.querySelectorAll("#ingredientsList li");
let spellArea = document.getElementById("spellArea");
let spellContainer = document.querySelector("#container");
let reset = document.getElementById("resetButton");

let timer; 

function centerSpell() {
  spellContainer.style.display = "flex";
  spellContainer.style.alignItems = "center";
  spellContainer.style.flexDirection = "column";
  spellContainer.style.gap = "12px";
}

window.onload = centerSpell; 

const bgColors = ["#4a148c", "#1a237e", "#004d40", "#b71c1c", "#212121"];

function areaColor() {
  const randomColor = Math.floor(Math.random() * bgColors.length);

  spellArea.style.backgroundColor = bgColors[randomColor];
  spellArea.style.color = "yellow";
  spellArea.style.width = "270px";
  spellArea.style.height = "30px";
  spellArea.style.border = "solid black 4px";
}

function generateSpell() {
  let count = 3;
  genButton.disabled = true;
  spellArea.textContent = `Brewing in ${count}`;

  timer = setInterval(() => {
    count--;
    if (count > 0) {
      spellArea.textContent = `Brewing in ${count}`;
    } else {
      clearInterval(timer); 

      for (let i = 0; i < 3; i++) {
        const randomIndex = Math.floor(Math.random() * ingredients.length);
        const chosenIngredient = ingredients[randomIndex].textContent;
        spellArea.textContent = `Your spell ingredient is: ${chosenIngredient}`;
        areaColor();
      }

      genButton.disabled = false; 
    }
  }, 1000);
}

function resetArea() {
  clearInterval(timer);
  spellArea.textContent = "";
  spellArea.style.backgroundColor = ""; 
  spellArea.style.border = "";          
  genButton.disabled = false;
}

genButton.addEventListener("click", generateSpell);
reset.addEventListener("click", resetArea);

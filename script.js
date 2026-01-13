const btn = document.getElementById("generate-btn");
const minInput = document.getElementById("min");
const maxInput = document.getElementById("max");
const output = document.getElementById("mark-h1");

btn.addEventListener("click", () => {
  let min = Number(minInput.value);
  let max = Number(maxInput.value);


  if (min === "" || max === "" || min > max) {
    output.innerText = "Invalid range";
    return;
  }

  let randomMark =
    Math.floor(Math.random() * (max - min + 1)) + min;

  output.innerText = randomMark;
});

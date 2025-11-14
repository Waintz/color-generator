const colorBox = document.getElementById("colorBox");
const generateBtn = document.getElementById("generateBtn");
const hexValue = document.getElementById("hexValue");

function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

generateBtn.addEventListener("click", () => {
  const color = getRandomColor();
  colorBox.style.backgroundColor = color;
  hexValue.textContent = color;
});

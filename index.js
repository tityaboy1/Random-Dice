function rollBtn() {
  const diceNum = document.getElementById("diceNum").value;
  const diceresult = document.getElementById("diceresult");
  diceresult.innerHTML = "";

  for (let i = 0; i < diceNum; i++) {
    const randomNUm = Math.floor(Math.random() * 6) + 1;
    const img = document.createElement("img");
    img.src = `dice_img/${randomNUm}.png`;
    img.width = 100;

    diceresult.appendChild(img);
  }
}

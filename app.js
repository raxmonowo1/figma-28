let newX = 0,
  newY = 0,
  startX = 0,
  startY = 0;

const card = document.getElementById("card");

card.addEventListener("mousedown", mouseDown);

function mouseDown(e) {
  startX = e.clientX;
  startY = e.clientY;

  document.addEventListener("mousemove", mouseMove);
  document.addEventListener("mouseup", mouseUp);
}

function mouseMove(e) {
  newX = startX - e.clientX;
  newY = startY - e.clientY;

  startX = e.clientX;
  startY = e.clientY;

  card.style.top = card.offsetTop - newY + "px";
  card.style.left = card.offsetLeft - newX + "px";
}

function mouseUp(e) {
  document.removeEventListener("mousemove", mouseMove);
}

const button = document.createElement("button");
button.className = "button";
button.innerText = "+";
button.style.position = "absolute";
button.style.bottom = "400px";
button.style.left = "30px";
document.body.appendChild(button);

button.addEventListener("click", function () {
 
  document.body.appendChild(box);
});
  
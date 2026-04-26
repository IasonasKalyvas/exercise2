window.addEventListener("DOMContentLoaded", function () {

const buttons = document.querySelectorAll(".color-btn");

buttons.forEach(btn => {

btn.addEventListener("click", function () {

const color = this.dataset.color;

const text = document.getElementById("text");
text.style.color = color;

const li = document.createElement("li");
li.textContent = color;

document.getElementById("history").appendChild(li);

});

});

});
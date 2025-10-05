console.log("Welcome to cokkie clicker game!");
const score = document.getElementById("counter");
const grandma = document.getElementById("item-1");
const baker = document.getElementById("item-2");
const factory = document.getElementById("item-3");
const cps = document.getElementById("cps");
const reset = document.getElementById("reset");
reset.addEventListener("click", function () {
  localStorage.clear();
  score.innerText = 0;
  cps.innerText = "0/s";
  cookeisPerSecond = 0;
});

let scoreValue = 0;
score.innerText = parseInt(localStorage.getItem("score")) || 0;
cookeisPerSecond = parseInt(localStorage.getItem("cps")) || 0;
cps.innerText = cookeisPerSecond + "/s";

localStorage.setItem("score", scoreValue);
localStorage.setItem("cps", cookeisPerSecond);
function saveScore() {
  localStorage.setItem("score", score.innerText);
  localStorage.setItem("cps", cookeisPerSecond);
}

setInterval(function () {
  score.innerText = parseInt(score.innerText) + cookeisPerSecond;
  saveScore();
}, 1000);

const cookie = document.getElementById("cookie");

cookie.addEventListener("click", function () {
  score.innerText = parseInt(score.innerText) + 1;
});
cookie.onmousedown = function () {
  cookie.style.transform = "scale(1.1)";
};
cookie.onmouseup = function () {
  cookie.style.transform = "scale(1)";
};

grandma.addEventListener("click", function () {
  if (parseInt(score.innerText) >= 10) {
    score.innerText = parseInt(score.innerText) - 10;
    cookeisPerSecond += 1;
    cps.innerText = parseInt(cps.innerText) + 1 + "/s";
  } else {
    alert("Not enough cookies!");
  }
});

baker.addEventListener("click", function () {
  if (parseInt(score.innerText) >= 100) {
    score.innerText = parseInt(score.innerText) - 100;
    cookeisPerSecond += 6;
    cps.innerText = parseInt(cps.innerText) + 1 + "/s";
  } else {
    alert("Not enough cookies!");
  }
});

factory.addEventListener("click", function () {
  if (parseInt(score.innerText) >= 500) {
    score.innerText = parseInt(score.innerText) - 500;
    cookeisPerSecond += 12;
    cps.innerText = parseInt(cps.innerText) + 1 + "/s";
  } else {
    alert("Not enough cookies!");
  }
});

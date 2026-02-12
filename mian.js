let intervalId; 

const sayDate = function () {
  console.log("Naveed", Date.now());
};

document.querySelector("#start").addEventListener("click", function () {
  intervalId = setInterval(sayDate, 1000);
});

document.querySelector("#stop").addEventListener("click", function () {
  clearInterval(intervalId);
  console.log("STOPPED");
});

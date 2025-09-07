var circle = document.getElementById("circle");
var upBtn = document.getElementById("upBtn");
var dwnBtn = document.getElementById("dwnBtn");

var rotateVal = circle.style.transform;
var rotateSum;

upBtn.onclick = function()
{
    rotateSum = rotateVal + "rotate(-90deg)";
    circle.style.transform = rotateSum;
    rotateVal = rotateSum;
}

dwnBtn.onclick = function()
{
    rotateSum = rotateVal + "rotate(90deg)";
    circle.style.transform = rotateSum;
    rotateVal = rotateSum;
}



//CHAT GPT CODE
//   var circle = document.getElementById("circle");
//   var upBtn = document.getElementById("upBtn");
//   var dwnBtn = document.getElementById("dwnBtn");

//   var rotateVal = 0;

//   upBtn.onclick = function () {
//     rotateVal -= 90; // Decrement by 90 degrees
//     circle.style.transform = `rotate(${rotateVal}deg)`; // Apply the rotation
//   };

//   dwnBtn.onclick = function () {
//     rotateVal += 90; // Increment by 90 degrees
//     circle.style.transform = `rotate(${rotateVal}deg)`; // Apply the rotation
//   };



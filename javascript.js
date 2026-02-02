/* التحكم بحجم الخط */
let fontSize = 14;

function changeFontSize(type){

if(type === "increase"){
fontSize++;
}else{
fontSize--;
}

document.body.style.fontSize = fontSize + "px";
}

/* تغيير النمط الليلي */
function toggleTheme(){
document.body.classList.toggle("dark");
}

/* السلايدر - صور الفندق */

let images = [
  "img/1.jpg",
  "img/2.jpg",
  "img/3.jpg",
  "img/4.jpg"
];

let index = 0;
const slider = document.getElementById("slider");

setInterval(() => {
  index++;
  if(index >= images.length) index = 0;
  slider.src = images[index];
}, 5000);

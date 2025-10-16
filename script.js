function getRandomColor() {
 return "#" + Math.floor(Math.random() * 1000);
}
function getRandomColor1() {
 return "#" + Math.floor(Math.random() * 1000);
}
function getRandomColor2() {
 return "#" + Math.floor(Math.random() * 1000);
}
function getRandomColor3() {
 return "#" + Math.floor(Math.random() * 1000);
}

function getRandomColor4() {
 return "#" + Math.floor(Math.random() * 1000);
}

function getRandomColor5() {
 return "#" + Math.floor(Math.random() * 1000);
}

function changeColor() {

 let color = getRandomColor();
 let box = document.getElementById("colorBox");
 box.style.backgroundColor = color;
 box.textContent = color;


 let color1 = getRandomColor1();
 let box1 = document.getElementById("colorBox1");
 box1.style.backgroundColor = color1;
 box1.textContent = color1;


 let color2 = getRandomColor2();
 let box2 = document.getElementById("colorBox2");
 box2.style.backgroundColor = color2;
 box2.textContent = color2;


 let color3 = getRandomColor3();
 let box3 = document.getElementById("colorBox3");
 box3.style.backgroundColor = color3;
 box3.textContent = color3;

 let color4 = getRandomColor4();
 let box4 = document.getElementById("colorBox4");
 box4.style.backgroundColor = color4;
 box4.textContent = color4;

 let color5 = getRandomColor5();
 let box5 = document.getElementById("colorBox5");
 box5.style.backgroundColor = color5;
 box5.textContent = color5;
}

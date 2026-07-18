document.addEventListener("DOMContentLoaded", function(){

const kittens = document.getElementById("kittens");
const gift = document.getElementById("gift");

gift.classList.remove("showGift");

kittens.onclick = function(){

kittens.classList.add("wake");

document.querySelector(".black-cat").classList.add("awake");

document.querySelector(".white-cat").classList.add("awake");

gift.style.display = "block";

gift.classList.add("showGift");

};

});
gift.onclick = function(){

document.getElementById("intro-text").style.display="none";

gift.style.display="none";

gift.classList.add("gift-open");

document.getElementById("birthday-card")
.classList.add("show");

};
document.getElementById("next").onclick=function(){

document.getElementById("birthday-card").style.display="none";

document.getElementById("teddy-page").style.display="block";

};
document.getElementById("teddy-next").onclick=function(){

document.getElementById("teddy-page").style.display="flex";

document.getElementById("passcode-page").style.display="block";

};
let enteredCode = "";

const numbers = document.querySelectorAll(".num");
const display = document.getElementById("display");


numbers.forEach(button => {

button.onclick=function(){

enteredCode += button.innerText;

display.innerText = enteredCode;

};

});
document.getElementById("unlock").onclick = function(){

    if(enteredCode==="47870"){

document.getElementById("passcode-page").style.display="none";

document.getElementById("celebration-page").style.display="block";

}

    else{

        document.getElementById("passcode-page").style.display="none";

        document.getElementById("wrong-page").style.display="block";

    }

};
document.getElementById("try-again").onclick=function(){

document.getElementById("wrong-page").style.display="none";

document.getElementById("passcode-page").style.display="block";

enteredCode="";

document.getElementById("display").innerText="";

};
document.getElementById("celebrate-next").onclick=function(){

document.getElementById("celebration-page").style.display="none";

document.getElementById("envelope-page").style.display="block";

};
document.getElementById("envelope").onclick=function(){

document.getElementById("letter").style.display="block";

document.getElementById("envelope").style.display="none";

};
document.getElementById("letter-next").onclick=function(){

document.getElementById("envelope-page").style.display="none";

document.getElementById("final-page").style.display="block";

};
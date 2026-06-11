// Newsletter Subscribe

const subscribeBtn = document.querySelector(".newsletter button");

subscribeBtn.addEventListener("click", function () {

    const email = document.querySelector(".newsletter input").value;

    if(email === ""){
        alert("Please enter your email");
    }
    else{
        alert("Subscribed Successfully!");
        document.querySelector(".newsletter input").value = "";
    }
});


// Countdown Timer

let days = 10;
let hours = 12;
let minutes = 45;
let seconds = 20;

const timer = document.querySelectorAll(".timer div");

setInterval(() => {

    seconds--;

    if(seconds < 0){
        seconds = 59;
        minutes--;
    }

    if(minutes < 0){
        minutes = 59;
        hours--;
    }

    if(hours < 0){
        hours = 23;
        days--;
    }

    if(days < 0){
        days = 0;
        hours = 0;
        minutes = 0;
        seconds = 0;
    }

    timer[0].innerHTML = days + " Days";
    timer[1].innerHTML = hours + " Hours";
    timer[2].innerHTML = minutes + " Minutes";
    timer[3].innerHTML = seconds + " Seconds";

}, 1000);
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const periodEl = document.getElementById("period");
const dateEl = document.getElementById("date");

function pad(number) {
    return String(number).padStart(2, "0");
}

function updateClock(){
    const now = new Date();
    let hours = now.getHours();
    const minutes =  now.getMinutes();
    const seconds = now.getSeconds();
    const period = hours >=12? "PM" : "AM";
    hours = hours%12 || 12;
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
    periodEl.textContent = period;
    dateEl.textContent = now.toLocaleDateString("en-US", { 
        weekday: "Long", 
        month: "Long", 
        day: "numeric",
    });

}

updateClock();

setInterval(updateClock, 1000);
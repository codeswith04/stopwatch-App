let timer;
let milliseconds = 0;
let seconds = 0;
let minutes = 0;

let running = false;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function updateDisplay() {
    let m = String(minutes).padStart(2, "0");
    let s = String(seconds).padStart(2, "0");
    let ms = String(milliseconds).padStart(2, "0");

    display.innerHTML = `${m}:${s}:${ms}`;
}

document.getElementById("start").onclick = function () {

    if (!running) {

        running = true;

        timer = setInterval(() => {

            milliseconds++;

            if (milliseconds == 100) {
                milliseconds = 0;
                seconds++;
            }

            if (seconds == 60) {
                seconds = 0;
                minutes++;
            }

            updateDisplay();

        }, 10);
    }

};

document.getElementById("pause").onclick = function () {

    clearInterval(timer);
    running = false;

};

document.getElementById("reset").onclick = function () {

    clearInterval(timer);

    running = false;

    milliseconds = 0;
    seconds = 0;
    minutes = 0;

    updateDisplay();

    laps.innerHTML = "";

};

document.getElementById("lap").onclick = function () {

    if (running) {

        let li = document.createElement("li");

        li.innerHTML = display.innerHTML;

        laps.appendChild(li);

    }

};

updateDisplay();
var count = 0;
var interval;

function startCounter() {
    clearInterval(interval);  
    interval = setInterval(increaseNumber, 1000);  
}

function increaseNumber() {
    count++;
    document.getElementById("counter").innerText = count;
}

function stopCounter() {
    clearInterval(interval);
}

function resetCounter() {
    clearInterval(interval);
    count = 0;
    document.getElementById("counter").innerText = count;
}

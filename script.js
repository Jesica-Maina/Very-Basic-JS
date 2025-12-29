const button = document.getElementById('btn');
const resetButton = document.getElementById('resetBtn');
const timeButton = document.getElementById('timeBtn');
const message = document.getElementById('message');


function animateMessage() {
message.classList.remove('fade');
void message.offsetWidth;
message.classList.add('fade');
}

button.addEventListener('click', function() {
let name = prompt('What is your name?');
message.textContent = "Hello, " + name + "! Welcome to my portfolio.";
animateMessage();
alert("Nice to meet you, " + name + "!");
});

resetButton.addEventListener('click', function() {
message.textContent = "Click a button to get started.";
animateMessage();
});


timeButton.addEventListener('click', function() {
let now = new Date();
let time = now.toLocaleTimeString();
message.textContent = "Current Time: " + time;
animateMessage();
});
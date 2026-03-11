const button = document.getElementById("funBtn");
const message = document.getElementById("message");

const quotes = [

"Keep coding. Future you will thank you.",
"Every bug you fix makes you stronger.",
"Small progress daily = big results.",
"Your next project could change everything.",
"Consistency beats motivation."

];

button.addEventListener("click", function(){

let random = Math.floor(Math.random()*quotes.length);

message.textContent = quotes[random];

});
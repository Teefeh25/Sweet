// Positive or Negative
//Ask for a number.  
//If it’s less than 0, print “Negative number”.

var prompt = require("prompt-sync")();

let number = prompt("ask for a number");

if(number < 0) {
    console.log("Negative number")
}
// Multiple of 5
//Ask for a number.  
//If number % 5 == 0, print “Multiple of 5”.

var prompt = require("prompt-sync")();

let number = prompt("pick a number");

if (number % 5 == 0) {
    console.log("Multiple of 5")
}
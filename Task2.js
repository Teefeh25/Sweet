//2. Even or Odd
//Ask the user for a number.  
//If it’s even, print “Even number”.

var prompt = require("prompt-sync")();

let number = prompt("what is the number");

if (number % 8 == 0) {
    console.log("Even number")
}
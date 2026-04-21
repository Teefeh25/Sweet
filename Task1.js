//1. Check Age
//Ask the user for their age.  
//If age is 18 or above, print “Adult”.

var prompt = require("prompt-sync")();

let age = prompt("what's your age" );

if (age >= 18) {
    console.log("Adult")
}
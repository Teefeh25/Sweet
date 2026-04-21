//7. Driving Eligibility
//Ask for age.  
//If age is 16 or above, print “You can learn to drive”.

var prompt = require("prompt-sync")();

let age = prompt("what is your age");

if(age >= 16) {
    console.log("you can learn to drive")
}
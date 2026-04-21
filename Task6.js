//Check Score
//Ask for a test score.  
//If score is 50 or above, print “Pass”.

var prompt = require("prompt-sync")();

let score = prompt("guess a score");

if(score >= 50) {
    console.log("pass")
}

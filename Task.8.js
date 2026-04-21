//8. Check Balance
//Ask for account balance.  
//If balance is below 1000, print “Low balance”.

var prompt = require("prompt-sync")();

let balance = prompt("how much is the money in my account");

if(balance < 1000) {
    console.log("Low balance")
}
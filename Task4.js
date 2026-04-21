//4. Password Match
//Ask the user to enter a password.  
//If it equals "1234", print “Access granted”.

var prompt = require("prompt-sync")();

let password = prompt("enter your password");

if(password == 1234) {
    console.log("Access granted")
}
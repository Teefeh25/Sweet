//Ask the user for their name.  
//If the name is "Oluwafemi", print “Nice name”.

var prompt = require("prompt-sync")();

let name = prompt("what is your name");

if(name == "Oluwafemi") {
    console.log("Nice name")
}
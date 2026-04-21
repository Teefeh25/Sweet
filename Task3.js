// Temperature Check
//Ask for the temperature.  
//If it’s above 30, print “Hot day”.

var prompt = require("prompt-sync")();

let temperature = prompt("what is today temperature");

if (temperature > 30) {
    console.log("Hot day")
}
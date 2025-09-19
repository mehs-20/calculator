// JavaScript source code
// Repeatedly prompt the user for two numbers(x and y).
// Prompt the user for an arithmetic operator(addition(+), subtraction(-), modulus(%), division(/), or multiplication (*)).
// Continue the loop if the user clicks "OK" and exit the loop if the user clicks "Cancel." //

//instruction to the calculator
document.write("You may use this calculator to do any of the following operations:");
document.write("addition(+), subtraction(-), modulus/remainder(%), division(/), or multiplication (*)")

//accepts user input
function()
const x = prompt("Enter your first number");
const y = prompt("Enter your second number");

//error handler for user input
try {
    if (isNan(x)) {
       throw new Error("This is not a valid input. You must only put in numbers.");
    }
    if (isNaN(y)) {
        throw new Error("This is not a valid input. You must only put in numbers.");
    }
}
catch (error){
    console.log(error.message);
}


//ask for math operation
const userAnswer = 0;
var mathOperation = prompt("Enter a math operation");

//functionality of the calculator; calculates the users answer
while (userInput = 'okay') { }
if (mathOperation == '+') {
    userAnswer = x + y;
}
else if (mathOperation == '-') {
    userAnswer = x - y;
}
else if (mathOperation == '*') {
    userAnswer = x + y;
}
else if (mathOperation == '/') {
    userAnswer = x / y;
}
else if (mathOperation == '%') {
    userAnswer = x % y;
}
//error handler
else {
    document.write("This is not an accepted operand. Please try again")
}




//continues if okay is click
//exists if cancel is click

//First Table 
document.write("<table>");
document.write("<tr><th>Number 1</th><th>Operator</th><th>Number 2</th><th>Result</th></tr>");
document.write("<tr><td>" + x + "</td><td>" + operator + "</td><td>" + y + "</td><td>" + result + "</td></tr>");
document.write("</table>");


//Second (Summary) Table
document.write("<table>");
document.write("<tr><th>Minimum</th><th>Maximum</th><th>Average</th><th>Total</th></tr>");
document.write("<tr><td>" + min + "</td><td>" + max + "</td><td>" + avg + "</td><td>" + total + "</td></tr>");
document.write("</table>");


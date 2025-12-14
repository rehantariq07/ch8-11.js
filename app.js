// Assignment 8-11: User Input & Conditional Statements

// 1. Greet the user by name
var userName = prompt("Please enter your name");
if (userName) {
    alert("Hi, " + userName);
} else {
    alert("Hi there!");
}

// 2. Multiplication table with default 5
var tableNum = prompt("Enter a number to print its multiplication table");
tableNum = tableNum ? parseInt(tableNum) : 5;

document.write("<h3>Multiplication Table of " + tableNum + "</h3>");
for (var i = 1; i <= 10; i++) {
    document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
}
document.write("<br>");

// 3. City welcome
var city = prompt("Enter your city name");
if (city && city.toLowerCase() === "karachi") {
    alert("Welcome to city of lights");
}

// 4. Gender greeting
var gender = prompt("Enter your gender (male or female)");
if (gender) {
    gender = gender.toLowerCase();
    if (gender === "male") {
        alert("Good Morning Sir.");
    } else if (gender === "female") {
        alert("Good Morning Ma’am.");
    } else {
        alert("Good Morning!");
    }
}

// 5. Traffic signal message
var signalColor = prompt("Enter the color of road traffic signal (red, yellow, green)");
if (signalColor) {
    signalColor = signalColor.toLowerCase();
    if (signalColor === "red") {
        alert("Vehicles must stop");
    } else if (signalColor === "yellow") {
        alert("Vehicles should get ready to move");
    } else if (signalColor === "green") {
        alert("Vehicles can move now");
    } else {
        alert("Invalid color");
    }
}

// 6. Age check (max age vs current age)
var maxAge = parseFloat(prompt("Enter maximum allowed age"));
var currentAge = parseFloat(prompt("Enter your current age"));
if (currentAge <= maxAge) {
    alert("You are welcome");
}

// 7. Fuel check
var fuel = parseFloat(prompt("Enter remaining fuel in car (in litres)"));
if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
}

// 8. Run and check alerts
document.write("<h3>8. Alert Checks</h3>");
// a. Alert will show
var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true");
}
// b. No alert
var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
}
// c. Alerts: condition 2 and condition 4
var c = 12;
if (c++ === 13) {
    alert("condition 1 is true");
}
if (c === 13) {
    alert("condition 2 is true");
}
if (++c < 14) {
    alert("condition 3 is true");
}
if (c === 14) {
    alert("condition 4 is true");
}
// d. Alert will show
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
    alert("The cost equals");
}
// e. Alert "True" only
if (true) {
    alert("True");
}
if (false) {
    alert("False");
}
// f. Alert will show
if ("car" < "cat") {
    alert("car is smaller than cat");
}
document.write("<br>");

// 9. Marks Sheet
var marks1 = parseFloat(prompt("Enter marks obtained in subject 1"));
var marks2 = parseFloat(prompt("Enter marks obtained in subject 2"));
var marks3 = parseFloat(prompt("Enter marks obtained in subject 3"));
var totalMarks = parseFloat(prompt("Enter total marks (usually 300)"));
var obtained = marks1 + marks2 + marks3;
var percentage = (obtained / totalMarks) * 100;

var grade, remarks;
if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
} else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
} else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
} else {
    grade = "Fail";
    remarks = "Sorry";
}

document.write("<h3>9. Marks Sheet</h3>");
document.write("Total marks: " + totalMarks + "<br>");
document.write("Marks obtained: " + obtained + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks + "<br><br>");

// 10. Shopping Cart with Discount
var item1 = prompt("Name of item 1");
var item2 = prompt("Name of item 2");
var price1 = parseFloat(prompt("Price of " + item1));
var price2 = parseFloat(prompt("Price of " + item2));
var qty1 = parseInt(prompt("Ordered quantity of " + item1));
var qty2 = parseInt(prompt("Ordered quantity of " + item2));
var shipping = parseFloat(prompt("Shipping charges"));

var total = (price1 * qty1) + (price2 * qty2) + shipping;
var finalTotal = total;
if (total > 2000) {
    finalTotal = total * 0.9; // 10% discount
}

document.write("<h3>10. Shopping Cart</h3>");
document.write("Price of " + item1 + " is " + price1 + "<br>");
document.write("Quantity of " + item1 + " is " + qty1 + "<br>");
document.write("Price of " + item2 + " is " + price2 + "<br>");
document.write("Quantity of " + item2 + " is " + qty2 + "<br>");
document.write("Shipping Charges " + shipping + "<br><br>");
document.write("Total cost of your order is " + total + " PKR<br>");
if (total > 2000) {
    document.write("Discounted Price is " + finalTotal.toFixed(2) + " PKR<br>");
}
document.write("<br>");

// 11. Guess Game
var secret = 7; // Change if you want
var guess = parseInt(prompt("Guess the secret number (1 to 10)"));
if (guess === secret) {
    alert("Bingo! Correct answer");
} else if (guess + 1 === secret || guess - 1 === secret) {
    alert("Close enough to the correct answer");
} else {
    alert("Try again!");
}

// 12. Divisible by 3
var numDiv = parseInt(prompt("Enter a number to check divisibility by 3"));
if (numDiv % 3 === 0) {
    alert("The number is divisible by 3");
}

// 13. Team scores
var teamA = prompt("Name of Team A");
var scoreA = parseInt(prompt("Total score of " + teamA));
var teamB = prompt("Name of Team B");
var scoreB = parseInt(prompt("Total score of " + teamB));

if (scoreA > scoreB) {
    alert(teamA + " has won the game");
} else if (scoreB > scoreA) {
    alert(teamB + " has won the game");
} else {
    alert("It's a tie");
}

// 14. Type check
var str = "Hello";
var num = 42;
var bool = true;

document.write("<h3>14. Type Checks</h3>");
document.write("'" + str + "' is a " + typeof str + "<br>");
document.write(num + " is a " + typeof num + "<br>");
document.write(bool + " is a " + typeof bool + "<br><br>");

// 15. Even or Odd
var numEO = parseInt(prompt("Enter a number to check even or odd"));
if (numEO % 2 === 0) {
    alert("Even number");
} else {
    alert("Odd number");
}

// 16. Weather message
var temp = parseFloat(prompt("Enter temperature"));
if (temp > 40) {
    alert("It is too hot outside.");
} else if (temp > 30) {
    alert("The Weather today is Normal.");
} else if (temp > 20) {
    alert("Today’s Weather is cool.");
} else if (temp > 10) {
    alert("OMG! Today’s weather is so Cool.");
} else {
    alert("It's very cold!");
}

// 17. Simple Calculator
var num1Calc = parseFloat(prompt("Enter first number"));
var num2Calc = parseFloat(prompt("Enter second number"));
var op = prompt("Enter operation (+, -, *, /, %)");

var resultCalc;
if (op === "+") {
    resultCalc = num1Calc + num2Calc;
} else if (op === "-") {
    resultCalc = num1Calc - num2Calc;
} else if (op === "*") {
    resultCalc = num1Calc * num2Calc;
} else if (op === "/") {
    resultCalc = num1Calc / num2Calc;
} else if (op === "%") {
    resultCalc = num1Calc % num2Calc;
} else {
    resultCalc = "Invalid operation";
}
alert("Result: " + resultCalc);

// 18. Day type
var day = prompt("Enter day name").toLowerCase();
if (day === "monday" || day === "tuesday" || day === "wednesday" || day === "thursday" || day === "friday") {
    alert("It's a week day");
} else if (day === "saturday") {
    alert("It's weekend");
} else if (day === "sunday") {
    alert("Yay! It's a holiday");
} else {
    alert("Invalid day");
}

// 19. Pass or fail
var score = parseInt(prompt("Enter your score"));
if (score > 50) {
    alert("You are passed");
} else {
    alert("Try again!");
}

// 20. Compare two numbers
var n1 = parseFloat(prompt("Enter first number"));
var n2 = parseFloat(prompt("Enter second number"));
if (n1 > n2) {
    alert("The greater number of " + n1 + " and " + n2 + " is " + n1);
} else if (n2 > n1) {
    alert("The greater number of " + n1 + " and " + n2 + " is " + n2);
} else {
    alert("Both numbers are equal: " + n1);
}

// 21. Translator (en, es, de)
var langCode = prompt("Enter language code (en, es, de)").toLowerCase();
var greeting;
if (langCode === "es") {
    greeting = "Hola mundo";
} else if (langCode === "de") {
    greeting = "Hallo Welt";
} else {
    greeting = "Hello, World";
}
alert(greeting);

// 22. Positive or Negative
var numPN = parseFloat(prompt("Enter a number"));
if (numPN > 0) {
    alert("Positive number");
} else if (numPN < 0) {
    alert("Negative number");
} else {
    alert("Zero");
}

// 23. Pluralizer
var noun = prompt("Enter a noun");
var numberPlural = parseInt(prompt("Enter a number"));
var pluralNoun = (numberPlural === 1) ? noun : noun + "s";
alert(numberPlural + " " + pluralNoun);
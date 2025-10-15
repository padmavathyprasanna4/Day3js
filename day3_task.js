// 27. Check number is positive
let number = 9;
if (number > 7){
    console.log("Its a number is positive")
}

// 28. Check if person adult
let age = 13
if (age >= 18){
    console.log("Adult");
}else{
    console.log("Not Adult")
}

// 29. Even or Odd
let number1 = 8;
if (number1 % 2 === 0) {
  console.log("Even Number");
} else {
  console.log("Odd Number");
}

// 30. check grade categories
let marks = 90;
if(marks >= 90){
  console.log("Grade: A");
}else if (marks >= 75){
  console.log("Grade: B")
}else if (marks >= 50){
  console.log("Grade: C");
}else {
  console.log("Grade: F");
}

// 31. check driver's license

let age1 = 25; // you can change this value to test

if (age1 >= 18) {
  console.log("You are eligible for a driver's license.");
} else {
  console.log("You are not eligible for a driver's license.");
}
// 32. nested if to check login and admin status

let isLogin = true;
let isAdmin = false;
if(isLogin){
  if(isAdmin){
    console.log("Welcome, Admin!");
  }else {
    console.log("Welcome, User!")
  }
}else{
  console.log("Please log in")
}

// 33. Switch to print messages

let day = "Monday"; 

switch (day) {
  case "Monday":
    console.log("Start of the week!");
    break;
  case "Tuesday":
    console.log("Keep going! It's a Tuesday.");
    break;
  case "Saturday":
    console.log("Weekend vibes! Enjoy your day.");
    break;
  case "Sunday":
    console.log("Relax and recharge for the week ahead.");
    break;
  default:
    console.log("Invalid day entered.");
}

// 34. Ternary operator to check senior citizen
let age2 = 62;
let candiscount = age2 >=60 ? "Eligible for senior citizen discount.": "Not eligible for senior citizen discount.";
console.log(candiscount);

// 35. Check if a user is logged in using &&.

let username = "Padma";
let isLoggedIn = true;

if (username && isLoggedIn) {
  console.log("User is logged in.");
} else {
  console.log("User is not logged in.");
}
 // 37. Use ! to negate a boolean variable
    let LoggedIn = false;
    console.log("login status:", LoggedIn);
    console.log("login status:", LoggedIn);

// 38. Check year leap year
let year =2025
if (year%4==0){
  console.log(" It is a leap year");    
}
else {
  console.log(" Not a leap year"); 
}

//task 1:
//  Write a program that takes two user inputs for first and last name using prompt 
// and merge them in a new variable titled fullName. 
// Greet the user using his full name.
 
let firstName = prompt("Enter your first name");
let lastName = prompt("Enter your last name");
let fullName = (`${firstName.toUpperCase()} ${lastName.toUpperCase()} `);
alert("HELLO  " + fullName);

//task 2:
// Write a program to take a user input about his favorite mobile phone model. 
// Find and display the length of user input in your browser 


let fMobileModel = prompt("enter your favorite mobile phone model");
document.write(`My favorite phone is: ${fMobileModel.toUpperCase()} <br>`);
document.write(`Length of string: ${fMobileModel.length} <br><br>`);



// // task:
// // 3 Write a program to find the index of letter “n” in the word “Pakistani” 
// // and display the result in your browser .

let word = "Pakistani";
document.write(`String: ${word.toUpperCase()}<br>`);
document.write(`Index of "n": ${word.indexOf("n")}<br><br>`);// 7


// // // task 4:
// // // Write a program to find the last index of letter “l” in the word “Hello World” 
// // // and display the result in your browser.

let str = "Hello World";
document.write(`String: ${str}<br>`);
document.write(`Last index of "l": ${str.lastIndexOf("l")}<br><br>`);// 9

// // // task 5:
// // // Write a program to find the character at 3rd index in the word “Pakistani” 
// // // and display the result in your browser

let str1 = "Pakistan"; 
document.write(`String: ${str1}<br>`);
document.write(`Character at index 3: ${str1.charAt(3)}<br>`);// i
document.write(`Character at index 3: ${str1[3]}<br>`);// a new way to find character at index 3

// // // task 6:
// // // Repeat Q1 using string concat() method. 


let firstName = prompt("Enter your first name");
let lastName = prompt("Enter your last name");
let fullName = firstName.concat(" ", lastName);
document.write(`Hello ${fullName}!<br>`);

// // // task 7:
// // // Write a program to replace the “Hyder” to “Islam” in the word “Hyderabad” 
// // // and display the result in your browser.

let city = "Hyderabad";
let newCity = city.replace("Hyder", "Islam");
document.write(`City: ${city}<br>`);
document.write(`After replacement: ${newCity}<br><br>`);// Islamabad

// task 8:
// Write a program to replace all occurrences of “and” in the string with “&” 
// and display the result in your browser. var message = “Ali and Sami are best friends. 
// They play cricket and football together.”

let message = "Ali and Sami are best friends. They play cricket and football together.";
let newMessage = message.replaceAll("and", "&");
document.write(`Message: ${message}<br>`);
document.write(`After replacement: ${newMessage}<br><br>`);// Ali & Sami are best friends. They play cricket & football together.   


// task 9:
// Write a program that converts a string “472” to a number 472. 
// Display the values & types in your browser.

let str3 = "472";
document.write(`Value: ${str3}<br>`);  
document.write(`Type: ${typeof str3}<br>`);
let num = parseInt(str3);
document.write(`Value: ${num}<br>`);  
document.write(`Type: ${typeof num}<br><br>`);


//10:
// Write a program that takes user input. Convert and show the input in capital letters. 

let userInpur = prompt(`enter a word anyone which u like `);
document.write(`User Input: ${userInpur}<br>`);
document.write(`Upper Case: ${userInpur.toUpperCase()}<br><><br>`);

//12:
// Write a program that converts the variable num to string. 
// Remove the dot to display “3536” display in your browser. 

let num = 35.36;
document.write(`Number: ${num}<br>`);  
let str = num.toString().replace(".", "");
document.write(`Result: ${str}<br>`);


//13:
// Write a program to take user input and store username in a variable. 
// If the username contains any special symbol among [@ . , !], prompt the user to enter a valid username. 
// For character codes of [@ . , !] refer to ASCII table at the end of this document.


let username = prompt("Enter your username:");

if (username.includes("@") || username.includes(".") || username.includes(",") || username.includes("!")) {
    document.write(`Invalid username! Don't use @ . , !`);
} else {
    document.write(`Valid username: ${username}`);
}

//4. You have an array A = [cake”, “apple pie”, “cookie”, “chips”, “patties”] 
// Write a program to enable “search by user input” in an array. 
// After searching, prompt the user whether the given item is found in the list or not. Note: 
// Perform case insensitive search. Whether the user enters cookie, Cookie, COOKIE or coOkIE, 
// program should inform about its availability. Example:

let A = ["cake", "apple pie", "cookie", "chips", "patties"];
let userInput = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase(); 
if (A.includes(userInput)) {
    document.write(`${userInput} is available at index ${A.indexOf(userInput)} in our bakery.`);
} else {
    document.write(`We are sorry. ${userInput} is not available in our bakery.`);
}

//15. Write a program to take password as an input from user. The password must qualify these requirements:
// a. It should contain alphabets and numbers 
// b. It should not start with a number 
// c. It must at least 6 characters long If the password does not meet above requirements, 
// prompt the user to enter a valid password. 
// For character codes of a-z, A-Z & 0-9, refer to ASCII table at the end of this document. 

let password = prompt("Enter your password:");

let pattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z][A-Za-z\d]{5,}$/;

if (pattern.test(password)) {
    alert("Valid Password ✅");
} else {
    alert("Invalid Password ❌");
}


// //16:
// // Write a program to convert the following string to an array using string split method. 
// // var university = “University of Karachi”; Display the elements of array in your browser.

let university = "University of Karachi";

// split string into array (character by character)
let arr = university.split("");

let result = "";

for (let i = 0; i < arr.length; i++) {
    document.write(`${arr[i]} <br>`);
}

// //17:
// // Write a program to display the last character of a user input. 

let userInput = prompt("Enter a word:");
let lastChar = userInput.charAt(userInput.length - 4);//j
document.write(`User Input: ${userInput}<br>`);
document.write(`Last Character: ${lastChar}<br>`);

//18:
// You have a string “The quick brown fox jumps over the lazy dog”.
// Write a program to count number of occurrences of word “the” in given string. 
 
let str2 = "The quick brown fox jumps over the lazy dog";
document.write(`Text: ${str2}<br>`);
document.write(`Number of occurrences of "the": ${str2.toLowerCase().split("the").length - 1}<br>`);// 2);
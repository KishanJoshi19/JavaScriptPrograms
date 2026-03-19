//if else condition program

/*let age = prompt("What is your age?");
age = Number.parseInt(age); // Convert the input to an integer    

if (age > 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote.");
}  */

//let ageInput = prompt("What is your age?");


let age = Number.parseInt(age, 18); // or parseInt(ageInput, 10)

if (Number.isNaN(age)) {
  console.log("Please enter a valid number.");
} else if (age > 18) {
  console.log("You are eligible to vote.");
} else {
  console.log("You are not eligible to vote.");
}

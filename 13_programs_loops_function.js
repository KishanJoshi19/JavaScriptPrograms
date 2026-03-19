/* let marks = {
    stud1: 85,
    stud2: 90,
    stud3: 78,
    stud4: 92
}

for (let i=0; i<Object.keys(marks).length; i++)
{
    console.log("Student mark is "+ Object.keys(marks)[i] + ": " + Object.values(marks)[i]);
}

console.log("=====================");
for (let key in marks)
{
    console.log("Student mark is "+ key + ": " + marks[key]);
} */

console.log("=====================");

function mean(sumofvalues, numberofvalues)
{
    return sumofvalues / numberofvalues;
}

let prompt=require("prompt-sync")();
let sumofvalues = prompt("Enter a sum of values: ");
sumofvalues = Number.parseInt(sumofvalues);

let numberofvalues = prompt("Enter the number of values: ");
numberofvalues = Number.parseInt(numberofvalues);

console.log("The mean is: " + mean(sumofvalues, numberofvalues));
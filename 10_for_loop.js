for(let i=0; i<=5; i++){
    console.log(i);
}
console.log("=====================");

let prompt=require("prompt-sync")();

let name=prompt("Enter your name: ");
console.log("Hello "+name);

console.log("=====================");

let numb = prompt("Enter a number: ");
numb = Number.parseInt(numb);

for(let i=1; i<=10; i++){
    console.log(numb+" x "+i+" = "+numb*i);
}
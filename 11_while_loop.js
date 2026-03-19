
let prompt=require("prompt-sync")();
let n = prompt("Enter a number: ");
n = Number.parseInt(n);

let i = 1;
/* while(i<=n){
    console.log(i);
    i++;
} */

do{
    console.log(i);
    i++;
} while(i<=n);
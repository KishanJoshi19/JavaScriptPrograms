function sum(a,b)
{
    return a+b;
}
//let result = sum(10,20);
//console.log(result);

console.log(sum(10,20));
console.log("Your Sum is " +sum(10,20));

function hello()
{
    console.log("Hello World");
}

hello();
console.log(sum(10,10) + hello()); //undefined

const test = () =>
{
    console.log("This is a test function");
}

test();
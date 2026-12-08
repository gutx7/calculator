// Add two numbers together and return the sum, toFixed handles floating point imprecision
function add (num1 ,num2) {
    return (num1 + num2).toFixed(1) ;
}

console.log(add(1,3))
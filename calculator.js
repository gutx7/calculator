let firsNumber;
let secondNumber;
let operator;
let result;

// Add two numbers together and return the sum
function add (num1 ,num2) {
    return num1 + num2 ;
}

// Subtract num2 from num1 and return the result
function subtract (num1 ,num2) {
    return num1 - num2 ;
}

// Multiply two numbers and return result
function multiply (num1 ,num2) {
    return num1 * num2 ;
}

// divide num1 by num2 and return result
function divide (num1 ,num2) {
    return num1 / num2 ;
}

// Take two numbers and and operator than calls the needed function
function operate (num1 ,num2 ,operator) {
    if (operator === '+') {
        result = add(num1 ,num2);
    } else if (operator === '-') {
        result = subtract(num1 ,num2);
    } else if (operator === '*') {
        result = multiply(num1 ,num2);
    } else if(operator === '/') {
        result = divide(num1 ,num2);
    }
}
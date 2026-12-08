const deleteBtn = document.querySelector('#delete-button');
const clearBtn = document.querySelector('#clear-button');
const divideBtn = document.querySelector('divide-button');
const sevenBtn = document.querySelector('#7-button');
const eightBtn = document.querySelector('#8-button');
const nineBtn = document.querySelector('#9-button');
const multiplyBtn = document.querySelector('#multiply-button');
const fourBtn = document.querySelector('#4-button');
const fiveBtn = document.querySelector('#5-button');
const sixBtn = document.querySelector('#6-button');
const subtractBtn = document.querySelector('#subtract-button');
const oneBtn = document.querySelector('#1-button');
const twoBtn = document.querySelector('#2-button');
const threeBtn = document.querySelector('#3-button');
const addBtn = document.querySelector('#add-button');
const zeroBtn = document.querySelector('#0-button');
const pointBtn = document.querySelector('#point-button');
const equalBtn = document.querySelector('#equality-button');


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
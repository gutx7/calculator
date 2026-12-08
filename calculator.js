const display = document.querySelector('#result');
const deleteBtn = document.querySelector('#delete-button');
const clearBtn = document.querySelector('#clear-button');
const divideBtn = document.querySelector('divide-button');
const multiplyBtn = document.querySelector('#multiply-button');
const subtractBtn = document.querySelector('#subtract-button');
const addBtn = document.querySelector('#add-button');
const pointBtn = document.querySelector('#point-button');
const equalBtn = document.querySelector('#equality-button');
const numbers = document.querySelectorAll('.number-buttons');

let firstNumber = '';
let secondNumber = '';
let operator;
let result;

numbers.forEach((numBtn) => {
    numBtn.addEventListener('click', () => {
        if (firstNumber.length < 7) {
            firstNumber += numBtn.textContent;
        }
        display.textContent = firstNumber;
    })
})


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
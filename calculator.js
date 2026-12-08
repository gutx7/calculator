const display = document.querySelector('#result');
const deleteBtn = document.querySelector('#delete-button');
const clearBtn = document.querySelector('#clear-button');
const equalBtn = document.querySelector('#equality-button');
const numbers = document.querySelectorAll('.number-buttons');
const operators = document.querySelectorAll('.operators');

let firstNumber = '';
let secondNumber = '';
let operator = '';
let result = 0;

// Attach eventListeners to every number button and assign the numbers typed into the required variable
numbers.forEach((numBtn) => {
    numBtn.addEventListener('click', () => {
        if (operator === '' && secondNumber === '') {
            if (firstNumber === result) {
                firstNumber = '';
                result = '';
            }
            if (firstNumber.length < 7) {
            firstNumber += numBtn.textContent;
            display.textContent = firstNumber;
            }
        } else if (firstNumber !== '' && operator !=='') {
            if (secondNumber.length < 7) {
            secondNumber += numBtn.textContent;
            display.textContent = secondNumber;
            }
        }
    })
})

// Attach eventListeners to each operator button and assign the operator chosen to its variable
operators.forEach((opr) => {
    opr.addEventListener('click', () => {
        if (firstNumber !== '' && secondNumber === '') {
            if (opr.textContent === '+' || opr.textContent === '-') {
                operator = opr.textContent;
            } else if (opr.textContent === 'X') {
                operator = '*';
            } else if (opr.textContent === '%') {
                operator = '/';
            }
        }
    })
})

// Operate and display result
equalBtn.addEventListener('click', () => {
    if (firstNumber !== '' && secondNumber !== '' && operator !== '') {
        operate(Number(firstNumber) ,Number(secondNumber) ,operator);
        if (result > 9999999) {
            alert("Sorry! Cannot display numbers with more than 7 figures.");
            secondNumber = '';
            operator = '';
            result = 0;
            firstNumber = '';
            display.textContent = result;
            return;
        }
        display.textContent = result;
        firstNumber = result;
        secondNumber = '';
        operator = '';
    }
})

// Clear everything when clear is clicked
clearBtn.addEventListener('click', () => {
    secondNumber = '';
    operator = '';
    result = 0;
    firstNumber = '';
    display.textContent = 0;
})

// Delete last number entered
deleteBtn.addEventListener('click', () => {
    if (secondNumber === '' && firstNumber !== '') {
        let arr = firstNumber.split('');
        arr.pop();
        firstNumber = arr.join('');
        display.textContent = firstNumber;
    } else if (secondNumber !== '') {
        let arr = secondNumber.split('');
        arr.pop();
        secondNumber = arr.join('');
        display.textContent = secondNumber;
    }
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
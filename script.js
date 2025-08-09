let display = document.getElementById('display');
let historyList = document.getElementById('historyList');
let noHistory = document.getElementById('noHistory');

let currentInput = '0';
let operator = null;
let previousInput = null;
let waitingForOperand = false;
let history = [];

//functions
function updateDisplay() {
    display.textContent = currentInput;
}

function inputNumber(num) {
    if (waitingForOperand) {
        currentInput = num;
        waitingForOperand = false;
    } else {
        currentInput = currentInput === '0' ? num : currentInput + num;
    }
    updateDisplay();
}

function inputDecimal() {
    if (waitingForOperand) {
        currentInput = '0.';
        waitingForOperand = false;
    } else if (currentInput.indexOf('.') === -1) {
        currentInput += '.';
    }
    updateDisplay();
}

function inputOperator(nextOperator) {
    const inputValue = parseFloat(currentInput);

    if (previousInput === null) {
        previousInput = inputValue;
    } else if (operator) {
        const currentValue = previousInput || 0;
        const newValue = performCalculation(currentValue, inputValue, operator);

        currentInput = String(newValue);
        previousInput = newValue;
        updateDisplay();
    }

    waitingForOperand = true;
    operator = nextOperator;
}

function calculate() {
    const inputValue = parseFloat(currentInput);

    if (previousInput !== null && operator) {
        const currentValue = previousInput || 0;
        const newValue = performCalculation(currentValue, inputValue, operator);

        const calculation = `${currentValue} ${getOperatorSymbol(operator)} ${inputValue}`;
        addToHistory(calculation, newValue);

        currentInput = String(newValue);
        previousInput = null;
        operator = null;
        waitingForOperand = true;
        updateDisplay();
    }
}

function performCalculation(firstOperand, secondOperand, operator) {
    switch (operator) {
        case '+': return firstOperand + secondOperand;
        case '-': return firstOperand - secondOperand;
        case '*': return firstOperand * secondOperand;
        case '/': return secondOperand !== 0 ? firstOperand / secondOperand : 0;
        default: return secondOperand;
    }
}

function getOperatorSymbol(op) {
    switch (op) {
        case '+': return '+';
        case '-': return '−';
        case '*': return '×';
        case '/': return '÷';
        default: return op;
    }
}

function clearAll() {
    currentInput = '0';
    previousInput = null;
    operator = null;
    waitingForOperand = false;
    updateDisplay();
}

function clearEntry() {
    currentInput = '0';
    updateDisplay();
}

function backspace() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function addToHistory(calculation, result) {
    const historyItem = {
        calculation: calculation,
        result: result,
        timestamp: new Date()
    };

    history.unshift(historyItem);

    if (history.length > 20) {
        history = history.slice(0, 20);
    }

    updateHistoryDisplay();
}

function updateHistoryDisplay() {
    if (history.length === 0) {
        noHistory.style.display = 'block';
        historyList.innerHTML = '<div class="no-history" id="noHistory">No calculations yet</div>';
        return;
    }

    noHistory.style.display = 'none';
    historyList.innerHTML = '';

    history.forEach(item => {
        const li = document.createElement('li');
        li.className = 'history-item';
        li.innerHTML = `
            <div class="history-calculation">${item.calculation}</div>
            <div class="history-result">= ${item.result}</div>
        `;
        historyList.appendChild(li);
    });
}

function clearHistory() {
    history = [];
    updateHistoryDisplay();
}

updateDisplay();


//listeenrs
const numberButtons = ['num0','num1','num2','num3','num4','num5','num6','num7','num8','num9'];
numberButtons.forEach(id => {
    document.getElementById(id).addEventListener('click', () => {
        inputNumber(id.slice(3));
    });
});

// operator listeners
document.getElementById('add').addEventListener('click', () => inputOperator('+'));
document.getElementById('subtract').addEventListener('click', () => inputOperator('-'));
document.getElementById('multiply').addEventListener('click', () => inputOperator('*'));
document.getElementById('divide').addEventListener('click', () => inputOperator('/'));

// other listeners
document.getElementById('clearAll').addEventListener('click', clearAll);
document.getElementById('clearEntry').addEventListener('click', clearEntry);
document.getElementById('backspace').addEventListener('click', backspace);
document.getElementById('decimal').addEventListener('click', inputDecimal);
document.getElementById('equals').addEventListener('click', calculate);
document.getElementById('clearHistory').addEventListener('click', clearHistory);

updateDisplay();
updateHistoryDisplay();





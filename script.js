class Calculator {
    constructor(previousOperandTextElement, currentOperandTextElement) {
        this.previousOperandTextElement = previousOperandTextElement;
        this.currentOperandTextElement = currentOperandTextElement;
        this.clear();
    }

    clear() {
        this.currentOperand = '';
        this.previousOperand = '';
        this.operation = undefined;
        this.updateDisplay();
    }

    delete() {
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        this.updateDisplay();
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        this.currentOperand = this.currentOperand.toString() + number.toString();
        this.updateDisplay();
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;

        if (this.previousOperand !== '') {
            this.compute();
        }

        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
        this.updateDisplay();
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);

        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;

            case '−':
                computation = prev - current;
                break;

            case '×':
                computation = prev * current;
                break;

            case '÷':
                if (current === 0) {
                    this.currentOperand = 'Error';
                    this.previousOperand = '';
                    this.operation = undefined;
                    this.updateDisplay();
                    return;
                }
                computation = prev / current;
                break;

            default:
                return;
        }

        this.currentOperand = computation.toString();
        this.operation = undefined;
        this.previousOperand = '';
        this.updateDisplay();
    }

    percentage() {
        if (this.currentOperand === '') return;

        this.currentOperand = (
            parseFloat(this.currentOperand) / 100
        ).toString();

        this.updateDisplay();
    }

    getDisplayNumber(number) {
        if (number === '') return '';

        const stringNumber = number.toString();

        if (stringNumber === 'Error') return 'Error';

        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];

        let integerDisplay;

        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en');
        }

        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        }

        return integerDisplay;
    }

    updateDisplay() {
        this.currentOperandTextElement.textContent =
            this.getDisplayNumber(this.currentOperand) || '0';

        if (this.operation != null) {
            this.previousOperandTextElement.textContent =
                `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandTextElement.textContent = '';
        }
    }
}

const numberButtons = document.querySelectorAll('[data-number]');
const operationButtons = document.querySelectorAll('.operator');

const equalsButton = document.querySelector('[data-action="equals"]');
const deleteButton = document.querySelector('[data-action="delete"]');
const clearButton = document.querySelector('[data-action="clear"]');
const percentageButton = document.querySelector('[data-action="percentage"]');

const previousOperandTextElement =
    document.querySelector('.previous-operand');

const currentOperandTextElement =
    document.querySelector('.current-operand');

const calculator = new Calculator(
    previousOperandTextElement,
    currentOperandTextElement
);

// Number buttons
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.dataset.number);
    });
});

// Operator buttons
operationButtons.forEach(button => {
    button.addEventListener('click', () => {
        let operation;

        switch (button.dataset.action) {
            case 'add':
                operation = '+';
                break;

            case 'subtract':
                operation = '−';
                break;

            case 'multiply':
                operation = '×';
                break;

            case 'divide':
                operation = '÷';
                break;
        }

        calculator.chooseOperation(operation);
    });
});

// Equals
equalsButton.addEventListener('click', () => {
    calculator.compute();
});

// Clear
clearButton.addEventListener('click', () => {
    calculator.clear();
});

// Delete
deleteButton.addEventListener('click', () => {
    calculator.delete();
});

// Percentage
percentageButton.addEventListener('click', () => {
    calculator.percentage();
});

// Keyboard Support
document.addEventListener('keydown', e => {
    if (e.key >= '0' && e.key <= '9') {
        calculator.appendNumber(e.key);
    }

    if (e.key === '.') {
        calculator.appendNumber('.');
    }

    if (e.key === '+') {
        calculator.chooseOperation('+');
    }

    if (e.key === '-') {
        calculator.chooseOperation('−');
    }

    if (e.key === '*') {
        calculator.chooseOperation('×');
    }

    if (e.key === '/') {
        e.preventDefault();
        calculator.chooseOperation('÷');
    }

    if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculator.compute();
    }

    if (e.key === 'Backspace') {
        calculator.delete();
    }

    if (e.key === 'Escape') {
        calculator.clear();
    }

    if (e.key === '%') {
        calculator.percentage();
    }
});
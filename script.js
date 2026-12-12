const display = document.getElementById("display");
let expression = "";

function updateDisplay() {
    display.value = expression || "0";
}

function appendValue(value) {
    if (value === "%") {
        if (!expression) return;
        const match = expression.match(/(\d+(?:\.\d+)?)$/);
        if (match) {
            const percentage = String(Number(match[1]) / 100);
            expression = expression.slice(0, -match[1].length) + percentage;
            updateDisplay();
        }
        return;
    }

    if (expression === "Error") expression = "";

    if (value === ".") {
        const currentNumber = expression.split(/[+\-*/]/).pop();
        if (currentNumber.includes(".")) return;
        if (!currentNumber) expression += "0";
    }

    if ("+-*/".includes(value)) {
        if (!expression && value !== "-") return;
        if (/[+\-*/]$/.test(expression)) {
            expression = expression.slice(0, -1);
        }
    }

    expression += value;
    updateDisplay();
}

function clearDisplay() {
    expression = "";
    updateDisplay();
}

function deleteLast() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

function calculate() {
    if (!expression || !/^[0-9+\-*/.() ]+$/.test(expression)) return;

    try {
        // Evaluate only the calculator's restricted arithmetic expression.
        const result = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            expression = "Error";
        } else {
            expression = String(Number(result.toFixed(10)));
        }
    } catch {
        expression = "Error";
    }

    updateDisplay();
}

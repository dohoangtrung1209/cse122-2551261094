const OPERATORS = ['+', '−', '×', '÷'];

const keys = [
    { label: 'C', type: 'clear' },
    { label: '( )', type: 'operator', ariaLabel: 'Dấu ngoặc đơn' },
    { label: '%', type: 'operator' },
    { label: '÷', type: 'operator', ariaLabel: 'Chia' },
    { label: '7', type: 'number' },
    { label: '8', type: 'number' },
    { label: '9', type: 'number' },
    { label: '×', type: 'operator', ariaLabel: 'Nhân' },
    { label: '4', type: 'number' },
    { label: '5', type: 'number' },
    { label: '6', type: 'number' },
    { label: '−', type: 'operator', ariaLabel: 'Trừ' },
    { label: '1', type: 'number' },
    { label: '2', type: 'number' },
    { label: '3', type: 'number' },
    { label: '+', type: 'operator', ariaLabel: 'Cộng' },
    { label: '0', type: 'number', wide: true },
    { label: '.', type: 'number', ariaLabel: 'Dấu chấm thập phân' },
    { label: '=', type: 'equals', ariaLabel: 'Bằng' }
];

const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');
const keypad = document.getElementById('keypad');

let rawExpression = '';
let resultText = '0';
let lastResult = '';
let justEvaluated = false;

const keyTemplate = (key) => {
    const classes = ['key', `key-${key.type}`];
    if (key.wide) {
        classes.push('key-wide');
    }
    const ariaLabel = key.ariaLabel ? ` aria-label="${key.ariaLabel}"` : '';
    return `<button type="button" class="${classes.join(' ')}" data-key="${key.label}"${ariaLabel}>${key.label}</button>`;
};

keypad.innerHTML = keys.map(keyTemplate).join('');

/* ---------- Định dạng hiển thị ---------- */

const formatExpression = (raw) => raw
    .replace(/([+×÷])/g, ' $1 ')
    .replace(/([0-9).%])−/g, '$1 − ')
    .replace(/\s+/g, ' ')
    .trim();

const formatNumber = (value) => String(Number(value.toPrecision(12)));

/* ---------- Bộ tính giá trị biểu thức an toàn (không dùng eval) ---------- */

const tokenize = (expression) => {
    const tokens = [];
    let index = 0;

    while (index < expression.length) {
        const char = expression[index];

        if (char === ' ') {
            index += 1;
        } else if ('0123456789.'.includes(char)) {
            let number = '';
            while (index < expression.length && '0123456789.'.includes(expression[index])) {
                number += expression[index];
                index += 1;
            }
            if (number === '.' || number.split('.').length > 2) {
                throw new Error(`Số không hợp lệ: ${number}`);
            }
            tokens.push({ type: 'number', value: Number(number) });
        } else if (OPERATORS.includes(char) || char === '%' || char === '(' || char === ')') {
            tokens.push({ type: char });
            index += 1;
        } else {
            throw new Error(`Ký tự không hợp lệ: ${char}`);
        }
    }

    return tokens;
};

const evaluateTokens = (tokens) => {
    let position = 0;

    const peek = () => tokens[position];
    const consume = () => tokens[position++];

    const parseExpression = () => {
        let value = parseTerm();
        while (peek() && (peek().type === '+' || peek().type === '−')) {
            const operator = consume().type;
            const right = parseTerm();
            value = operator === '+' ? value + right : value - right;
        }
        return value;
    };

    const parseTerm = () => {
        let value = parseUnary();
        while (peek()) {
            const token = peek();
            if (token.type === '×' || token.type === '÷') {
                consume();
                const right = parseUnary();
                if (token.type === '÷' && right === 0) {
                    throw new Error('Không thể chia cho 0');
                }
                value = token.type === '×' ? value * right : value / right;
            } else if (token.type === 'number' || token.type === '(') {
                value *= parseUnary();
            } else {
                break;
            }
        }
        return value;
    };

    const parseUnary = () => {
        if (peek() && peek().type === '−') {
            consume();
            return -parseUnary();
        }
        return parsePostfix();
    };

    const parsePostfix = () => {
        let value = parsePrimary();
        while (peek() && peek().type === '%') {
            consume();
            value /= 100;
        }
        return value;
    };

    const parsePrimary = () => {
        const token = consume();
        if (!token) {
            throw new Error('Biểu thức chưa đầy đủ');
        }
        if (token.type === 'number') {
            return token.value;
        }
        if (token.type === '(') {
            const value = parseExpression();
            if (!peek() || peek().type !== ')') {
                throw new Error('Thiếu dấu đóng ngoặc');
            }
            consume();
            return value;
        }
        throw new Error('Biểu thức không hợp lệ');
    };

    const value = parseExpression();
    if (position < tokens.length) {
        throw new Error('Biểu thức không hợp lệ');
    }
    if (!Number.isFinite(value)) {
        throw new Error('Kết quả không hợp lệ');
    }
    return value;
};

const evaluate = (expression) => evaluateTokens(tokenize(expression));

/* ---------- Thao tác nhập liệu ---------- */

const trailingNumber = () => rawExpression.match(/(\d+\.?\d*|\.\d*)$/)?.[0] ?? '';

const openParentheses = () => {
    let count = 0;
    for (const char of rawExpression) {
        if (char === '(') {
            count += 1;
        } else if (char === ')') {
            count -= 1;
        }
    }
    return count;
};

const startNewIfNeeded = () => {
    if (justEvaluated) {
        rawExpression = '';
        justEvaluated = false;
    }
};

const appendDigit = (digit) => {
    startNewIfNeeded();
    if (trailingNumber() === '0') {
        rawExpression = rawExpression.slice(0, -1);
    }
    rawExpression += digit;
};

const appendDecimal = () => {
    startNewIfNeeded();
    const number = trailingNumber();
    if (number.includes('.')) {
        return;
    }
    rawExpression += number === '' ? '0.' : '.';
};

const appendOperator = (operator) => {
    if (justEvaluated) {
        rawExpression = lastResult.includes('e') ? '' : lastResult;
        justEvaluated = false;
    }
    if (rawExpression === '') {
        if (operator === '−') {
            rawExpression = '−';
        }
        return;
    }

    const lastChar = rawExpression.slice(-1);

    if (lastChar === '(') {
        if (operator === '−') {
            rawExpression += operator;
        }
        return;
    }
    if (lastChar === '−' && (rawExpression.length === 1 || rawExpression.slice(-2, -1) === '(')) {
        return;
    }
    if (OPERATORS.includes(lastChar)) {
        rawExpression = rawExpression.slice(0, -1) + operator;
        return;
    }
    rawExpression += operator;
};

const appendPercent = () => {
    if (justEvaluated) {
        return;
    }
    if (/[0-9).]/.test(rawExpression.slice(-1))) {
        rawExpression += '%';
    }
};

const appendParenthesis = () => {
    startNewIfNeeded();
    const endsWithValue = /[0-9).%]/.test(rawExpression.slice(-1));

    if (!endsWithValue) {
        rawExpression += '(';
    } else if (openParentheses() > 0) {
        rawExpression += ')';
    } else {
        rawExpression += '×(';
    }
};

const clearAll = () => {
    rawExpression = '';
    resultText = '0';
    lastResult = '';
    justEvaluated = false;
};

/* ---------- Hiển thị & xử lý phím ---------- */

const renderDisplay = () => {
    if (rawExpression === '') {
        resultText = '0';
    } else {
        try {
            resultText = formatNumber(evaluate(rawExpression));
        } catch {
            /* biểu thức đang nhập dở: giữ nguyên kết quả trước đó */
        }
    }
    expressionEl.textContent = formatExpression(rawExpression);
    resultEl.textContent = resultText;
};

const finishCalculation = () => {
    if (rawExpression === '') {
        return;
    }
    try {
        lastResult = formatNumber(evaluate(rawExpression));
    } catch {
        return;
    }
    resultText = lastResult;
    justEvaluated = true;
    expressionEl.textContent = `${formatExpression(rawExpression)} =`;
    resultEl.textContent = resultText;
};

const handleKey = (key) => {
    if (key === 'C') {
        clearAll();
        renderDisplay();
        return;
    }
    if (key === '=') {
        finishCalculation();
        return;
    }

    if (key === '( )') {
        appendParenthesis();
    } else if (key === '%') {
        appendPercent();
    } else if (key === '.') {
        appendDecimal();
    } else if (OPERATORS.includes(key)) {
        appendOperator(key);
    } else {
        appendDigit(key);
    }
    renderDisplay();
};

keypad.addEventListener('click', (event) => {
    const button = event.target.closest('.key');
    if (button) {
        handleKey(button.dataset.key);
    }
});

renderDisplay();

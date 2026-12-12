
const $ = id => document.getElementById(id);

const expressionEl = $("expression");
const resultEl = $("result");
const scientificKeys = $("scientificKeys");

let expression = "";
let answer = 0;
let angle = "DEG";
let scientific = true;
let history = [];

function format(n) {
  if (!Number.isFinite(n)) throw Error("Math error");
  if (Math.abs(n) < 1e-12) n = 0;
  return Number(n.toPrecision(12)).toString();
}

function tokenize(input) {
  const s = input
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/\s+/g, "");

  const raw = [];
  let i = 0;

  while (i < s.length) {
    let r = s.slice(i);

    let m = r.match(/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i);

    if (m) {
      raw.push({ t: "n", v: Number(m[0]) });
      i += m[0].length;
      continue;
    }

    m = r.match(/^(sin|cos|tan|log|ln|sqrt|pi|ans|e)/i);

    if (m) {
      raw.push({ t: "name", v: m[0].toLowerCase() });
      i += m[0].length;
      continue;
    }

    if ("+-*/^!()%".includes(s[i])) {
      raw.push({ t: "op", v: s[i++] });
      continue;
    }

    throw Error("Invalid input");
  }

  const out = [];

  for (let j = 0; j < raw.length; j++) {
    const a = raw[j - 1];
    const b = raw[j];

    const end = a &&
      (a.t === "n" || a.t === "name" ||
       a.v === ")" || a.v === "!");

    const start = b &&
      (b.t === "n" || b.t === "name" ||
       b.v === "(");

    if (end && start) {
      out.push({ t: "op", v: "*" });
    }

    out.push(b);
  }

  return out;
}

function calculate(input) {
  const tokens = tokenize(input);
  let p = 0;

  const peek = () => tokens[p];
  const take = () => tokens[p++];

  function primary() {
    const x = take();

    if (!x) throw Error("Incomplete expression");

    if (x.t === "n") return x.v;

    if (x.t === "op" && x.v === "-") {
      return -primary();
    }

    if (x.t === "op" && x.v === "+") {
      return primary();
    }

    if (x.v === "(") {
      const v = add();

      if (!peek() || take().v !== ")") {
        throw Error("Missing )");
      }

      return v;
    }

    if (x.t === "name") {
      if (x.v === "pi") return Math.PI;
      if (x.v === "e") return Math.E;
      if (x.v === "ans") return answer;

      const a = primary();

      switch (x.v) {
        case "sqrt": return Math.sqrt(a);
        case "log": return Math.log10(a);
        case "ln": return Math.log(a);
        case "sin":
          return Math.sin(angle === "DEG" ? a * Math.PI / 180 : a);
        case "cos":
          return Math.cos(angle === "DEG" ? a * Math.PI / 180 : a);
        case "tan":
          return Math.tan(angle === "DEG" ? a * Math.PI / 180 : a);
      }
    }

    throw Error("Invalid expression");
  }

  function postfix() {
    let v = primary();

    while (peek() && (peek().v === "!" || peek().v === "%")) {
      const op = take().v;

      if (op === "!") {
        if (!Number.isInteger(v) || v < 0 || v > 170) {
          throw Error("Factorial needs an integer from 0 to 170");
        }

        let z = 1;

        for (let k = 2; k <= v; k++) {
          z *= k;
        }

        v = z;
      } else {
        v /= 100;
      }
    }

    return v;
  }

  function power() {
    let v = postfix();

    if (peek() && peek().v === "^") {
      take();
      v = Math.pow(v, unary());
    }

    return v;
  }

  function unary() {
    return power();
  }

  function multiply() {
    let v = unary();

    while (peek() && ["*", "/"].includes(peek().v)) {
      const op = take().v;
      const b = unary();

      v = op === "*" ? v * b : v / b;
    }

    return v;
  }

  function add() {
    let v = multiply();

    while (peek() && ["+", "-"].includes(peek().v)) {
      const op = take().v;
      const b = multiply();

      v = op === "+" ? v + b : v - b;
    }

    return v;
  }

  const value = add();

  if (p !== tokens.length) {
    throw Error("Check expression");
  }

  if (!Number.isFinite(value)) {
    throw Error("Math error");
  }

  return value;
}

function update() {
  expressionEl.textContent = expression;

  if (!expression) {
    resultEl.textContent = "0";
    return;
  }

  try {
    resultEl.textContent = format(calculate(expression));
  } catch (e) {
    resultEl.textContent = "…";
  }
}

function insert(value) {
  if (value === "Ans") {
    expression += String(answer);
  } else {
    expression += value;
  }

  update();
}

function clear() {
  expression = "";
  update();
}

function solve() {
  if (!expression) return;

  const old = expression;

  try {
    const value = calculate(expression);
    const result = format(value);

    answer = value;

    expressionEl.textContent = old + " =";
    resultEl.textContent = result;

    history.push({ e: old, r: result });

    if (history.length > 30) {
      history.shift();
    }

    renderHistory();

    expression = result;

  } catch (e) {
    resultEl.textContent = e.message || "Error";
  }
}

function renderHistory() {
  const box = $("historyList");
  box.innerHTML = "";

  if (!history.length) {
    box.innerHTML =
      '<p class="muted">No calculations yet.</p>';
    return;
  }

  history.slice().reverse().forEach(item => {
    const row = document.createElement("div");
    row.className = "history-row";

    const a = document.createElement("span");
    const b = document.createElement("strong");

    a.textContent = item.e;
    b.textContent = item.r;

    row.append(a, b);

    row.onclick = () => {
      expression = item.e;
      update();
    };

    box.append(row);
  });
}

// Main calculator buttons
document.querySelector(".main-keys").addEventListener("click", e => {
  const b = e.target.closest("button");

  if (!b) return;

  const action = b.dataset.action;
  const value = b.dataset.insert;

  if (action === "clear") {
    clear();
  } else if (action === "delete") {
    expression = expression.slice(0, -1);
    update();
  } else if (action === "percent") {
    if (expression) {
      expression = "(" + expression + ")/100";
    }
    update();
  } else if (action === "sign") {
    expression = expression ? "-(" + expression + ")" : "-";
    update();
  } else if (action === "equals") {
    solve();
  } else if (value) {
    insert(value);
  }
});

// Scientific buttons
scientificKeys.addEventListener("click", e => {
  const b = e.target.closest("button[data-insert]");

  if (b) {
    insert(b.dataset.insert);
  }
});

// Basic / Scientific mode
$("modeBtn").onclick = () => {
  scientific = !scientific;

  scientificKeys.classList.toggle("hidden", !scientific);

  $("modeBtn").textContent =
    scientific ? "Scientific" : "Basic";

  $("modeBtn").classList.toggle("selected", scientific);
};

// DEG / RAD
$("angleBtn").onclick = () => {
  angle = angle === "DEG" ? "RAD" : "DEG";
  $("angleBtn").textContent = angle;
  update();
};

// Dark / Light theme
$("themeBtn").onclick = () => {
  document.body.classList.toggle("light");

  $("themeBtn").textContent =
    document.body.classList.contains("light") ? "🌙" : "☀️";
};

// History
$("historyBtn").onclick = () => {
  $("historyPanel").classList.toggle("hidden");
};

$("clearHistoryBtn").onclick = () => {
  history = [];
  renderHistory();
};

// Keyboard support
document.addEventListener("keydown", e => {
  if (/^[0-9.]$/.test(e.key)) {
    insert(e.key);
  } else if (e.key === "+") {
    insert("+");
  } else if (e.key === "-") {
    insert("−");
  } else if (e.key === "*") {
    insert("×");
  } else if (e.key === "/") {
    e.preventDefault();
    insert("÷");
  } else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    solve();
  } else if (e.key === "Backspace") {
    expression = expression.slice(0, -1);
    update();
  } else if (e.key === "Escape") {
    clear();
  } else if (e.key === "(" || e.key === ")") {
    insert(e.key);
  }
});

$("year").textContent = new Date().getFullYear();

renderHistory();
update();

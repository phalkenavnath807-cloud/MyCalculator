
* {
  box-sizing: border-box;
}

:root {
  --bg: #0b1220;
  --panel: #131e31;
  --display: #080f1c;
  --key: #22314a;
  --hover: #30435f;
  --text: #f7f9fc;
  --muted: #a9b6ca;
  --accent: #4f8cff;
  --danger: #4a2938;
  --line: rgba(255,255,255,.09);
}

body.light {
  --bg: #eef2f8;
  --panel: #ffffff;
  --display: #f4f7fc;
  --key: #e8edf5;
  --hover: #d9e2ef;
  --text: #172033;
  --muted: #69768b;
  --accent: #2867d8;
  --danger: #ffe5e9;
  --line: rgba(20,35,60,.1);
}

body {
  margin: 0;
  min-height: 100vh;
  padding: 26px 14px;
  background: var(--bg);
  color: var(--text);
  font-family: Arial, sans-serif;
  transition: .2s;
}

.app {
  width: min(100%, 520px);
  margin: auto;
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

h1 {
  font-size: 28px;
  margin: 0;
}

.topbar p {
  margin: 5px 0 0;
  color: var(--muted);
  font-size: 14px;
}

button {
  font: inherit;
  color: var(--text);
  border: 0;
  cursor: pointer;
}

button:active {
  transform: scale(.97);
}

.icon-btn {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: var(--panel);
  font-size: 20px;
}

.calculator,
.history-panel {
  padding: 16px;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 22px;
}

.toolbar {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.toolbar button {
  flex: 1;
  padding: 11px 7px;
  border-radius: 10px;
  background: var(--key);
  color: var(--muted);
  font-size: 13px;
  font-weight: bold;
}

.toolbar button.selected {
  background: var(--accent);
  color: white;
}

.display {
  min-height: 116px;
  padding: 16px;
  margin-bottom: 12px;
  border-radius: 15px;
  background: var(--display);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  text-align: right;
  overflow: hidden;
}

.expression {
  min-height: 23px;
  color: var(--muted);
  font-size: 16px;
  overflow-wrap: anywhere;
}

.result {
  margin-top: 8px;
  font-size: clamp(32px, 8vw, 44px);
  font-weight: bold;
  overflow-wrap: anywhere;
}

.keys {
  display: grid;
  gap: 9px;
}

.scientific {
  grid-template-columns: repeat(5, 1fr);
  margin-bottom: 10px;
}

.main-keys {
  grid-template-columns: repeat(4, 1fr);
}

.keys button {
  min-height: 55px;
  border-radius: 13px;
  background: var(--key);
  font-size: 18px;
  font-weight: 600;
}

.scientific button {
  min-height: 43px;
  font-size: 14px;
}

.keys button:hover {
  background: var(--hover);
}

.keys .operator {
  color: var(--accent);
}

.keys .danger {
  background: var(--danger);
  color: #e45b78;
}

.keys .equals {
  background: var(--accent);
  color: white;
}

.hint {
  text-align: center;
  color: var(--muted);
  font-size: 12px;
  margin-top: 13px;
}

.hidden {
  display: none !important;
}

.history-panel {
  margin-top: 14px;
}

.history-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.history-title h2 {
  font-size: 18px;
}

.link-btn {
  background: transparent;
  color: var(--accent);
  font-size: 13px;
}

.history-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 2px;
  border-top: 1px solid var(--line);
  cursor: pointer;
}

.history-row span {
  color: var(--muted);
  overflow-wrap: anywhere;
}

.history-row strong {
  text-align: right;
  overflow-wrap: anywhere;
}

.muted {
  color: var(--muted);
  font-size: 14px;
}

.information {
  margin: 24px 3px;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.65;
}

.information h2 {
  font-size: 18px;
  color: var(--text);
  margin: 18px 0 6px;
}

footer {
  text-align: center;
  color: var(--muted);
  font-size: 12px;
  padding: 10px;
}

@media(max-width:390px) {
  body {
    padding: 15px 9px;
  }

  .calculator {
    padding: 11px;
  }

  .keys {
    gap: 7px;
  }

  .keys button {
    min-height: 51px;
  }

  .scientific button {
    min-height: 40px;
    font-size: 13px;
  }
}

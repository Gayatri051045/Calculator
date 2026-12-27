const display = document.querySelector("#display");
const previous = document.querySelector("#previous");
let current = "0";
let stored = null;
let operator = null;
let shouldReset = false;

function update() {
  display.textContent = current;
}
function inputDigit(digit) {
  if (shouldReset) {
    current = digit === "." ? "0." : digit;
    shouldReset = false;
  } else if (digit === "." && current.includes(".")) return;
  else if (current === "0" && digit !== ".") current = digit;
  else if (current.length < 14) current += digit;
  update();
}
function calculate(a, op, b) {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "*") return a * b;
  if (op === "/") return b === 0 ? "Cannot divide by zero" : a / b;
  if (op === "%") return a % b;
}
function chooseOperator(nextOperator) {
  const value = Number(current);
  if (operator && !shouldReset && stored !== null) {
    const result = calculate(stored, operator, value);
    if (typeof result === "string") {
      current = result;
      stored = null;
      operator = null;
      update();
      return;
    }
    stored = result;
    current = String(Number(result.toPrecision(10)));
  } else stored = value;
  operator = nextOperator;
  previous.textContent = `${stored} ${operator}`;
  shouldReset = true;
  update();
}
function equals() {
  if (
    operator === null ||
    stored === null ||
    current === "Cannot divide by zero"
  )
    return;
  const right = Number(current);
  const result = calculate(stored, operator, right);
  previous.textContent = `${stored} ${operator} ${right} =`;
  current =
    typeof result === "string"
      ? result
      : String(Number(result.toPrecision(10)));
  stored = null;
  operator = null;
  shouldReset = true;
  update();
}
function clear() {
  current = "0";
  stored = null;
  operator = null;
  shouldReset = false;
  previous.textContent = "";
  update();
}
function act(action) {
  if (action === "clear") clear();
  if (action === "delete") {
    current = current.length > 1 ? current.slice(0, -1) : "0";
    update();
  }
  if (action === "equals") equals();
  if (action === "sign" && !isNaN(Number(current))) {
    current = String(Number(current) * -1);
    update();
  }
}
document.querySelector(".keys").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.value !== undefined) {
    const value = button.dataset.value;
    if ("0123456789.".includes(value) && value.length === 1) inputDigit(value);
    else chooseOperator(value);
  } else act(button.dataset.action);
});
document.addEventListener("keydown", (event) => {
  if (/^[0-9.]$/.test(event.key)) inputDigit(event.key);
  else if (["+", "-", "*", "/", "%"].includes(event.key))
    chooseOperator(event.key);
  else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    equals();
  } else if (event.key === "Backspace") act("delete");
  else if (event.key === "Escape") clear();
});
update();

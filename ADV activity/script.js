const BASE_NUMBER = 10;

function getUserName() {
  return document.getElementById("nameInput").value.trim();
}

function getUserNumber() {
  return parseFloat(document.getElementById("numberInput").value);
}


function runArithmetic() {
  const userName = getUserName();
  const userNumber = getUserNumber();

  if (!userName || isNaN(userNumber)) {
    document.getElementById("arithmeticResult").textContent = "⚠️ Please enter your name and a valid number.";
    return;
  }

  const results = `
Hello, ${userName}!
Base Number = ${BASE_NUMBER}, Your Number = ${userNumber}
Sum = ${BASE_NUMBER + userNumber}
Difference = ${BASE_NUMBER - userNumber}
Product = ${BASE_NUMBER * userNumber}
Quotient = ${BASE_NUMBER / userNumber}
  `;

  document.getElementById("arithmeticResult").textContent = results;
}


function runStrings() {
  const sentence = document.getElementById("sentenceInput").value;
  if (!sentence) {
    document.getElementById("stringResult").textContent = "⚠️ Please enter a sentence.";
    return;
  }

  const results = `
Uppercase: ${sentence.toUpperCase()}
Lowercase: ${sentence.toLowerCase()}
  `;

  document.getElementById("stringResult").textContent = results;

}

function checkNumber() {
  const userNumber = getUserNumber();

  if (isNaN(userNumber)) {
    document.getElementById("checkResult").textContent = "⚠️ Please enter a number first.";
    return;
  }

  let resultIf = "";
  if (userNumber > 0) {
    resultIf = "Using if: Your number is positive.";
  } else if (userNumber < 0) {
    resultIf = "Using if: Your number is negative.";
  } else {
    resultIf = "Using if: Your number is zero.";
  }

  let resultTernary = `Using ternary: Your number is ${userNumber > 0 ? "positive" : (userNumber < 0 ? "negative" : "zero")}`;

  document.getElementById("checkResult").textContent = `${resultIf}\n${resultTernary}`;
}


function runLoops() {
  const userNumber = getUserNumber();

  if (isNaN(userNumber)) {
    document.getElementById("loopResult").textContent = "⚠️ Please enter a number first.";
    return;
  }

  let output = "For loop (1 → your number): ";
  for (let i = 1; i <= userNumber; i++) {
    output += i + " ";
  }

  output += "\nWhile loop (countdown from 5): ";
  let count = 5;
  while (count > 0) {
    output += count + " ";
    count--;
  }

  document.getElementById("loopResult").textContent = output;
}

// 5. Functions & Arrays
function greetser(name) {
  return `Hello, ${name}!`;
}

function runFruits() {
  const userName = getUserName() || "Guest";
  const fruits = [
    document.getElementById("fruit1").value,
    document.getElementById("fruit2").value,
    document.getElementById("fruit3").value,
  ].filter(f => f.trim() !== "");

  if (fruits.length < 3) {
    document.getElementById("fruitResult").textContent = "⚠️ Please enter all 3 fruits.";
    return;
  }

  const results = `${greetser(userName)}\nYour favorite fruits are: ${fruits.join(", ")}`;
  document.getElementById("fruitResult").textContent = results;


}

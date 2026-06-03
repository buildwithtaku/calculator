//Variable declaration
let firstNum = 0;
let symbol = ""; //representing operators
let secondNum = 0;
let value = "0";

//collection of our operators
const symbols = { add: "+", subtract: "-", multiply: "x", divide: "÷" };

//display the number
const display = document.querySelector("#expression");
let txt = value;
display.innerHTML = txt;

// operators buttons
const operatorBtn = document.querySelectorAll(".operator-btn");
console.log(operatorBtn); // showing the nodeList of operator buttons

operatorBtn.forEach((operator) => {
  operator.addEventListener("click", () => {
    if (value !== "0") {
      symbol = symbols[operator.id];
      // firstNum = parseInt(value, 10); //updating the first num
      txt = value + symbol;
      display.innerHTML = txt;
      value = ""; //resetting the value for the second num
    }
  });
});

//digit buttons
const digitBtn = document.querySelectorAll(".digit-btn");

digitBtn.forEach((digit) => {
  digit.addEventListener("click", () => {
    console.log(digit.id);
    // display.innerHTML = "";

    if (symbol === "") {
      if (value === "0") {
        if(digit.id === "0"){return;}
        value = digit.id;
      }
      else {
        value = value + "" + digit.id;
      }
      firstNum = parseInt(value, 10);
      display.textContent = value;
    } else {
      if (value === "0" || value === "") {
        value = digit.id;
      } else {
        value = value + "" + digit.id;
      }
      secondNum = parseInt(value, 10);
      txt = firstNum + symbol + secondNum;
      display.textContent = txt;
    }
  });
});

//enter button
const equalsBtn = document.querySelector(".equals-btn");

equalsBtn.addEventListener("click", () => {
    if (symbol === "+") {
        value = add(firstNum, secondNum);
    }
    else if (symbol === "-") {
        value = subtract(firstNum, secondNum);
    }
    else if (symbol === "x") {
        value = multiply(firstNum, secondNum);
    }
    else if (symbol === "÷") {
       value = secondNum !== 0 ? divide(firstNum, secondNum) : "Error";
    }
    display.textContent = value;
});

//clear button
const clearBtn = document.querySelector("#clear");

clearBtn.addEventListener("click", () => {
    value = "0";
    firstNum = 0;
    secondNum = 0;
    symbol = "";
    display.textContent = value;
});

//negate button
// const negateBtn = document.querySelector("#negate");

// negateBtn.addEventListener("click", () => {
//     if (symbol === "") {
//         firstNum = -firstNum;
//         value = firstNum.toString();
//         display.textContent = value;
//     } else {
//         secondNum = -secondNum;
//         value = secondNum.toString();
//         txt = firstNum + symbol + value;
//         display.textContent = txt;
//     }   
// });

//decimal button
const decimalBtn = document.querySelector("#decimal");

decimalBtn.addEventListener("click", () => {
    if (symbol === "") {
        if (!value.includes(".")) {
            value = value + ".";
            display.textContent = value;
        }
    } else {
        if (!value.includes(".")) {
            value = value + ".";
            txt = firstNum + symbol + value;
            display.textContent = txt;
        }
    }
});

// backspace button
const backspaceBtn = document.querySelector("#backspace");

backspaceBtn.addEventListener("click", () => {
    if (symbol === "") {
        value = value.slice(0, -1);
        if (value === "") {
            value = "0";
        }
        firstNum = parseInt(value, 10);
        display.textContent = value;
    }
    else {
        value = value.slice(0, -1);
        if (value === "") {
            value = "0";
        }
        secondNum = parseInt(value, 10);
        txt = firstNum + symbol + value;
        display.textContent = txt;
    }
});

// Operation functions used by buttons
const add = function (num1, num2) {
  return num1 + num2;
};

const subtract = function (num1, num2) {
  return num1 - num2;
};

const multiply = function (num1, num2) {
  return num1 * num2;
};

const divide = function (num1, num2) {
  return num1 / num2;
};

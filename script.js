const display = document.querySelector("#display");
const buttons = document.querySelectorAll("button");
const themeToggleBtn = document.querySelector(".theme-toggler");
const calculator = document.querySelector(".calculator");

function updateFontSize() {
  const textLength = display.innerText.length;
  
  display.classList.remove("large-number", "very-large-number", "extremely-large-number", "error-message");
  
  if (textLength > 20) {
    display.classList.add("extremely-large-number");
  } else if (textLength > 15) {
    display.classList.add("very-large-number");
  } else if (textLength > 10) {
    display.classList.add("large-number");
  }
}

function formatResult(result) {
  const resultStr = result.toString();
  
  if (resultStr.length > 15 && !resultStr.includes('.')) {
    return Number(result).toExponential(8);
  }
  
  if (resultStr.length > 15 && resultStr.includes('.')) {
    const parts = resultStr.split('.');
    if (parts[0].length > 10) {
      return Number(result).toExponential(8);
    }
  }
  
  if (resultStr.length > 20) {
    return Number(result).toExponential(8);
  }
  
  return result;
}

function handleKeyPress(event) {
  const key = event.key;
  
  if (key >= '0' && key <= '9') {
    if (display.innerText.length < 30) {
      display.innerText += key;
      display.classList.remove("error-message");
    }
  }
  else if (key === '.' || key === ',') {
    if (display.innerText.length < 30 && !display.innerText.includes('.')) {
      display.innerText += '.';
      display.classList.remove("error-message");
    }
  }
  else if (key === '+') {
    if (display.innerText.length < 30) {
      display.innerText += '+';
      display.classList.remove("error-message");
    }
  }
  else if (key === '-') {
    if (display.innerText.length < 30) {
      display.innerText += '-';
      display.classList.remove("error-message");
    }
  }
  else if (key === '*') {
    if (display.innerText.length < 30) {
      display.innerText += '*';
      display.classList.remove("error-message");
    }
  }
  else if (key === '/') {
    event.preventDefault();
    if (display.innerText.length < 30) {
      display.innerText += '/';
      display.classList.remove("error-message");
    }
  }
  else if (key === 'Enter' || key === '=') {
    event.preventDefault();
    if (display.innerText != "") {
      try {
        let result = eval(display.innerText);
        result = formatResult(result);
        display.innerText = result;
      } catch (error) {
        display.innerText = "Error";
        display.classList.add("error-message");
        setTimeout(() => {
          display.innerText = "";
          display.classList.remove("error-message");
        }, 2000);
      }
    } else {
      display.innerText = "Null";
      display.classList.add("error-message");
      setTimeout(() => {
        display.innerText = "";
        display.classList.remove("error-message");
      }, 2000);
    }
  }
  else if (key === 'Backspace') {
    let string = display.innerText.toString();
    display.innerText = string.substr(0, string.length - 1);
    display.classList.remove("error-message");
  }
  else if (key === 'Escape' || key === 'Delete') {
    display.innerText = "";
    display.classList.remove("error-message");
  }
  else if (key === 'c' || key === 'C') {
    display.innerText = "";
    display.classList.remove("error-message");
  }
  
  updateFontSize();
}

const keyToButtonId = {
  '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
  '5': '5', '6': '6', '7': '7', '8': '8', '9': '9',
  '+': '+', '-': '-', '*': '*', '/': '/', '.': '.',
  ',': '.', 'Enter': 'equal', '=': 'equal',
  'Backspace': 'backspace', 'Escape': 'clear', 'Delete': 'clear',
  'c': 'clear', 'C': 'clear'
};

function simulateButtonClick(key) {
  const buttonId = keyToButtonId[key];
  if (buttonId) {
    const button = document.getElementById(buttonId);
    if (button) {
      button.style.transform = 'scale(0.95)';
      button.style.opacity = '0.8';
      setTimeout(() => {
        button.style.transform = '';
        button.style.opacity = '';
      }, 150);
    }
  }
}

document.addEventListener('keydown', (event) => {
  handleKeyPress(event);
  simulateButtonClick(event.key);
});

buttons.forEach((item) => {
  item.onclick = () => {
    if (item.id == "clear") {
      display.innerText = "";
      display.classList.remove("error-message");
    } else if (item.id == "backspace") {
      let string = display.innerText.toString();
      display.innerText = string.substr(0, string.length - 1);
      display.classList.remove("error-message");
    } else if (display.innerText != "" && item.id == "equal") {
      try {
        let result = eval(display.innerText);
        result = formatResult(result);
        display.innerText = result;
      } catch (error) {
        display.innerText = "Error";
        display.classList.add("error-message");
        setTimeout(() => {
          display.innerText = "";
          display.classList.remove("error-message");
        }, 2000);
      }
    } else if (display.innerText == "" && item.id == "equal") {
      display.innerText = "Null";
      display.classList.add("error-message");
      setTimeout(() => {
        display.innerText = "";
        display.classList.remove("error-message");
      }, 2000);
    } else {
      if (display.innerText.length < 30) {
        display.innerText += item.id;
        display.classList.remove("error-message");
      }
    }
    
    updateFontSize();
  };
});

let isDark = true;
themeToggleBtn.onclick = () => {
  calculator.classList.toggle("dark");
  themeToggleBtn.classList.toggle("active");
  isDark = !isDark;
};

updateFontSize();
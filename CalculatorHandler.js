let leftOperand = "";
let pendingOperator = "";
let currentInput = "";
let justEvaluated = "";
let isDecimal = false;

let calculator = document.querySelector(".calculator");
let output = document.querySelector(".output");
let acButton = document.getElementById("ac");

// updates output to either being whatever is currently being typed, or the result
function updateOutput() {
    if (justEvaluated === "") {
        output.innerText = currentInput;
    } else {
        output.innerText = justEvaluated;
    }
}

// reset output to default state
function resetOutput() {
    currentInput = "";
    output.innerText = "Blank";
}

// show the operator clicked
function showOperatorOutput() {
    output.innerText = pendingOperator;
}

// evaluate the operation of two numbers
function evaluate() {
    if (pendingOperator === "+") {
        justEvaluated = String(Number(leftOperand) + Number(currentInput)); 
    } else if (pendingOperator === "-") {
        justEvaluated = String(Number(leftOperand) - Number(currentInput)); 
    } else if (pendingOperator === "X") {
        justEvaluated = String(Number(leftOperand) * Number(currentInput)); 
    } else {
        justEvaluated = String(Number(leftOperand) / Number(currentInput)); 
    }
}

// anything on the calculator is clicked
calculator.addEventListener("click", function(event) {
    let elementClass = event.target.className;
    let elementText = event.target.textContent;

    // update the ac button to c button
    if (currentInput !== "") {
        acButton.innerText = "C";
    } else {
        acButton.innerText = "AC";
    }
    
    // if you hit the ac button
    if (elementClass === "extra" && elementText === "AC") {
        justEvaluated = "";
        currentInput = "";
        pendingOperator = "";
        leftOperand = "";
        resetOutput();
    }

    // if you hit the c button
    if (elementClass === "extra" && elementText === "C") {
        currentInput = "";
        if (leftOperand !== "") {
            showOperatorOutput();
        } else {
            resetOutput();
            acButton.innerText = "AC";
        }
    }

    // if you hit the del button
    if (elementClass === "extra" && elementText === "Del") {
        // update is currentInput - 1
        if (currentInput.length > 1) {
            let orig = currentInput;
            let update = orig.slice(0,-1);
            currentInput = update;
            updateOutput();
        } else {
            resetOutput();
        }
    }

    // if you hit the % button
    if (elementClass === "extra" && elementText === "%" && currentInput.length > 1) {
        if (pendingOperator !== "") {
            currentInput = Number(leftOperand) * Number("0.".concat(currentInput));
        } else {
            currentInput = currentInput.concat("%");
            updateOutput();
        }
    }

    // if you hit any number
    if (elementClass === "number" && elementText !== "+/-" && elementText !== ".") {
        if (currentInput.length < 12){
            currentInput = currentInput.concat(elementText);
        }
        updateOutput();
    }

    // if you hit the . button
    if (elementClass === "number" && elementText === ".") {
        if (currentInput > 0 && isDecimal === false) {
            currentInput = currentInput.concat(".");
            isDecimal = true;
            updateOutput();
        }
    }

    // if you hit the +/- button
    if (elementClass === "number" && elementText === "+/-") {
        let negative;

        if (currentInput > 1) {
            if (justEvaluated !== "") {
                negative = "-".concat(justEvaluated);
                justEvaluated = negative;
            } else {
                negative = "-".concat(currentInput);
                currentInput = negative;
            }
    
            updateOutput();
        }
    }

    // if you hit the = button
    if (elementClass === "operator" && elementText === "=") {
        if (currentInput.length >= 1 && leftOperand !== "" && pendingOperator != "") {
            evaluate();
            currentInput = "";
            pendingOperator = "";
            updateOutput();
        }
    }

    // if you hit any operator button after you clicked it before
    if (elementClass === "operator" && elementText !== "=" && pendingOperator !== "") {
        if (currentInput.length > 1) {
            evaluate();
            leftOperand = justEvaluated;
            pendingOperator = elementText;
            currentInput = "";
            showOperatorOutput();
        }
    }

    // if you hit the operator button after never clicking it
    if (elementClass === "operator" && elementText !== "=" && pendingOperator === "") {
        if (currentInput.length > 1) {
            if (justEvaluated !== "") {
                leftOperand = justEvaluated;
                justEvaluated = "";
            } else {
                leftOperand = currentInput;
                currentInput = "";
            }
    
            pendingOperator = elementText;
            showOperatorOutput();
        }
    }
});


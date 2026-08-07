// ==========================================
// MAIN CALCULATOR
// ==========================================

const display = document.getElementById("display");

const normalButtons =
    document.querySelectorAll(".normal button");

let key = "";


// ==========================================
// SCIENTIFIC CALCULATOR
// ==========================================

const scientificButtons =
    document.querySelectorAll(".scientific button");

let memory = 0;

let secondMode = false;

let angleMode = "DEG";


// ==========================================
// NORMAL CALCULATOR BUTTONS
// ==========================================

normalButtons.forEach(button => {

    button.addEventListener("click", () => {

        const value =
            button.textContent.trim();

        const lastChar =
            key.at(-1);


        // ==============================
        // NUMBERS
        // ==============================

        if (
            !isNaN(value) &&
            value !== ""
        ) {

            key += value;

            display.textContent = key;

            return;
        }


        // ==============================
        // OPERATORS
        // ==============================

        if ("+−×÷".includes(value)) {

            if (
                key !== "" &&
                !"+−×÷".includes(lastChar)
            ) {

                key += value;

                display.textContent = key;

            }

            return;
        }


        // ==============================
        // EQUALS
        // ==============================

        if (value === "=") {

            calculate();

            return;
        }


        // ==============================
        // AC
        // ==============================

        if (value === "AC") {

            key = "";

            display.textContent = "0";

            return;
        }


        // ==============================
        // BACKSPACE
        // ==============================

        if (value === "⌫") {

            key =
                key.slice(0, -1);


            if (key === "") {

                display.textContent = "0";

            } else {

                display.textContent = key;

            }

            return;
        }


        // ==============================
        // DECIMAL
        // ==============================

        if (value === ".") {

            if (key === "") {

                key = "0.";

                display.textContent = key;

                return;
            }


            const current =
                key
                    .split(/[÷×−+]/)
                    .at(-1);


            if (current === "") {

                key += "0.";

                display.textContent = key;

            }


            else if (
                !current.includes(".")
            ) {

                key += ".";

                display.textContent = key;

            }

            return;
        }


        // ==============================
        // PLUS / MINUS
        // ==============================

        if (value === "±") {

            if (key === "") {
                return;
            }


            const lastOperatorIndex =
                Math.max(

                    key.lastIndexOf("+"),

                    key.lastIndexOf("−"),

                    key.lastIndexOf("×"),

                    key.lastIndexOf("÷")

                );


            const currentNumber =
                key.slice(
                    lastOperatorIndex + 1
                );


            if (currentNumber === "") {
                return;
            }


            if (
                currentNumber.startsWith("−")
            ) {

                key =
                    key.slice(
                        0,
                        lastOperatorIndex + 1
                    ) +
                    currentNumber.slice(1);

            } else {

                key =
                    key.slice(
                        0,
                        lastOperatorIndex + 1
                    ) +
                    "−" +
                    currentNumber;

            }


            display.textContent = key;

            return;
        }


        // ==============================
        // PERCENT
        // ==============================

        if (value === "%") {

            if (key === "") {
                return;
            }


            const lastOperatorIndex =
                Math.max(

                    key.lastIndexOf("+"),

                    key.lastIndexOf("−"),

                    key.lastIndexOf("×"),

                    key.lastIndexOf("÷")

                );


            const currentNumber =
                key.slice(
                    lastOperatorIndex + 1
                );


            if (currentNumber === "") {
                return;
            }


            const percentage =
                Number(currentNumber) / 100;


            key =
                key.slice(
                    0,
                    lastOperatorIndex + 1
                ) +
                percentage;


            display.textContent = key;

        }

    });

});


// ==========================================
// CALCULATE
// ==========================================

function calculate() {

    if (key === "") {
        return;
    }


    if (
        "+−×÷".includes(key.at(-1))
    ) {

        return;
    }


    try {

        const originalExpression = key;


        let calculation = key;


        calculation =
            calculation.replaceAll(
                "×",
                "*"
            );


        calculation =
            calculation.replaceAll(
                "÷",
                "/"
            );


        calculation =
            calculation.replaceAll(
                "−",
                "-"
            );


        calculation =
            calculation.replaceAll(
                "^",
                "**"
            );


        const result =
            eval(calculation);


        if (
            !Number.isFinite(result)
        ) {

            throw new Error(
                "Invalid calculation"
            );

        }


        // SAVE TO HISTORY

        addToHistory(
            originalExpression,
            result
        );


        key =
            result.toString();


        display.textContent =
            key;

    }


    catch (error) {

        display.textContent =
            "Error";

        key = "";

    }

}


// ==========================================
// SCIENTIFIC BUTTONS
// ==========================================

scientificButtons.forEach(button => {

    button.addEventListener("click", () => {

        const value =
            button.textContent.trim();


        switch (value) {


            // ==========================
            // SECOND MODE
            // ==========================

            case "2ⁿᵈ":

                secondMode =
                    !secondMode;

                button.classList.toggle(
                    "active"
                );

                break;


            // ==========================
            // x²
            // ==========================

            case "x²": {

                const number =
                    Number(key);


                if (!isNaN(number)) {

                    key =
                        Math.pow(
                            number,
                            2
                        ).toString();


                    display.textContent =
                        key;

                }

                break;
            }


            // ==========================
            // x³
            // ==========================

            case "x³": {

                const number =
                    Number(key);


                if (!isNaN(number)) {

                    key =
                        Math.pow(
                            number,
                            3
                        ).toString();


                    display.textContent =
                        key;

                }

                break;
            }


            // ==========================
            // xʸ
            // ==========================

            case "xʸ":

                if (key !== "") {

                    key += "^";

                    display.textContent =
                        key;

                }

                break;


            // ==========================
            // eˣ
            // ==========================

            case "eˣ": {

                const number =
                    Number(key);


                if (!isNaN(number)) {

                    key =
                        Math.exp(
                            number
                        ).toString();


                    display.textContent =
                        key;

                }

                break;
            }


            // ==========================
            // 10ˣ
            // ==========================

            case "10ˣ": {

                const number =
                    Number(key);


                if (!isNaN(number)) {

                    key =
                        Math.pow(
                            10,
                            number
                        ).toString();


                    display.textContent =
                        key;

                }

                break;
            }


            // ==========================
            // ¹⁄ₓ
            // ==========================

            case "¹⁄ₓ": {

                const number =
                    Number(key);


                if (
                    number !== 0 &&
                    !isNaN(number)
                ) {

                    key =
                        (1 / number)
                        .toString();


                    display.textContent =
                        key;

                } else {

                    display.textContent =
                        "Error";

                    key = "";

                }

                break;
            }


            // ==========================
            // √x
            // ==========================

            case "²√x": {

                const number =
                    Number(key);


                if (number >= 0) {

                    key =
                        Math.sqrt(number)
                        .toString();


                    display.textContent =
                        key;

                } else {

                    display.textContent =
                        "Error";

                    key = "";

                }

                break;
            }


            // ==========================
            // ³√x
            // ==========================

            case "³√x": {

                const number =
                    Number(key);


                if (!isNaN(number)) {

                    key =
                        Math.cbrt(number)
                        .toString();


                    display.textContent =
                        key;

                }

                break;
            }


            // ==========================
            // ʸ√x
            // ==========================

            case "ʸ√x":

                if (key !== "") {

                    key += "root";

                    display.textContent =
                        key;

                }

                break;


            // ==========================
            // ln
            // ==========================

            case "ln": {

                const number =
                    Number(key);


                if (number > 0) {

                    key =
                        Math.log(number)
                        .toString();


                    display.textContent =
                        key;

                } else {

                    display.textContent =
                        "Error";

                    key = "";

                }

                break;
            }


            // ==========================
            // log10
            // ==========================

            case "log₁₀": {

                const number =
                    Number(key);


                if (number > 0) {

                    key =
                        Math.log10(number)
                        .toString();


                    display.textContent =
                        key;

                } else {

                    display.textContent =
                        "Error";

                    key = "";

                }

                break;
            }


            // ==========================
            // FACTORIAL
            // ==========================

            case "x!": {

                const number =
                    Number(key);


                if (
                    number >= 0 &&
                    Number.isInteger(number)
                ) {

                    let factorial = 1;


                    for (
                        let i = 1;
                        i <= number;
                        i++
                    ) {

                        factorial *= i;

                    }


                    key =
                        factorial.toString();


                    display.textContent =
                        key;

                } else {

                    display.textContent =
                        "Error";

                    key = "";

                }

                break;
            }


            // ==========================
            // SIN
            // ==========================

            case "sin": {

                const number =
                    Number(key);


                if (isNaN(number)) {

                    display.textContent =
                        "Error";

                    key = "";

                    break;

                }


                if (secondMode) {

                    const result =
                        Math.asin(
                            Math.sin(
                                toRadians(number)
                            )
                        );


                    key =
                        fromRadians(result)
                        .toString();


                    secondMode = false;

                } else {

                    key =
                        Math.sin(
                            toRadians(number)
                        ).toString();

                }


                display.textContent =
                    key;

                break;
            }


            // ==========================
            // COS
            // ==========================

            case "cos": {

                const number =
                    Number(key);


                if (isNaN(number)) {

                    display.textContent =
                        "Error";

                    key = "";

                    break;

                }


                if (secondMode) {

                    const result =
                        Math.acos(
                            Math.cos(
                                toRadians(number)
                            )
                        );


                    key =
                        fromRadians(result)
                        .toString();


                    secondMode = false;

                } else {

                    key =
                        Math.cos(
                            toRadians(number)
                        ).toString();

                }


                display.textContent =
                    key;

                break;
            }


            // ==========================
            // TAN
            // ==========================

            case "tan": {

                const number =
                    Number(key);


                if (isNaN(number)) {

                    display.textContent =
                        "Error";

                    key = "";

                    break;

                }


                if (secondMode) {

                    const result =
                        Math.atan(
                            Math.tan(
                                toRadians(number)
                            )
                        );


                    key =
                        fromRadians(result)
                        .toString();


                    secondMode = false;

                } else {

                    key =
                        Math.tan(
                            toRadians(number)
                        ).toString();

                }


                display.textContent =
                    key;

                break;
            }


            // ==========================
            // SINH
            // ==========================

            case "sinh": {

                const number =
                    Number(key);


                if (!isNaN(number)) {

                    key =
                        Math.sinh(number)
                        .toString();


                    display.textContent =
                        key;

                }

                break;
            }


            // ==========================
            // COSH
            // ==========================

            case "cosh": {

                const number =
                    Number(key);


                if (!isNaN(number)) {

                    key =
                        Math.cosh(number)
                        .toString();


                    display.textContent =
                        key;

                }

                break;
            }


            // ==========================
            // TANH
            // ==========================

            case "tanh": {

                const number =
                    Number(key);


                if (!isNaN(number)) {

                    key =
                        Math.tanh(number)
                        .toString();


                    display.textContent =
                        key;

                }

                break;
            }


            // ==========================
            // e
            // ==========================

            case "e":

                if (
                    key === "" ||
                    isNaN(key.at(-1))
                ) {

                    key += Math.E;

                } else {

                    key +=
                        "*" + Math.E;

                }


                display.textContent =
                    key;

                break;


            // ==========================
            // PI
            // ==========================

            case "π":

                if (
                    key === "" ||
                    isNaN(key.at(-1))
                ) {

                    key += Math.PI;

                } else {

                    key +=
                        "*" + Math.PI;

                }


                display.textContent =
                    key;

                break;


            // ==========================
            // EE
            // ==========================

            case "EE":

                key += "e";

                display.textContent =
                    key;

                break;


            // ==========================
            // RANDOM
            // ==========================

            case "Rand":

                key =
                    Math.random().toString();


                display.textContent =
                    key;

                break;


            // ==========================
            // RAD / DEG
            // ==========================

            case "Rad":

                if (
                    angleMode === "DEG"
                ) {

                    angleMode = "RAD";

                    button.textContent =
                        "Deg";

                } else {

                    angleMode = "DEG";

                    button.textContent =
                        "Rad";

                }

                break;


            // ==========================
            // MEMORY CLEAR
            // ==========================

            case "mc":

                memory = 0;

                break;


            // ==========================
            // MEMORY PLUS
            // ==========================

            case "m+":

                memory +=
                    Number(key) || 0;

                break;


            // ==========================
            // MEMORY MINUS
            // ==========================

            case "m−":

                memory -=
                    Number(key) || 0;

                break;


            // ==========================
            // MEMORY RECALL
            // ==========================

            case "mr":

                key =
                    memory.toString();


                display.textContent =
                    key;

                break;

        }

    });

});


// ==========================================
// ANGLE CONVERSION
// ==========================================

function toRadians(number) {

    if (
        angleMode === "RAD"
    ) {

        return number;

    }


    return number *
        Math.PI /
        180;

}


function fromRadians(number) {

    if (
        angleMode === "RAD"
    ) {

        return number;

    }


    return number *
        180 /
        Math.PI;

}


// ==========================================
// HISTORY
// ==========================================

const historyButton =
    document.getElementById(
        "historyButton"
    );

const historyPanel =
    document.getElementById(
        "historyPanel"
    );

const historyOverlay =
    document.getElementById(
        "historyOverlay"
    );

const closeHistory =
    document.getElementById(
        "closeHistory"
    );

const clearHistory =
    document.getElementById(
        "clearHistory"
    );

const historyList =
    document.getElementById(
        "historyList"
    );


// ==========================================
// ADD HISTORY
// ==========================================

function addToHistory(
    expression,
    result
) {

    const history =
        getHistory();


    history.unshift({

        expression:
            expression,

        result:
            result

    });


    if (
        history.length > 50
    ) {

        history.pop();

    }


    localStorage.setItem(

        "calculatorHistory",

        JSON.stringify(history)

    );


    displayHistory();

}


// ==========================================
// GET HISTORY
// ==========================================

function getHistory() {

    const saved =
        localStorage.getItem(
            "calculatorHistory"
        );


    if (!saved) {

        return [];

    }


    try {

        return JSON.parse(saved);

    }

    catch (error) {

        return [];

    }

}


// ==========================================
// DISPLAY HISTORY
// ==========================================

function displayHistory() {

    if (!historyList) {
        return;
    }


    const history =
        getHistory();


    historyList.innerHTML =
        "";


    if (
        history.length === 0
    ) {

        const message =
            document.createElement(
                "p"
            );


        message.className =
            "no-history";


        message.textContent =
            "No calculations yet";


        historyList.appendChild(
            message
        );


        return;

    }


    history.forEach(item => {

        const historyItem =
            document.createElement(
                "div"
            );


        historyItem.className =
            "history-item";


        const expression =
            document.createElement(
                "div"
            );


        expression.className =
            "history-expression";


        expression.textContent =
            item.expression;


        const result =
            document.createElement(
                "div"
            );


        result.className =
            "history-result";


        result.textContent =
            item.result;


        historyItem.appendChild(
            expression
        );


        historyItem.appendChild(
            result
        );


        historyList.appendChild(
            historyItem
        );

    });

}


// ==========================================
// OPEN HISTORY
// ==========================================

if (historyButton) {

    historyButton.addEventListener(
        "click",
        () => {

            displayHistory();


            historyPanel.classList.add(
                "open"
            );


            historyOverlay.classList.add(
                "show"
            );

        }
    );

}


// ==========================================
// CLOSE HISTORY
// ==========================================

function closeHistoryPanel() {

    historyPanel.classList.remove(
        "open"
    );


    historyOverlay.classList.remove(
        "show"
    );

}


if (closeHistory) {

    closeHistory.addEventListener(
        "click",
        closeHistoryPanel
    );

}


if (historyOverlay) {

    historyOverlay.addEventListener(
        "click",
        closeHistoryPanel
    );

}


// ==========================================
// CLEAR HISTORY
// ==========================================

if (clearHistory) {

    clearHistory.addEventListener(
        "click",
        () => {

            localStorage.removeItem(
                "calculatorHistory"
            );


            displayHistory();

        }
    );

}
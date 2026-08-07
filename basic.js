const display =
    document.getElementById("display");

const buttons =
    document.querySelectorAll(".normal button");

let key = "";


// ==========================================
// HISTORY ELEMENTS
// ==========================================

const historyButton =
    document.getElementById("historyButton");

const historyPanel =
    document.getElementById("historyPanel");

const historyOverlay =
    document.getElementById("historyOverlay");

const closeHistory =
    document.getElementById("closeHistory");

const clearHistory =
    document.getElementById("clearHistory");

const historyList =
    document.getElementById("historyList");


// ==========================================
// CALCULATOR BUTTONS
// ==========================================

buttons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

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

                display.textContent =
                    key;

            }


            else {

                switch (value) {


                    // ======================
                    // OPERATORS
                    // ======================

                    case "+":

                    case "−":

                    case "×":

                    case "÷": {

                        if (
                            key !== "" &&
                            !"+−×÷".includes(lastChar)
                        ) {

                            key += value;

                            display.textContent =
                                key;

                        }

                        break;
                    }


                    // ======================
                    // EQUALS
                    // ======================

                    case "=":

                        try {

                            const
                                originalExpression =
                                key;


                            let calculation =
                                key;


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


                            const result =
                                eval(calculation);


                            if (
                                !Number.isFinite(
                                    result
                                )
                            ) {

                                throw new Error(
                                    "Invalid calculation"
                                );

                            }


                            // SAVE HISTORY

                            addToHistory(
                                originalExpression,
                                result
                            );


                            // UPDATE DISPLAY

                            key =
                                result.toString();


                            display.textContent =
                                key;

                        }


                        catch (error) {

                            display.textContent =
                                "0";

                            key = "";

                        }

                        break;


                    // ======================
                    // AC
                    // ======================

                    case "AC":

                        key = "";

                        display.textContent =
                            "0";

                        break;


                    // ======================
                    // BACKSPACE
                    // ======================

                    case "⌫":

                        key =
                            key.slice(0, -1);


                        if (key === "") {

                            display.textContent =
                                "0";

                        }

                        else {

                            display.textContent =
                                key;

                        }

                        break;


                    // ======================
                    // DECIMAL
                    // ======================

                    case ".":

                        if (key === "") {

                            key += "0.";

                            display.textContent =
                                key;

                        }

                        else {

                            const current =
                                key
                                    .split(
                                        /[÷×−+]/
                                    )
                                    .at(-1);


                            if (current === "") {

                                key += "0.";

                                display.textContent =
                                    key;

                            }


                            else if (
                                !current.includes(".")
                            ) {

                                key += ".";

                                display.textContent =
                                    key;

                            }

                        }

                        break;


                    // ======================
                    // PLUS / MINUS
                    // ======================

                    case "±":

                        if (
                            key.startsWith("−")
                        ) {

                            key =
                                key.slice(1);

                        }


                        else {

                            const
                                lastOperatorIndex =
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


                            key =
                                key.slice(
                                    0,
                                    lastOperatorIndex + 1
                                ) +
                                "−" +
                                currentNumber;

                        }


                        display.textContent =
                            key;

                        break;


                    // ======================
                    // PERCENT
                    // ======================

                    case "%": {

                        const
                            lastOperatorIndex =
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


                        if (
                            currentNumber === ""
                        ) {

                            break;

                        }


                        const percentage =
                            Number(
                                currentNumber
                            ) / 100;


                        key =
                            key.slice(
                                0,
                                lastOperatorIndex + 1
                            ) +
                            percentage;


                        display.textContent =
                            key;

                        break;

                    }

                }

            }

        }

    );

});


// ==========================================
// ADD TO HISTORY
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


    // Keep maximum of 50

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

    const history =
        getHistory();


    historyList.innerHTML =
        "";


    if (
        history.length === 0
    ) {

        const message =
            document.createElement("p");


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


closeHistory.addEventListener(
    "click",
    closeHistoryPanel
);


historyOverlay.addEventListener(
    "click",
    closeHistoryPanel
);


// ==========================================
// CLEAR HISTORY
// ==========================================

clearHistory.addEventListener(
    "click",
    () => {

        localStorage.removeItem(
            "calculatorHistory"
        );


        displayHistory();

    }
);
// ==========================================
// ELEMENTS
// ==========================================

const display =
    document.getElementById("inputdisplay");

const outputDisplay =
    document.getElementById("outputDisplay");

const buttons =
    document.querySelectorAll(".normal button");

const fromCurrency =
    document.getElementById("fromCurrency");

const toCurrency =
    document.getElementById("toCurrency");

const swapButton =
    document.getElementById("swapButton");

const convertButton =
    document.getElementById("convertButton");

const rateStatus =
    document.getElementById("rateStatus");


// HISTORY ELEMENTS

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
// CALCULATOR VALUE
// ==========================================

let key = "";


// ==========================================
// CURRENCIES
// ==========================================

const currencies = {

    USD: "US Dollar",
    NGN: "Nigerian Naira",
    EUR: "Euro",
    GBP: "British Pound",
    JPY: "Japanese Yen",
    CAD: "Canadian Dollar",
    AUD: "Australian Dollar",
    CHF: "Swiss Franc",
    CNY: "Chinese Yuan",
    INR: "Indian Rupee",
    ZAR: "South African Rand",
    GHS: "Ghanaian Cedi",
    KES: "Kenyan Shilling",
    AED: "UAE Dirham",
    SAR: "Saudi Riyal",
    EGP: "Egyptian Pound",
    BRL: "Brazilian Real",
    MXN: "Mexican Peso",
    SEK: "Swedish Krona",
    NOK: "Norwegian Krone",
    DKK: "Danish Krone",
    NZD: "New Zealand Dollar",
    SGD: "Singapore Dollar",
    HKD: "Hong Kong Dollar",
    KRW: "South Korean Won",
    TRY: "Turkish Lira",
    RUB: "Russian Ruble",
    PLN: "Polish Zloty",
    THB: "Thai Baht",
    MYR: "Malaysian Ringgit",
    IDR: "Indonesian Rupiah",
    PHP: "Philippine Peso"

};


// ==========================================
// LOAD CURRENCIES
// ==========================================

function loadCurrencies() {

    fromCurrency.innerHTML = "";

    toCurrency.innerHTML = "";


    for (const code in currencies) {

        const fromOption =
            document.createElement("option");

        fromOption.value = code;

        fromOption.textContent =
            `${code} - ${currencies[code]}`;

        fromCurrency.appendChild(
            fromOption
        );


        const toOption =
            document.createElement("option");

        toOption.value = code;

        toOption.textContent =
            `${code} - ${currencies[code]}`;

        toCurrency.appendChild(
            toOption
        );

    }


    fromCurrency.value = "NGN";

    toCurrency.value = "USD";

}


loadCurrencies();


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

                    display.textContent =
                        key;

                }

                return;
            }


            // ==============================
            // DECIMAL
            // ==============================

            if (value === ".") {

                const parts =
                    key.split(/[+−×÷]/);

                const currentNumber =
                    parts.at(-1);


                if (currentNumber === "") {

                    key += "0.";

                    display.textContent =
                        key;

                    return;
                }


                if (
                    !currentNumber.includes(".")
                ) {

                    key += ".";

                    display.textContent =
                        key;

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

                display.textContent =
                    "0";

                outputDisplay.textContent =
                    "0";

                rateStatus.textContent =
                    "";

                return;
            }


            // ==============================
            // BACKSPACE
            // ==============================

            if (value === "⌫") {

                key =
                    key.slice(0, -1);


                if (key === "") {

                    display.textContent =
                        "0";

                } else {

                    display.textContent =
                        key;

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


                const operatorIndex =
                    Math.max(

                        key.lastIndexOf("+"),
                        key.lastIndexOf("−"),
                        key.lastIndexOf("×"),
                        key.lastIndexOf("÷")

                    );


                const currentNumber =
                    key.slice(
                        operatorIndex + 1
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
                            operatorIndex + 1
                        ) +
                        currentNumber.slice(1);

                } else {

                    key =
                        key.slice(
                            0,
                            operatorIndex + 1
                        ) +
                        "−" +
                        currentNumber;

                }


                display.textContent =
                    key;

                return;
            }


            // ==============================
            // PERCENT
            // ==============================

            if (value === "%") {

                if (key === "") {
                    return;
                }


                const operatorIndex =
                    Math.max(

                        key.lastIndexOf("+"),
                        key.lastIndexOf("−"),
                        key.lastIndexOf("×"),
                        key.lastIndexOf("÷")

                    );


                const currentNumber =
                    key.slice(
                        operatorIndex + 1
                    );


                if (currentNumber === "") {
                    return;
                }


                const percentage =
                    Number(currentNumber) / 100;


                key =
                    key.slice(
                        0,
                        operatorIndex + 1
                    ) +
                    percentage;


                display.textContent =
                    key;

            }

        }

    );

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

        const originalExpression =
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


        if (!Number.isFinite(result)) {

            throw new Error(
                "Invalid calculation"
            );

        }


        // SAVE HISTORY

        addToHistory(
            originalExpression,
            result
        );


        key =
            result.toString();


        display.textContent =
            formatNumber(result);


    } catch (error) {

        display.textContent =
            "Error";

        key = "";

    }

}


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

        expression: expression,

        result: result

    });


    if (history.length > 50) {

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

    } catch (error) {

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


    if (history.length === 0) {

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
            document.createElement("div");

        historyItem.className =
            "history-item";


        const expression =
            document.createElement("div");

        expression.className =
            "history-expression";

        expression.textContent =
            item.expression;


        const result =
            document.createElement("div");

        result.className =
            "history-result";

        result.textContent =
            formatNumber(item.result);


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


// ==========================================
// CONVERT
// ==========================================

convertButton.addEventListener(
    "click",
    convertCurrency
);


async function convertCurrency() {

    if (key === "") {
        return;
    }


    if (
        "+−×÷".includes(key.at(-1))
    ) {

        return;
    }


    let amount;


    try {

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


        amount =
            Number(eval(calculation));


        if (!Number.isFinite(amount)) {

            throw new Error(
                "Invalid amount"
            );

        }

    } catch (error) {

        return;

    }


    const from =
        fromCurrency.value;

    const to =
        toCurrency.value;


    if (from === to) {

        outputDisplay.textContent =
            formatCurrency(
                amount,
                to
            );


        rateStatus.textContent =
            `1 ${from} = 1 ${to}`;

        return;

    }


    rateStatus.textContent =
        "Getting exchange rate...";


    try {

        const response =
            await fetch(
                `https://open.er-api.com/v6/latest/${from}`
            );


        if (!response.ok) {

            throw new Error(
                "API request failed"
            );

        }


        const data =
            await response.json();


        if (
            data.result !== "success"
        ) {

            throw new Error(
                "API error"
            );

        }


        const rate =
            data.rates[to];


        if (!rate) {

            throw new Error(
                "Rate unavailable"
            );

        }


        saveRate(
            from,
            to,
            rate
        );


        const converted =
            amount * rate;


        outputDisplay.textContent =
            formatCurrency(
                converted,
                to
            );


        rateStatus.textContent =
            `Online • 1 ${from} = ${rate} ${to}`;


    } catch (error) {

        const saved =
            getSavedRate(
                from,
                to
            );


        if (!saved) {

            outputDisplay.textContent =
                "—";


            rateStatus.textContent =
                "Offline • No saved rate";


            return;

        }


        const converted =
            amount * saved.rate;


        outputDisplay.textContent =
            formatCurrency(
                converted,
                to
            );


        rateStatus.textContent =
            "Offline • Using saved rate";

    }

}


// ==========================================
// SAVE RATE
// ==========================================

function saveRate(
    from,
    to,
    rate
) {

    const storageKey =
        `rate_${from}_${to}`;


    const data = {

        rate: rate,

        savedAt:
            new Date().toISOString()

    };


    localStorage.setItem(
        storageKey,
        JSON.stringify(data)
    );

}


// ==========================================
// GET SAVED RATE
// ==========================================

function getSavedRate(
    from,
    to
) {

    const storageKey =
        `rate_${from}_${to}`;


    const saved =
        localStorage.getItem(
            storageKey
        );


    if (!saved) {

        return null;

    }


    try {

        return JSON.parse(saved);

    } catch (error) {

        return null;

    }

}


// ==========================================
// SWAP CURRENCIES
// ==========================================

swapButton.addEventListener(
    "click",
    () => {

        const currentFrom =
            fromCurrency.value;


        const currentTo =
            toCurrency.value;


        fromCurrency.value =
            currentTo;


        toCurrency.value =
            currentFrom;


        outputDisplay.textContent =
            "0";


        rateStatus.textContent =
            "";

    }
);


// ==========================================
// FORMAT NUMBER
// ==========================================

function formatNumber(number) {

    return new Intl.NumberFormat(
        "en-US",
        {
            maximumFractionDigits: 10
        }
    ).format(number);

}


// ==========================================
// FORMAT CURRENCY
// ==========================================

function formatCurrency(
    amount,
    currency
) {

    return new Intl.NumberFormat(
        "en-US",
        {
            style: "currency",
            currency: currency,
            maximumFractionDigits: 2
        }
    ).format(amount);

}
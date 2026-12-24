// Selecting HTML Elements

const result = document.getElementById("result");

const history = document.getElementById("history");

const buttons = document.querySelectorAll("button");

let expression = "";


// Display Function

function updateDisplay() {

    result.value = expression || "0";

}


// Button Click Events

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;

        const action = button.dataset.action;


        // Clear Screen

        if (action === "clear") {

            expression = "";

            history.textContent = "";

            updateDisplay();

            return;

        }


        // Delete Last Character

        if (action === "delete") {

            expression = expression.slice(0, -1);

            updateDisplay();

            return;

        }


        // Calculate Result

        if (action === "calculate") {

            calculateResult();

            return;

        }


        // Add Number or Operator

        if (value !== undefined) {

            expression += value;

            updateDisplay();

        }

    });

});


// Calculation Function

function calculateResult() {

    if (expression === "") {

        return;

    }

    try {

        // Allow only calculator characters

        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {

            throw new Error("Invalid Input");

        }

        const answer = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(answer)) {

            throw new Error("Math Error");

        }

        history.textContent = expression + " =";

        expression = String(
            Number(answer.toPrecision(12))
        );

        updateDisplay();

    }

    catch (error) {

        result.value = "Error";

        expression = "";

    }

}


// Keyboard Support

document.addEventListener("keydown", (event) => {

    const key = event.key;


    // Numbers and Operators

    if (/^[0-9+\-*/%.()]$/.test(key)) {

        expression += key;

        updateDisplay();

    }


    // Enter for Calculation

    else if (key === "Enter") {

        calculateResult();

    }


    // Backspace for Delete

    else if (key === "Backspace") {

        expression = expression.slice(0, -1);

        updateDisplay();

    }


    // Escape for Clear

    else if (key === "Escape") {

        expression = "";

        history.textContent = "";

        updateDisplay();

    }

});

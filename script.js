let display = document.getElementById("display");

function appendValue(value) {

    display.value += value;

}

function clearDisplay() {

    display.value = "";

}

function deleteNumber() {

    display.value = display.value.slice(0, -1);

}

function calculateResult() {

    try {

        if (display.value.trim() === "") {
            return;
        }

        if (!/^[0-9+\-*/%.()\s]+$/.test(display.value)) {
            display.value = "Error";
            return;
        }

        let result = Function('"use strict"; return (' + display.value + ')')();

        if (!Number.isFinite(result)) {
            display.value = "Error";
            return;
        }

        display.value = result;

    } catch (error) {

        display.value = "Error";

    }

}
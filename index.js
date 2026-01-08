function calculate() {
    var num1 = parseFloat(document.getElementById("num1").value);
    var num2 = parseFloat(document.getElementById("num2").value);
    var operation = document.getElementById("operation").value;
    var result;

    if (isNaN(num1) || isNaN(num2)) {
        result = "Please enter valid numbers";
        console.log(result);
    } else {
        if (operation === "add") {
            result = num1 + num2;
        } else if (operation === "subtract") {
            result = num1 - num2;
        } else if (operation === "multiply") {
            result = num1 * num2;
        } else if (operation === "divide") {
            if (num2 === 0) {
                result = "Cannot divide by zero";
            } else {
                result = num1 / num2;
            }
        }

        console.log("Result:", result);
    }

    document.getElementById("result").textContent = "Result: " + result;
}

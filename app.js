
const express = require("express");
const pageRendering = require("./render");
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

function isValidInput(value) {
    return typeof value === "string" &&
           value.trim() !== "" &&
           Number.isFinite(Number(value)) &&
           Number(value) > 0;
}

function calculateBMI(weight, height) {
    return weight / (height ** 2);
}

function getCategory(bmi) {
    if (bmi < 18.5) {
        return "Underweight";
    } else if (bmi < 25) {
        return "Normal weight";
    } else if (bmi < 30) {
        return "Overweight";
    } else {
        return "Obese";
    }
}

app.get("/", (req, res) => {
    res.send(pageRendering());
});


app.post("/calculate-bmi", (req, res) => {
    const { weight, height } = req.body ?? {};

    if (!isValidInput(weight) || !isValidInput(height)) {
        return res.status(400).send(
            pageRendering("Enter valid positive numbers.")
        );
    }

    if (Number(height) < 0.3 || Number(height) > 3) {
    return res.status(400).send(
        pageRendering("Please enter your height in meters, for example 1.70 instead of 170.")
    );
}

    const bmi = calculateBMI(Number(weight), Number(height));

    if (!Number.isFinite(bmi) || bmi <= 0) {
        return res.status(400).send(
            pageRendering("Values are outside the range.")
        );
    }

    const category = getCategory(bmi);

    const result = {
        bmi: bmi.toFixed(2),
        category: category
    };

    res.send(pageRendering("", result));
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

const express = require("express");
const path = require("path");
const pageRendering = require("./render");
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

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
        return {
            category: "Underweight",
            color: "underweight"
        };
    } else if (bmi < 25) {
        return {
            category: "Normal weight",
            color: "normal"
        };
    } else if (bmi < 30) {
        return {
            category: "Overweight",
            color: "overweight"
        };
    } else {
        return {
            category: "Obese",
            color: "obese"
        };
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

    const categoryInfo = getCategory(bmi);
    
    const result = {
        bmi: bmi.toFixed(2),
        category: categoryInfo.category,
        color: categoryInfo.color
    };

    res.send(pageRendering("", result));
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

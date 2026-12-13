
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

app.get("/", (req, res) => {
    res.send(pageRendering());
});

app.post("/calculate-bmi", (req, res) => {
    const { weight, height } = req.body ?? {};

    if (!isValidInput(weight) || !isValidInput(height)) {
        return res.status(400).send(
            pageRendering("Please enter valid positive numbers.")
        );
    }

    console.log(weight);
    console.log(height);

    res.send("Data received successfully!");
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

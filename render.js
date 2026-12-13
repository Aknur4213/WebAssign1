
function pageRendering(error = "", result = null) {
    return `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport"
                  content="width=device-width, initial-scale=1.0">
            <title>BMI Calculator</title>
        </head>
        <body>
            <h1>BMI Calculator</h1>
            <p>Enter your weight and height.</p>

            <form action="/calculate-bmi" method="POST">

                <label for="weight">Weight (kg):</label>
                <input type="number" id="weight"
                       name="weight" step="any"
                       min="0.01" required>

                <label for="height">Height (m):</label>
                <input type="number" id="height"
                       name="height" step="any"
                       min="0.3" max="3"
                       placeholder="e.g. 1.70" required>

                <button type="submit">Show result</button>

            </form>

            ${error ? `<p>${error}</p>` : ""}

            ${result ? `
                <div class="result">
                    <h2>Your BMI: ${result.bmi}</h2>
                    <p>Category: ${result.category}</p>
                </div>
            ` : ""}

        </body>
        </html>
    `;
}

module.exports = pageRendering;


function pageRendering(error = "", result = null) {
    return `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport"
                  content="width=device-width, initial-scale=1.0">

            <title>BMI Calculator</title>
            <link rel="stylesheet" href="/style.css">
        </head>

        <body>
            <main class="container">

                <div class="calculator-icon">
                    <svg width="28" height="28"
                         viewBox="0 0 24 24"
                         fill="none"
                         stroke="currentColor"
                         stroke-width="1.8"
                         stroke-linecap="round"
                         aria-hidden="true">
                        <rect x="5" y="2" width="14"
                              height="20" rx="3"/>
                        <path d="M8 6h8 M8 10h2 M14 10h2
                                 M8 14h2 M14 14h2
                                 M8 18h2 M14 18h2"/>
                    </svg>
                </div>

                <h1>BMI Calculator</h1>

                <p class="description">
                    Enter your weight and height.
                </p>

                <form action="/calculate-bmi" method="POST">

                    <label for="weight">Weight (kg)</label>
                    <input type="number" id="weight"
                           name="weight" step="any"
                           min="0.01"
                           placeholder="e.g. 65" required>

                    <label for="height">Height (m)</label>
                    <input type="number" id="height"
                           name="height" step="any"
                           min="0.3" max="3"
                           placeholder="e.g. 1.70" required>

                    <button type="submit">Show result</button>

                </form>

                ${error ? `
                    <p class="error" role="alert">
                        ${error}
                    </p>
                ` : ""}

                ${result ? `
                    <div class="result ${result.color}">
                        <p>Your BMI</p>
                        <h2>${result.bmi}</h2>
                        <p>${result.category}</p>
                    </div>
                ` : ""}

                <section class="categories">

                    <h3>BMI Categories</h3>

                    <div class="category-list">

                        <p class="category-item">
                            <span class="dot underweight"></span>
                            Underweight:
                            <strong>Below 18.5</strong>
                        </p>

                        <p class="category-item">
                            <span class="dot normal"></span>
                            Normal weight:
                            <strong>18.5 – below 25</strong>
                        </p>

                        <p class="category-item">
                            <span class="dot overweight"></span>
                            Overweight:
                            <strong>25 – below 30</strong>
                        </p>

                        <p class="category-item">
                            <span class="dot obese"></span>
                            Obese:
                            <strong>30 and above</strong>
                        </p>

                    </div>

                </section>

                <a href="/" class="reset">Reset calculator</a>

            </main>
        </body>
        </html>
    `;
}

module.exports = pageRendering;

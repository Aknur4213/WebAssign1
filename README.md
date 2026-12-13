
# Assignment 1: Server-Side Programming Fundamentals with Node.js

## BMI Calculator with Routing in Node.js

**Student:** KULBAY AKNUR
**Group:** SE-2509

## Objective of the assignment

The objective of this assignment is to create a BMI calculatorusing Node.js and Express.js that calculates the BMI based on 
the user's input (weight and height) and returns the result via HTTP.and learn the about server-side programming, 
routing and HTTP request handling.

## Used:

- Node.js
- npm
- Express.js
- HTML
- CSS
- JavaScript
- Visual Studio Code
- Git and GitHub

## Step 1. Project Initialization

Node.js and npm were installed and verified using `node -v` and `npm -v`

The project was initialized using `npm init -y`.

Express.js was installed using `npm install express`.

The installation was verified using `npm list express`.

Github repository was connected to using `git init` and other commands

![Project Initialization](screenshots/01-initialization.png)

## Step 2. Create an Express Server

A basic Express server was created in `index.js`.

The Express framework was imported using `require()` and an application instance was created using `express()`.

The server listens on port 3000 using `app.listen()`.

A GET route was created at `/` with a simple
"Hello World!" message to verify that the server
works correctly.

### Server Implementation

![Server implementation](screenshots/02-server-code.png)

### Server Testing

![Browser result](screenshots/02-server-browser.png)


## Step 3. Middleware and Request Parsing

The built-in Express middleware was enabled using:

`app.use(express.urlencoded({ extended: true }));`

This middleware parses incoming URL-encoded form data and makes it accessible through the `req.body` property.

The extended option allows the parser to support more complex data structures, including nested objects.

The middleware was registered before the routes to ensure that submitted data is parsed before processing.

![Middleware implementation](screenshots/03-middleware.png)


## Step 4. HTML Form and GET Route

I have created a separate js file called `render.js` to generate the HTML content of the BMI calculator.

The HTML form has two numeric input fields for weight in kilograms and height in meters.

The required, min and step attributes provide basic client-side input validation.

The form uses the POST method and should submit data to the `/calculate-bmi` endpoint.

The `pageRendering()` function is exported through `module.exports` to be imported into`app.js` by `require()`.

The GET route at `/` was updated to return the HTML page by `res.send(renderPage())`.

### HTML Form Implementation

![HTML form code](screenshots/04-form-code.png)

### GET Route Implementation

![GET route](screenshots/04-get-route.png)

### Browser Result

![BMI calculator form](screenshots/04-form-browser.png)


## Step 5. POST Route and Server-Side Validation

A POST route was implemented at `/calculate-bmi` to receive the weight and height submitted by the HTML form.

Submitted values are proccessed by the URL-encoded body parsing middleware and then accessed through `req.body`.

### POST Request Processing

![POST request](screenshots/05-post-request.png)

### Server-Side Validation

The `isValidInput()` function was created checks both submitted values for this:
- Are present and not empty.
- Can be converted into finite numbers.
- Are strictly greater than zero.

Invalid requests receive HTTP status 400 (Bad Request).
The `pageRendering()` function was modified to support displaying validation error messages.

![Validation code](screenshots/05-validation-code.png)

### Successful Request

![Valid response](screenshots/05-valid-response.png)

### Invalid Request

I have used in my code the curl command to test server-side validation can work independently of the HTML form.

![Invalid response](screenshots/05-invalid-response.png)

### Client-Side Validation

HTML input attributes prevent ordinary submissions
of empty or invalid values.

![Client-side validation](screenshots/05-client-validation.png)



## Step 6. BMI Calculation and Categories

The `calculateBMI()` function was implemented to calculate the Body Mass Index using the formula:

BMI formula: weight (kg) / height² (m)

The `getCategory()` function determines the BMI category using conditional statements.

The calculation and classification were separated into individual functions to improve code organization and reusability.

### Calculation and Classification

![Calculation functions](screenshots/06-calculation-code.png)

### POST Route Implementation

After server-side validation, the submitted values are converted into numbers and passed to the calculation function.

The result is formatted to two decimal places using `toFixed(2)`.

Category determination is performed before rounding. Continuous category boundaries of 18.5, 25 and 30 are used to avoid gaps between categories.

The calculated BMI and category are stored in a result object.

![POST route](screenshots/06-post-route.png)

### Dynamic Result Rendering

The `pageRendering()` function in `render.js` was modified to accept an optional result object.

Conditional rendering is used to display the BMI and its category after successful form submission.

![Result rendering](screenshots/06-render-result.png)

### Testing: Underweight

![Underweight result](screenshots/06-underweight.png)

### Testing: Normal Weight

![Normal weight result](screenshots/06-normal.png)

### Testing: Overweight

![Overweight result](screenshots/06-overweight.png)

### Testing: Obese

![Obese result](screenshots/06-obese.png)

### Additional Height Validation

During testing, an issue was discovered when height was entered in centimeters instead of meters.

Additional client-side and server-side validation was implemented to prevent unrealistic height values and incorrect BMI results.

![Height validation](screenshots/06-height-validation.png)


## Step 7. User Interface, Responsiveness and Color Coding

A separate CSS stylesheet was created inside the `public` directory.

A custom yellow color scheme based on #FFD33D was selected for the calculator interface.

### Static Files Middleware

The built-in Node.js `path` module and the `express.static()` middleware were used to serve the CSS stylesheet to the browser.

![Static middleware](screenshots/07-static-middleware.png)

### CSS Styling

CSS variables were used to store reusable colors.

Flexbox, maximum widths and automatic margins were used to create a compact and centered form.

The interface includes styled input fields, a calculator icon and a reset link.

![CSS implementation](screenshots/07-css-code.png)

### Desktop Layout

![Desktop layout](screenshots/07-desktop.png)

### Responsive Design

CSS media queries and flexible container widths allow the calculator to adapt to different screen sizes.

![Mobile layout](screenshots/07-mobile.png)

### Color-Coded BMI Results

The `getCategory()` function was modified to return the category name and its corresponding CSS class.

The class is dynamically inserted into the HTML generated by `pageRendering()`.

#### Underweight - Blue

![Underweight](screenshots/07-underweight.png)

#### Normal Weight - Green

![Normal weight](screenshots/07-normal.png)

#### Overweight - Yellow

![Overweight](screenshots/07-overweight.png)

#### Obese - Red

![Obese](screenshots/07-obese.png)

### Input Validation

Previously implemented client-side and server-side
validation were preserved.

![Validation](screenshots/07-validation.png)

### Reset Functionality

The reset link sends a GET request to `/`, reusing the existing route to display an empty calculator without previous results.

## Step 8. Final Testing

The completed BMI calculator was tested to verify the functionality of the server, HTTP routes,
input validation, BMI calculation, category classification and responsive interface.

### Functional Testing Results

| Weight (kg) | Height (m) | Expected result |
|---|---|---|
| 50 | 1.70 | 17.30 - Underweight |
| 65 | 1.70 | 22.49 - Normal weight |
| 80 | 1.70 | 27.68 - Overweight |
| 100 | 1.70 | 34.60 - Obese |
| -65 | 1.70 | Invalid input |
| 65 | 0 | Invalid input |
| 65 | 170 | Invalid height unit |

HTTP requests were tested using curl to verify
that server-side validation works independently
of the browser.

Valid requests return HTTP 200, while invalid
submitted values return HTTP 400.

### Final Application

![Final application](screenshots/08-final-application.png)

### Final Backend Testing

![Backend testing](screenshots/08-backend-testing.png)

## Project Structure

- `app.js` - Express server, middleware, routing,
  input validation and BMI calculation.
- `render.js` - Dynamic HTML generation.
- `public/style.css` - Styling, responsive layout
  and color-coded results.
- `screenshots/` - Development and testing evidence.
- `package.json` - Project configuration and dependencies.
- `package-lock.json` - Exact dependency versions.
- `.gitignore` - Excludes unnecessary and sensitive files.
- `README.md` - Project documentation and report.

## How to Run the Project

1. Clone the repository.
2. Open the project folder in Visual Studio Code.
3. Install dependencies using `npm install`.
4. Start the server using `node app.js`.
5. Open `http://localhost:3000` in a browser.

## Additional Improvements

- Height range validation to prevent incorrect
  submissions in centimeters.
- Custom yellow color scheme based on #FFD33D.
- Color-coded BMI category reference section.
- Reset functionality using the existing GET route.
- Separation of backend logic, HTML generation
  and CSS styling.

## Conclusion

During this assignment, I developed a BMI calculator using Node.js and Express.js.

I learned how a backend server communicates with a client through HTTP requests and responses, how routing works, and how middleware processes
submitted form data.

I implemented client-side and server-side validation, BMI calculation, category classification and dynamic HTML generation.

The application was developed gradually, with separate Git commits documenting the implementation of each major feature.

ChatGPT has asssisted me in understanding bacis concepts behind backend, how to connect CSS, understand the commmands used in this assignemnt and how to test the server responsiveness through command prompt. As well as how to install Node js, npm and express.
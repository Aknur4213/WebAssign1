
# Assignment 1: Server-Side Programming Fundamentals with Node.js

## BMI Calculator with Routing in Node.js

**Student:** KULBAY AKNUR
**Group:** SE-2509

## Objective of the assignment

The objective of this assignment is to create a BMI calculator
using Node.js and Express.js that calculates the BMI based on 
the user's input (weight and height) and returns the result 
via HTTP.and learn the about server-side programming, 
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

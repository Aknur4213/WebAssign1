
const express = require("express");
const renderPage = require("./render");
const app = express();
const PORT = 3000;
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.send(renderPage());
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

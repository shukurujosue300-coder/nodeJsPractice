const express = require("express");
const path = require("path");
const app = express();

app.use(express.urlencoded({ extended: false }));

const page = (name) => path.join(__dirname, "pages", name);

app.get("/", (req, res) => res.sendFile(page("home.html")));
app.get("/about", (req, res) => res.sendFile(page("about.html")));
app.get("/login", (req, res) => res.sendFile(page("login.html")));
app.get("/logout", (req, res) => res.sendFile(page("logout.html")));

app.post("/login", (req, res) => {
    const { username, password } = req.body;
    if (username === "admin" && password === "1234") {
        return res.redirect("/");
    }
    res.redirect("/login");
});

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});


const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static("public"));

let students = [
    { name: "Rahul", course: "MCA" },
    { name: "Priya", course: "BCA" }
];

app.get("/", (req, res) => {
    res.render("home");
});

app.get("/about", (req, res) => {
    res.render("about");
});

app.get("/students", (req, res) => {
    res.render("students", { students });
});

app.get("/add-student", (req, res) => {
    res.render("addStudent");
});

app.post("/add-student", (req, res) => {
    const { name, course } = req.body;
    students.push({ name, course });
    res.redirect("/students");
});

app.get("/contact", (req, res) => {
    res.render("contact");
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const app = express();
const PORT = 5000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

mongoose.connect('mongodb://localhost:27017/bastiDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

let applicants = [
    { name: "Rahul Sharma", email: "rahul@example.com", role: "Teacher" },
    { name: "Priya Singh", email: "priya@example.com", role: "Volunteer" },
    { name: "Aman Verma", email: "aman@example.com", role: "Coordinator" }
];

app.get('/', (req, res) => {
    res.render('home');
});

app.get("/register", (req, res) => {
    res.render("register");
});

app.get("/admin", (req, res) => {
    let search = req.query.search || "";
    let filteredApplicants = applicants.filter(a =>
        a.name.toLowerCase().includes(search.toLowerCase())
    );
    res.render("admin", { applicants: filteredApplicants, search });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
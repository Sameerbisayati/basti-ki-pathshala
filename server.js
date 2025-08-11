const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const app = express();
const PORT = 5000;

// Import the Applicant model
const Applicant = require("./models/Applicant");

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/bastiDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Routes
app.get('/', (req, res) => {
    res.render('home');
});

app.get("/register", (req, res) => {
    res.render("register");
});

app.post('/register', async (req, res) => {
    try {
        const { name, email, phone, role } = req.body;
        const newUser = new Applicant({ name, email, phone, role });
        await newUser.save();
        res.redirect('/admin');
    } catch (error) {
        console.error("Error saving registration:", error);
        res.status(500).send("Error saving registration");
    }
});

app.get("/admin", async (req, res) => {
    try {
        let search = req.query.search || "";
        let applicants = await Applicant.find({
            name: { $regex: search, $options: "i" }
        });
        res.render("admin", { applicants, search });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error loading admin page");
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
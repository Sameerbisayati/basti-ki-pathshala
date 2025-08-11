const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Applicant = require('../models/Applicant');

router.get("/admin", async (req, res) => {
    try {
        const applicants = await Applicant.find();
        res.render("admin", { applicants });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error loading admin data");
    }
});
// ✅ Delete Applicant
router.get('/delete/:id', async (req, res) => {
    try {
        await Applicant.findByIdAndDelete(req.params.id);
        res.redirect('/admin');
    } catch (err) {
        console.log(err);
        res.status(500).send('Error deleting applicant');
    }
});

// ✅ Edit Form Page
router.get('/edit/:id', async (req, res) => {
    try {
        const applicant = await Applicant.findById(req.params.id);
        res.render('admin/edit', { applicant });
    } catch (err) {
        console.log(err);
        res.status(500).send('Error loading edit form');
    }
});

// ✅ Update Applicant
router.post('/edit/:id', async (req, res) => {
    try {
        await Applicant.findByIdAndUpdate(req.params.id, {
            name: req.body.name,
            email: req.body.email,
            role: req.body.role
        });
        res.redirect('/admin');
    } catch (err) {
        console.log(err);
        res.status(500).send('Error updating applicant');
    }
});

module.exports = router;
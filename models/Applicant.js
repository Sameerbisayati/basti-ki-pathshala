const mongoose = require('mongoose');

const applicantSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    skills: String,
    dateApplied: { type: Date, default: Date.now },
    status: { type: String, default: 'Pending' } // NEW FIELD
});

module.exports = mongoose.model('Applicant', applicantSchema);
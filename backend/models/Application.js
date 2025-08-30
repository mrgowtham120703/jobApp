const mongoose = require('mongoose');
const ApplicationSchema = new mongoose.Schema({
  jop: {type: mongoose.Schema.Types.ObjectId, ref: 'Job'},
  applicant: {type: mongoose.Schema.Types.ObjectId, ref: 'User'},
  resumeLink: String,
  coverLetter: String,
  status: {type: String, enum: ['applied', 'reviewed', 'rejected', 'accepted'], default: 'applied'}
},
{timestamps: true});

module.exports = mongoose.model('Application', ApplicationSchema);
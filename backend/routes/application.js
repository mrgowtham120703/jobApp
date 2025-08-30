const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Application = require('../models/Application');

//Apply to a job (candidate only)
router.post('/', auth, async (req, res) => {
    try{
        const { jobId, resumeLink, coverLetter } = req.body;
        const application = new Application({job: jobId, applicant: req.user.id, resumeLink, coverLetter});
        await application.save();
        res.json(application);
    } catch (err)
    {
        console.error(err);
        res.status(500).send('Server error');
    }
});

//Get applications for a job (employer's job)
router.get('/job/:jobId', auth, async (req, res) => {
    try {
        const application = await Application.find({ job:req.params.jobId}).populate('applicant', 'name email');
        res.json(application);
    } catch  (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
} );

module.exports = router;
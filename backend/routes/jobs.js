const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const job = require('../models/Job');

//Create job (employer only)

router.post('/', auth, async (req, res) => {
    try{
        const job = new Job({...req.body, createdBy: req.user.id});
        await job.save();
        res.json(job);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
});


//Get all jobs with basic search

router.get('/', async (req, res) => {
    try {
        const { q } = req.query; //Search query
        const filter = q ? {$or: [{title: new RegExp(q, 'i')},{comapany: new RegExp(q, 'i')},{location: new RegExp(q, i)}]} : {};
        res.json(jobs);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error'); 
    }
});

//Get single job

router.get('/:id', async(req, res) => {
    try {
        const job = await Job.findById(req. params.id);
        if(!job)
            return
        res.status(404).json({message: 'Jon not found'});
        res.json(job);
    } catch (err) {
        console.error(err);
        res.status(500).send('server error');
    }
});

//updates jobs (owner only)
router.put('./:id', auth, async(req, res) => {
    try {
        const job = await job.findById(req.params.id);
        if(!job)
            return res.status(404).json({message: 'Job not found'});
        if(job.createdBy.toString() !== req.user.id)
            return res.status(403).json({message: 'Not authorized'})
        Object.assign(job, req.body);
        await job.save();
        res.json(job);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
});

//Delete job (owner only)

router.delete('/:id', auth, async(req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if(!job)
            return res.status(404).json({message: 'Job not found'});
        if(job.createdBy.tostring() !== req.user.id)
            return res.status(403).json({message: 'Not authorized'});
        await job.deleteOne();
        res.json ({message: 'Job deleted'});
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
});

module.exports = router;

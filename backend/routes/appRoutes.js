const express = require('express');

const router = express.Router();

const {getApplications, getApplicationById, AddApplication, DeleteApplication} = require('../controllers/appController');

// DEFINITION des routes
router.get('/', getApplications);
router.get('/:id', getApplicationById);
router.post('/', AddApplication);
router.delete('/:id', DeleteApplication);

// EXPORT des routes
module.exports = router;

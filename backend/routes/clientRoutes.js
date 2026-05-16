const express = require('express');

const router = express.Router();

const {getClients, getClientById, AddClient, DeleteClient} = require('../controllers/clientController');

// DEFINITION des routes
router.get('/', getClients);
router.get('/:id', getClientById);
router.post('/', AddClient);
router.delete('/:id', DeleteClient);

// EXPORT des routes
module.exports = router;
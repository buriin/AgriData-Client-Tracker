const express = require('express');

const router = express.Router();

const {getUpdates, getUpdatesByClients, AddInstallation, EditInstallation, DeleteInstallation} = require('../controllers/updateController');

// DEFINITION des routes
router.get('/', getUpdates);
router.get('/:client_id', getUpdatesByClients);
router.post('/', AddInstallation);
router.put('/:id', EditInstallation);
router.delete('/:id', DeleteInstallation);

// EXPORT des routes
module.exports = router;
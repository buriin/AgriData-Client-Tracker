const db = require('../config/db');

// GET all updates (history)
const getUpdates = (req,res) => {
    const query = `
        SELECT installations.id, clients.name AS client, applications.name AS app, 
        installations.version, installations.type, installations.date, installations.notes,
        installations.ip_address, installations.port
        FROM installations
        JOIN clients ON installations.client_id = clients.id
        JOIN applications ON installations.app_id = applications.id
        ORDER BY installations.date DESC`;
    db.query(query, (err,results) => {
        if(err){
            return res.status(500).json({erreur : err.message});
        }
        return res.json(results);
    });
};

// GET all installations for a specific client 
const getUpdatesByClients = (req,res) => {
    const {client_id} = req.params;
    const query = `
        SELECT installations.id, applications.name AS app, 
        installations.version, installations.type, installations.date, installations.notes,
        installations.ip_address, installations.port
        FROM installations
        JOIN applications ON installations.app_id = applications.id
        WHERE installations.client_id = ?
        ORDER BY installations.date DESC`;
    db.query(query, [client_id], (err,results) => {
        if(err){
            return res.status(500).json({erreur : err.message});
        }
        return res.json(results);
    });
};

// ADD a new installation 
const AddInstallation = (req,res) => {
    const {client_id, app_id, version, type, notes, ip_address, port} = req.body;
    const query = 'INSERT INTO installations (client_id, app_id, version, type, notes, ip_address, port) VALUES (?,?,?,?,?,?,?)';
    db.query(query, [client_id, app_id, version, type, notes, ip_address, port], (err,results) => {
        if(err){
            return res.status(500).json({erreur : err.message});
        }
        return res.status(201).json({message : 'Installation recorded successfully', id : results.insertId});
    });
};

// EDIT an existing installation 
const EditInstallation = (req,res) => {
    // Get the id of the installation to edit from the URL
    const {id} = req.params;
    // Get the new values from the form
    const {version, type, notes, ip_address, port} = req.body;
    const query = `
        UPDATE installations 
        SET version=?, type=?, notes=?, ip_address=?, port=?
        WHERE id=?`;
    db.query(query, [version, type, notes, ip_address, port, id], (err,results) => {
        if(err){
            return res.status(500).json({erreur : err.message});
        }
        return res.json({message : 'Installation updated successfully'});
    });
};

// DELETE an installation
const DeleteInstallation = (req,res) => {
    const {id} = req.params;
    const query = 'DELETE FROM installations WHERE id=?';
    db.query(query, [id], (err,results) => {
        if(err){
            res.status(500).json({erreur : err.message});
        }
        res.json({message : 'Installation deleted successfully'});
    });
};

// EXPORT — added EditInstallation
module.exports = {getUpdates, getUpdatesByClients, AddInstallation, EditInstallation, DeleteInstallation};
const db = require('../config/db');

// GET all clients
const getClients = (req,res) => {
    const query = 'SELECT * FROM clients';
    db.query(query, (err,results) =>{
        if(err){
            return res.status(500).json({erreur : err.message});
        }
        return res.json(results);
    });
};

// GET client selon id
const getClientById = (req,res) => {
    const {id} = req.params;
    const query = 'SELECT * FROM clients WHERE id=?';
    db.query(query, [id], (err,results) => {
        if(err){
            return res.status(500).json({erreur : err.message});
        }
        if(results.length === 0){
            return res.status(404).json({message : 'Client not found'})
        }
        return res.json(results[0]);
    });
};

// ADD client
const AddClient = (req,res) => {
    const {name, location, contact} = req.body;
    
    const query = 'INSERT INTO clients (name, location, contact) VALUES (?,?,?)';
    db.query(query, [name, location, contact], (err,results) => {
        if(err){
            
            return res.status(500).json({erreur : err.message});
        }
        return res.status(201).json({message : 'Client added successfully', id : results.insertId});
    });
};

// DELETE client selon id
const DeleteClient = (req,res) => {
    const {id} = req.params;
    const query = 'DELETE FROM clients WHERE id=?';
    db.query(query, [id], (err,results) => {
        if(err){
            return res.status(500).json({erreur : err.message});
        }
        return res.json({message : 'Client deleted successfully'})
    });
};

// EXPORT des fonctions pour que routes USE them
module.exports = {getClients, getClientById, AddClient, DeleteClient};
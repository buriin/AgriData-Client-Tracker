const db = require('../config/db');

// GET all applications
const getApplications = (req,res) => {
    const query = 'SELECT * FROM applications';
    db.query(query, (err,results) => {
        if(err){
            return res.status(500).json({erreur : err.message});
        }
        res.json(results);
    });
};

// GET applications selon id
const getApplicationById = (req,res) => {
    const {id} = req.params;
    const query = 'SELECT * FROM applications WHERE id=?';
    db.query(query, [id], (err,results) => {
        if(err){
            return res.status(500).json({erreur : err.message});
        }
        if(results.length === 0){
            return res.status(404).json({message : 'Application not found'});
        }
        return res.json(results[0]);
    });
};

// ADD application
const AddApplication = (req,res) => {
    const {name, description, latest_version} = req.body;
    
    const query = 'INSERT INTO applications (name, description, latest_version) VALUES (?,?,?)';
    db.query(query, [name, description, latest_version], (err,results) => {
        if(err){
            
            return res.status(500).json({erreur : err.message});
        }
        return res.status(201).json({message : 'Application added successfully', id : results.insertId});
    });
};

// DELETE application selon id
const DeleteApplication = (req,res) => {
    const {id} = req.params;
    const query = 'DELETE FROM applications WHERE id=?';
    db.query(query, [id], (err,results) => {
        if(err){
            return res.status(500).json({erreur : err.message});
        }
        return res.json({message : 'Application deleted successfully'});
    });
};

// EXPORT des fonctions pour que les routes USE them
module.exports = {getApplications, getApplicationById, AddApplication, DeleteApplication};
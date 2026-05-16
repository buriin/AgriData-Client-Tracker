const bcrypt = require('bcrypt');

const jwt = require('jsonwebtoken');

const db = require('../config/db');

// Register
const register = async (req,res) => {
    const {username, email, password} = req.body;

    if(!username || !email || !password){
        return res.status(400).json('All fields are required');
    }

    const checkQuery = 'SELECT * FROM users WHERE email=?';
    db.query(checkQuery, [email], async (err,results) => {
        if(err){
            return res.status(500).json({erreur : err.message});
        }

        if(results.length>0){
            return res.status(400).json({message : 'Email already exists'})
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const insertQuery = 'INSERT INTO users (username,email,password) VALUES (?,?,?)';
        db.query(insertQuery, [username, email, hashedPassword], (err,results) => {
            if(err){
                return res.status(500).json({err : err.message});
            }
            return res.status(201).json({message : 'User registered successfully'});
        })
    });
}

// Login 
const login = async (req,res) => {
    const {email, password} = req.body;

    if(!email || !password){
        return res.status(400).json('All fields are required');
    }

    const query = 'SELECT * FROM users WHERE email=?';
    db.query(query, [email], async (err,results) => {
        if(err){
            return res.status(500).json({erreur : err.message});
        }

        if(results.length === 0){
            return res.status(401).json({message : 'Invalid email or password'});
        }

        const user = results[0];

        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(401).json({message : 'Invalid email or password'});
        }

        const token = jwt.sign(
            {id : user.id},
            process.env.JWT_SECRET,
            {expiresIn : '1d'}
        );

        return res.json({
            message : 'Login successful',
            token,
            user : {id : user.id, username : user.username, password : user.password}
        })
    });
}

// EXPORT 
module.exports = {register,login};
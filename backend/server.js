const express = require('express');

const cors = require('cors');

require('dotenv').config();

const db = require('./config/db');

const app = express();

app.use(express.json());

app.use(cors());

const clientRoutes = require('./routes/clientRoutes');
app.use('/api/clients', clientRoutes);

const appRoutes = require('./routes/appRoutes');
app.use('/api/applications', appRoutes);

const updateRoutes = require('./routes/updateRoutes');
app.use('/api/installations', updateRoutes);

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'Server is running!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
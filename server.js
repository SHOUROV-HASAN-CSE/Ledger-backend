const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./db');

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());


// Root endpoint
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Welcome to Ledger API',
        version: '1.0.0',
        endpoints: {
            health: '/health',
            ledger: '/api/ledger'
        }
    });
});

// Routes
// POST /api/ledger
app.post('/api/ledger', async (req, res) => {
    try {
        const { user_name, user_alt_name, user_address, user_amount } = req.body;
        // Validation could be added here
        const [result] = await db.execute(
            'INSERT INTO ledger_user (user_name, user_alt_name, user_address, user_amount) VALUES (?, ?, ?, ?)',
            [user_name, user_alt_name, user_address, user_amount]
        );
        res.status(201).json({ message: 'User created successfully', id: result.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Database error' });
    }
});

// GET /api/ledger
app.get('/api/ledger', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM ledger_user');
        res.status(200).json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Database error' });
    }
});

app.listen(port, () => {
    console.log(`
╔════════════════════════════════════════════════════════╗
║   Ledger - Backend Server      ║
╠════════════════════════════════════════════════════════╣
║   🚀 Server running on port ${port}                       ║
║   📡 API Base URL: http://localhost:${port}               ║
╚════════════════════════════════════════════════════════╝
  `);
});

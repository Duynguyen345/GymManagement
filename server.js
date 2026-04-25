const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// GET all members
app.get('/api/members', (req, res) => {
    db.all('SELECT * FROM members', [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ data: rows });
    });
});

// GET member by ID
app.get('/api/members/:id', (req, res) => {
    const id = req.params.id;
    db.get('SELECT * FROM members WHERE id = ?', [id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (!row) {
            res.status(404).json({ error: 'Member not found' });
            return;
        }
        res.json({ data: row });
    });
});

// POST new member
app.post('/api/members', (req, res) => {
    const { id, name, phone, email, dob, gender, packageId, joinDate, expiry, status, address } = req.body;
    db.run(
        `INSERT INTO members (id, name, phone, email, dob, gender, packageId, joinDate, expiry, status, address) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [id, name, phone, email, dob, gender, packageId, joinDate, expiry, status, address],
        function(err) {
            if (err) {
                res.status(400).json({ error: err.message });
                return;
            }
            res.json({ message: 'success', id: id });
        }
    );
});

// PUT update member
app.put('/api/members/:id', (req, res) => {
    const id = req.params.id;
    const { name, phone, email, dob, gender, packageId, joinDate, expiry, status, address } = req.body;
    db.run(
        `UPDATE members SET 
         name = ?, phone = ?, email = ?, dob = ?, gender = ?, packageId = ?, joinDate = ?, expiry = ?, status = ?, address = ? 
         WHERE id = ?`,
        [name, phone, email, dob, gender, packageId, joinDate, expiry, status, address, id],
        function(err) {
            if (err) {
                res.status(400).json({ error: err.message });
                return;
            }
            res.json({ message: 'success', changes: this.changes });
        }
    );
});

// DELETE member
app.delete('/api/members/:id', (req, res) => {
    const id = req.params.id;
    db.run('DELETE FROM members WHERE id = ?', [id], function(err) {
        if (err) {
            res.status(400).json({ error: err.message });
            return;
        }
        res.json({ message: 'deleted', changes: this.changes });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

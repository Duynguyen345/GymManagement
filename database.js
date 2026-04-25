const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'gym.db');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        // Khởi tạo bảng members nếu chưa có
        db.run(`CREATE TABLE IF NOT EXISTS members (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            phone TEXT NOT NULL,
            email TEXT,
            dob TEXT,
            gender TEXT,
            packageId TEXT,
            joinDate TEXT,
            expiry TEXT,
            status TEXT,
            address TEXT
        )`);
    }
});

module.exports = db;

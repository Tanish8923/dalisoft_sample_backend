// routes/users.js
const express = require('express');
const router = express.Router();
const { poolPromise, sql } = require('../db');


// GET /api/users
router.get('/', async (req, res) => {
try {
const pool = await poolPromise;
const result = await pool.request().query('SELECT * FROM Users ORDER BY id');
res.json(result.recordset);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Internal server error' });
}
});


// GET /api/users/:id
router.get('/:id', async (req, res) => {
const id = parseInt(req.params.id, 10);
try {
const pool = await poolPromise;
const result = await pool.request()
.input('id', sql.Int, id)
.query('SELECT * FROM Users WHERE id = @id');


if (result.recordset.length === 0) return res.status(404).json({ error: 'User not found' });
res.json(result.recordset[0]);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Internal server error' });
}
});


// POST /api/users
router.post('/', async (req, res) => {
const { name, email, role } = req.body;
try {
const pool = await poolPromise;
const result = await pool.request()
.input('name', sql.NVarChar(100), name)
.input('email', sql.NVarChar(100), email)
.input('role', sql.NVarChar(50), role)
.query(`INSERT INTO Users (name, email, role)
OUTPUT INSERTED.*
VALUES (@name, @email, @role)`);


res.status(201).json(result.recordset[0]);
} catch (err) {
console.error(err);
// return DB error message (duplicate email -> unique constraint)
res.status(500).json({ error: err.message });
}
});


// PUT /api/users/:id
router.put('/:id', async (req, res) => {
const id = parseInt(req.params.id, 10);
const { name, email, role } = req.body;
try {
const pool = await poolPromise;
const result = await pool.request()
.input('id', sql.Int, id)
.input('name', sql.NVarChar(100), name)
.input('email', sql.NVarChar(100), email)
.input('role', sql.NVarChar(50), role)
.query(`UPDATE Users SET name=@name, email=@email, role=@role WHERE id=@id;
SELECT * FROM Users WHERE id=@id`);


if (!result.recordset || result.recordset.length === 0) return res.status(404).json({ error: 'User not found' });
res.json(result.recordset[0]);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Internal server error' });
}
});


// DELETE /api/users/:id
router.delete('/:id', async (req, res) => {
const id = parseInt(req.params.id, 10);
try {
const pool = await poolPromise;
const result = await pool.request()
.input('id', sql.Int, id)
.query('DELETE FROM Users WHERE id = @id; SELECT @@ROWCOUNT AS affected;');


const affected = result.recordset && result.recordset[0] && result.recordset[0].affected;
if (!affected || affected === 0) return res.status(404).json({ error: 'User not found' });
res.json({ success: true });
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Internal server error' });
}
});


module.exports = router;
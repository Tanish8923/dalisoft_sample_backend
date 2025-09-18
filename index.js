// index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const usersRouter = require('./routes/user');


const app = express();
app.use(cors());
app.use(express.json());


app.get('/', (req, res) => res.send('MSSQL Demo API is running'));
app.use('/api/users', usersRouter);


const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
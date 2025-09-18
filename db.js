// db.js
const sql = require('mssql');


const config = {
user: process.env.DB_USER,
password: process.env.DB_PASSWORD,
server: process.env.DB_SERVER,
database: process.env.DB_DATABASE,
port: parseInt(process.env.DB_PORT || '1433', 10),
options: {
encrypt: false, // for local dev set false; change to true for Azure
trustServerCertificate: true,
},
pool: {
max: 10,
min: 0,
idleTimeoutMillis: 30000,
},
};


const poolPromise = new sql.ConnectionPool(config)
.connect()
.then(pool => {
console.log('Connected to MSSQL');
return pool;
})
.catch(err => {
console.error('Database Connection Failed! Bad Config: ', err);
throw err;
});


module.exports = { sql, poolPromise };
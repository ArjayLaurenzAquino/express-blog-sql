const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'LukaDoncic33',
    database: 'blog',
    port: '3306'
});

connection.connect((error) => {
    if (error) throw error;
    console.log('Connected to MySQL');
})

module.exports = connection
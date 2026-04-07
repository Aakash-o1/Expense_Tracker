const mysql = require('mysql2');

// Create connection
const connection = mysql.createConnection({
    host: 'localhost',       // or your DB server
    user: 'root',            // your MySQL username
    password: 'pass@123',// your MySQL password
    database: 'ExpenseTracker',
    port: 3306               // default MySQL port
});

connection.query('SELECT * FROM users', (err, rows) => {
    if (err) throw err;
    db = rows;
    console.log('Users:', typeof rows);
    console.log(db);

    connection.end();
});

// console.log(db)
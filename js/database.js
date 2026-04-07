// db.js
const mysql = require('mysql2');

// Create connection
const connection = mysql.createConnection({
    host: 'localhost',       // or your DB server
    user: 'root',            // your MySQL username
    password: 'pass@123',// your MySQL password
    database: 'ExpenseTracker',
    port: 3306               // default MySQL port
});

// Connect
connection.connect(err => {
    if (err) {
        console.error('Error connecting: ' + err.stack);
        return;
    }
    console.log('Connected as id ' + connection.threadId);
});

connection.query('TRUNCATE TABLE users;', (err) => {
    if (err) throw err;
    console.log('Users Deleted\n\n');
});

connection.query(
    'INSERT INTO users (name, email, password, phone, monthlyIncome, monthlyBudgetGoal) VALUES (?, ?, ?, ?, ?, ?)',
    ['Alice', 'alice@example.com', 'hashedpassword', '9876543210', 50000, 20000],
    (err, results) => {
        if (err) throw err;
        console.log('User added:', results);
    }
);

connection.query(
    'INSERT INTO users (name, email, password, phone, monthlyIncome, monthlyBudgetGoal) VALUES (?, ?, ?, ?, ?, ?)',
    ['Alice', 'alice@abc.com', 'hashedpassword', '9876543210', 50000, 20000],
    (err, results) => {
        if (err) throw err;
        console.log('User added:', results);
    }
);

connection.query('SELECT * FROM users', (err, rows) => {
    if (err) throw err;
    console.log('Users:', rows);
});


connection.end();
// connection.query('Delete from table where email=alice@example.com;', (err, rows) => {
//     if (err) throw err;
//     console.log('deleted successfully:', rows);
// });





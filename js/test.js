const mysql = require('mysql2');
/*
** const connection = mysql.createConnection({server, username, password, DB_name. port?})
** connection.connect((err)=>console.err(err)) // for error handling

### CallBack style
** connection.query('SELECT * FROM users', (err, rows, fields) => {
        if (err) throw err;
        rows.forEach(user => {
            console.log(`Name: ${user.name}, Income: ${user.monthlyIncome}`);
        });

** connection.query('SELECT * FROM users', (err, rows, fields) => {
        if (err) throw err;
        rows.forEach(user => {
            console.log(`Name: ${user.name}, Income: ${user.monthlyIncome}`);
        });

### Promise type
** const [rows, fields] = await connection.query("SELECT * FROM users");
** const [rows, fields] = await connection.execute("SELECT * FROM users");

### This is also valid
**return await connection.execute("SELECT * FROM users");

### ERRORS
** const [rows, fields] = connection.query("SELECT * FROM users");
** const [rows, fields] = connection.execute("SELECT * FROM users");
** const [rows] = await connection.query("SELECT ? FROM users", [name], (fields) => console.log("fields"));
   console.log(rows);


## NOTE:
    Async/await and callbacks are mutually exclusive in mysql2.
    If you pass a callback, .query() will not return a Promise.
    If you don’t pass a callback, .query() returns a Promise that you can await.
    In your snippet, you’re trying to await a function call that already uses a callback. That means await is waiting for nothing useful, and destructuring [rows] will fail.
*/

/*
Create connection
const connection = mysql.createConnection({
    host: 'localhost',       // or your DB server
    user: 'root',            // your MySQL username
    password: 'pass@123',// your MySQL password
    database: 'ExpenseTracker',
    port: 3306               // default MySQL port
});
*/


function connectToDB(db){

        return mysql.createConnection({
            host: 'localhost',       // or your DB server
            user: 'root',            // your MySQL username
            password: 'pass@123',// your MySQL password
            database: db
            // port: 3306               // default MySQL port
        });
}

/* 
mysql.createConnection() itself doesn’t throw synchronously in most cases — it just creates a connection object.
Errors (like wrong password, unreachable host) happen later when you actually connect or run queries.
So wrapping createConnection in try/catch doesn’t catch those runtime errors anyway.
*/


// function getAllUser(){

//     // const connection = mysql.createConnection({
//     //     host: 'localhost',       // or your DB server
//     //     user: 'root',            // your MySQL username
//     //     password: 'pass@123',// your MySQL password
//     //     database: 'ExpenseTracker',
//     //     port: 3306               // default MySQL port
//     // });

//     const connection = connectToDB('ExpenseTracker')
//     connection.connect((err)=>{
//         if (err)
//         console.log("Failed to connect to DB!!!");
//         else console.log("Connect build successfully");
//     });

//     connection.query('SELECT * FROM users', (err, rows, fields) => {
//         if (err) throw err;
//         db = [];
//         rows.forEach(user => {
//             // db.push(user)
//             console.log(`Name: ${user.name}, Income: ${user.monthlyIncome}`);
//         });
//         // console.log('Users:', rows);
//         console.log(typeof db);
//         console.log("\n");
//         console.log(db);
//         console.log("\n");

//         console.log("fields: "+fields);

//         // for (let i=0; db.length; i++) console.Console.log(db[i])
//         // if (typeof db === "object") return db;
//         // else console.log(typeof db)
//         connection.end();
//         return db;
//     });
// }

function getUserByEmail(email) {

    const connection = connectToDB("ExpenseTracker");
    connection.connect((err) => { // take 0 or 1 para in both connect and callback
        if (err)
            console.log("Failed to connect to DB!!!");
        else console.log("Connect build successfully");
    });

    connection.query(`SELECT * FROM users where email = '${email}' `, (err, rows) => {
        if (err) throw err;
        // db = rows;
        console.log('Users:', rows);
        // console.log(typeof db);
        // console.log(db)

        // for (let i=0; db.length; i++) console.Console.log(db[i])
        // if (typeof db === "object") return db;
        // else console.log(typeof db)
        connection.end();
        // return db;
    });
}

// console.log(db)

// db = getAllUser();
// getUserByEmail('alice@example.com')
// console.log("DATABASE: ",db);



// const mysql = require('mysql2/promise'); // Note the /promise

async function getAllUser() {
    console.log("connecting");
    try {
        const connection = connectToDB("ExpenseTracker");
        connection.connect((err)=>{
            console.log(err);
        })

        // Using destructuring because query returns [rows, fields]
        // No callback needed! We "await" the result directly.
        const [rows] = await connection.execute('SELECT * FROM users');
        console.log(rows);
        await connection.end();
        // return rows;
    } catch (err) {
        console.error('Error fetching users:', err);
    }
}

// Since getAllUser is now async, you must handle the returned promise
// getAllUser().then(db => {
//     if (db && db.length > 0) {
//         for (let i = 0; i < db.length; i++) {
//             console.log('User:', db[i]);
//         }
//     } else {
//         console.log('No users found.');
//     }
// });

getAllUser();
// console.log(db);


const mysql = require('mysql2/promise');

// Optimized connection function
async function connectToDB(db) {
    return await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'pass@123',
        database: db
    });
}

async function getAllUser() {
    let connection;
    try {
        connection = await connectToDB('ExpenseTracker');

        // Use destructuring to get the rows (the first element of the returned array)
        const [rows] = await connection.query('SELECT * FROM users');

        rows.forEach(user => {
            console.log(`Name: ${user.name}, Income: ${user.monthlyIncome}`);
        });

        return rows;
    } catch (err) {
        console.error("Error fetching users:", err);
    } finally {
        if (connection) await connection.end();
    }
}

async function getUserByEmail(email) {
    let connection;
    try {
        connection = await connectToDB("ExpenseTracker");

        // Use '?' as a placeholder to prevent SQL Injection
        const [rows] = await connection.execute('SELECT * FROM users WHERE email = ?', [email]);

        console.log(rows);
        return rows[0]; // Return the specific user object
    } catch (err) {
        console.error("Error fetching user by email:", err);
    } finally {
        if (connection) await connection.end();
    }
}
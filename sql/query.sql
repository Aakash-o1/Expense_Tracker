create database ExpenseTracker;

use ExpenseTracker;

create table users(
	name varchar(50),
    email varchar(50) primary key,
    password varchar(64),
    phone varchar(15),
    monthlyIncome int,
    monthlyBudgetGoal int,
	createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

const mysql2 = require('mysql2')
const express = require('express')
const app = express()
const port = 3000
app.use(express.json())

const db = mysql2.createConnection({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: '',
    database: 'RetailStoreDB'
})

db.connect((err) => {
    if (err) {
        console.log('Error connecting to DB:', err);
    }
    else {
        console.log('Connected to DB successfully!');
    }
})

// Q2
// db.query(`ALTER TABLE Products ADD Category VARCHAR(50)`,(err,result)=>{
// if(err){
//     console.log('Error : ',err);
// }
// else{
//     console.log('Done');
// }
// })

// Q3
// db.query(`ALTER TABLE Products DROP Category`,(err,result)=>{
// if(err){
//     console.log('Error : ',err);
// }
// else{
//     console.log('Done');
// }
// })

// Q4
// db.query(`ALTER TABLE Suppliers MODIFY COLUMN ContactNumber VARCHAR(15)`,(err,result)=>{
// if(err){
//     console.log('Error : ',err);
// }
// else{
//     console.log('Done');
// }
// })

//Q5
// db.query(`ALTER TABLE products MODIFY COLUMN ProductName TEXT NOT NULL`,(err,result)=>{
// if(err){
//     console.log('Error : ',err);
// }
// else{
//     console.log('Done');
// }
// })

// Q6

// a

// db.query(`INSERT INTO Suppliers(SupplierName,ContactNumber) VALUES ('FreshFoods','01001234567')`,(err,result)=>{
// if(err){
//     console.log('Error : ',err);
// }
// else{
//     console.log('Done');
// }
// })

// b

// db.query(`INSERT INTO products(ProductName,Price,StockQuantity)VALUES 
//     ('Milk',15.00,50),
//     ('Bread',10.00,30),
//     ('Eggs',20.00,40)
//      `,(err,result)=>{
// if(err){
//     console.log('Error : ',err);
// }
// else{
//     console.log('Done');
// }
// })

// c

// db.query(`INSERT INTO Sales(productID,QuantitySold,SaleDate) VALUES (1,2,'2025-05-20')`,(err,result)=>{
// if(err){
//     console.log('Error : ',err);
// }
// else{
//     console.log('Done');
// }
// })

// Q7

// db.query(`UPDATE products SET Price = 25.00 WHERE ProductName = 'Bread'`,(err,result)=>{
// if(err){
//     console.log('Error : ',err);
// }
// else{
//     console.log('Done');
// }
// })

// Q8

// db.query(`DELETE FROM products WHERE ProductName = 'Eggs'`,(err,result)=>{
// if(err){
//     console.log('Error : ',err);
// }
// else{
//     console.log('Done');
// }
// })

// Q9

// db.query(`SELECT products.ProductName, SUM(Sales.QuantitySold) AS Total FROM sales 
//     JOIN products ON sales.ProductID = products.ProductID
//     GROUP BY Sales.ProductID
//     `,(err,result)=>{
// if(err){
//     console.log('Error : ',err);
// }
// else{
//     console.log(result);
// }
// })

// Q10

// db.query(`SELECT ProductName,StockQuantity FROM products 
//     ORDER BY StockQuantity DESC LIMIT 1
//     `,(err,result)=>{
// if(err){
//     console.log('Error : ',err);
// }
// else{
//     console.log(result);
// }
// })

// Q11

// db.query(`SELECT SupplierName  FROM suppliers 
//        WHERE SupplierName LIKE 'F%'`, (err, result) => {
//     if (err) {
//         console.log('Error : ', err);
//     }
//     else {
//         console.log(result);
//     }
// })

// Q12

// db.query(`SELECT Products.ProductID FROM products 
//     LEFT JOIN Sales ON products.ProductID = Sales.ProductID
//     WHERE Sales.ProductID IS NULL
//     `, (err, result) => {
//     if (err) {
//         console.log('Error : ', err);
//     }
//     else {
//         console.log(result);
//     }
// })

// Q13

// db.query(`SELECT Sales.ProductID ,products.ProductName, Sales.SaleDate FROM Sales 
//     JOIN products ON Sales.ProductID = products.ProductID`, (err, result) => {
//     if (err) {
//         console.log('Error : ', err);
//     }
//     else {
//         console.log(result);
//     }
// })

// 14

// db.query(`
//   CREATE USER 'store_manager'@'localhost'
//   IDENTIFIED BY '1234'
// `, (err) => {
//   if (err) console.log(err);
//   else {
//     db.query(`
//       GRANT SELECT, INSERT, UPDATE
//       ON RetailStoreDB.*
//       TO 'store_manager'@'localhost'
//     `, (err) => {
//       if (err) console.log(err);
//       else console.log('Done');
//     });
//   }
// });

// 15

// db.query(`
//   REVOKE UPDATE
//   ON RetailStoreDB.*
//   FROM 'store_manager'@'localhost'
// `, (err) => {
//   if (err) console.log(err);
//   else console.log('Done');
// });


// 16

// db.query(`
//   GRANT DELETE
//   ON RetailStoreDB.Sales
//   TO 'store_manager'@'localhost'
// `, (err) => {
//   if (err) console.log(err);
//   else console.log('DELETE granted on Sales table');
// });

app.listen(port, () => {
    console.log(`Server is running on port : ${port}`);
})
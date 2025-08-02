import mysql from "mysql2/promise"

//connect to my sql server

const db=await mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Yoql89ll2###",
    database:"mysql_db"


})

console.log("my sql is connected sucessfully")

//we need to create a db-> phir isko upar database ke naam ki jagajh par rakh do
// await db.execute(`create database mysql_db`);
// console.log(await db.execute("show databases"));

//then we to create a table

await db.execute(`
    create table(
    )
    `)


// is to perform a crud operations
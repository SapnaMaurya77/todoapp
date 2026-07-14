const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "77Sapna@88",
    database: "todotask"
});

db.connect((err)=>{
    if(err){
        console.log(err);
    }else{
        console.log("Database Connected");
    }
});

module.exports=db;
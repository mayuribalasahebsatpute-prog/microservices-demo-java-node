const mysql=require("mysql2");

const connection = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"root",
    database:"microservice_db"
});

connection.connect(err =>
{
    if(err) console.error(err);
    else console.log("mysql connected");

});
module.exports  =  connection;



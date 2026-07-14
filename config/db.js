const mysql = require('mysql2');
const db = mysql.createConnection({
    host: 'localhost',
    user:'root',
    password: '',
    database:'biblioteca',
})
db.connect((err)=>{
    if(err){
        console.error('error al conectar con la base de datos',err.message)
        return;
    }else{
        console.log('conectado a la base de datos')
    }
})
module.exports = db;
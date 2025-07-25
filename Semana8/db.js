// db.js
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',      // o IP del servidor MySQL
  user: 'root',     // por ejemplo: 'root'
  password: 'admin123',
  database: 'NodeDb'
});

connection.connect(err => {
  if (err) {
    console.error('Error al conectar a MySQL:', err);
    return;
  }
  console.log('Conexión a MySQL establecida');
});

module.exports = connection;

//Haciendo Referencia a la Dependencia -> mysql2
const mysql = require('mysql2');

//Configurar la conexión
const connection = mysql.createConnection({
  host: 'localhost',      // o IP del servidor MySQL
  user: 'root',     // por ejemplo: 'root'
  password: 'admin123',
  database: 'NodeDb'
});

//Iniciar la conexión
connection.connect(err => {
  if (err) {
    console.error('Error al conectar a MySQL:', err);
    return;
  }
  console.log('Conexión a MySQL establecida');
});

//Exporar la conexión
module.exports = connection;
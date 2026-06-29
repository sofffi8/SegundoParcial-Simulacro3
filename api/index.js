import dotenv from 'dotenv';
dotenv.config();

import app from './src/app.js';
import db from './src/config/db.js';

const PORT = process.env.PORT || 3000;

db.sync({ force: false })
  .then(() => {
    console.log('Modelos de veterinaria sincronizados con éxito.');
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((error) => console.error('Error al conectar con la base de datos:', error));
const express = require('express');
const app = express();
const path = require('path');

// Puerto
const PORT = 3000;

//  Servir archivos de la carpeta "public"
app.use(express.static(path.join(__dirname, 'public')));

// Ruta principal (opcional pero recomendable)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

// 1. Configurar Express para servir los archivos estáticos (HTML, CSS, imágenes) desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// 2. Conectarse a la base de datos SQLite (crea el archivo 'tienda.db' automáticamente si no existe)
const dbPath = path.resolve(__dirname, 'tienda.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
    console.error('Error al conectar con la base de datos:', err.message);
  } else {
    console.log('Conectado exitosamente a la base de datos SQLite.');
  }
});

// 3. Crear la tabla de productos e insertar varios tipos de prendas organizadas por categorías
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    precio REAL NOT NULL,
    imagen TEXT NOT NULL,
    categoria TEXT NOT NULL
  )`, (err) => {
    if (!err) {
      // Verificar si la tabla está vacía para insertar los productos iniciales
      db.get("SELECT COUNT(*) as count FROM productos", (err, row) => {
        if (row && row.count === 0) {
          const stmt = db.prepare("INSERT INTO productos (nombre, precio, imagen, categoria) VALUES (?, ?, ?, ?)");
          
          // --- POLERAS (poleras) ---
          stmt.run("Naruto Oversize Hoodie", 65.00, "imgs/poleras/polera1.jpg", "polera");
          stmt.run("Itachi Cloud Sweatshirt", 90.00, "imgs/poleras/polera2.jpg", "polera");
          stmt.run("Naruto Cloud Sweatshirt", 70.00, "imgs/poleras/polera3.jpg", "polera");
          stmt.run("Oversize  Sweatshirt", 70.00, "imgs/poleras/polera4.jpg", "polera");
          stmt.run("Sudadera Cloud Sweatshirt", 75.00, "imgs/poleras/polera5.jpg", "polera");
          stmt.run("Oversize Cloud Sweatshirt", 80.00, "imgs/poleras/polera6.jpg", "polera");
          stmt.run("Sudadera Cloud Sweatshirt", 95.00, "imgs/poleras/polera7.jpg", "polera");
          stmt.run("Sudadera Cloud Sweatshirt", 70.00, "imgs/poleras/polera8.jpg", "polera");
          // --- POLOS / CAMISETAS (camisas) ---
          stmt.run("Naruto Artwork Tee", 44.00, "imgs/camisas/camisa1.jpg", "camisa");
          stmt.run("Akatsuki Graphic Tee", 55.00, "imgs/camisas/camisa2.jpg", "camisa");
          stmt.run("Akatsuki Graphic Tee", 65.00, "imgs/camisas/camisa3.jpg", "camisa");
          stmt.run("Akatsuki Graphic Tee", 45.00, "imgs/camisas/camisa4.jpg", "camisa");
          stmt.run("Akatsuki Graphic Tee", 40.00, "imgs/camisas/camisa5.jpg", "camisa");
          stmt.run("Akatsuki Graphic Tee", 45.00, "imgs/camisas/camisa6.jpg", "camisa");
          stmt.run("Akatsuki Graphic Tee", 55.00, "imgs/camisas/camisa7.jpg", "camisa");
          stmt.run("Akatsuki Graphic Tee", 45.00, "imgs/camisas/camisa8.jpg", "camisa");

                          // --- PRENDAS DE MUJER ---
          // --- TOPS (MUJER) ---
          stmt.run("Sudadera Corta Rose", 50.00, "imgs/tops/top1.jpg", "top");
          stmt.run("Top Corta Rose", 50.00, "imgs/tops/top2.jpg", "top");
          stmt.run("Sudadera Corta Rose", 50.00, "imgs/tops/top3.jpg", "top");
          stmt.run("Sudadera Corta Rose", 60.00, "imgs/tops/top4.jpg", "top");
          stmt.run("Sudadera Corta Rose", 50.00, "imgs/tops/top5.jpg", "top");
          stmt.run("Sudadera Corta Rose", 50.00, "imgs/tops/top6.jpg", "top");
          stmt.run("Top Corta Rose", 50.00, "imgs/tops/top7.jpg", "top");
          stmt.run("Sudadera Corta Rose", 50.00, "imgs/tops/top8.jpg", "top");


          // LEGGINS (MUJER)
          stmt.run("Sudadera Corta Rose", 50.00, "imgs/joggers/jogger1.jpg", "jogger");
          stmt.run("Jogger Esencial Mujer", 48.00, "imgs/joggers/jogger2.jpg", "jogger");
          stmt.run("Sudadera Corta Rose", 50.00, "imgs/joggers/jogger3.jpg", "jogger");
          stmt.run("Jogger Esencial Mujer", 48.00, "imgs/joggers/jogger4.jpg", "jogger");
          stmt.run("Sudadera Corta Rose", 50.00, "imgs/joggers/jogger5.jpg", "jogger");
          stmt.run("Jogger Esencial Mujer", 48.00, "imgs/joggers/jogger6.jpg", "jogger");
          stmt.run("Sudadera Corta Rose", 50.00, "imgs/joggers/jogger7.jpg", "jogger");
          stmt.run("Jogger Esencial Mujer", 48.00, "imgs/joggers/jogger8.jpg", "jogger");

          
          stmt.finalize();
          console.log("Tipos de prendas iniciales insertados en la base de datos.");
        }
      });
    }
  });
});

// 4. Ruta API para que tu página web solicite los productos en formato JSON
app.get('/api/productos', (req, res) => {
  db.all("SELECT * FROM productos", [], (err, filas) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(filas);
  });
});

// 5. Iniciar el servidor local en el puerto 3000
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
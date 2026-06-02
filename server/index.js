var express = require('express');
var path = require('path');
var fs = require('fs');
var auth = require('./middleware/auth');
var menuRoutes = require('./routes/menu');
var galleryRoutes = require('./routes/gallery');
var teamRoutes = require('./routes/team');
var configRoutes = require('./routes/config');
var authRoutes = require('./routes/auth');

var app = express();
var PORT = process.env.PORT || 3000;
var DATA_DIR = path.join(__dirname, '..', 'data');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

auth.initAuth();

app.use(express.json({ limit: '50mb' }));
app.use(express.static(path.join(__dirname, '..')));

app.use('/api/menu', menuRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/team', teamRoutes);
app.use('/api/config', configRoutes);
app.use('/api/auth', authRoutes);

app.use('/data', function (req, res) {
  res.status(403).json({ error: 'Acceso denegado' });
});

app.use(function (req, res) {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.listen(PORT, function () {
  console.log('Servidor iniciado en puerto', PORT);
});

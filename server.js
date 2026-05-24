const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.static(__dirname));

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

// ---------- Default data (matches INITIAL_* in script.js) ----------

const DEFAULT_MENU = [
  { id: 1, name: 'Provoleta a la Parrilla', category: 'Entradas', description: 'Queso provolone fundido a la parrilla con orégano, tomates cherrys asados y un toque de chimichurri. Servido con pan casero tostado.', ingredients: ['Provolone', 'Tomates cherry', 'Orégano', 'Chimichurri', 'Pan casero'], price: 4800, image: 'images/provoleta.svg' },
  { id: 2, name: 'Empanadas de Carne', category: 'Entradas', description: 'Empanadas artesanales de carne cortada a cuchillo, huevo, aceitunas y pasas. Cocinadas en horno de barro.', ingredients: ['Carne', 'Huevo', 'Aceitunas', 'Pasas', 'Masa casera'], price: 3600, image: 'images/empanadas.svg' },
  { id: 3, name: 'Matambre a la Pizza', category: 'Entradas', description: 'Matambre tierno cubierto con salsa de tomate, mozzarella, jamón, morrones y aceitunas. Gratinado al horno.', ingredients: ['Matambre', 'Mozzarella', 'Jamón', 'Morrones', 'Aceitunas'], price: 6200, image: 'images/matambre.svg' },
  { id: 4, name: 'Choripán Completo', category: 'Entradas', description: 'Chorizo parrillero artesanal en pan francés con chimichurri, salsa criolla y pebre.', ingredients: ['Chorizo artesanal', 'Pan francés', 'Chimichurri', 'Salsa criolla', 'Pebre'], price: 3200, image: 'images/choripan.svg' },
  { id: 5, name: 'Bife de Chorizo', category: 'Carnes a la Parrilla', description: 'Corte premium de bife de chorizo angus sellado a la parrilla, término a elección. Acompañado de guarnición.', ingredients: ['Bife de chorizo angus', 'Sal parrillera', 'Guarnición a elección'], price: 9800, image: 'images/bifechorizo.svg' },
  { id: 6, name: 'Ojo de Bife', category: 'Carnes a la Parrilla', description: 'Jugoso ojo de bife con marmoleo perfecto, cocido lentamente sobre brasas. Servido con puré de papas ahumado.', ingredients: ['Ojo de bife', 'Puré de papas ahumado', 'Sal ahumada', 'Romero'], price: 11200, image: 'images/ojobife.svg' },
  { id: 7, name: 'Asado de Tira', category: 'Carnes a la Parrilla', description: 'Tira de asado vacío cocida a fuego lento por horas. Carne suave que se desprende del hueso.', ingredients: ['Tira de asado', 'Sal gruesa', 'Limón', 'Perejil'], price: 8600, image: 'images/asado.svg' },
  { id: 8, name: 'Parrillada para 2', category: 'Carnes a la Parrilla', description: 'Selección completa de carnes para compartir: chorizo, morcilla, vacío, pechito de cerdo y pollo. Incluye guarniciones.', ingredients: ['Chorizo', 'Morcilla', 'Vacío', 'Pechito cerdo', 'Pollo', 'Guarniciones'], price: 15800, image: 'images/parrillada.svg' },
  { id: 9, name: 'Entraña a la Piedra', category: 'Carnes a la Parrilla', description: 'Entraña tierna servida sobre piedra caliente, para que termines la cocción a tu gusto. Acompañada de chimichurri.', ingredients: ['Entraña', 'Piedra volcánica', 'Chimichurri', 'Papas fritas'], price: 10400, image: 'images/entrana.svg' },
  { id: 10, name: 'Salmón a la Plancha', category: 'Pescados y Mariscos', description: 'Salmón fresco sellado a la plancha con costra de hierbas, salsa de maracuyá y ensalada de rúcula.', ingredients: ['Salmón fresco', 'Hierbas finas', 'Maracuyá', 'Rúcula', 'Tomates confitados'], price: 9200, image: 'images/salmon.svg' },
  { id: 11, name: 'Pulpo a la Gallega', category: 'Pescados y Mariscos', description: 'Pulpo cocido en agua de verduras, cortado en rodajas, con pimentón dulce, aceite de oliva y papas cachelada.', ingredients: ['Pulpo', 'Papas', 'Pimentón dulce', 'Aceite de oliva', 'Sal gruesa'], price: 10800, image: 'images/pulpo.svg' },
  { id: 12, name: 'Risotto de Hongos', category: 'Pastas y Risottos', description: 'Risotto cremoso con mix de hongos silvestres, parmesano reggiano y trufa negra rallada.', ingredients: ['Arroz arbóreo', 'Hongos silvestres', 'Parmesano', 'Trufa negra', 'Vino blanco'], price: 7800, image: 'images/risotto.svg' },
  { id: 13, name: 'Ravioles de Ricotta y Espinaca', category: 'Pastas y Risottos', description: 'Ravioles caseros rellenos de ricotta, espinaca y nuez moscada. Bañados en salsa de manteca y salvia.', ingredients: ['Ricotta', 'Espinaca', 'Nuez moscada', 'Manteca', 'Salvia'], price: 6800, image: 'images/ravioles.svg' },
  { id: 14, name: 'Fetuccini al Pesto', category: 'Pastas y Risottos', description: 'Fetuccini artesanal con pesto genovés de albahaca, piñones, ajo y parmesano. Corona con tomates secos.', ingredients: ['Fetuccini', 'Albahaca', 'Piñones', 'Parmesano', 'Tomates secos'], price: 6400, image: 'images/fetuccini.svg' },
  { id: 15, name: 'Ensalada César', category: 'Ensaladas y Vegetales', description: 'Lechuga romana, crutones caseros, pollo grillado, parmesano en lascas y aderezo césar artesanal.', ingredients: ['Lechuga romana', 'Pollo grillado', 'Crutones', 'Parmesano', 'Aderezo césar'], price: 5200, image: 'images/cesar.svg' },
  { id: 16, name: 'Ensalada Veggie', category: 'Ensaladas y Vegetales', description: 'Mix de hojas verdes, palta, tomates confitados, nueces caramelizadas, queso de cabra y vinagreta balsámica.', ingredients: ['Rúcula', 'Palta', 'Nueces', 'Queso de cabra', 'Vinagreta balsámica'], price: 5600, image: 'images/veggie.svg' },
  { id: 17, name: 'Flan Casero', category: 'Postres', description: 'Flan tradicional de vainilla con dulce de leche y crema. Receta de la abuela.', ingredients: ['Huevos', 'Vainilla', 'Dulce de leche', 'Crema', 'Caramelo'], price: 3200, image: 'images/flan.svg' },
  { id: 18, name: 'Volcán de Chocolate', category: 'Postres', description: 'Bomba de chocolate semi-amargo con centro fundente, servida con helado de vainilla y frutos rojos.', ingredients: ['Chocolate semi-amargo', 'Manteca', 'Helado de vainilla', 'Frutos rojos'], price: 4800, image: 'images/volcan.svg' },
  { id: 19, name: 'Panqueques con Dulce de Leche', category: 'Postres', description: 'Panqueques finos rellenos de dulce de leche, flambeados con ron y espolvoreados con azúcar impalpable.', ingredients: ['Panqueques', 'Dulce de leche', 'Ron', 'Azúcar impalpable', 'Canela'], price: 3600, image: 'images/panqueques.svg' },
  { id: 20, name: 'Vino Malbec', category: 'Bebidas', description: 'Copa de Malbec argentino de la casa. Cuerpo medio, taninos suaves y notas de frutos rojos.', ingredients: ['Malbec'], price: 2800, image: 'images/malbec.svg' },
  { id: 21, name: 'Cerveza Artesanal Tirada', category: 'Bebidas', description: 'Cerveza rubia artesanal tirada, estilo IPA con amargor equilibrado y aromas cítricos.', ingredients: ['Cerveza IPA artesanal'], price: 2200, image: 'images/cerveza.svg' },
  { id: 22, name: 'Limonada Natural', category: 'Bebidas', description: 'Limonada fresca con menta, jengibre y un toque de miel. Sin gas.', ingredients: ['Limón', 'Menta', 'Jengibre', 'Miel', 'Agua'], price: 1800, image: 'images/limonada.svg' },
  { id: 23, name: 'Agua Saborizada', category: 'Bebidas', description: 'Agua mineral con pepino, limón y hierbabuena. Refrescante y natural.', ingredients: ['Agua mineral', 'Pepino', 'Limón', 'Hierbabuena'], price: 1500, image: 'images/agua.svg' },
  { id: 24, name: 'Tiradito de Pescado', category: 'Pescados y Mariscos', description: 'Pescado blanco fresco marinado en leche de tigre, con camote, maíz cancha y ají limo.', ingredients: ['Pescado blanco', 'Leche de tigre', 'Camote', 'Maíz cancha', 'Ají limo'], price: 7800, image: 'images/tiradito.svg' },
  { id: 25, name: 'Cordero Patagónico', category: 'Carnes a la Parrilla', description: 'Cordero patagónico cocido a fuego lento por 8 horas, servido desmenuzado con puré de batata y reducción de vino tinto.', ingredients: ['Cordero patagónico', 'Puré de batata', 'Vino tinto', 'Romero', 'Ajo'], price: 12600, image: 'images/cordero.svg' }
];

const DEFAULT_GALLERY = [
  { id: 1, title: 'Nuestro Salón', image: '' },
  { id: 2, title: 'Parrilla', image: '' },
  { id: 3, title: 'Platos Especiales', image: '' },
  { id: 4, title: 'Nuestro Equipo', image: '' },
  { id: 5, title: 'Eventos', image: '' },
  { id: 6, title: 'Postres', image: '' }
];

const DEFAULT_TEAM = [
  { id: 1, name: 'Carlos Rodríguez', role: 'Chef Ejecutivo &amp; Fundador', description: 'Más de 30 años de experiencia en parrillas argentinas. Su pasión por el fuego es el alma del restaurante.', image: '' },
  { id: 2, name: 'María Rodríguez', role: 'Gerente General', description: 'Hija de Carlos, dirige la operación diaria con mano firme y calidez familiar.', image: '' },
  { id: 3, name: 'Pedro Martínez', role: 'Chef de Partida', description: 'Especialista en pastas caseras y salsas. Sus ravioles son leyenda en el barrio.', image: '' },
  { id: 4, name: 'Laura Gómez', role: 'Sommelier', description: 'Selecciona personalmente cada etiqueta de nuestra bodega. Maridajes perfectos.', image: '' }
];

const DEFAULT_CONFIG = {
  phone: '1234567890',
  telegramUser: 'piedraycarbon',
  phoneDisplay: '+1 (234) 567-890',
  address: 'Av. Principal 1234, Ciudad',
  mapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.0168878894476!2d-58.38375908477044!3d-34.603738880459535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4aa9f0a6da5edb%3A0x11bead4e234e558b!2sObelisco!5e0!3m2!1ses!2sar!4v1'
};

// ---------- Auth init ----------

let AUTH = {};

function initAuth() {
  var authFile = path.join(DATA_DIR, 'auth.json');
  try {
    if (fs.existsSync(authFile)) {
      AUTH = JSON.parse(fs.readFileSync(authFile, 'utf8'));
      if (AUTH.passwordHash && AUTH.jwtSecret) return;
    }
  } catch (e) {}
  var salt = bcrypt.genSaltSync(10);
  AUTH = {
    passwordHash: bcrypt.hashSync('admin123', salt),
    jwtSecret: crypto.randomBytes(64).toString('hex')
  };
  fs.writeFileSync(authFile, JSON.stringify(AUTH, null, 2));
}
initAuth();

// ---------- Helpers ----------

function readJSON(filename, fallback) {
  var fp = path.join(DATA_DIR, filename);
  try {
    if (fs.existsSync(fp)) return JSON.parse(fs.readFileSync(fp, 'utf8'));
  } catch (e) { console.error('Error reading', filename, e); }
  return fallback;
}

function writeJSON(filename, data) {
  fs.writeFileSync(path.join(DATA_DIR, filename), JSON.stringify(data, null, 2), 'utf8');
}

function authMiddleware(req, res, next) {
  var header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return res.status(401).json({ error: 'Token requerido' });
  try {
    var decoded = jwt.verify(header.slice(7), AUTH.jwtSecret);
    req.user = decoded;
    next();
  } catch (e) {
    return res.status(401).json({ error: 'Token inválido o expirado' });
  }
}

// ---------- API Routes ----------

app.get('/api/menu', function (req, res) {
  res.json(readJSON('menu.json', DEFAULT_MENU));
});

app.get('/api/gallery', function (req, res) {
  res.json(readJSON('gallery.json', DEFAULT_GALLERY));
});

app.get('/api/team', function (req, res) {
  res.json(readJSON('team.json', DEFAULT_TEAM));
});

app.get('/api/config', function (req, res) {
  res.json(readJSON('config.json', DEFAULT_CONFIG));
});

app.put('/api/menu', authMiddleware, function (req, res) {
  writeJSON('menu.json', req.body);
  res.json({ ok: true });
});

app.put('/api/gallery', authMiddleware, function (req, res) {
  writeJSON('gallery.json', req.body);
  res.json({ ok: true });
});

app.put('/api/team', authMiddleware, function (req, res) {
  writeJSON('team.json', req.body);
  res.json({ ok: true });
});

app.put('/api/config', authMiddleware, function (req, res) {
  writeJSON('config.json', req.body);
  res.json({ ok: true });
});

app.post('/api/auth/login', function (req, res) {
  var password = req.body && req.body.password;
  if (!password) return res.status(400).json({ error: 'Contraseña requerida' });
  if (!bcrypt.compareSync(password, AUTH.passwordHash)) return res.status(401).json({ error: 'Contraseña incorrecta' });
  var token = jwt.sign({ role: 'admin' }, AUTH.jwtSecret, { expiresIn: '7d' });
  res.json({ token: token });
});

app.post('/api/auth/change-password', authMiddleware, function (req, res) {
  var current = req.body && req.body.currentPassword;
  var newPass = req.body && req.body.newPassword;
  if (!current || !newPass) return res.status(400).json({ error: 'Contraseñas requeridas' });
  if (!bcrypt.compareSync(current, AUTH.passwordHash)) return res.status(401).json({ error: 'Contraseña actual incorrecta' });
  if (newPass.length < 6) return res.status(400).json({ error: 'Mínimo 6 caracteres' });
  AUTH.passwordHash = bcrypt.hashSync(newPass, bcrypt.genSaltSync(10));
  writeJSON('auth.json', AUTH);
  res.json({ ok: true });
});

// ---------- Start ----------

app.listen(PORT, function () {
  console.log('Piedra y Carbón server running on http://localhost:' + PORT);
});

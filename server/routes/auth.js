var express = require('express');
var router = express.Router();
var bcrypt = require('bcryptjs');
var jwt = require('jsonwebtoken');
var auth = require('../middleware/auth');

router.post('/login', function (req, res) {
  var password = req.body.password;
  if (!password) return res.status(400).json({ error: 'Contraseña requerida' });
  if (!bcrypt.compareSync(password, auth.getHash())) return res.status(401).json({ error: 'Contraseña incorrecta' });
  var token = jwt.sign({ role: 'admin' }, auth.getSecret(), { expiresIn: '7d' });
  res.json({ token: token });
});

router.post('/change-password', auth.authMiddleware, function (req, res) {
  var current = req.body.current;
  var newPass = req.body.new;
  if (!current || !newPass) return res.status(400).json({ error: 'Se requieren contraseña actual y nueva' });
  if (newPass.length < 6) return res.status(400).json({ error: 'La nueva contraseña debe tener al menos 6 caracteres' });
  if (!bcrypt.compareSync(current, auth.getHash())) return res.status(401).json({ error: 'Contraseña actual incorrecta' });
  var salt = bcrypt.genSaltSync(10);
  auth.setHash(bcrypt.hashSync(newPass, salt));
  res.json({ ok: true });
});

module.exports = router;

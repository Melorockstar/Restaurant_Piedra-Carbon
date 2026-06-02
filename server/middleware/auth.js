var jwt = require('jsonwebtoken');
var bcrypt = require('bcryptjs');
var fs = require('fs');
var path = require('path');
var crypto = require('crypto');

var DATA_DIR = path.join(__dirname, '..', '..', 'data');
var AUTH = {};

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

function getSecret() { return AUTH.jwtSecret; }
function getHash() { return AUTH.passwordHash; }

function setHash(hash) {
  AUTH.passwordHash = hash;
  fs.writeFileSync(path.join(DATA_DIR, 'auth.json'), JSON.stringify(AUTH, null, 2));
}

function authMiddleware(req, res, next) {
  var header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return res.status(401).json({ error: 'Token requerido' });
  try {
    var decoded = jwt.verify(header.slice(7), getSecret());
    req.user = decoded;
    next();
  } catch (e) {
    return res.status(401).json({ error: 'Token inválido o expirado' });
  }
}

module.exports = { initAuth: initAuth, getSecret: getSecret, getHash: getHash, setHash: setHash, authMiddleware: authMiddleware };

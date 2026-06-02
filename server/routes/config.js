var express = require('express');
var router = express.Router();
var readJSON = require('./helpers').readJSON;
var writeJSON = require('./helpers').writeJSON;
var authMiddleware = require('../middleware/auth').authMiddleware;
var DEFAULT_CONFIG = require('../seed/default-data').DEFAULT_CONFIG;

router.get('/', function (req, res) {
  res.json(readJSON('config.json', DEFAULT_CONFIG));
});

router.put('/', authMiddleware, function (req, res) {
  writeJSON('config.json', req.body);
  res.json({ ok: true });
});

module.exports = router;

var express = require('express');
var router = express.Router();
var readJSON = require('./helpers').readJSON;
var writeJSON = require('./helpers').writeJSON;
var authMiddleware = require('../middleware/auth').authMiddleware;
var DEFAULT_TEAM = require('../seed/default-data').DEFAULT_TEAM;

router.get('/', function (req, res) {
  res.json(readJSON('team.json', DEFAULT_TEAM));
});

router.put('/', authMiddleware, function (req, res) {
  writeJSON('team.json', req.body);
  res.json({ ok: true });
});

module.exports = router;

var express = require('express');
var router = express.Router();
var fs = require('fs');
var path = require('path');
var readJSON = require('./helpers').readJSON;
var writeJSON = require('./helpers').writeJSON;
var authMiddleware = require('../middleware/auth').authMiddleware;
var DEFAULT_MENU = require('../seed/default-data').DEFAULT_MENU;

router.get('/', function (req, res) {
  res.json(readJSON('menu.json', DEFAULT_MENU));
});

router.put('/', authMiddleware, function (req, res) {
  writeJSON('menu.json', req.body);
  res.json({ ok: true });
});

module.exports = router;

var express = require('express');
var router = express.Router();
var readJSON = require('./helpers').readJSON;
var writeJSON = require('./helpers').writeJSON;
var authMiddleware = require('../middleware/auth').authMiddleware;
var DEFAULT_GALLERY = require('../seed/default-data').DEFAULT_GALLERY;

router.get('/', function (req, res) {
  res.json(readJSON('gallery.json', DEFAULT_GALLERY));
});

router.put('/', authMiddleware, function (req, res) {
  writeJSON('gallery.json', req.body);
  res.json({ ok: true });
});

module.exports = router;

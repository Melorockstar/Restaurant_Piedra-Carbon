var fs = require('fs');
var path = require('path');
var DATA_DIR = path.join(__dirname, '..', '..', 'data');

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

module.exports = { readJSON: readJSON, writeJSON: writeJSON };

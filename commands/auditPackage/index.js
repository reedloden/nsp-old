var path = require('path');
var celeri = require('celeri');
var nspPackage = require('nsp-audit-package');

var prettyOutput = require('./../../lib/prettyOutput');

// Command Description

celeri.option({
    command: 'audit-package',
    description: 'audits your package.json against NSP db'
}, action);

celeri.option({
    command: 'package',
    description: 'alias to audit-package'
}, action);


// Action

function action(data) {
    var packagePath = path.resolve(process.cwd(), 'package.json');

    nspPackage(packagePath, function (err, results) {
      if (err) {
          console.error(err);
      }
      prettyOutput(results);
    });
}

// Helpers

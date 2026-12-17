'use strict';

async function activate() {
  return { ok: true };
}

async function deactivate() {
  return { ok: true };
}

function getManifest() {
  return require('./package.json');
}

module.exports = { activate, deactivate, getManifest };

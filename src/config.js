const fs = require('fs');
const path = require('path');
const os = require('os');

const CONFIG_FILE = '.kaomoji-gitrc.json';

function configPath() {
  return path.join(os.homedir(), CONFIG_FILE);
}

function loadUserConfig() {
  const file = configPath();
  if (!fs.existsSync(file)) return {};
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return {};
  }
}

function saveUserConfig(config) {
  fs.writeFileSync(configPath(), JSON.stringify(config, null, 2) + '\n', 'utf8');
}

function isEnabled() {
  const config = loadUserConfig();
  return config.enabled !== false; // enabled by default
}

function setEnabled(value) {
  const config = loadUserConfig();
  config.enabled = !!value;
  saveUserConfig(config);
}

function getUserOption(key) {
  return loadUserConfig()[key];
}

function setUserOption(key, value) {
  const config = loadUserConfig();
  config[key] = value;
  saveUserConfig(config);
}

function loadKaomojis(customPath) {
  const filePath = customPath || path.join(__dirname, '..', 'kaomoji.json');
  return require(filePath);
}

module.exports = {
  loadKaomojis,
  loadUserConfig,
  saveUserConfig,
  isEnabled,
  setEnabled,
  getUserOption,
  setUserOption,
  configPath,
};
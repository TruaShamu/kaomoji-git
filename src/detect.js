const CONVENTIONAL_PATTERN = /^(\w+)[\s(:.!]/;

/**
 * Detects the conventional commit type from a message.
 * @param {string} message
 * @returns {string} The detected type or 'default'
 */
function detectType(message) {
  const match = message.match(CONVENTIONAL_PATTERN);
  return match ? match[1].toLowerCase() : 'default';
}

module.exports = { detectType };
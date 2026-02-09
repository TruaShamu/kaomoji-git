const { detectType } = require('./detect');
const { pickKaomoji, allKaomojis } = require('./picker');

/**
 * Checks whether the message already contains a kaomoji.
 * @param {string} message
 * @returns {boolean}
 */
function hasKaomoji(message) {
  return allKaomojis().some((k) => message.includes(k));
}

/**
 * Appends a kaomoji to a commit message based on its conventional commit type.
 * Idempotent — skips mutation if a kaomoji is already present.
 * @param {string} message - The original commit message
 * @param {object} [options]
 * @param {string} [options.position='suffix'] - 'prefix' or 'suffix'
 * @param {string} [options.type] - Force a specific commit type instead of auto-detecting
 * @returns {string} The mutated commit message
 */
function mutateCommitMessage(message, options = {}) {
  if (hasKaomoji(message)) return message;

  const { position = 'suffix', type } = options;
  const commitType = type || detectType(message);
  const kaomoji = pickKaomoji(commitType);

  if (position === 'prefix') {
    return `${kaomoji} ${message}`;
  }

  return `${message} ${kaomoji}`;
}

module.exports = { mutateCommitMessage, hasKaomoji };
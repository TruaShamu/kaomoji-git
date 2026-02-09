const { loadKaomojis } = require('./config');

/**
 * Picks a random kaomoji for the given commit type.
 * @param {string} type - The commit type (feat, fix, docs, etc.)
 * @returns {string} A kaomoji
 */
function pickKaomoji(type) {
  const kaomojis = loadKaomojis();
  const choices = kaomojis[type] || kaomojis['default'];
  return choices[Math.floor(Math.random() * choices.length)];
}

/**
 * Returns all kaomojis across every category.
 * @returns {string[]}
 */
function allKaomojis() {
  const kaomojis = loadKaomojis();
  return Object.values(kaomojis).flat();
}

module.exports = { pickKaomoji, allKaomojis };
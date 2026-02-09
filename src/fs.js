const fs = require('fs');

/**
 * Reads a commit message file (e.g., .git/COMMIT_EDITMSG).
 * @param {string} filePath
 * @returns {string}
 */
function readCommitMsg(filePath) {
  return fs.readFileSync(filePath, 'utf8').trimEnd();
}

/**
 * Writes a commit message back to the file.
 * @param {string} filePath
 * @param {string} message
 */
function writeCommitMsg(filePath, message) {
  fs.writeFileSync(filePath, message + '\n', 'utf8');
}

module.exports = { readCommitMsg, writeCommitMsg };
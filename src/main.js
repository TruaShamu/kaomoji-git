const { readCommitMsg, writeCommitMsg } = require('./fs');
const { mutateCommitMessage } = require('./commit');
const { isEnabled, getUserOption } = require('./config');

/**
 * Main entry point for the prepare-commit-msg hook.
 * Reads the commit message file, mutates it, and writes it back.
 * @param {string} commitMsgFile - Path to the commit message file
 * @param {object} [options]
 */
function run(commitMsgFile, options = {}) {
  if (!commitMsgFile) {
    console.error('Usage: kaomoji <commit-msg-file>');
    process.exit(1);
  }

  if (!isEnabled()) return;

  const position = options.position || getUserOption('position') || 'suffix';

  const original = readCommitMsg(commitMsgFile);

  // Skip merge commits, squash messages, and amends with comments only
  const firstLine = original.split('\n')[0];
  if (firstLine.startsWith('Merge ') || firstLine.startsWith('Revert ')) {
    return;
  }

  const mutated = mutateCommitMessage(firstLine, { ...options, position });
  const rest = original.slice(firstLine.length);
  writeCommitMsg(commitMsgFile, mutated + rest);
}

module.exports = { run };
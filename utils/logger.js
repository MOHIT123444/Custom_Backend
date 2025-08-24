// # small logger helper (optional)
// utils/logger.js
module.exports = {
  info: (...args) => console.log('[INFO]', ...args),
  warn: (...args) => console.warn('[WARN]', ...args),
  error: (...args) => console.error('[ERR]', ...args),
};


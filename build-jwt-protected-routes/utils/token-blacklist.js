const blacklist = new Set();

// Add token to blacklist
export function blacklistToken(token) {
  blacklist.add(token);
}

// Check whether token exists
export function isBlacklisted(token) {
  return blacklist.has(token);
}
const bcrypt = require('bcryptjs');

// Usage: node scripts/generate-hash.js 'your-admin-password'
const adminPassword = process.argv[2];

if (!adminPassword) {
  console.error("Usage: node scripts/generate-hash.js 'your-admin-password'");
  process.exit(1);
}

const hash = bcrypt.hashSync(adminPassword, 10);

console.log('\nAdd this to your .env file:');
console.log(`ADMIN_PASSWORD_HASH=${hash}\n`);

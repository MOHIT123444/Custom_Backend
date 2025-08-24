// quick-test-db.js
require('dotenv').config();
const mongoose = require('mongoose');

(async () => {
  try {
    const uri = process.env.MONGODB_URI;
    console.log('Testing URI (masked):', (uri || '').replace(/\/\/(.*?:).*@/, '//<user>:<password>@'));
    await mongoose.connect(uri, { dbName: 'hackathon_db' });
    console.log('✅ CONNECTED OK');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ CONNECT ERROR:', err.message);
    process.exit(1);
  }
})();

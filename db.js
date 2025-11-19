const { MongoClient } = require('mongodb');
require('dotenv').config();

async function connectDB() {
  const client = new MongoClient(process.env.MONGO_URI);
  await client.connect();
  return client.db('foodexpress');  // <-- IMPORTANT
}

module.exports = connectDB;

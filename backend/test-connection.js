const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/product-reviews';

console.log('Attempting to connect to MongoDB...');
console.log('Connection string:', MONGODB_URI.replace(/\/\/.*@/, '//***:***@')); // Hide credentials

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ Successfully connected to MongoDB!');
  console.log('Database:', mongoose.connection.name);
  console.log('Host:', mongoose.connection.host);
  process.exit(0);
})
.catch((error) => {
  console.error('❌ MongoDB connection error:');
  console.error(error.message);
  console.log('\nTroubleshooting tips:');
  console.log('1. Check if MongoDB is running');
  console.log('2. Verify connection string in .env file');
  console.log('3. For Atlas: Check network access and credentials');
  console.log('4. For local: Ensure MongoDB service is running');
  process.exit(1);
});

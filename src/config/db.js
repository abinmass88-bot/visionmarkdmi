const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/volunteer360';

/**
 * MongoDB Atlas Connection Configuration
 * Optimized for production with connection pooling, server selection timeouts,
 * retryWrites, and autoIndex management.
 */
const connectDB = async (customUri = null) => {
  const uri = customUri || MONGODB_URI;

  try {
    const options = {
      maxPoolSize: 50,              // Maintain up to 50 socket connections
      minPoolSize: 10,              // Keep minimum 10 sockets warm
      serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
      socketTimeoutMS: 45000,       // Close sockets after 45 seconds of inactivity
      family: 4,                    // Use IPv4, skip trying IPv6
      autoIndex: process.env.NODE_ENV !== 'production', // Disable autoIndex in production for performance
      retryWrites: true,
      w: 'majority',
    };

    const conn = await mongoose.connect(uri, options);

    console.log(`[MongoDB Atlas] Connected successfully to: ${conn.connection.host}/${conn.connection.name}`);
    
    mongoose.connection.on('error', (err) => {
      console.error(`[MongoDB Atlas Error] Connection failure: ${err.message}`);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('[MongoDB Atlas Warning] Database disconnected. Reconnecting...');
    });

    return conn;
  } catch (error) {
    console.error(`[MongoDB Atlas Error] Could not connect to database: ${error.message}`);
    throw error;
  }
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  console.log('[MongoDB Atlas] Connection gracefully closed.');
};

module.exports = {
  connectDB,
  disconnectDB,
};

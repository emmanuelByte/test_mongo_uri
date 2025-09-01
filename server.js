const express = require('express');
const { MongoClient } = require('mongodb');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Store connection status
let connectionStatus = {
  isConnected: false,
  message: '',
  databaseName: '',
  collections: []
};

// Root endpoint - API info
app.get('/', (req, res) => {
  res.json({
    message: '🍃 MongoDB Connection Tester API',
    version: '1.0.0',
    endpoints: {
      'POST /api/connect': 'Test MongoDB connection with provided URI',

      'GET /': 'This API information'
    },
    usage: {
      connect: {
        method: 'POST',
        url: '/api/connect',
        body: { mongoUri: 'your-mongodb-connection-string' }
      }
    },
    examples: {

      atlas: 'mongodb+srv://username:password@cluster.xxxxx.mongodb.net/myapp',

    }
  });
});

// Test MongoDB connection endpoint
app.post('/api/connect', async (req, res) => {
  const { mongoUri } = req.body;

  if (!mongoUri) {
    return res.status(400).json({
      success: false,
      message: 'MongoDB URI is required',
      example: 'mongodb+srv://username:password@cluster.xxxxx.mongodb.net/myapp'
    });
  }

  try {
    console.log('🔄 Attempting to connect to MongoDB...');
    
    // Create a new MongoDB client
    const client = new MongoClient(mongoUri);
    
    // Connect to MongoDB with timeout
    await client.connect();
    
    // Test the connection
    await client.db('admin').command({ ping: 1 });
    
    // Get database name from URI or use default
    const dbName = client.db().databaseName;
    
    // Get list of collections
    const collections = await client.db().listCollections().toArray();
    const collectionNames = collections.map(col => col.name);
    
    // Update connection status
    connectionStatus = {
      isConnected: true,
      message: 'Successfully connected to MongoDB!',
      databaseName: dbName,
      collections: collectionNames
    };
    
    console.log('✅ MongoDB connection successful!');
    console.log(`📊 Database: ${dbName}`);
    console.log(`📁 Collections: ${collectionNames.length > 0 ? collectionNames.join(', ') : 'No collections found'}`);
    
    // Close the connection
    await client.close();
    
    res.json({
      success: true,
      message: connectionStatus.message,
      data: {
        databaseName: dbName,
        collections: collectionNames,
        collectionCount: collectionNames.length,
        timestamp: new Date().toISOString(),
        connectionTime: Date.now()
      }
    });
    
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    
    connectionStatus = {
      isConnected: false,
      message: `Connection failed: ${error.message}`,
      databaseName: '',
      collections: []
    };
    
    res.status(500).json({
      success: false,
      message: connectionStatus.message,
      error: {
        type: error.name,
        details: error.message,
        timestamp: new Date().toISOString()
      },
      troubleshooting: {
        checkUri: 'Ensure your MongoDB URI is correctly formatted',
        checkNetwork: 'Verify network connectivity to MongoDB server',
        checkAuth: 'Confirm username/password are correct',
        checkDatabase: 'Make sure the database exists and is accessible'
      }
    });
  }
});



// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'MongoDB Connection Tester API',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    message: `The endpoint ${req.method} ${req.originalUrl} does not exist`,
    availableEndpoints: [
      'GET /',
      'POST /api/connect',
      'GET /api/health'
    ]
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: 'Something went wrong on the server',
    timestamp: new Date().toISOString()
  });
});

// Start the server
app.listen(PORT, () => {
  console.log('🚀 MongoDB Connection Tester API');
  console.log(`📡 Server running on http://localhost:${PORT}`);
  console.log(`📖 API Documentation: http://localhost:${PORT}/`);
  console.log('⚡ Ready to test MongoDB connections!');
});

module.exports = app;

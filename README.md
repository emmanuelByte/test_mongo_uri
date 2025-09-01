# MongoDB Connection Tester API 🍃

A simple Node.js/Express API that allows students to test their MongoDB connection URIs quickly and easily.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Application
```bash
npm start
```

Or for development mode with auto-reload:
```bash
npm run dev
```

### 3. Test the API
Navigate to: `http://localhost:3000/`

## � API Endpoints

### `GET /` - API Documentation
Returns API information and usage examples.

### `POST /api/connect` - Test MongoDB Connection
Test a MongoDB connection URI.

**Request:**
```json
{
  "mongoUri": "mongodb://localhost:27017/myapp"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Successfully connected to MongoDB!",
  "data": {
    "databaseName": "myapp",
    "collections": ["users", "posts", "comments"],
    "collectionCount": 3,
    "timestamp": "2025-09-01T10:30:00.000Z",
    "connectionTime": 1693563000000
  }
}
```

**Error Response (500):**
```json
{
  "success": false,
  "message": "Connection failed: Authentication failed",
  "error": {
    "type": "MongoAuthenticationError",
    "details": "Authentication failed",
    "timestamp": "2025-09-01T10:30:00.000Z"
  },
  "troubleshooting": {
    "checkUri": "Ensure your MongoDB URI is correctly formatted",
    "checkNetwork": "Verify network connectivity to MongoDB server",
    "checkAuth": "Confirm username/password are correct",
    "checkDatabase": "Make sure the database exists and is accessible"
  }
}
```

### `GET /api/status` - Connection Status
Returns the last connection attempt status.

### `GET /api/health` - Health Check
Returns server health status.

## 🔗 MongoDB URI Examples

### Local MongoDB
```
mongodb://localhost:27017/myapp
```

### MongoDB Atlas (Cloud)
```
mongodb+srv://username:password@cluster.xxxxx.mongodb.net/myapp
```

### Local with Authentication
```
mongodb://username:password@localhost:27017/myapp
```

## 🧪 Testing with curl

### Test Connection
```bash
curl -X POST http://localhost:3000/api/connect \
  -H "Content-Type: application/json" \
  -d '{"mongoUri": "mongodb://localhost:27017/myapp"}'
```

### Check Status
```bash
curl http://localhost:3000/api/status
```

### Health Check
```bash
curl http://localhost:3000/api/health
```

## 🛠️ Available Scripts

- `npm start` - Run the application
- `npm run dev` - Run in development mode with nodemon

## 📚 What Students Will Learn

- **Node.js** - Server-side JavaScript runtime
- **Express.js** - Web framework for Node.js
- **MongoDB** - NoSQL database connection
- **REST APIs** - Creating and consuming APIs
- **JSON** - Data exchange format
- **Error Handling** - Proper error management
- **Async/Await** - Modern JavaScript patterns
- **HTTP Status Codes** - Understanding response codes

## 🔧 Project Structure

```
├── server.js             # Main server file
├── package.json          # Dependencies and scripts
├── .env                  # Environment variables (optional)
└── README.md            # This file
```

## ⚡ Features

- 🔒 **Secure** - No MongoDB URIs are stored permanently
- ⚡ **Fast** - Quick connection testing with pure JavaScript
- � **Informative** - Returns database info and collections
- 🐛 **Error Friendly** - Clear error messages and troubleshooting
- � **RESTful** - Clean API design
- 🏥 **Health Monitoring** - Built-in health check endpoint

## 🎯 Perfect For

- Database connection testing
- Learning MongoDB basics
- Understanding Node.js/Express APIs
- API development practice
- Backend development education
- Testing different MongoDB configurations

## 🚀 Usage Examples

### JavaScript/Node.js Client
```javascript
const response = await fetch('http://localhost:3000/api/connect', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    mongoUri: 'mongodb://localhost:27017/myapp'
  })
});

const result = await response.json();
console.log(result);
```

### Python Client
```python
import requests

response = requests.post('http://localhost:3000/api/connect', 
  json={'mongoUri': 'mongodb://localhost:27017/myapp'})
  
print(response.json())
```

---

**Happy Coding! 🎉**

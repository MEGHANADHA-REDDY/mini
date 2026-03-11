# MongoDB Setup Guide

This guide will help you set up MongoDB for the Product Review Management System.

## Option 1: MongoDB Atlas (Cloud - Recommended for Beginners)

MongoDB Atlas is a free cloud-hosted MongoDB service. This is the easiest option and requires no local installation.

### Steps:

1. **Create a MongoDB Atlas Account**
   - Go to [https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)
   - Sign up for a free account (no credit card required)

2. **Create a Free Cluster**
   - After logging in, click "Build a Database"
   - Choose the **FREE (M0)** tier
   - Select a cloud provider and region (choose closest to you)
   - Give your cluster a name (e.g., "product-reviews")
   - Click "Create"

3. **Create Database User**
   - Go to "Database Access" in the left sidebar
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Enter a username and password (save these!)
   - Set privileges to "Atlas admin" or "Read and write to any database"
   - Click "Add User"

4. **Configure Network Access**
   - Go to "Network Access" in the left sidebar
   - Click "Add IP Address"
   - For development, click "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"

5. **Get Connection String**
   - Go to "Database" in the left sidebar
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`)

6. **Update Your Backend .env File**
   - In `backend/.env`, replace the connection string:
   ```
   MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/product-reviews?retryWrites=true&w=majority
   PORT=5000
   ```
   - Replace `your-username` and `your-password` with your database user credentials
   - Replace `cluster0.xxxxx` with your actual cluster address
   - The `product-reviews` part is your database name

7. **Test Connection**
   - Start your backend: `cd backend && npm run dev`
   - You should see "Connected to MongoDB" in the console

---

## Option 2: Local MongoDB Installation (Windows)

### Steps:

1. **Download MongoDB Community Server**
   - Go to [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
   - Select:
     - Version: Latest (7.0 or 6.0)
     - Platform: Windows
     - Package: MSI
   - Click "Download"

2. **Install MongoDB**
   - Run the downloaded `.msi` file
   - Choose "Complete" installation
   - Check "Install MongoDB as a Service"
   - Choose "Run service as Network Service user"
   - Check "Install MongoDB Compass" (GUI tool - recommended)
   - Click "Install"

3. **Verify Installation**
   - MongoDB should start automatically as a Windows service
   - Open Command Prompt or PowerShell
   - Run: `mongod --version` (should show version info)
   - Run: `mongo --version` (should show version info)

4. **Start MongoDB (if not running)**
   - MongoDB usually runs as a Windows service automatically
   - To check: Open "Services" app → Look for "MongoDB"
   - If not running, right-click → Start

5. **Update Your Backend .env File**
   - In `backend/.env`, use:
   ```
   MONGODB_URI=mongodb://localhost:27017/product-reviews
   PORT=5000
   ```

6. **Test Connection**
   - Start your backend: `cd backend && npm run dev`
   - You should see "Connected to MongoDB" in the console

---

## Option 3: MongoDB via Docker (Advanced)

If you have Docker installed:

```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

Then use the same connection string as local installation:
```
MONGODB_URI=mongodb://localhost:27017/product-reviews
```

---

## Verify MongoDB is Working

### Method 1: Using MongoDB Compass (GUI)

1. Open MongoDB Compass (installed with MongoDB or download separately)
2. Connect using your connection string:
   - For Atlas: Use the connection string from Atlas
   - For Local: `mongodb://localhost:27017`
3. You should see your databases

### Method 2: Using Command Line

Open a new terminal and run:

```bash
# For local MongoDB
mongosh

# Or for older versions
mongo
```

Then run:
```javascript
show dbs
use product-reviews
db.products.find()
```

### Method 3: Test from Your App

1. Start your backend server
2. Check the console for "Connected to MongoDB"
3. Try creating a review through your frontend
4. Check MongoDB Compass or command line to see if data was created

---

## Troubleshooting

### "Cannot connect to MongoDB" Error

**For Local MongoDB:**
- Make sure MongoDB service is running (check Windows Services)
- Verify port 27017 is not blocked by firewall
- Try: `mongod --dbpath C:\data\db` (create the folder if it doesn't exist)

**For MongoDB Atlas:**
- Check your IP address is whitelisted in Network Access
- Verify username/password in connection string
- Make sure cluster is not paused (free tier pauses after inactivity)

### "Authentication failed" Error

- Double-check username and password in connection string
- Make sure special characters in password are URL-encoded
- For Atlas: Verify database user has correct privileges

### Port Already in Use

- Another MongoDB instance might be running
- Check: `netstat -ano | findstr :27017`
- Stop the conflicting service

### Connection String Format

**Local:**
```
mongodb://localhost:27017/product-reviews
```

**Atlas:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/product-reviews?retryWrites=true&w=majority
```

**Important:** Replace special characters in password with URL encoding:
- `@` → `%40`
- `#` → `%23`
- `$` → `%24`
- `%` → `%25`
- etc.

---

## Quick Test Script

Create a test file `backend/test-connection.js`:

```javascript
const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/product-reviews';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ Successfully connected to MongoDB!');
  process.exit(0);
})
.catch((error) => {
  console.error('❌ MongoDB connection error:', error);
  process.exit(1);
});
```

Run it:
```bash
cd backend
node test-connection.js
```

---

## Recommended: MongoDB Atlas for Development

For a college mini-project, **MongoDB Atlas (Option 1)** is recommended because:
- ✅ No installation required
- ✅ Works on any computer
- ✅ Free tier is sufficient for development
- ✅ Easy to share with teammates
- ✅ Automatic backups
- ✅ No local setup issues

---

## Next Steps

Once MongoDB is set up:

1. ✅ Verify connection in backend console
2. ✅ Create sample data (see QUICK_START.md)
3. ✅ Test creating reviews through the frontend
4. ✅ Check data in MongoDB Compass or Atlas UI

Your MongoDB setup is complete! 🎉

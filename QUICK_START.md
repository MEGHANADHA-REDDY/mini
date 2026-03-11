# Quick Start Guide

## Prerequisites
- Node.js (v16 or higher)
- MongoDB installed and running
- npm or yarn

## Step 1: Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/product-reviews
PORT=5000
```

Start MongoDB (if not running):
```bash
# Windows (if installed as service, it should auto-start)
# Or use MongoDB Compass

# Mac/Linux
mongod
```

Start the backend:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

## Step 2: Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on `http://localhost:3000`

## Step 3: Test the Application

1. Open `http://localhost:3000` in your browser
2. You should see the Product Detail page
3. Click "Write a Review" to test the review form
4. Submit a review and see it appear in the list

## Sample Data

To test with sample data, you can use MongoDB Compass or mongo shell to insert:

```javascript
// Connect to MongoDB and use the database
use product-reviews

// Insert a sample user
db.users.insertOne({
  name: "John Doe",
  email: "john@example.com"
})

// Insert a sample product
db.products.insertOne({
  name: "Wireless Headphones",
  description: "High-quality wireless headphones with noise cancellation",
  price: 199.99,
  averageRating: 0,
  totalReviews: 0,
  ratingDistribution: { "5": 0, "4": 0, "3": 0, "2": 0, "1": 0 }
})
```

Then update the `mockProduct` in `frontend/src/App.jsx` with the actual product `_id` from MongoDB.

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check the connection string in `.env`
- Verify MongoDB is accessible on the default port (27017)

### Port Already in Use
- Change the PORT in `.env` (backend)
- Or change the port in `vite.config.js` (frontend)

### CORS Errors
- The backend has CORS enabled for all origins in development
- Make sure the backend is running before starting the frontend

## Next Steps

1. Integrate with your existing authentication system
2. Implement actual image upload (currently mocked)
3. Connect to your actual product API
4. Add more features like review editing, deletion, etc.

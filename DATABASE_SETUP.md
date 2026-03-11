# Database Setup Guide for Local MongoDB

This guide explains how to create and populate your database for the Product Review Management System using local MongoDB.

## Understanding MongoDB Databases

**Important:** In MongoDB, databases are created automatically when you first insert data into them. You don't need to manually create the database first!

When your application connects and saves data, MongoDB will:
1. Automatically create the database `product-reviews` (from your connection string)
2. Create collections (tables) as needed (users, products, reviews)
3. Store your data

## Quick Setup (Recommended)

### Step 1: Ensure MongoDB is Running

Check if MongoDB is running:
- Open Windows Services (Win + R → `services.msc`)
- Look for "MongoDB" service
- If not running, right-click → Start

Or test in terminal:
```bash
mongosh
# If this connects, MongoDB is running
```

### Step 2: Run the Seed Script

I've created a seed script that will:
- ✅ Create the database automatically
- ✅ Create sample users
- ✅ Create sample products
- ✅ Create sample reviews
- ✅ Calculate average ratings

**Run the seed script:**
```bash
cd backend
node seed.js
```

You should see output like:
```
✅ Connected to MongoDB
✅ Cleared existing data
✅ Created 5 users
✅ Created 3 products
✅ Created 8 reviews
✅ Updated product ratings
```

### Step 3: Verify Data

**Option A: Using MongoDB Compass (GUI)**
1. Open MongoDB Compass
2. Connect to: `mongodb://localhost:27017`
3. You should see `product-reviews` database
4. Click on it to see collections: `users`, `products`, `reviews`

**Option B: Using Command Line**
```bash
mongosh
use product-reviews
show collections
db.users.find()
db.products.find()
db.reviews.find()
```

### Step 4: Update Your Frontend

After seeding, copy a product ID from the seed script output and update `frontend/src/App.jsx`:

```javascript
const mockProduct = {
  _id: 'PASTE_PRODUCT_ID_HERE', // From seed.js output
  name: 'Wireless Bluetooth Headphones',
  // ... rest of the data
};
```

Or better yet, fetch it from your backend API!

---

## Manual Setup (Alternative)

If you prefer to create data manually:

### Step 1: Connect to MongoDB

```bash
mongosh
```

### Step 2: Switch to Your Database

```javascript
use product-reviews
```

### Step 3: Create a User

```javascript
db.users.insertOne({
  name: "John Doe",
  email: "john@example.com",
  avatar: null
})
```

Copy the `_id` that's returned - you'll need it!

### Step 4: Create a Product

```javascript
db.products.insertOne({
  name: "Wireless Bluetooth Headphones",
  description: "Premium wireless headphones with active noise cancellation",
  price: 199.99,
  images: [],
  averageRating: 0,
  totalReviews: 0,
  ratingDistribution: { "5": 0, "4": 0, "3": 0, "2": 0, "1": 0 }
})
```

Copy the `_id` that's returned!

### Step 5: Create a Review

```javascript
db.reviews.insertOne({
  product: ObjectId("PASTE_PRODUCT_ID_HERE"),
  user: ObjectId("PASTE_USER_ID_HERE"),
  rating: 5,
  title: "Great product!",
  review: "This product exceeded my expectations...",
  pros: ["Fast delivery", "Good quality"],
  cons: ["A bit expensive"],
  wouldRecommend: true,
  images: [],
  helpfulCount: 0,
  verifiedPurchase: true
})
```

### Step 6: Update Product Rating

After creating reviews, update the product's rating:

```javascript
// Get all reviews for the product
var reviews = db.reviews.find({ product: ObjectId("PRODUCT_ID") }).toArray();

// Calculate distribution
var distribution = { "5": 0, "4": 0, "3": 0, "2": 0, "1": 0 };
reviews.forEach(function(review) {
  distribution[review.rating.toString()]++;
});

// Calculate average
var total = distribution["5"] + distribution["4"] + distribution["3"] + 
            distribution["2"] + distribution["1"];
var weightedSum = (distribution["5"] * 5) + (distribution["4"] * 4) + 
                  (distribution["3"] * 3) + (distribution["2"] * 2) + 
                  (distribution["1"] * 1);
var average = (weightedSum / total).toFixed(1);

// Update product
db.products.updateOne(
  { _id: ObjectId("PRODUCT_ID") },
  { 
    $set: { 
      ratingDistribution: distribution,
      averageRating: parseFloat(average),
      totalReviews: total
    }
  }
);
```

---

## Database Structure

Your database will have these collections:

### `users` Collection
```javascript
{
  _id: ObjectId("..."),
  name: "John Doe",
  email: "john@example.com",
  avatar: null,
  createdAt: ISODate("..."),
  updatedAt: ISODate("...")
}
```

### `products` Collection
```javascript
{
  _id: ObjectId("..."),
  name: "Product Name",
  description: "Product description",
  price: 199.99,
  images: ["url1", "url2"],
  averageRating: 4.5,
  totalReviews: 10,
  ratingDistribution: {
    "5": 6,
    "4": 3,
    "3": 1,
    "2": 0,
    "1": 0
  },
  createdAt: ISODate("..."),
  updatedAt: ISODate("...")
}
```

### `reviews` Collection
```javascript
{
  _id: ObjectId("..."),
  product: ObjectId("..."),  // Reference to products
  user: ObjectId("..."),      // Reference to users
  rating: 5,
  title: "Review title",
  review: "Review text...",
  pros: ["pro1", "pro2"],
  cons: ["con1"],
  wouldRecommend: true,
  images: ["url1"],
  helpfulCount: 5,
  verifiedPurchase: true,
  createdAt: ISODate("..."),
  updatedAt: ISODate("...")
}
```

---

## Troubleshooting

### "Database not found" Error

This is normal! MongoDB creates databases automatically. Just run the seed script or start using your app - the database will be created on first write.

### "Collection not found" Error

Same as above - collections are created automatically when you insert the first document.

### Seed Script Fails

1. **Check MongoDB is running:**
   ```bash
   mongosh
   ```

2. **Check connection string in `.env`:**
   ```
   MONGODB_URI=mongodb://localhost:27017/product-reviews
   ```

3. **Check if port 27017 is available:**
   ```bash
   netstat -ano | findstr :27017
   ```

### Reset Database

To start fresh, run the seed script again:
```bash
node seed.js
```

It will clear existing data and recreate everything.

---

## Next Steps

1. ✅ Run `node seed.js` to populate database
2. ✅ Verify data in MongoDB Compass
3. ✅ Update `App.jsx` with a product ID from seed output
4. ✅ Start your backend: `npm run dev`
5. ✅ Start your frontend: `npm run dev`
6. ✅ Test creating a review!

---

## Quick Reference

**Check if database exists:**
```bash
mongosh
show dbs
```

**View collections:**
```bash
use product-reviews
show collections
```

**Count documents:**
```bash
db.users.countDocuments()
db.products.countDocuments()
db.reviews.countDocuments()
```

**View all products:**
```bash
db.products.find().pretty()
```

**View all reviews:**
```bash
db.reviews.find().pretty()
```

Your database is ready! 🎉

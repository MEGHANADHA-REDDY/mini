# Product Review Management System

A full-stack MERN application for managing product reviews with a modern, responsive UI.

## Features

- ⭐ Interactive star rating system
- 📝 Rich review submission form with pros/cons
- 📊 Visual rating breakdown with bar charts
- 🔍 Filter and sort reviews (Most Recent, Highest Rated, Lowest Rated, With Images)
- 👍 Helpful voting system
- 📸 Image upload support (mock implementation)
- ✅ Verified purchase badges
- 📱 Fully responsive design

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Frontend
- React (Vite)
- Tailwind CSS
- Lucide React (Icons)
- React Hook Form
- Axios
- Zustand (optional state management)

## Project Structure

```
mini-project/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Review.js
│   ├── controllers/
│   │   └── reviewController.js
│   ├── routes/
│   │   └── reviewRoutes.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ReviewForm.jsx
│   │   │   ├── ReviewList.jsx
│   │   │   ├── ReviewCard.jsx
│   │   │   ├── RatingSnapshot.jsx
│   │   │   └── ProductDetail.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```
MONGODB_URI=mongodb://localhost:27017/product-reviews
PORT=5000
```

4. Make sure MongoDB is running on your system.

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### POST /api/products/:productId/reviews
Create a new review for a product.

**Request Body:**
```json
{
  "userId": "user_id_here",
  "rating": 5,
  "title": "Great product!",
  "review": "This product exceeded my expectations...",
  "pros": ["Fast delivery", "Good quality"],
  "cons": ["A bit expensive"],
  "wouldRecommend": true,
  "images": ["url1", "url2"]
}
```

### GET /api/products/:productId/reviews
Get reviews for a product with pagination and filtering.

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `sort` - Sort option: 'recent', 'highest', 'lowest', 'helpful' (default: 'recent')
- `filter` - Filter option: 'all', 'withImages' (default: 'all')
- `minRating` - Minimum rating filter (optional)

### PATCH /api/reviews/:reviewId/vote
Vote on a review (mark as helpful).

**Request Body:**
```json
{
  "action": "upvote"
}
```

## Usage Notes

1. **User ID**: Currently using a mock user ID. Replace with actual authentication system.
2. **Image Upload**: The image upload is mocked and returns dummy URLs. Implement actual file upload in production.
3. **Product Data**: Update the `mockProduct` in `App.jsx` with actual product data from your API.

## Development

- Backend uses `nodemon` for auto-reload during development
- Frontend uses Vite for fast HMR (Hot Module Replacement)
- Tailwind CSS is configured for styling

## License

This is a mini-project for educational purposes.

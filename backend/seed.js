const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');
const Product = require('./models/Product');
const Review = require('./models/Review');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/product-reviews';

async function seedDatabase() {
  try {
    // Connect to MongoDB
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('\nClearing existing data...');
    await User.deleteMany({});
    await Product.deleteMany({});
    await Review.deleteMany({});
    console.log('✅ Cleared existing data');

    // Create sample users
    console.log('\nCreating sample users...');
    const users = await User.insertMany([
      {
        name: 'John Doe',
        email: 'john.doe@example.com',
        avatar: null
      },
      {
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        avatar: null
      },
      {
        name: 'Mike Johnson',
        email: 'mike.johnson@example.com',
        avatar: null
      },
      {
        name: 'Sarah Williams',
        email: 'sarah.williams@example.com',
        avatar: null
      },
      {
        name: 'David Brown',
        email: 'david.brown@example.com',
        avatar: null
      }
    ]);
    console.log(`✅ Created ${users.length} users`);

    // Create sample products
    console.log('\nCreating sample products...');
    const products = await Product.insertMany([
      {
        name: 'Wireless Bluetooth Headphones',
        description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality.',
        price: 199.99,
        images: [
          'https://picsum.photos/seed/headphones1/400/300',
          'https://picsum.photos/seed/headphones2/400/300'
        ],
        averageRating: 0,
        totalReviews: 0,
        ratingDistribution: { '5': 0, '4': 0, '3': 0, '2': 0, '1': 0 }
      },
      {
        name: 'Smart Watch Pro',
        description: 'Feature-rich smartwatch with health tracking, GPS, and water resistance. Perfect for fitness enthusiasts.',
        price: 299.99,
        images: [
          'https://picsum.photos/seed/watch1/400/300'
        ],
        averageRating: 0,
        totalReviews: 0,
        ratingDistribution: { '5': 0, '4': 0, '3': 0, '2': 0, '1': 0 }
      },
      {
        name: 'USB-C Fast Charger',
        description: '60W fast charging adapter with multiple ports. Compatible with laptops, phones, and tablets.',
        price: 49.99,
        images: [
          'https://picsum.photos/seed/charger1/400/300'
        ],
        averageRating: 0,
        totalReviews: 0,
        ratingDistribution: { '5': 0, '4': 0, '3': 0, '2': 0, '1': 0 }
      }
    ]);
    console.log(`✅ Created ${products.length} products`);

    // Create sample reviews
    console.log('\nCreating sample reviews...');
    const reviews = [
      // Reviews for Product 1 (Headphones)
      {
        product: products[0]._id,
        user: users[0]._id,
        rating: 5,
        title: 'Excellent sound quality!',
        review: 'These headphones exceeded my expectations. The noise cancellation is amazing and the battery life is as advertised. Highly recommend!',
        pros: ['Great sound quality', 'Long battery life', 'Comfortable to wear'],
        cons: ['A bit expensive'],
        wouldRecommend: true,
        images: ['https://picsum.photos/seed/review1/400/300'],
        helpfulCount: 12,
        verifiedPurchase: true
      },
      {
        product: products[0]._id,
        user: users[1]._id,
        rating: 4,
        title: 'Good headphones with minor issues',
        review: 'Overall great headphones. The sound is clear and the build quality is solid. However, they can get a bit warm after long use.',
        pros: ['Clear sound', 'Good build quality', 'Easy to pair'],
        cons: ['Can get warm', 'Case is a bit bulky'],
        wouldRecommend: true,
        images: [],
        helpfulCount: 8,
        verifiedPurchase: true
      },
      {
        product: products[0]._id,
        user: users[2]._id,
        rating: 5,
        title: 'Best purchase this year!',
        review: 'I use these daily for work calls and music. The noise cancellation helps me focus, and the sound quality is top-notch.',
        pros: ['Perfect for work', 'Great noise cancellation', 'Comfortable'],
        cons: [],
        wouldRecommend: true,
        images: ['https://picsum.photos/seed/review2/400/300'],
        helpfulCount: 15,
        verifiedPurchase: true
      },
      {
        product: products[0]._id,
        user: users[3]._id,
        rating: 3,
        title: 'Decent but overpriced',
        review: 'The headphones work fine, but I expected more for the price. Sound quality is good but not exceptional.',
        pros: ['Good sound', 'Nice design'],
        cons: ['Overpriced', 'Battery could be better'],
        wouldRecommend: false,
        images: [],
        helpfulCount: 3,
        verifiedPurchase: true
      },
      {
        product: products[0]._id,
        user: users[4]._id,
        rating: 4,
        title: 'Solid choice',
        review: 'Good headphones overall. The features work as advertised and the build quality is impressive.',
        pros: ['Good features', 'Impressive build'],
        cons: ['Could be lighter'],
        wouldRecommend: true,
        images: [],
        helpfulCount: 5,
        verifiedPurchase: true
      },
      // Reviews for Product 2 (Smart Watch)
      {
        product: products[1]._id,
        user: users[0]._id,
        rating: 5,
        title: 'Perfect fitness companion',
        review: 'This watch has everything I need for tracking my workouts. The GPS is accurate and battery lasts a week.',
        pros: ['Accurate GPS', 'Long battery', 'Great health tracking'],
        cons: [],
        wouldRecommend: true,
        images: ['https://picsum.photos/seed/watch-review1/400/300'],
        helpfulCount: 10,
        verifiedPurchase: true
      },
      {
        product: products[1]._id,
        user: users[1]._id,
        rating: 4,
        title: 'Great watch, minor software issues',
        review: 'Love the design and features. Sometimes the app sync is slow, but overall very satisfied.',
        pros: ['Beautiful design', 'Many features', 'Water resistant'],
        cons: ['Slow app sync'],
        wouldRecommend: true,
        images: [],
        helpfulCount: 6,
        verifiedPurchase: true
      },
      // Reviews for Product 3 (Charger)
      {
        product: products[2]._id,
        user: users[2]._id,
        rating: 5,
        title: 'Fast and reliable',
        review: 'Charges my devices quickly. The multiple ports are very convenient. Great value for money!',
        pros: ['Fast charging', 'Multiple ports', 'Good value'],
        cons: [],
        wouldRecommend: true,
        images: [],
        helpfulCount: 7,
        verifiedPurchase: true
      }
    ];

    // Insert reviews
    const createdReviews = await Review.insertMany(reviews);
    console.log(`✅ Created ${createdReviews.length} reviews`);

    // Update product ratings
    console.log('\nUpdating product ratings...');
    for (const product of products) {
      const productReviews = await Review.find({ product: product._id });
      
      // Calculate rating distribution
      const distribution = { '5': 0, '4': 0, '3': 0, '2': 0, '1': 0 };
      productReviews.forEach(review => {
        distribution[review.rating.toString()]++;
      });

      // Update product
      product.ratingDistribution = distribution;
      product.calculateAverageRating();
      await product.save();
    }
    console.log('✅ Updated product ratings');

    // Display summary
    console.log('\n📊 Database Summary:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    for (const product of products) {
      const productReviews = await Review.find({ product: product._id });
      console.log(`\n${product.name}`);
      console.log(`  Price: $${product.price}`);
      console.log(`  Rating: ${product.averageRating} ⭐ (${product.totalReviews} reviews)`);
      console.log(`  Reviews: ${productReviews.length}`);
    }
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📝 Sample User IDs (use these in your frontend):');
    users.forEach(user => {
      console.log(`  ${user.name}: ${user._id}`);
    });

    console.log('\n📦 Sample Product IDs:');
    products.forEach(product => {
      console.log(`  ${product.name}: ${product._id}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seed function
seedDatabase();

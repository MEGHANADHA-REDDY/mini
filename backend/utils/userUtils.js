const User = require('../models/User');

// Get or create a default user for testing
exports.getOrCreateDefaultUser = async () => {
  try {
    // Try to find an existing user first
    let user = await User.findOne({ email: 'default@example.com' });
    
    if (!user) {
      // Create a default user if none exists
      user = await User.create({
        name: 'Default User',
        email: 'default@example.com',
        avatar: null
      });
    }
    
    return user;
  } catch (error) {
    console.error('Error getting/creating default user:', error);
    throw error;
  }
};

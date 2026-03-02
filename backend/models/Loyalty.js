import mongoose from 'mongoose';

const loyaltySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  tier: {
    type: String,
    enum: ['Silver', 'Gold', 'Platinum'],
    default: 'Silver'
  },
  annualPurchaseValue: {
    type: Number,
    default: 0
  },
  totalLifetimeValue: {
    type: Number,
    default: 0
  },
  points: {
    type: Number,
    default: 0
  },
  benefits: [{
    name: String,
    description: String
  }],
  nextTierThreshold: Number,
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Calculate tier based on annual purchase value
loyaltySchema.methods.calculateTier = function() {
  if (this.annualPurchaseValue >= 2000000) {
    this.tier = 'Platinum';
    this.nextTierThreshold = null;
  } else if (this.annualPurchaseValue >= 500000) {
    this.tier = 'Gold';
    this.nextTierThreshold = 2000000;
  } else {
    this.tier = 'Silver';
    this.nextTierThreshold = 500000;
  }
};

export default mongoose.model('Loyalty', loyaltySchema);

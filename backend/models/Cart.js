import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  items: [{
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    name: String,
    price: Number,
    quantity: {
      type: Number,
      default: 1,
      min: 1
    },
    margin: Number,
    category: String,
    size: String,
    image: String
  }],
  subtotal: {
    type: Number,
    default: 0
  },
  minimumOrderValue: {
    type: Number,
    default: 30000
  },
  moqFactors: {
    baseAmount: Number,
    loyaltyDiscount: Number,
    marginAdjustment: Number,
    locationAdjustment: Number,
    seasonalAdjustment: Number
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

export default mongoose.model('Cart', cartSchema);

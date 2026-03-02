import mongoose from 'mongoose';

const trendSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  productName: String,
  category: String,
  region: String,
  confidenceScore: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  metrics: {
    salesGrowth: {
      type: Number,
      default: 0
    },
    regionSpike: {
      type: Number,
      default: 0
    },
    seasonFactor: {
      type: Number,
      default: 0
    }
  },
  trendStatus: {
    type: String,
    enum: ['rising', 'hot', 'stable', 'declining'],
    default: 'stable'
  },
  weeklyGrowth: Number,
  monthlyGrowth: Number,
  predictedDemand: Number,
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Calculate confidence score
trendSchema.methods.calculateConfidence = function() {
  const { salesGrowth, regionSpike, seasonFactor } = this.metrics;
  
  this.confidenceScore = Math.round(
    (salesGrowth * 0.5) + 
    (regionSpike * 0.3) + 
    (seasonFactor * 0.2)
  );
  
  // Determine trend status
  if (this.confidenceScore >= 80) {
    this.trendStatus = 'hot';
  } else if (this.confidenceScore >= 60) {
    this.trendStatus = 'rising';
  } else if (this.confidenceScore >= 40) {
    this.trendStatus = 'stable';
  } else {
    this.trendStatus = 'declining';
  }
};

export default mongoose.model('Trend', trendSchema);

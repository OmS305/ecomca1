import mongoose from 'mongoose';

const warehouseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  location: {
    city: String,
    state: String,
    region: {
      type: String,
      enum: ['North', 'South', 'East', 'West', 'Central']
    }
  },
  capacity: {
    type: Number,
    required: true
  },
  currentStock: {
    type: Number,
    default: 0
  },
  inventory: [{
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    productName: String,
    quantity: Number,
    lastRestocked: Date
  }],
  utilizationRate: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['active', 'maintenance', 'inactive'],
    default: 'active'
  }
}, {
  timestamps: true
});

// Calculate utilization rate
warehouseSchema.methods.calculateUtilization = function() {
  this.utilizationRate = (this.currentStock / this.capacity) * 100;
};

export default mongoose.model('Warehouse', warehouseSchema);

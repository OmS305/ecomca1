import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: String,
  image: String,
  images: [String], // Multiple images for 360° view
  price: Number,
  margin: Number,
  category: String,
  region: String,
  trending: Boolean,
  fastMoving: Boolean,
  recommended: Boolean,
  sku: String,
  description: String,
  sizes: [{
    size: String,
    stock: Number,
    available: Boolean
  }],
  colors: [String],
  material: String,
  brand: String
});

export default mongoose.model('Product', productSchema);

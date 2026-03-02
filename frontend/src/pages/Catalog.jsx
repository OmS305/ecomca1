import { useState, useEffect } from 'react';
import { trendAPI } from '../services/api';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Button from '../components/Button';

const Catalog = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [filters, setFilters] = useState({ category: '', region: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCatalog();
  }, [filters]);

  const fetchCatalog = async () => {
    try {
      const response = await trendAPI.getCatalog(filters);
      setProducts(response.data.products);
    } catch (error) {
      console.error('Failed to fetch catalog', error);
    } finally {
      setLoading(false);
    }
  };

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setCurrentImageIndex(0);
  };

  const closeModal = () => {
    setSelectedProduct(null);
    setCurrentImageIndex(0);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-beige-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Visual Catalog</h1>
          <p className="text-gray-600">High-resolution product showcase with detailed specifications</p>
        </div>

        {/* Filters */}
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-800"
              >
                <option value="">All Categories</option>
                <option value="Ethnic">Ethnic</option>
                <option value="Western">Western</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
              <select
                value={filters.region}
                onChange={(e) => setFilters({ ...filters, region: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-800"
              >
                <option value="">All Regions</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Chennai">Chennai</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={() => setFilters({ category: '', region: '' })}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </Card>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card
              key={product._id}
              hover
              className="cursor-pointer overflow-hidden p-0"
              onClick={() => openProductModal(product)}
            >
              <div className="relative group">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <Badge variant="gold">{product.margin}% margin</Badge>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white font-semibold">{product.name}</p>
                  <p className="text-white/80 text-sm">{product.sku}</p>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-2xl font-bold text-gray-900">₹{product.price.toLocaleString()}</p>
                  <Badge variant="default">{product.category}</Badge>
                </div>

                <div className="flex flex-wrap gap-1">
                  {product.colors?.slice(0, 3).map((color, idx) => (
                    <span key={idx} className="text-xs bg-beige-100 px-2 py-1 rounded">
                      {color}
                    </span>
                  ))}
                </div>

                <p className="text-sm text-gray-600">
                  {product.sizes?.length} sizes available
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Product Detail Modal */}
        {selectedProduct && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={closeModal}
          >
            <div
              className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
                {/* Image Gallery */}
                <div className="space-y-4">
                  <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100">
                    <img
                      src={selectedProduct.images?.[currentImageIndex] || selectedProduct.image}
                      alt={selectedProduct.name}
                      className="w-full h-full object-cover"
                    />
                    {selectedProduct.images?.length > 1 && (
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                        {selectedProduct.images.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentImageIndex(idx)}
                            className={`w-2 h-2 rounded-full ${
                              idx === currentImageIndex ? 'bg-white' : 'bg-white/50'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Thumbnail Gallery */}
                  {selectedProduct.images?.length > 1 && (
                    <div className="grid grid-cols-4 gap-2">
                      {selectedProduct.images.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`aspect-square rounded-lg overflow-hidden border-2 ${
                            idx === currentImageIndex ? 'border-gray-900' : 'border-transparent'
                          }`}
                        >
                          <img src={img} alt="" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="bg-beige-100 rounded-lg p-4 text-center">
                    <p className="text-sm text-gray-600">360° View Coming Soon</p>
                  </div>
                </div>

                {/* Product Details */}
                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">
                      {selectedProduct.name}
                    </h2>
                    <p className="text-gray-600">{selectedProduct.sku}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <p className="text-4xl font-bold text-gray-900">
                      ₹{selectedProduct.price.toLocaleString()}
                    </p>
                    <Badge variant="success">{selectedProduct.margin}% margin</Badge>
                  </div>

                  <p className="text-gray-700">{selectedProduct.description}</p>

                  {/* Specifications */}
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-gray-200">
                      <span className="text-gray-600">Brand</span>
                      <span className="font-medium">{selectedProduct.brand}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-200">
                      <span className="text-gray-600">Material</span>
                      <span className="font-medium">{selectedProduct.material}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-200">
                      <span className="text-gray-600">Category</span>
                      <span className="font-medium">{selectedProduct.category}</span>
                    </div>
                  </div>

                  {/* Colors */}
                  <div>
                    <p className="font-semibold text-gray-900 mb-2">Available Colors</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.colors?.map((color, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-beige-100 rounded-lg text-sm"
                        >
                          {color}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Size Matrix */}
                  <div>
                    <p className="font-semibold text-gray-900 mb-3">Size Matrix</p>
                    <div className="grid grid-cols-5 gap-2">
                      {selectedProduct.sizes?.map((sizeObj, idx) => (
                        <div
                          key={idx}
                          className={`border-2 rounded-lg p-3 text-center ${
                            sizeObj.available
                              ? 'border-gray-300 hover:border-gray-900 cursor-pointer'
                              : 'border-gray-200 bg-gray-100 opacity-50'
                          }`}
                        >
                          <p className="font-bold text-gray-900">{sizeObj.size}</p>
                          <p className="text-xs text-gray-600">{sizeObj.stock} units</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button variant="primary" className="flex-1">
                      Add to Cart
                    </Button>
                    <Button variant="outline" onClick={closeModal}>
                      Close
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;

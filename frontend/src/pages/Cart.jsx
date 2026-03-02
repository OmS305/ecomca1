import { useState, useEffect } from 'react';
import { cartAPI } from '../services/api';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Button from '../components/Button';

const Cart = () => {
  const [cartData, setCartData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await cartAPI.getCart();
      setCartData(response.data);
    } catch (error) {
      console.error('Failed to fetch cart', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    try {
      await cartAPI.updateItem({ productId, quantity });
      fetchCart();
    } catch (error) {
      alert('Failed to update cart');
    }
  };

  const removeItem = async (productId) => {
    try {
      await cartAPI.removeItem(productId);
      fetchCart();
    } catch (error) {
      alert('Failed to remove item');
    }
  };

  const handleCheckout = async () => {
    if (!cartData?.moq?.canCheckout) {
      alert(`Please add ₹${cartData.moq.shortfall.toLocaleString()} more to meet minimum order value`);
      return;
    }

    try {
      await cartAPI.checkout();
      alert('Order placed successfully!');
      fetchCart();
    } catch (error) {
      alert(error.response?.data?.message || 'Checkout failed');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  const { cart, moq, suggestions } = cartData || {};

  return (
    <div className="min-h-screen bg-beige-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart?.items?.length === 0 ? (
              <Card>
                <p className="text-center text-gray-600 py-12">Your cart is empty</p>
              </Card>
            ) : (
              cart?.items?.map((item, index) => (
                <Card key={index} className="p-4">
                  <div className="flex gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">
                        Margin: {item.margin}%
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="px-3 py-1 hover:bg-gray-100"
                          >
                            -
                          </button>
                          <span className="px-4 py-1 border-x border-gray-300">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="px-3 py-1 hover:bg-gray-100"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="text-red-600 text-sm hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-gray-900">
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-600">
                        ₹{item.price} each
                      </p>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* MOQ Panel */}
            <Card className={`${
              moq?.canCheckout ? 'border-2 border-green-500' : 'border-2 border-yellow-500'
            }`}>
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">Minimum Order Value</h3>
                  <div className="group relative">
                    <span className="text-gray-400 cursor-help">ℹ️</span>
                    <div className="hidden group-hover:block absolute right-0 w-64 bg-gray-900 text-white text-xs rounded-lg p-3 z-10">
                      MOQ is calculated based on product margins, loyalty tier, location, and season
                    </div>
                  </div>
                </div>
                <p className="text-3xl font-bold text-gray-900">
                  ₹{moq?.value?.toLocaleString()}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Current: ₹{cart?.subtotal?.toLocaleString()}</span>
                  <span>{moq?.progress?.toFixed(0)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                  <div
                    className={`h-4 rounded-full transition-all duration-500 ${
                      moq?.canCheckout ? 'bg-green-500' : 'bg-yellow-500'
                    }`}
                    style={{ width: `${Math.min(moq?.progress || 0, 100)}%` }}
                  />
                </div>
              </div>

              {!moq?.canCheckout && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                  <p className="text-sm text-yellow-800">
                    Add ₹{moq?.shortfall?.toLocaleString()} more to unlock checkout
                  </p>
                </div>
              )}

              {/* MOQ Factors */}
              {moq?.explanation?.length > 0 && (
                <div className="space-y-2 mb-4">
                  <p className="text-sm font-medium text-gray-700">MOQ Breakdown:</p>
                  {moq.explanation.map((factor, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span className="text-gray-600">{factor.factor}</span>
                      <span className={factor.impact.startsWith('+') ? 'text-red-600' : 'text-green-600'}>
                        {factor.impact}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <Button
                variant="primary"
                className="w-full"
                onClick={handleCheckout}
                disabled={!moq?.canCheckout}
              >
                {moq?.canCheckout ? 'Proceed to Checkout' : 'MOQ Not Met'}
              </Button>
            </Card>

            {/* Assortment Suggestions */}
            {suggestions?.length > 0 && (
              <Card>
                <h3 className="font-semibold text-gray-900 mb-4">
                  💡 Smart Suggestions
                </h3>
                <div className="space-y-3">
                  {suggestions.map((suggestion, index) => (
                    <div
                      key={index}
                      className="bg-beige-50 rounded-lg p-3 border border-beige-200"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-gray-900 text-sm">
                          {suggestion.title}
                        </h4>
                        <Badge variant="success" className="text-xs">
                          {suggestion.impact > 0 ? '+' : ''}{suggestion.impact}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">
                        {suggestion.description}
                      </p>
                      <p className="text-xs text-green-700 font-medium">
                        {suggestion.benefit}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Order Summary */}
            <Card>
              <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Items ({cart?.itemCount})</span>
                  <span className="text-gray-900">₹{cart?.subtotal?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-green-600">FREE</span>
                </div>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-gray-900">
                    ₹{cart?.subtotal?.toLocaleString()}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

import { useState, useEffect, useContext } from 'react';
import { cartAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Button from '../components/Button';

const formatCurrency = (value) => `Rs. ${Math.round(value || 0).toLocaleString()}`;

const formatSignedCurrency = (value) => {
  const amount = Math.round(value || 0);

  if (amount > 0) {
    return `+ ${formatCurrency(amount)}`;
  }

  if (amount < 0) {
    return `- ${formatCurrency(Math.abs(amount))}`;
  }

  return '+ Rs. 0';
};

const getCurrentSeasonLabel = () => {
  const month = new Date().getMonth() + 1;

  if ([2, 3].includes(month)) {
    return 'Wedding';
  }

  if ([9, 10, 11].includes(month)) {
    return 'Festival';
  }

  if ([4, 5, 6].includes(month)) {
    return 'Summer';
  }

  return 'Winter';
};

const getLoyaltyLabel = (explanation = []) => {
  const loyaltyFactor = explanation.find((factor) => factor.factor.includes('Loyalty'));
  return loyaltyFactor ? loyaltyFactor.factor : 'Standard Buyer';
};

const Cart = () => {
  const { user } = useContext(AuthContext);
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
      alert(`Please add ${formatCurrency(cartData.moq.shortfall)} more to meet minimum order value`);
      return;
    }

    try {
      await cartAPI.checkout();
      alert('Order placed successfully.');
      fetchCart();
    } catch (error) {
      alert(error.response?.data?.message || 'Checkout failed');
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-gray-900"></div>
      </div>
    );
  }

  const { cart, moq, suggestions } = cartData || {};
  const currentSeason = getCurrentSeasonLabel();
  const exactFormula = `Base ${formatCurrency(moq?.factors?.baseAmount)} ${formatSignedCurrency(moq?.factors?.marginAdjustment)} Margin ${formatSignedCurrency(moq?.factors?.locationAdjustment)} Location ${formatSignedCurrency(moq?.factors?.seasonalAdjustment)} Season ${formatSignedCurrency(moq?.factors?.loyaltyDiscount)} Loyalty = ${formatCurrency(moq?.value)}`;
  const loyaltyLabel = getLoyaltyLabel(moq?.explanation);
  const locationLabel = moq?.factors?.locationAdjustment > 0
    ? `${user?.city || 'Remote city'} remote logistics loading`
    : `${user?.city || 'Standard city'} standard logistics`;

  return (
    <div className="min-h-screen bg-beige-50 p-6">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">Shopping Cart</h1>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {cart?.items?.length === 0 ? (
              <Card>
                <p className="py-12 text-center text-gray-600">Your cart is empty</p>
              </Card>
            ) : (
              cart?.items?.map((item, index) => (
                <Card key={index} className="p-4">
                  <div className="flex gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-24 w-24 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="mb-1 font-semibold text-gray-900">{item.name}</h3>
                      <p className="mb-2 text-sm text-gray-600">
                        Margin: {item.margin}%
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center rounded-lg border border-gray-300">
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="px-3 py-1 hover:bg-gray-100"
                          >
                            -
                          </button>
                          <span className="border-x border-gray-300 px-4 py-1">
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
                          className="text-sm text-red-600 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-gray-900">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                      <p className="text-sm text-gray-600">
                        {formatCurrency(item.price)} each
                      </p>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>

          <div className="space-y-6">
            <Card className={`${
              moq?.canCheckout ? 'border-2 border-green-500' : 'border-2 border-yellow-500'
            }`}>
              <div className="mb-4">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">Minimum Order Value</h3>
                  <div className="group relative">
                    <span className="cursor-help text-gray-400">i</span>
                    <div className="absolute right-0 z-10 hidden w-80 rounded-xl bg-gray-900 p-4 text-xs text-white shadow-xl group-hover:block">
                      <p className="font-semibold text-white">Today's MOQ formula</p>
                      <p className="mt-2 leading-5 text-white/75">
                        {exactFormula}
                      </p>
                      <div className="mt-3 space-y-1 text-white/70">
                        <p>Loyalty: {loyaltyLabel}</p>
                        <p>Season: {currentSeason}</p>
                        <p>Location: {locationLabel}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-3xl font-bold text-gray-900">
                  {formatCurrency(moq?.value)}
                </p>
              </div>

              <div className="mb-4 rounded-xl bg-gray-900 p-4 text-white">
                <p className="text-xs uppercase tracking-[0.16em] text-white/55">Exact Formula</p>
                <p className="mt-2 text-sm leading-6 text-white/80">{exactFormula}</p>
              </div>

              <div className="mb-4">
                <div className="mb-2 flex justify-between text-sm text-gray-600">
                  <span>Current: {formatCurrency(cart?.subtotal)}</span>
                  <span>{moq?.progress?.toFixed(0)}%</span>
                </div>
                <div className="h-4 w-full overflow-hidden rounded-full bg-gray-200">
                  <div
                    className={`h-4 rounded-full transition-all duration-500 ${
                      moq?.canCheckout ? 'bg-green-500' : 'bg-yellow-500'
                    }`}
                    style={{ width: `${Math.min(moq?.progress || 0, 100)}%` }}
                  />
                </div>
              </div>

              {!moq?.canCheckout && (
                <div className="mb-4 rounded-lg border border-yellow-200 bg-yellow-50 p-3">
                  <p className="text-sm text-yellow-800">
                    Add {formatCurrency(moq?.shortfall)} more to unlock checkout
                  </p>
                </div>
              )}

              {moq?.explanation?.length > 0 && (
                <div className="mb-4 space-y-2">
                  <p className="text-sm font-medium text-gray-700">MOQ Breakdown:</p>
                  {moq.explanation.map((factor, index) => (
                    <div key={index} className="rounded-lg bg-white p-3 shadow-sm">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-700">{factor.factor}</span>
                        <span className={factor.impact.startsWith('+') ? 'text-red-600' : 'text-green-600'}>
                          {factor.impact}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-gray-500">{factor.reason}</p>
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

            {suggestions?.length > 0 && (
              <Card>
                <h3 className="mb-4 font-semibold text-gray-900">
                  Smart Suggestions
                </h3>
                <div className="space-y-3">
                  {suggestions.map((suggestion, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-beige-200 bg-beige-50 p-3"
                    >
                      <div className="mb-2 flex items-start justify-between">
                        <h4 className="text-sm font-medium text-gray-900">
                          {suggestion.title}
                        </h4>
                        <Badge variant="success" className="text-xs">
                          {suggestion.impact > 0 ? '+' : ''}{suggestion.impact}
                        </Badge>
                      </div>
                      <p className="mb-2 text-xs text-gray-600">
                        {suggestion.description}
                      </p>
                      <p className="text-xs font-medium text-green-700">
                        {suggestion.benefit}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            <Card>
              <h3 className="mb-4 font-semibold text-gray-900">Order Summary</h3>
              <div className="mb-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Items ({cart?.itemCount})</span>
                  <span className="text-gray-900">{formatCurrency(cart?.subtotal)}</span>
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
                    {formatCurrency(cart?.subtotal)}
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

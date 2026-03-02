import { useState, useEffect, useContext } from 'react';
import { authAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';
import Badge from '../components/Badge';
import Button from '../components/Button';

const Dashboard = () => {
  const { user, logout, isAdmin } = useContext(AuthContext);
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await authAPI.getDashboard();
      setDashboard(response.data.dashboard);
    } catch (error) {
      console.error('Failed to fetch dashboard', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-beige-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">StyleStock PRO</h1>
            <p className="text-sm text-gray-600">{user?.businessName}</p>
          </div>
          <div className="flex items-center gap-4">
            {user?.isVerified && <Badge variant="gold">✓ Verified</Badge>}
            {isAdmin && isAdmin() && (
              <Button variant="primary" onClick={() => window.location.href = '/admin'}>
                📊 Admin Panel
              </Button>
            )}
            <Button variant="secondary" onClick={() => window.location.href = '/trends'}>
              📈 Trends
            </Button>
            <Button variant="secondary" onClick={() => window.location.href = '/catalog'}>
              📦 Catalog
            </Button>
            <Button variant="secondary" onClick={() => window.location.href = '/cart'}>
              🛒 Cart
            </Button>
            <Button variant="secondary" onClick={() => window.location.href = '/loyalty'}>
              CRM & Loyalty
            </Button>
            <Button variant="outline" onClick={logout}>Logout</Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-16">
        {/* Welcome Section */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.businessName}
          </h2>
          <p className="text-gray-600">
            Discover trending products in {user?.city}
          </p>
        </section>

        {/* Trending in Your Region */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900">
              Trending in Your Region
            </h3>
            <Badge variant="default">{user?.city}</Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dashboard?.trending?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Recommended Starter Pack */}
        <section>
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Recommended Starter Pack
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dashboard?.recommended?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Fast Moving SKUs */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <h3 className="text-2xl font-bold text-gray-900">Fast Moving SKUs</h3>
            <Badge variant="warning">🔥 Hot</Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dashboard?.fastMoving?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;

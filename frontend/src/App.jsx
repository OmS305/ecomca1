import { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AuthContext } from './context/AuthContext';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import LoyaltyDashboard from './pages/LoyaltyDashboard';
import Cart from './pages/Cart';
import AdminDashboard from './pages/AdminDashboard';
import RevenueModel from './pages/RevenueModel';
import Trends from './pages/Trends';
import Catalog from './pages/Catalog';
import CreditDashboard from './pages/CreditDashboard';
import AdminMarketSurvey from './pages/AdminMarketSurvey';
import AdminMarketing from './pages/AdminMarketing';
import CRMDashboard from './pages/CRMDashboard';
import SecurityPage from './pages/SecurityPage';
import LandingPage from './pages/LandingPage';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

const getHomePath = (user) => (user?.role === 'admin' ? '/admin' : '/dashboard');

const HomeRedirect = () => {
  const { token, user } = useContext(AuthContext);

  if (!token) {
    return <LandingPage />;
  }

  return <Navigate replace to={getHomePath(user)} />;
};

const PublicOnlyRoute = ({ children }) => {
  const { token, user } = useContext(AuthContext);

  if (token) {
    return <Navigate replace to={getHomePath(user)} />;
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route
            path="/register"
            element={(
              <PublicOnlyRoute>
                <Register />
              </PublicOnlyRoute>
            )}
          />
          <Route
            path="/login"
            element={(
              <PublicOnlyRoute>
                <Login />
              </PublicOnlyRoute>
            )}
          />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/loyalty" 
            element={
              <ProtectedRoute>
                <LoyaltyDashboard />
              </ProtectedRoute>
            } 
          />
          <Route
            path="/credit"
            element={
              <ProtectedRoute>
                <CreditDashboard />
              </ProtectedRoute>
            }
          />
          <Route 
            path="/cart" 
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin" 
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            } 
          />
          <Route
            path="/admin/revenue"
            element={
              <AdminRoute>
                <RevenueModel />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/market"
            element={
              <AdminRoute>
                <AdminMarketSurvey />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/marketing"
            element={
              <AdminRoute>
                <AdminMarketing />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/crm"
            element={
              <AdminRoute>
                <CRMDashboard />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/security"
            element={
              <AdminRoute>
                <SecurityPage />
              </AdminRoute>
            }
          />
          <Route 
            path="/trends" 
            element={
              <ProtectedRoute>
                <Trends />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/catalog" 
            element={
              <ProtectedRoute>
                <Catalog />
              </ProtectedRoute>
            } 
          />
          <Route path="/" element={<HomeRedirect />} />
          <Route path="*" element={<HomeRedirect />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

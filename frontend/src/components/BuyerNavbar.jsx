import { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Badge from './Badge';
import Button from './Button';

const buyerLinks = [
  { label: 'Catalog', path: '/catalog' },
  { label: 'Cart', path: '/cart' },
  { label: 'Loyalty', path: '/loyalty' },
  { label: 'Credit', path: '/credit' },
  { label: 'Trends', path: '/trends' },
];

const BuyerNavbar = () => {
  const navigate = useNavigate();
  const { logout, user } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="sticky top-0 z-20 border-b border-gray-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:gap-6">
          <div>
            <Link className="text-2xl font-bold text-gray-900" to="/dashboard">
              StyleStock PRO
            </Link>
            <p className="text-sm text-gray-600">
              {user?.businessName || 'Buyer Account'}
              {user?.city ? ` - ${user.city}` : ''}
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-2">
            {buyerLinks.map((link) => (
              <NavLink
                key={link.path}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-gray-900 text-white'
                      : 'bg-beige-100 text-gray-700 hover:bg-beige-200'
                  }`
                }
                to={link.path}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {user?.isVerified && (
            <Badge className="bg-emerald-100 text-emerald-700" variant="default">
              GST Verified
            </Badge>
          )}
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
};

export default BuyerNavbar;

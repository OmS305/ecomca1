import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import Badge from '../components/Badge';

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [gstVerified, setGstVerified] = useState(null);
  const [formData, setFormData] = useState({
    businessName: '',
    gstNumber: '',
    businessType: '',
    city: '',
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validateGST = (gst) => {
    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    return gstRegex.test(gst.toUpperCase());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      if (!validateGST(formData.gstNumber)) {
        setErrors({ gstNumber: 'Invalid GST format' });
        setGstVerified(false);
        setLoading(false);
        return;
      }

      const response = await authAPI.register(formData);
      setGstVerified(response.data.user.isVerified);
      
      setTimeout(() => {
        // Redirect based on role (in case admin registers)
        if (response.data.user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/login');
        }
      }, 2000);
    } catch (error) {
      setErrors({ submit: error.response?.data?.message || 'Registration failed' });
      setGstVerified(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <Card className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">StyleStock PRO</h1>
          <p className="text-gray-600">B2B Fashion Wholesale Marketplace</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Business Name"
            name="businessName"
            value={formData.businessName}
            onChange={handleChange}
            required
            placeholder="Enter your business name"
          />

          <div>
            <Input
              label="GST Number"
              name="gstNumber"
              value={formData.gstNumber}
              onChange={handleChange}
              required
              placeholder="22AAAAA0000A1Z5"
              error={errors.gstNumber}
            />
            {gstVerified === true && (
              <div className="mt-2 flex items-center gap-2">
                <Badge variant="success">✓ GST Verified</Badge>
              </div>
            )}
            {gstVerified === false && (
              <div className="mt-2">
                <Badge variant="warning">GST Verification Failed</Badge>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Business Type
            </label>
            <select
              name="businessType"
              value={formData.businessType}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-800"
            >
              <option value="">Select business type</option>
              <option value="Retailer">Retailer</option>
              <option value="Wholesaler">Wholesaler</option>
              <option value="Distributor">Distributor</option>
              <option value="Manufacturer">Manufacturer</option>
            </select>
          </div>

          <Input
            label="City"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
            placeholder="Mumbai"
          />

          <Input
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="business@example.com"
          />

          <Input
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="Minimum 6 characters"
          />

          {errors.submit && (
            <p className="text-red-600 text-sm text-center">{errors.submit}</p>
          )}

          <Button type="submit" loading={loading} className="w-full">
            Register Business
          </Button>

          <p className="text-center text-gray-600 text-sm">
            Already registered?{' '}
            <a href="/login" className="text-gray-900 font-medium hover:underline">
              Login here
            </a>
          </p>
        </form>
      </Card>
    </div>
  );
};

export default Register;

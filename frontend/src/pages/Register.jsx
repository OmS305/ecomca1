import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
        navigate('/login', { replace: true });
      }, 2000);
    } catch (error) {
      setErrors({ submit: error.response?.data?.message || 'Registration failed' });
      setGstVerified(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <Card className="w-full max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold text-gray-900">StyleStock PRO</h1>
          <p className="text-gray-600">B2B Fashion Wholesale Marketplace</p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <Input
            label="Business Name"
            name="businessName"
            onChange={handleChange}
            placeholder="Enter your business name"
            required
            value={formData.businessName}
          />

          <div>
            <Input
              error={errors.gstNumber}
              label="GST Number"
              name="gstNumber"
              onChange={handleChange}
              placeholder="22AAAAA0000A1Z5"
              required
              value={formData.gstNumber}
            />
            {gstVerified === true && (
              <div className="mt-2 flex items-center gap-2">
                <Badge variant="success">GST Verified</Badge>
              </div>
            )}
            {gstVerified === false && (
              <div className="mt-2">
                <Badge variant="warning">GST Verification Failed</Badge>
              </div>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Business Type
            </label>
            <select
              className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-800"
              name="businessType"
              onChange={handleChange}
              required
              value={formData.businessType}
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
            onChange={handleChange}
            placeholder="Mumbai"
            required
            value={formData.city}
          />

          <Input
            label="Email"
            name="email"
            onChange={handleChange}
            placeholder="business@example.com"
            required
            type="email"
            value={formData.email}
          />

          <Input
            label="Password"
            name="password"
            onChange={handleChange}
            placeholder="Minimum 6 characters"
            required
            type="password"
            value={formData.password}
          />

          {errors.submit && (
            <p className="text-center text-sm text-red-600">{errors.submit}</p>
          )}

          <Button className="w-full" loading={loading} type="submit">
            Register Business
          </Button>

          <p className="text-center text-sm text-gray-600">
            Already registered?{' '}
            <Link className="font-medium text-gray-900 hover:underline" to="/login">
              Login here
            </Link>
          </p>
        </form>
      </Card>
    </div>
  );
};

export default Register;

import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { token, user } = useContext(AuthContext);

  if (!token || !user) {
    return <Navigate replace to="/login" />;
  }

  if (user.role !== 'buyer') {
    return <Navigate replace to="/admin" />;
  }

  return children;
};

export default ProtectedRoute;

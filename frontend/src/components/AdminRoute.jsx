import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const AdminRoute = ({ children }) => {
  const { token, user } = useContext(AuthContext);

  if (!token || !user) {
    return <Navigate replace to="/login" />;
  }

  if (user?.role !== 'admin') {
    return <Navigate replace to="/dashboard" />;
  }

  return children;
};

export default AdminRoute;

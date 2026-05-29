import { Navigate } from 'react-router-dom';
import { useUserStore } from '../stores/userStore';

const ProtectedRoute = ({ children }) => {
  const user = useUserStore((state) => state.user);
  console.log('ProtectedRoute user:', user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;

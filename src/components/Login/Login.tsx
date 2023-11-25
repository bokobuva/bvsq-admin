import { Grid } from '@chakra-ui/react';
import { Navigate } from 'react-router-dom';
import { useAuth } from 'src/hooks/useAuth';

const Login: React.FC = () => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/pricing" replace />;
  }
  return (
    <Grid>
      <h1>This is Login page!</h1>
    </Grid>
  );
};

export default Login;

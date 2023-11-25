import { Grid, GridItem } from '@chakra-ui/react';
import Navigation from '../Navigation/Navigation';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from 'src/hooks/useAuth';

export const ProtectedRoute = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    navigate('/sign-in');
  }
  return (
    <Grid>
      <GridItem>
        <Navigation />
      </GridItem>
      <Outlet />
    </Grid>
  );
};

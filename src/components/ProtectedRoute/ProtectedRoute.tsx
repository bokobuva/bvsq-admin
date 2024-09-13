import { Box, Grid, GridItem } from '@chakra-ui/react';
import Navigation from '../Navigation/Navigation';
import { Outlet, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import useStore from '../../store';
import { INITIAL_USER } from 'src/consts/constants';
import axios from 'axios';
import background from '../../assets/background.jpg';

const protectedRouteStyles = {
  width: '100dvw',
  minHeight: '100dvh',
  position: 'relative',
  backgroundImage: `url(${background})`,
  backgroundSize: 'cover',
  backgroundPosition: 'top center',
  '& > .navigation-container': {
    position: 'absolute',
    left: '5%',
    width: '20%',
    height: '100dvh',
    background: 'main.white',
  },
  '&>.overlay': {
    width: '100%',
    height: '100%',
    position: 'absolute',
    background: 'black',
    opacity: '0.7',
    top: '50%',
    left: '50%',
    translate: '-50% -50%',
  },
};

export const ProtectedRoute = () => {
  const navigate = useNavigate();
  const store = useStore();

  useEffect(() => {
    axios
      .get('/api/session')
      .then((response) => {
        store.setAdmin(response.data);
      })
      .catch(() => {
        store.setAdmin(INITIAL_USER);
      });
  }, []);

  useEffect(() => {
    if (store.admin.name === '') {
      navigate('/login');
    }
  }, [store.admin]);

  return (
    <Grid sx={protectedRouteStyles}>
      <Box className="overlay" />
      <GridItem className="navigation-container">
        <Navigation />
      </GridItem>
      <Outlet />
    </Grid>
  );
};

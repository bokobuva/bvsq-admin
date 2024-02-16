import { Box, SystemStyleObject } from '@chakra-ui/react';
import * as React from 'react';

const protectedOutledLayoutStyles = {
  maxWidth: '65%',
  minWidth: '65%',
  height: '90dvh',
  overflowY: 'auto',
  position: 'absolute',
  right: '5%',
  top: '50%',
  translate: '0 -50%',
  background: 'main.white',
  borderRadius: '10px',
  padding: '2rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.6rem',
};

interface ProtectedRouteOutletLayoutProps {
  children: React.ReactNode;
  sx?: SystemStyleObject;
}

const ProtectedRouteOutletLayout: React.FC<ProtectedRouteOutletLayoutProps> = ({
  children,
  sx,
}) => {
  return <Box sx={{ ...protectedOutledLayoutStyles, ...sx }}>{children}</Box>;
};

export default ProtectedRouteOutletLayout;

import { Button, SystemStyleObject } from '@chakra-ui/react';

const buttonStyles = {
  baseStyle: {
    fontWeight: 'bold',
  },
  transparent: {
    backgroundColor: 'transparent',
    border: '1px solid darkGrey',
    '&:hover': {
      outline: 'none',
      border: '1px solid darkGrey',
      boxShadow: '0px 0px 2px 2px darkGrey',
      backgroundColor: 'transparent',
    },
  },
  solid: {
    color: 'white',
    background: 'main.armyGreenDark',
    border: 'none',
    '&:hover': {
      outline: 'none',
      border: '1px solid darkGrey',
      boxShadow: '0px 0px 2px 2px darkGrey',
      backgroundColor: 'transparent',
    },
  },
};

interface StyledButtonProps {
  text: string;
  type: 'submit' | 'reset' | 'button';
  variant: 'transparent' | 'solid';
  styles?: SystemStyleObject;
  onClick?: () => unknown;
}

const StyledButton = ({
  text,
  type,
  variant = 'transparent',
  onClick,
  styles,
  ...props
}: StyledButtonProps) => {
  return (
    <Button
      sx={{ ...buttonStyles.baseStyle, ...buttonStyles[variant], ...styles }}
      type={type}
      onClick={onClick}
      {...props}
    >
      {text}
    </Button>
  );
};

export default StyledButton;

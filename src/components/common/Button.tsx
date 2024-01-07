import { Button, SystemStyleObject } from '@chakra-ui/react';

const buttonStyles = {
  baseStyle: {
    fontWeight: 'bold',
  },
  transparent: {
    backgroundColor: 'transparent',
    border: '1px solid',
    borderColor: ' main.armyGreenDark',
    '&:hover': {
      outline: 'none',
      color: 'white',
      background: 'main.armyGreenDark',
      border: '1px solid transparent',
    },
  },
  solid: {
    color: 'white',
    background: 'main.armyGreenDark',
    border: '1px solid transparent',
    '&:hover': {
      outline: 'none',
      border: '1px solid',
      borderColor: ' main.armyGreenDark',
      boxShadow: 'none',
      backgroundColor: 'transparent',
      color: 'main.armyGreenDark',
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

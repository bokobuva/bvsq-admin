import {
  Checkbox,
  FormControl,
  SystemStyleObject,
  useTheme,
} from '@chakra-ui/react';
import { FieldValues, UseFormRegister } from 'react-hook-form';

const checkboxStyles = {
  '&>checkbox': {
    backgroundColor: 'transparent',
    border: '1px solid darkGrey',
  },
};

interface StyledCheckboxProps {
  label: string;
  styles?: SystemStyleObject;
  register: UseFormRegister<FieldValues>;
  name: string;
  isInvalid?: boolean;
}

const StyledCheckbox = ({
  label,
  isInvalid,
  styles,
  name,
  register,
}: StyledCheckboxProps) => {
  const theme = useTheme();
  console.log(theme);
  return (
    <FormControl sx={{ ...checkboxStyles, ...styles }}>
      <Checkbox
        {...register(name)}
        isInvalid={isInvalid}
        // colorScheme={theme.colors.main.armyGreenLight}
        colorScheme="green"
      >
        {label}
      </Checkbox>
    </FormControl>
  );
};

export default StyledCheckbox;

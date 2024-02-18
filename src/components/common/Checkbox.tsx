import { Checkbox, FormControl, SystemStyleObject } from '@chakra-ui/react';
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
  value: boolean;
}

const StyledCheckbox = ({
  label,
  isInvalid,
  styles,
  name,
  register,
  value,
}: StyledCheckboxProps) => {
  return (
    <FormControl sx={{ ...checkboxStyles, ...styles }}>
      <Checkbox
        {...register(name, { value: value })}
        isInvalid={isInvalid}
        isChecked={value}
        colorScheme="green"
      >
        {label}
      </Checkbox>
    </FormControl>
  );
};

export default StyledCheckbox;

import {
  FormControl,
  FormLabel,
  Input,
  SystemStyleObject,
} from '@chakra-ui/react';
import { FieldValues, UseFormRegister } from 'react-hook-form';

const inputStyles = {
  '&>input': { backgroundColor: 'transparent', border: '1px solid darkGrey' },
};

interface StyledInputProps {
  label: string;
  type: 'email' | 'text' | 'radio' | 'checkbox' | 'submit' | 'password';
  styles?: SystemStyleObject;
  register: UseFormRegister<FieldValues>;
  name: string;
}

const StyledInput = ({
  label,
  type = 'text',
  styles,
  name,
  register,
}: StyledInputProps) => {
  return (
    <FormControl sx={{ ...inputStyles, ...styles }}>
      <FormLabel>{label}</FormLabel>
      <Input type={type} {...register(name)} />
    </FormControl>
  );
};

export default StyledInput;

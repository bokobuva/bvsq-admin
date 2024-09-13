import {
  FormControl,
  FormLabel,
  Input,
  SystemStyleObject,
} from '@chakra-ui/react';
import { FieldValues, UseFormRegister } from 'react-hook-form';
import { ReactHookFormValidationObject } from 'src/types';

const inputStyles = {
  '&>input': { backgroundColor: 'transparent', border: '1px solid darkGrey' },
};

interface StyledInputProps {
  label: string;
  type:
    | 'email'
    | 'text'
    | 'radio'
    | 'checkbox'
    | 'submit'
    | 'password'
    | 'number';
  styles?: SystemStyleObject;
  register: UseFormRegister<FieldValues>;
  name: string;
  defaultValue?: string;
  maxLength?: number;
  validation?: ReactHookFormValidationObject | object;
}

const StyledInput = ({
  label,
  type = 'text',
  styles,
  name,
  maxLength,
  register,
  defaultValue,
  validation = {},
}: StyledInputProps) => {
  return (
    <FormControl sx={{ ...inputStyles, ...styles }}>
      <FormLabel>{label}</FormLabel>
      <Input
        type={type}
        {...register(name, {
          ...validation,
          value: defaultValue,
        })}
        maxLength={maxLength}
        // defaultValue={defaultValue}
      />
    </FormControl>
  );
};

export default StyledInput;

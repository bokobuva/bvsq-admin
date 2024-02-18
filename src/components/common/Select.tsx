import {
  FormControl,
  FormLabel,
  Select,
  SystemStyleObject,
} from '@chakra-ui/react';
import { FieldValues, UseFormRegister } from 'react-hook-form';
import { ReactHookFormValidationObject, SelectOption } from 'src/types';

const inputStyles = {
  '&>input': { backgroundColor: 'transparent', border: '1px solid darkGrey' },
};

interface StyledSelectProps {
  label: string;
  options: SelectOption[];
  styles?: SystemStyleObject;
  register: UseFormRegister<FieldValues>;
  selectedOptionId?: number;
  name: string;
  validation: ReactHookFormValidationObject;
}

const StyledSelect = ({
  label,
  options,
  styles,
  name,
  register,
  validation,
  selectedOptionId,
}: StyledSelectProps) => {
  return (
    <FormControl sx={{ ...inputStyles, ...styles }}>
      <FormLabel>{label}</FormLabel>
      <Select
        {...register(name, {
          ...validation,
          value: selectedOptionId,
        })}
        // value={selectedOptionId}
        placeholder={'Select a category'}
      >
        {options?.length &&
          options?.length > 0 &&
          options?.map((option) => (
            <option
              key={option.id}
              id={option.id.toString()}
              value={option.id}
              // selected={selectedOptionId === option.id}
            >
              {option.name}
            </option>
          ))}
      </Select>
    </FormControl>
  );
};

export default StyledSelect;

import { Heading } from '@chakra-ui/react';
import ProtectedRouteOutletLayout from '../common/ProtectedRouteOutletLayout/ProtectedRouteOutletLayout';
import StyledInput from '../common/Input';
import axios from 'axios';
import { MEMBERS_ROUTE } from 'src/routes/routes';
import { FieldValues, useForm } from 'react-hook-form';
import { useState } from 'react';
import StyledButton from '../common/Button';

const CreateMemberStyles = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  '&>div:has(- form)': {
    backgroundColor: 'white',
    p: {
      color: 'white',
    },
  },
};

const CreateMember: React.FC = () => {
  const [createMemberResponse, setCreateMemberResponse] = useState<string>('');
  const form = useForm<FieldValues>({});
  const { register, handleSubmit, formState } = form;
  const { errors } = formState;

  const handleCreateMember = async (newMemberData: FieldValues) => {
    const mappedNewMemberData = {
      ...newMemberData,
      email: newMemberData.email,
    };
    axios
      .post(MEMBERS_ROUTE, mappedNewMemberData)
      .then((response) => setCreateMemberResponse(response.data?.message))
      .catch((error) => setCreateMemberResponse(error.data?.message));
  };

  return (
    <ProtectedRouteOutletLayout sx={CreateMemberStyles}>
      <Heading>Create a member</Heading>
      <form
        onSubmit={handleSubmit((data) => {
          handleCreateMember(data);
        })}
      >
        <StyledInput
          label="Member Email"
          type="email"
          name="email"
          register={register}
          validation={{ required: 'Email field is required' }}
        />
        <p>
          {typeof errors.email?.message === 'string' && errors.email?.message}
        </p>
        <StyledButton
          text={'Create the member'}
          type="submit"
          variant="solid"
        />
      </form>
      <p>{createMemberResponse}</p>
    </ProtectedRouteOutletLayout>
  );
};

export default CreateMember;

import { useState } from 'react';
import ProtectedRouteOutletLayout from '../common/ProtectedRouteOutletLayout/ProtectedRouteOutletLayout';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { FieldValues, useForm } from 'react-hook-form';
import { Heading } from '@chakra-ui/react';
import StyledInput from '../common/Input';
import StyledButton from '../common/Button';
import { REASONS_ROUTE, buildReasonRoute } from 'src/routes/routes';
import StyledSelect from '../common/Select';
import { REASON_TYPES } from 'src/consts/constants';

const createReasonStyles = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
};

const CreateReason: React.FC = () => {
  const [createReasonResponse, setCreateReasonResponse] = useState<string>('');
  const { reasonId } = useParams();

  const { data: reasonEditable } = useQuery({
    queryKey: ['reasonEditable', reasonId],
    queryFn: () =>
      reasonId &&
      axios
        .get(buildReasonRoute(reasonId))
        .then((response) => response.data)
        .catch((error) => error.message),
  });
  const form = useForm<FieldValues>({
    values: {
      name: reasonEditable?.name,
      order: reasonEditable?.type,
    },
  });
  const { register, handleSubmit, formState } = form;
  const { errors } = formState;

  const handleCreateReason = (newReasonData: FieldValues) => {
    axios
      .post(reasonId ? buildReasonRoute(reasonId) : REASONS_ROUTE, {
        ...newReasonData,
        name: newReasonData.name ? newReasonData.name : reasonEditable.name,
        type: newReasonData.type ? newReasonData.type : reasonEditable.type,
      })
      .then((response) => setCreateReasonResponse(response.data?.message))
      .catch((error) => setCreateReasonResponse(error.data?.message));
  };

  const isReasonEditable = reasonId && reasonEditable;
  return (
    <ProtectedRouteOutletLayout sx={createReasonStyles}>
      <Heading>Create a new reason</Heading>
      <form onSubmit={handleSubmit((data) => handleCreateReason(data))}>
        <StyledInput
          label="Reason name"
          type="text"
          name="name"
          register={register}
          defaultValue={isReasonEditable && reasonEditable?.name}
          validation={{ required: 'name field is required' }}
        />
        <p>
          {typeof errors.name?.message === 'string' && errors.name?.message}
        </p>
        <StyledSelect
          label="Type"
          options={REASON_TYPES}
          register={register}
          name={'type'}
          selectedOptionId={isReasonEditable && reasonEditable.type}
          validation={{ required: 'Type field is required' }}
        />
        <p>
          {typeof errors.type?.message === 'string' && errors.type?.message}
        </p>
        <StyledButton text="Create reason" type="submit" variant="solid" />
      </form>
      <p>{createReasonResponse}</p>
    </ProtectedRouteOutletLayout>
  );
};

export default CreateReason;

import { Heading } from '@chakra-ui/react';
import ProtectedRouteOutletLayout from '../common/ProtectedRouteOutletLayout/ProtectedRouteOutletLayout';
import { useState } from 'react';
import axios from 'axios';
import StyledInput from '../common/Input';
import { FieldValues, useForm } from 'react-hook-form';
import StyledButton from '../common/Button';
import { useQuery } from '@tanstack/react-query';
import { PRICINGS_ROUTE, buildPricingRoute } from 'src/routes/routes';
import { SHORT_DESCRIPTION_MAX_LENGTH } from 'src/consts/constants';
import { useParams } from 'react-router-dom';
import { PricingTag } from 'src/types';
import { DevTool } from '@hookform/devtools';

const createPricingStyles = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
};

const CreatePricing: React.FC = () => {
  const [createPricingResponse, setCreatePricingResponse] =
    useState<string>('');
  const { pricingId } = useParams();

  const { data: pricingEditable } = useQuery({
    queryKey: ['pricingEditable', pricingId],
    queryFn: () =>
      pricingId &&
      axios
        .get(buildPricingRoute(pricingId))
        .then((response) => {
          return {
            ...response.data,
            tags: response.data.tags
              .map((tag: PricingTag) => tag.name)
              .join(', '),
          };
        })
        .catch((error) => error.message),
  });
  const form = useForm<FieldValues>({
    values: {
      header: pricingEditable?.header,
      type: pricingEditable?.thumbnail,
      price: pricingEditable?.price,
      tags: pricingEditable?.tags,
    },
  });
  const { register, handleSubmit, control, formState } = form;
  const { errors } = formState;
  const handleCreatePricing = (newPricingData: FieldValues) => {
    axios
      .post(pricingId ? buildPricingRoute(pricingId) : PRICINGS_ROUTE, {
        ...newPricingData,
        header: newPricingData.header
          ? newPricingData.header
          : pricingEditable.header,
        order: newPricingData.order
          ? newPricingData.order
          : pricingEditable.order,
        type: newPricingData.type
          ? newPricingData.type
          : pricingEditable.thumbnail,
        price: newPricingData.price
          ? newPricingData.price
          : pricingEditable.price,
        tags: newPricingData.tags.split(',')
          ? newPricingData.tags.split(',')
          : pricingEditable.tags,
      })
      .then((response) => setCreatePricingResponse(response.data?.message))
      .catch((error) => setCreatePricingResponse(error.data?.message));
  };

  const isPricingEditable = pricingId && pricingEditable;
  return (
    <ProtectedRouteOutletLayout sx={createPricingStyles}>
      <Heading>Create a pricing</Heading>
      <form onSubmit={handleSubmit((data) => handleCreatePricing(data))}>
        <StyledInput
          label="Header"
          type="text"
          name="header"
          register={register}
          defaultValue={isPricingEditable && pricingEditable?.header}
          validation={{ required: 'Header field is required' }}
        />
        <p>
          {typeof errors.header?.message === 'string' && errors.header?.message}
        </p>
        <StyledInput
          label="Type"
          type="text"
          name="type"
          maxLength={SHORT_DESCRIPTION_MAX_LENGTH}
          register={register}
          defaultValue={pricingEditable && pricingEditable?.type}
          validation={{ required: 'Type field is required' }}
        />
        <p>
          {typeof errors.type?.message === 'string' && errors.type?.message}
        </p>
        <StyledInput
          label="Price"
          type="text"
          name="price"
          maxLength={SHORT_DESCRIPTION_MAX_LENGTH}
          register={register}
          defaultValue={pricingEditable && pricingEditable?.price}
          validation={{ required: 'Price field is required' }}
        />
        <p>
          {typeof errors.price?.message === 'string' && errors.price?.message}
        </p>
        <StyledInput
          label="Order"
          type="text"
          name="order"
          maxLength={SHORT_DESCRIPTION_MAX_LENGTH}
          register={register}
          defaultValue={pricingEditable && pricingEditable?.order}
          validation={{ required: 'Order field is required' }}
        />
        <p>
          {typeof errors.order?.message === 'string' && errors.order?.message}
        </p>
        <StyledInput
          label="Tags"
          type="text"
          name="tags"
          maxLength={SHORT_DESCRIPTION_MAX_LENGTH}
          register={register}
          defaultValue={pricingEditable && pricingEditable?.tags}
          validation={{ required: 'Tags field is required' }}
        />
        <p>
          {typeof errors.tags?.message === 'string' && errors.tags?.message}
        </p>
        <StyledButton text="Create pricing" type="submit" variant="solid" />
      </form>
      <DevTool control={control} id="bla" />
      <p>{createPricingResponse}</p>
    </ProtectedRouteOutletLayout>
  );
};

export default CreatePricing;

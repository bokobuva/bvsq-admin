import { useRef, useState } from 'react';
import ProtectedRouteOutletLayout from '../common/ProtectedRouteOutletLayout/ProtectedRouteOutletLayout';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { FieldValues, useForm } from 'react-hook-form';
import { Box, FormLabel, Heading } from '@chakra-ui/react';
import StyledInput from '../common/Input';
import StyledButton from '../common/Button';
import { createImageSrc } from 'src/service/globalService';
import CustomEditor from '../common/CustomEditor';
import { RANKS_ROUTE, buildRankRoute } from 'src/routes/routes';

const createRankStyles = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
};

const CreateRank: React.FC = () => {
  const [unregisteredInputError, setUnregisteredInputError] = useState({
    requirements: '',
    image: '',
  });
  const [createRankResponse, setCreateRankResponse] = useState<string>('');
  const [image, setImage] = useState<string | ArrayBuffer | null>();
  const [requirements, setRequirements] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { rankId } = useParams();

  const { data: rankEditable } = useQuery({
    queryKey: ['rankEditable', rankId],
    queryFn: () =>
      rankId &&
      axios
        .get(buildRankRoute(rankId))
        .then((response) => response.data)
        .catch((error) => error.message),
  });
  const form = useForm<FieldValues>({
    values: {
      name: rankEditable?.name,
      order: rankEditable?.order,
      minimum_experience: rankEditable?.minimum_experience,
      requirements: rankEditable?.requirements,
      image: rankEditable?.image,
    },
  });
  const { register, handleSubmit, formState } = form;
  const { errors } = formState;

  const onChangeImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;

    const FR = new FileReader();
    FR.onload = () => setImage(FR.result);
    FR.onerror = () => setImage('error');
    FR.readAsDataURL(e.target.files[0]);
  };

  const handleInputButtonClick = () => {
    fileInputRef.current?.click();
  };
  const handleCreateRank = (newRankData: FieldValues) => {
    if (!image && !rankEditable?.image) {
      return setUnregisteredInputError({
        ...unregisteredInputError,
        image: 'Insignia image is required',
      });
    } else {
      setUnregisteredInputError({
        ...unregisteredInputError,
        image: '',
      });
    }

    if (!requirements && !rankEditable?.requirements) {
      return setUnregisteredInputError({
        ...unregisteredInputError,
        requirements: 'Rank requirements field is required',
      });
    } else {
      setUnregisteredInputError({
        ...unregisteredInputError,
        requirements: '',
      });
    }
    axios
      .post(rankId ? buildRankRoute(rankId) : RANKS_ROUTE, {
        ...newRankData,
        name: newRankData.name ? newRankData.name : rankEditable.name,
        minimum_experience: newRankData.minimum_experience
          ? newRankData.minimum_experience.toString()
          : rankEditable.minimum_experience.toString(),
        order: newRankData.order ? newRankData.order : rankEditable.order,
        image: image ? image : rankEditable.image,
        requirements: requirements,
      })
      .then((response) => setCreateRankResponse(response.data?.message))
      .catch((error) => setCreateRankResponse(error.data?.message));
  };

  const isRankEditable = rankId && rankEditable;
  return (
    <ProtectedRouteOutletLayout sx={createRankStyles}>
      <Heading>Create a new rank</Heading>
      <form onSubmit={handleSubmit((data) => handleCreateRank(data))}>
        <StyledInput
          label="Rank name"
          type="text"
          name="name"
          register={register}
          defaultValue={isRankEditable && rankEditable?.name}
          validation={{ required: 'name field is required' }}
        />
        <p>
          {typeof errors.name?.message === 'string' && errors.name?.message}
        </p>
        <Box>
          <FormLabel>Insignia</FormLabel>
          <input
            style={{ display: 'none' }}
            type="file"
            name="image"
            accept="image/*"
            id="image-upload-input"
            onChange={onChangeImage}
            ref={fileInputRef}
          />
          <StyledButton
            text="Choose file"
            type="button"
            variant="transparent"
            onClick={handleInputButtonClick}
          />

          {(isRankEditable || image) && (
            <img
              src={
                typeof image === 'string'
                  ? image
                  : isRankEditable
                  ? createImageSrc(rankEditable.image)
                  : ''
              }
              style={{ maxWidth: '300px' }}
            />
          )}
        </Box>
        <p>{unregisteredInputError?.image}</p>
        <StyledInput
          label="Rank order"
          type="text"
          name="order"
          register={register}
          defaultValue={isRankEditable && rankEditable?.order}
          validation={{ required: 'Order field is required' }}
        />
        <p>
          {typeof errors.order?.message === 'string' && errors.order?.message}
        </p>
        <StyledInput
          label="Minimum experience"
          type="text"
          name="minimum_experience"
          register={register}
          defaultValue={isRankEditable && rankEditable?.minimum_experience}
          validation={{ required: 'Minimum experience field is required' }}
        />
        <p>
          {typeof errors.minimum_experience?.message === 'string' &&
            errors.minimum_experience?.message}
        </p>
        <FormLabel>Rank Requirements</FormLabel>
        <CustomEditor
          onChange={(data) => setRequirements(data)}
          data={rankId && rankEditable ? rankEditable.requirements : ''}
        />
        <p>{unregisteredInputError?.requirements}</p>
        <StyledButton text="Create rank" type="submit" variant="solid" />
      </form>
      <p>{createRankResponse}</p>
    </ProtectedRouteOutletLayout>
  );
};

export default CreateRank;

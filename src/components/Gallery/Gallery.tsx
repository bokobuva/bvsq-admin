import { Box, Heading, Text } from '@chakra-ui/react';
import ProtectedRouteOutletLayout from '../common/ProtectedRouteOutletLayout/ProtectedRouteOutletLayout';
import StyledButton from '../common/Button';
import { useRef, useState } from 'react';
import axios from 'axios';
import * as React from 'react';
import { GALLERY_ROUTE } from 'src/routes/routes';
import { useQuery } from '@tanstack/react-query';
import { createImageSrc } from 'src/service/globalService';

const Gallery: React.FC = () => {
  const [image, setImage] = useState<string | ArrayBuffer | null>();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const onChangePicture = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;

    const FR = new FileReader();
    FR.onload = () => setImage(FR.result);
    FR.onerror = () => setImage('error');
    FR.readAsDataURL(e.target.files[0]);
  };

  const handleInputButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageUpload = (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (image) {
      axios
        .post('/api/gallery', { image: image })
        .then(() => {
          setImage('');
          refetchImages;
        })
        .catch((error) => console.log(error));
    }
  };
  const {
    data: images,
    isLoading: areImagesLoading,
    refetch: refetchImages,
    isError: isImagesFetchingError,
  } = useQuery({
    queryKey: ['images'],
    queryFn: () =>
      axios
        .get(GALLERY_ROUTE)
        .then((response) => response.data)
        .catch((error) => error.message),
  });
  return (
    <ProtectedRouteOutletLayout>
      <Box>
        <Heading>Upload new image</Heading>
        <form onSubmit={handleImageUpload}>
          <input
            style={{ display: 'none' }}
            type="file"
            name="avatar"
            accept="image/*"
            id="image-upload-input"
            onChange={onChangePicture}
            ref={fileInputRef}
          />
          <StyledButton
            text="Choose file"
            type="button"
            variant="transparent"
            onClick={handleInputButtonClick}
          />
          <StyledButton type="submit" text="upload" variant="solid" />
        </form>
        {image && (
          <img
            src={typeof image === 'string' ? image : ''}
            style={{ maxWidth: '300px' }}
          />
        )}
      </Box>
      <Heading>All images</Heading>
      {areImagesLoading ? (
        <Text>Loading images...</Text>
      ) : isImagesFetchingError ? (
        <Box
          margin={'auto 0'}
          display={'flex'}
          flexDir={'column'}
          gap={'1rem'}
          alignItems={'center'}
        >
          <Text color={'red'} fontSize={'2rem'} textAlign={'center'}>
            There was a problem while getting the images
          </Text>
          <StyledButton
            text="Get images again"
            type="button"
            variant="solid"
            onClick={refetchImages}
            styles={{
              width: 'max-content',
            }}
          />
        </Box>
      ) : (
        images?.length &&
        images?.length > 0 &&
        images.map((image: string) => (
          <img
            key={image}
            src={createImageSrc(image)}
            style={{ maxWidth: '300px' }}
          />
        ))
      )}
    </ProtectedRouteOutletLayout>
  );
};

export default Gallery;

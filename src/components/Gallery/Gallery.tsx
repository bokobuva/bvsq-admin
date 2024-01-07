import { Box, Heading } from '@chakra-ui/react';
import ProtectedRouteOutletLayout from '../common/ProtectedRouteOutletLayout/ProtectedRouteOutletLayout';
import StyledButton from '../common/Button';
import { useRef, useState } from 'react';
import axios from 'axios';
import * as React from 'react';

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
        .then((response) => console.log(response))
        .catch((error) => console.log(error));
    }
  };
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
    </ProtectedRouteOutletLayout>
  );
};

export default Gallery;

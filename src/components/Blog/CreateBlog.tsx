import { Box, FormLabel, Heading } from '@chakra-ui/react';
import ProtectedRouteOutletLayout from '../common/ProtectedRouteOutletLayout/ProtectedRouteOutletLayout';
import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import StyledInput from '../common/Input';
import { FieldValues, useForm } from 'react-hook-form';
import StyledButton from '../common/Button';
import StyledSelect from '../common/Select';
import { useQuery } from '@tanstack/react-query';
import { BLOG_CATEGORIES_ROUTE } from 'src/routes/routes';
import CustomEditor from '../common/CustomEditor';

const createBlogStyles = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
};

const CreateBlog: React.FC = () => {
  //   const [allBlogs, setAllBlogs] = useState();
  const { register, handleSubmit } = useForm();
  const [thumbnail, setThumbnail] = useState<string | ArrayBuffer | null>();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const onChangeThumbnail = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;

    const FR = new FileReader();
    FR.onload = () => setThumbnail(FR.result);
    FR.onerror = () => setThumbnail('error');
    FR.readAsDataURL(e.target.files[0]);
  };

  const handleInputButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleCreateBlogPost = (newBlogData: FieldValues) => {
    console.log(newBlogData);
    // axios
    //   .post('/api/blog', newBlogData)
    //   .then((response) => console.log(response))
    //   .catch((error) => console.log(error));
  };

  useEffect(() => {
    axios
      .get('/api/blog')
      .then((response) => console.log(response))
      .catch((error) => console.log(error));
  });

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () =>
      axios
        .get(BLOG_CATEGORIES_ROUTE)
        .then((response) => response.data)
        .catch((error) => error.message),
  });
  return (
    <ProtectedRouteOutletLayout sx={createBlogStyles}>
      <Heading>Create a blog post</Heading>
      <form onSubmit={handleSubmit((data) => handleCreateBlogPost(data))}>
        <StyledInput
          label="Title"
          type="text"
          name="title"
          register={register}
        />
        <Box>
          <FormLabel>Thumbnail</FormLabel>
          <input
            style={{ display: 'none' }}
            type="file"
            name="avatar"
            accept="image/*"
            id="image-upload-input"
            onChange={onChangeThumbnail}
            ref={fileInputRef}
          />
          <StyledButton
            text="Choose file"
            type="button"
            variant="transparent"
            onClick={handleInputButtonClick}
          />

          {thumbnail && (
            <img
              src={typeof thumbnail === 'string' ? thumbnail : ''}
              style={{ maxWidth: '300px' }}
            />
          )}
        </Box>
        <StyledSelect
          label="Category"
          options={categories}
          register={register}
          name={'category_id'}
        />
        <CustomEditor onChange={(data) => console.log(data)} data="ck data" />
        <StyledButton text="Create blog" type="submit" variant="solid" />
      </form>
    </ProtectedRouteOutletLayout>
  );
};

export default CreateBlog;

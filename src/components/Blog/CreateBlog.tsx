import { Box, FormLabel, Heading } from '@chakra-ui/react';
import ProtectedRouteOutletLayout from '../common/ProtectedRouteOutletLayout/ProtectedRouteOutletLayout';
import { useRef, useState } from 'react';
import axios from 'axios';
import StyledInput from '../common/Input';
import { FieldValues, useForm } from 'react-hook-form';
import StyledButton from '../common/Button';
import StyledSelect from '../common/Select';
import { useQuery } from '@tanstack/react-query';
import {
  BLOGS_ROUTE,
  BLOG_CATEGORIES_ROUTE,
  buildBlogRoute,
} from 'src/routes/routes';
import CustomEditor from '../common/CustomEditor';
import { SHORT_DESCRIPTION_MAX_LENGTH } from 'src/consts/constants';
import { useParams } from 'react-router-dom';
import { createImageSrc } from 'src/service/globalService';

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
  const [blogContent, setBlogContent] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { blogId } = useParams();

  const { data: blogPostEditable } = useQuery({
    queryKey: ['blogPostEditable', blogId],
    queryFn: () =>
      blogId &&
      axios
        .get(buildBlogRoute(blogId))
        .then((response) => response.data)
        .catch((error) => error.message),
  });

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
    axios
      .post(blogId ? buildBlogRoute(blogId) : BLOGS_ROUTE, {
        ...newBlogData,
        title: newBlogData.title ? newBlogData.title : blogPostEditable.title,
        base64_picture: thumbnail ? thumbnail : blogPostEditable.thumbnail,
        category_id: newBlogData.category_id
          ? newBlogData.category_id
          : blogPostEditable.category_id,
        excerpt: newBlogData.excerpt
          ? newBlogData.excerpt
          : blogPostEditable.excerpt,
        html: blogContent,
      })
      .then((response) => console.log(response))
      .catch((error) => console.log(error));
  };

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () =>
      axios
        .get(BLOG_CATEGORIES_ROUTE)
        .then((response) => response.data)
        .catch((error) => error.message),
  });

  const isBlogPostEditable = blogId && blogPostEditable;
  return (
    <ProtectedRouteOutletLayout sx={createBlogStyles}>
      <Heading>Create a blog post</Heading>
      <form onSubmit={handleSubmit((data) => handleCreateBlogPost(data))}>
        <StyledInput
          label="Title"
          type="text"
          name="title"
          register={register}
          defaultValue={isBlogPostEditable && blogPostEditable?.title}
        />
        <Box>
          <FormLabel>Thumbnail</FormLabel>
          <input
            style={{ display: 'none' }}
            type="file"
            name="thumbnail"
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

          {(isBlogPostEditable || thumbnail) && (
            <img
              src={
                typeof thumbnail === 'string'
                  ? thumbnail
                  : isBlogPostEditable
                  ? createImageSrc(blogPostEditable.thumbnail)
                  : ''
              }
              style={{ maxWidth: '300px' }}
            />
          )}
        </Box>
        <StyledInput
          label="Short description"
          type="text"
          name="excerpt"
          maxLength={SHORT_DESCRIPTION_MAX_LENGTH}
          register={register}
          defaultValue={isBlogPostEditable && blogPostEditable?.excerpt}
        />
        <StyledSelect
          label="Category"
          options={categories}
          register={register}
          name={'category_id'}
          selectedOptionId={isBlogPostEditable && blogPostEditable.category_id}
        />
        <CustomEditor
          onChange={(data) => setBlogContent(data)}
          data={blogId && blogPostEditable ? blogPostEditable.html : ''}
        />
        <StyledButton text="Create blog" type="submit" variant="solid" />
      </form>
    </ProtectedRouteOutletLayout>
  );
};

export default CreateBlog;

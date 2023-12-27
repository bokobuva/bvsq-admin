import { Heading, Table, Th, Thead, Tr } from '@chakra-ui/react';
import ProtectedRouteOutletLayout from '../common/ProtectedRouteOutletLayout/ProtectedRouteOutletLayout';
import { useEffect } from 'react';
import axios from 'axios';
import StyledInput from '../common/Input';
import { FieldValues, useForm } from 'react-hook-form';
import StyledButton from '../common/Button';

const BlogCategories: React.FC = () => {
  //   const [allBlogs, setAllBlogs] = useState();
  const { register, handleSubmit } = useForm();

  useEffect(() => {
    axios
      .get('/api/blog-categories')
      .then((response) => console.log(response))
      .catch((error) => console.log(error));
  });

  const handleCreateNewCategory = (data: FieldValues) => {
    return axios
      .post('/api/blog-categories', {
        name: data.name,
      })
      .then((response) => {
        console.log(response);
      })

      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <ProtectedRouteOutletLayout>
      <Heading>Create new Blog category</Heading>
      <form onSubmit={handleSubmit((data) => handleCreateNewCategory(data))}>
        <StyledInput
          type="text"
          label="Category Name"
          register={register}
          name="name"
        />
        <StyledButton text="Create" type="submit" variant="transparent" />
      </form>
      <Heading>All Blog categories</Heading>
      <Table>
        <Thead>
          <Tr>
            <Th>Name</Th>
            <Th>Action</Th>
          </Tr>
        </Thead>
      </Table>
    </ProtectedRouteOutletLayout>
  );
};

export default BlogCategories;

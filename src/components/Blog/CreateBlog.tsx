import { Heading, Table } from '@chakra-ui/react';
import ProtectedRouteOutletLayout from '../common/ProtectedRouteOutletLayout/ProtectedRouteOutletLayout';
import { useEffect } from 'react';
import axios from 'axios';

const CreateBlog: React.FC = () => {
  //   const [allBlogs, setAllBlogs] = useState();

  useEffect(() => {
    axios
      .get('/api/blog')
      .then((response) => console.log(response))
      .catch((error) => console.log(error));
  });
  return (
    <ProtectedRouteOutletLayout>
      <Heading>All blogs</Heading>
      <Table></Table>
    </ProtectedRouteOutletLayout>
  );
};

export default CreateBlog;

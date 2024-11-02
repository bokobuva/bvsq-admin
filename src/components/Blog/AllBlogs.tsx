import {
  Box,
  Heading,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
} from '@chakra-ui/react';
import ProtectedRouteOutletLayout from '../common/ProtectedRouteOutletLayout/ProtectedRouteOutletLayout';
import axios from 'axios';
import { blogPostMapper } from 'src/service/blogs';
import { useQuery } from '@tanstack/react-query';
import { BLOGS_ROUTE, buildBlogRoute } from 'src/routes/routes';
import StyledButton from '../common/Button';
import { BlogPost } from 'src/types';
import { Link } from 'react-router-dom';
import { buildEditBlogPath } from 'src/routes/paths';
import { handleDeleteEntity } from 'src/service/globalService';

const allBlogsStyles = {
  table: {
    img: {
      maxWidth: '60px',
    },
  },
};

const AllBlogs: React.FC = () => {
  const {
    data: allBlogPosts,
    isLoading: areBlogPostsLoading,
    isError: isBlogPostsFetchingError,
    refetch: refetchBlogPosts,
  } = useQuery({
    queryKey: ['allBlogPosts'],
    queryFn: async () => {
      const allBlogPosts = await axios
        .get(BLOGS_ROUTE)
        .then((response) => {
          console.log(response.data);
          const mappedBlogPosts = blogPostMapper(response.data);
          return mappedBlogPosts;
        })
        .catch((error) => console.log(error.message));
      return allBlogPosts;
    },
  });

  const handleDeleteBlogPost = (id: string) => {
    const deleteBlogRoute = buildBlogRoute(id);
    return handleDeleteEntity(
      deleteBlogRoute,
      () => refetchBlogPosts(),
      (errorMessage) => console.log(errorMessage)
    );
  };

  return (
    <ProtectedRouteOutletLayout sx={allBlogsStyles}>
      <Heading>All blog posts</Heading>
      {areBlogPostsLoading ? (
        <Text>Loading blog posts...</Text>
      ) : isBlogPostsFetchingError ? (
        <Box
          margin={'auto 0'}
          display={'flex'}
          flexDir={'column'}
          gap={'1rem'}
          alignItems={'center'}
        >
          <Text color={'red'} fontSize={'2rem'} textAlign={'center'}>
            There was a problem while getting the blog posts
          </Text>
          <StyledButton
            text="Get blog posts again"
            type="button"
            variant="solid"
            onClick={refetchBlogPosts}
            styles={{
              width: 'max-content',
            }}
          />
        </Box>
      ) : (
        <Table>
          <Thead>
            <Tr>
              <Th>Id</Th>
              <Th>Title</Th>
              <Th>Category</Th>
              <Th>Thumbnail</Th>
              <Th>Action</Th>
            </Tr>
          </Thead>
          <Tbody>
            {allBlogPosts?.length &&
              allBlogPosts.length > 0 &&
              allBlogPosts.map((blogPost: BlogPost) => (
                <Tr key={blogPost.id}>
                  <Td>{blogPost.id}</Td>
                  <Td>{blogPost.title}</Td>
                  <Td>{blogPost.category}</Td>
                  <Td>
                    <img src={`/cdn/${blogPost.thumbnail}`} />
                  </Td>
                  <Td>
                    <Link to={buildEditBlogPath(blogPost.id)}>
                      <StyledButton
                        text="Edit"
                        variant="solid"
                        type="button"
                        styles={{ marginRight: '1rem' }}
                      />
                    </Link>
                    <StyledButton
                      text="Delete"
                      variant="transparent"
                      type="button"
                      onClick={() =>
                        handleDeleteBlogPost(blogPost.id.toString())
                      }
                    />
                  </Td>
                </Tr>
              ))}
          </Tbody>
        </Table>
      )}
    </ProtectedRouteOutletLayout>
  );
};

export default AllBlogs;

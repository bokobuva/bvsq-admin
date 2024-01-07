import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ErrorPage from './components/ErrorPage/ErrorPage.tsx';
import { ChakraProvider, extendTheme } from '@chakra-ui/react';
import colors from 'src/theme/colors';
import icons from 'src/theme/icons';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Login from './components/Login/Login.tsx';
import { ProtectedRoute } from './components/ProtectedRoute/ProtectedRoute.tsx';
import Pricing from './components/Pricing/Pricing.tsx';

import '/src/App.css';
import AllBlogs from './components/Blog/AllBlogs.tsx';
import BlogCategories from './components/Blog/BlogCategories.tsx';
import CreateBlog from './components/Blog/CreateBlog.tsx';
import ProductCategories from './components/Product/ProductCategories.tsx';
import Gallery from './components/Gallery/Gallery.tsx';

import ClassicEditor from './ckeditor';
import { Base64UploadAdapter } from '@ckeditor/ckeditor5-upload';
import { Alignment } from '@ckeditor/ckeditor5-alignment';
import { Essentials } from '@ckeditor/ckeditor5-essentials';
import { Autoformat } from '@ckeditor/ckeditor5-autoformat';
import { Bold, Italic } from '@ckeditor/ckeditor5-basic-styles';
import { BlockQuote } from '@ckeditor/ckeditor5-block-quote';
import { Heading } from '@ckeditor/ckeditor5-heading';
import { Link } from '@ckeditor/ckeditor5-link';
import { List } from '@ckeditor/ckeditor5-list';
import { Paragraph } from '@ckeditor/ckeditor5-paragraph';
import { CloudServices } from '@ckeditor/ckeditor5-cloud-services';
import {
  Image,
  ImageCaption,
  ImageStyle,
  ImageToolbar,
  ImageUpload,
} from '@ckeditor/ckeditor5-image';
import { MediaEmbed } from '@ckeditor/ckeditor5-media-embed';
import { PasteFromOffice } from '@ckeditor/ckeditor5-paste-from-office';
import { Table, TableToolbar } from '@ckeditor/ckeditor5-table';
import { TextTransformation } from '@ckeditor/ckeditor5-typing';

ClassicEditor
  // Note that you do not have to specify the plugin and toolbar configuration — using defaults from the build.
  .create(document.querySelector('#app') as HTMLElement, {
    plugins: [
      Base64UploadAdapter,
      Alignment, // Adding the package to the list of plugins.
      Autoformat,
      BlockQuote,
      Bold,
      CloudServices,
      Essentials,
      Heading,
      Image,
      ImageCaption,
      ImageStyle,
      ImageToolbar,
      ImageUpload,
      Italic,
      Link,
      List,
      MediaEmbed,
      Paragraph,
      PasteFromOffice,
      Table,
      TableToolbar,
      TextTransformation,
    ],
    toolbar: {
      items: [
        'alignment', // Displaying the proper UI element in the toolbar.
        'heading',
        '|',
        'bold',
        'italic',
        'link',
        'bulletedList',
        'numberedList',
        '|',
        'imageUpload',
        'blockQuote',
        'insertTable',
        'mediaEmbed',
        'undo',
        'redo',
      ],
    },
    language: 'en',
    image: {
      toolbar: [
        'imageTextAlternative',
        'toggleImageCaption',
        'imageStyle:inline',
        'imageStyle:block',
        'imageStyle:side',
      ],
    },
    table: {
      contentToolbar: ['tableColumn', 'tableRow', 'mergeTableCells'],
    },
  })
  .then((editor) => {
    console.log('Editor was initialized', editor);
  })
  .catch((error) => {
    console.error(error.stack);
  });

const theme = extendTheme({
  colors: colors,
  icons: icons,
});
const router = createBrowserRouter([
  {
    path: '/',
    element: <ProtectedRoute />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: 'blog/',
        children: [
          {
            path: 'all',
            element: <AllBlogs />,
          },
          {
            path: 'create',
            element: <CreateBlog />,
          },
          {
            path: 'categories',
            element: <BlogCategories />,
          },
        ],
      },
      {
        path: 'pricing',
        element: <Pricing />,
        // loader: teamLoader,
      },
      {
        path: 'product',
        children: [{ path: 'categories', element: <ProductCategories /> }],
      },
      {
        path: 'gallery',
        element: <Gallery />,
      },
    ],
  },
  {
    path: '/login',
    element: <Login />,
    errorElement: <ErrorPage />,
  },
]);

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <ChakraProvider theme={theme}>
        <RouterProvider router={router} />
      </ChakraProvider>
    </QueryClientProvider>
  </React.StrictMode>
);

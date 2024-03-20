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

import '/src/App.css';
import AllBlogs from './components/Blog/AllBlogs.tsx';
import BlogCategories from './components/Blog/BlogCategories.tsx';
import CreateBlog from './components/Blog/CreateBlog.tsx';
import ProductCategories from './components/Product/ProductCategories.tsx';
import Gallery from './components/Gallery/Gallery.tsx';
import ProductCreate from './components/Product/ProductCreate.tsx';
import AllProducts from './components/Product/AllProducts.tsx';
import AllRanks from './components/Rank/AllRanks.tsx';
import CreateRank from './components/Rank/CreateRank.tsx';
import AllReasons from './components/Reason/AllReasons.tsx';
import CreateReason from './components/Reason/CreateReason.tsx';
import CreatePricing from './components/Pricing/CreatePricing.tsx';
import AllPricings from './components/Pricing/AllPricings.tsx';
import AllMembers from './components/Member/AllMembers.tsx';
import CreateMember from './components/Member/CreateMember.tsx';
import SuspendedMembers from './components/Member/SuspendedMembers.tsx';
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
            path: 'edit/:blogId',
            element: <CreateBlog />,
          },
          {
            path: 'categories',
            element: <BlogCategories />,
          },
        ],
      },
      {
        path: 'pricings',
        children: [
          { path: 'create', element: <CreatePricing /> },
          { path: 'edit/:pricingId', element: <CreatePricing /> },
          { path: 'all', element: <AllPricings /> },
        ],
      },
      {
        path: 'product',
        children: [
          { path: 'categories', element: <ProductCategories /> },
          { path: 'create', element: <ProductCreate /> },
          { path: 'edit/:productId', element: <ProductCreate /> },
          { path: 'all', element: <AllProducts /> },
        ],
      },
      {
        path: 'gallery',
        element: <Gallery />,
      },
      {
        path: 'ranks',
        children: [
          { path: 'all', element: <AllRanks /> },
          { path: 'create', element: <CreateRank /> },
          { path: 'edit/:rankId', element: <CreateRank /> },
        ],
      },
      {
        path: 'reasons',
        children: [
          { path: 'all', element: <AllReasons /> },
          { path: 'create', element: <CreateReason /> },
          { path: 'edit/:reasonId', element: <CreateReason /> },
        ],
      },
      {
        path: 'members',
        children: [
          { path: 'all', element: <AllMembers /> },
          { path: 'suspended', element: <SuspendedMembers /> },
          { path: 'create', element: <CreateMember /> },
        ],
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

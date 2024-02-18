import { Box, FormLabel, Heading } from '@chakra-ui/react';
import ProtectedRouteOutletLayout from '../common/ProtectedRouteOutletLayout/ProtectedRouteOutletLayout';
import StyledInput from '../common/Input';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import {
  PRODUCTS_ROUTE,
  PRODUCT_CATEGORIES_ROUTE,
  buildProductRoute,
} from 'src/routes/routes';
import { useQuery } from '@tanstack/react-query';
import { FieldValues, useForm } from 'react-hook-form';
import StyledCheckbox from '../common/Checkbox';
import StyledSelect from '../common/Select';
import { useRef, useState } from 'react';
import StyledButton from '../common/Button';
import { createImageSrc } from 'src/service/globalService';
import CustomEditor from '../common/CustomEditor';
import { DevTool } from '@hookform/devtools';

const ProductCreateStyles = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  '&>div:has(- form)': {
    backgroundColor: 'white',
    p: {
      color: 'white',
    },
  },
};

const ProductCreate: React.FC = () => {
  const { productId } = useParams();
  const [unregisteredInputError, setUnregisteredInputError] = useState({
    description: '',
    thumbnail: '',
  });
  const [thumbnail, setThumbnail] = useState<string | ArrayBuffer | null>();
  const [images, setImages] = useState<(string | ArrayBuffer | null)[]>();
  const [productDescription, setProductDescription] = useState<string>('');
  const [createProductResponse, setCreateProductResponse] =
    useState<string>('');
  const thumbnailInputRef = useRef<HTMLInputElement | null>(null);
  const imagesInputRef = useRef<HTMLInputElement | null>(null);

  const { data: productEditable } = useQuery({
    queryKey: ['productEditable', productId],
    queryFn: () =>
      productId
        ? axios
            .get(buildProductRoute(productId))
            .then((response) => response.data)
            .catch((error) => error.message)
        : '',
  });
  const form = useForm<FieldValues>({
    values: {
      name: productEditable?.name,
      price: productEditable?.price,
      stock: productEditable?.stock,
      is_featured: productEditable?.is_featured,
      category_id: productEditable?.category_id,
      thumbnail: productEditable?.thumbnail,
      images: productEditable?.images,
      description: productEditable?.description,
    },
  });
  const { register, handleSubmit, control, formState } = form;
  const { errors } = formState;

  const { data: productCategories } = useQuery({
    queryKey: ['productCategories'],
    queryFn: () =>
      axios
        .get(PRODUCT_CATEGORIES_ROUTE)
        .then((response) => response.data)
        .catch((error) => error.message),
  });

  const handleCreateProduct = async (newProductData: FieldValues) => {
    console.log('thumbnail: ', thumbnail);
    console.log('Product editable thumbnail: ', productEditable?.thumbnail);
    if (!thumbnail && !productEditable?.thumbnail) {
      return setUnregisteredInputError({
        ...unregisteredInputError,
        thumbnail: 'Main product image is required',
      });
    } else {
      setUnregisteredInputError({
        ...unregisteredInputError,
        thumbnail: '',
      });
    }

    if (!productDescription && !productEditable?.description) {
      return setUnregisteredInputError({
        ...unregisteredInputError,
        description: 'Product description is required',
      });
    } else {
      setUnregisteredInputError({
        ...unregisteredInputError,
        description: '',
      });
    }
    const mappedNewProductData = {
      ...newProductData,
      name: newProductData.name ? newProductData.name : productEditable?.name,
      thumbnail: thumbnail ? thumbnail : productEditable?.thumbnail,
      category_id: newProductData.category_id
        ? newProductData.category_id
        : productEditable?.category_id,
      description: productDescription,
      price: newProductData.price
        ? newProductData.price
        : productEditable?.price,
      stock: newProductData.stock
        ? newProductData.stock
        : productEditable?.stock,
      is_featured: newProductData.featured,
      images: images ? images : productEditable?.images,
    };
    axios
      .post(
        productId ? buildProductRoute(productId) : PRODUCTS_ROUTE,
        mappedNewProductData
      )
      .then((response) => setCreateProductResponse(response.data?.message))
      .catch((error) => setCreateProductResponse(error.data?.message));
  };

  const handleFileChosen = async (
    file: File
  ): Promise<string | ArrayBuffer | null> => {
    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();
      fileReader.onload = () => {
        resolve(fileReader.result);
      };
      fileReader.onerror = reject;
      fileReader.readAsDataURL(file);
    });
  };

  const readAllFiles = async (AllFiles: FileList) => {
    const AllFilesArray = Array.from(AllFiles);
    const results = await Promise.all(
      AllFilesArray.map(async (file) => {
        const fileContents = await handleFileChosen(file);
        return fileContents;
      })
    );
    console.log(results);
    setImages(results);
  };

  const onChangeThumbnail = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    console.log(e.target.files);

    const FR = new FileReader();
    FR.onload = () => setThumbnail(FR.result);
    FR.onerror = () => setThumbnail('error');
    FR.readAsDataURL(e.target.files[0]);
  };

  const onChangeImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    readAllFiles(e.target.files);
  };

  const handleThumbnailInputButtonClick = () => {
    thumbnailInputRef.current?.click();
  };

  const handleImagesInputButtonClick = () => {
    imagesInputRef.current?.click();
  };

  const isProductEditable = productId && productEditable;
  const imagesToRender = isProductEditable ? productEditable.images : images;

  return (
    <ProtectedRouteOutletLayout sx={ProductCreateStyles}>
      <Heading>{isProductEditable ? 'Edit the' : 'Create a'} product</Heading>
      <form
        onSubmit={handleSubmit((data) => {
          handleCreateProduct(data);
        })}
      >
        <StyledInput
          label="Product Name"
          type="text"
          name="name"
          register={register}
          validation={{ required: 'Name field is required' }}
        />
        <p>
          {typeof errors.name?.message === 'string' && errors.name?.message}
        </p>
        <StyledInput
          label="Price "
          type="text"
          name="price"
          register={register}
          validation={{ required: 'Price field is required' }}
        />
        {typeof errors.price?.message === 'string' && errors.price?.message}
        <StyledInput
          label="Stock Count"
          type="text"
          name="stock"
          register={register}
          validation={{ required: 'Stock count field is required' }}
        />
        {typeof errors.stock?.message === 'string' && errors.stock?.message}
        <StyledCheckbox
          label="Set as featured"
          name="featured"
          register={register}
          value={productEditable?.is_featured}
        />
        <StyledSelect
          label="Category"
          options={productCategories}
          register={register}
          name={'category_id'}
          selectedOptionId={
            isProductEditable
              ? productEditable.category_id
              : productCategories &&
                productCategories.length > 0 &&
                productCategories[0].id
          }
          validation={{
            required: 'Category field is required. Please choose a category',
          }}
        />
        <p>
          {typeof errors.category_id?.message === 'string' &&
            errors.category_id?.message}
        </p>
        <Box>
          <FormLabel>Thumbnail</FormLabel>
          <input
            style={{ display: 'none' }}
            type="file"
            accept="image/*"
            id="image-upload-input"
            ref={thumbnailInputRef}
            onChange={onChangeThumbnail}
          />
          <StyledButton
            text="Choose file"
            type="button"
            variant="transparent"
            onClick={handleThumbnailInputButtonClick}
          />

          {(isProductEditable || thumbnail) && (
            <img
              src={
                typeof thumbnail === 'string'
                  ? thumbnail
                  : isProductEditable
                  ? createImageSrc(productEditable.thumbnail)
                  : ''
              }
              style={{ maxWidth: '300px' }}
            />
          )}
        </Box>
        <p>{unregisteredInputError?.thumbnail}</p>
        <Box>
          <FormLabel>Images</FormLabel>
          <input
            style={{ display: 'none' }}
            type="file"
            name="images"
            accept="image/*"
            id="image-upload-input"
            multiple={true}
            onChange={onChangeImages}
            ref={imagesInputRef}
          />
          <StyledButton
            text="Choose file"
            type="button"
            variant="transparent"
            onClick={handleImagesInputButtonClick}
          />

          {(isProductEditable || (images?.length && images.length > 0)) &&
            imagesToRender?.map(
              (image: string | ArrayBuffer | null, index: number) => {
                return (
                  <img
                    key={`${image} ${index}`}
                    src={
                      typeof image === 'string'
                        ? image
                        : isProductEditable
                        ? createImageSrc(productEditable.thumbnail)
                        : ''
                    }
                    style={{ maxWidth: '300px' }}
                  />
                );
              }
            )}
        </Box>
        <CustomEditor
          onChange={(data) => setProductDescription(data)}
          data={productId && productEditable ? productEditable.description : ''}
        />
        <p>{unregisteredInputError?.description}</p>
        <StyledButton
          text={`${isProductEditable ? 'Update' : 'Create'} product`}
          type="submit"
          variant="solid"
        />
      </form>
      <p>{createProductResponse}</p>
      <DevTool control={control} id="bla" />
    </ProtectedRouteOutletLayout>
  );
};

export default ProductCreate;

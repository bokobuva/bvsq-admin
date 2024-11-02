import { Box, Heading } from '@chakra-ui/react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FieldValues, useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import StyledButton from '../common/Button';
import StyledInput from '../common/Input';
import background from '../../assets/background.jpg';
import useStore from 'src/store';
import { INITIAL_USER } from 'src/consts/constants';

const loginStyles = {
  minHeight: '100dvh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100dvw',
  position: 'relative',
  backgroundImage: `url(${background})`,
  backgroundSize: 'cover',
  backgroundPosition: 'top center',
  form: {
    position: 'absolute',
    left: '15%',
    height: '100dvh',
    padding: '4rem',
    boxShadow: '0px 0px 15px -3px rgba(0,0,0,0.5)',
    backgroundColor: 'white',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    h2: {
      marginBottom: '24px',
      textAlign: 'center',
    },
    '&>div': {
      margin: '16px 0',
    },
    '&>p': {
      lineHeight: '1.5rem',
      height: '1.5rem',
      color: 'red',
      marginBottom: '4px',
    },
  },
};

const Login: React.FC = () => {
  const [error, setError] = useState<string>('');
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();
  const store = useStore();

  const handleLogin = (data: FieldValues) => {
    setError('');
    return axios
      .post('/api/login', {
        email: data.email,
        password: data.password,
      })
      .then((response) => {
        store.setAdmin(response.data);
        navigate('/blog/all');
      })

      .catch((error) => {
        setError(error.response.data.message);
        console.log(error);
      });
  };
  useEffect(() => {
    axios
      .get('/api/session')
      .then((response) => {
        store.setAdmin(response.data);
        navigate('/blog/all');
      })
      .catch(() => {
        store.setAdmin(INITIAL_USER);
      });
  }, []);
  return (
    <Box sx={loginStyles}>
      <form onSubmit={handleSubmit((data) => handleLogin(data))}>
        <Heading size="md">
          Welcome to <br />
          Black Vipers Squad <br />
          Admin Panel
        </Heading>
        <Heading size="md" fontWeight={'normal'}>
          Please login to access your Dashboard
        </Heading>
        <StyledInput
          label={'Email'}
          type="email"
          register={register}
          name="email"
        />
        <StyledInput
          label={'Password'}
          type="password"
          register={register}
          name="password"
        />
        <p>{error}</p>
        <StyledButton
          type="submit"
          text="Sign-in"
          variant="solid"
          styles={{ width: '100%' }}
        />
      </form>
    </Box>
  );
};

export default Login;

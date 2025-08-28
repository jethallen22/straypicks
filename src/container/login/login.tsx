import React, { useState } from 'react';
import {
  Box,
  Text,
  Image,
  VStack,
  Input,
  HStack,
  Button,
  Icon,
  FormControl,
} from 'native-base';
import { STRAYPICKS_LOGO } from '../../utils/constant';
import { Pressable } from 'react-native';
import { COLOR } from '../../styles/colors';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import auth from '@react-native-firebase/auth';
import Toast from '../../component/toast';
import { Formik, FormikHelpers } from 'formik';

// Types
interface LoginProps {
  navigation: {
    navigate: (route: string) => void;
  };
}

interface FormValues {
  email: string;
  password: string;
}

const initialValues: FormValues = {
  email: '',
  password: '',
};

const Login: React.FC<LoginProps> = ({ navigation }) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isToastVisible, setIsToastVisible] = useState(false);
  const [toast, setToast] = useState({
    type: '',
    title: '',
    description: '',
    isTitleEnabled: false,
    isDescriptionEnabled: false,
  });

  const PasswordIcon = () => (
    <MaterialCommunityIcons
      name={isPasswordVisible ? 'eye' : 'eye-off'}
      size={24}
      color="#E4DCDC"
    />
  );

  // Formik validation
  const validate = (values: FormValues) => {
    const errors: Partial<FormValues> = {};
    if (!values.email) {
      errors.email = 'Email is required.';
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
    ) {
      errors.email = 'Invalid email address.';
    }
    if (!values.password) {
      errors.password = 'Password is required.';
    }
    return errors;
  };

  // Handle login
  const handleLogin = async (
    values: FormValues,
    { setSubmitting, resetForm }: FormikHelpers<FormValues>
  ) => {
    setIsToastVisible(false);
    try {
      await auth().signInWithEmailAndPassword(values.email, values.password);
      // Optionally navigate or show success toast
      // navigation.navigate('Home');
    } catch (error: any) {
      let message = 'Incorrect username/email or password. Please try again.';
      if (error.code === 'auth/email-already-in-use') {
        message = 'That email address is already in use!';
      } else if (error.code === 'auth/invalid-email') {
        message = 'That email address is invalid!';
      }
      setToast({
        type: 'error',
        title: message,
        description: '',
        isTitleEnabled: true,
        isDescriptionEnabled: false,
      });
      setIsToastVisible(true);
    }
    setSubmitting(false);
  };

  // Hide toast after 3 seconds
  React.useEffect(() => {
    if (isToastVisible) {
      const timer = setTimeout(() => setIsToastVisible(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isToastVisible]);

  return (
    <Box
      w={"100%"}
      h={"100%"}
      alignItems={"center"}
      justifyContent={"center"}
      backgroundColor={COLOR.APP.WHITE}
    >
      <VStack
        w={"100%"}
        h={"30%"}
        top={"10%"}
        justifyContent={"center"}
        alignItems={"center"}
      >
        <Image
          w={250}
          source={STRAYPICKS_LOGO}
          alt="Straypicks Logo"
          resizeMode="contain"
        />
      </VStack>
      <VStack w={"100%"} h={"70%"} p={8}>
        <Text fontWeight={500} fontSize={26} color={COLOR.APP.BLACk}>
          Welcome back!
        </Text>
        <Formik
          initialValues={initialValues}
          validate={validate}
          onSubmit={handleLogin}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit,
            isSubmitting,
          }) => (
            <Box p={4}>
              <VStack>
                <Text fontSize={14} color={COLOR.APP.BLACk}>
                  Email
                </Text>
                <Input
                  placeholder="Email"
                  borderRadius={"lg"}
                  value={values.email}
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur('email')}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  isInvalid={!!(touched.email && errors.email)}
                />
                {touched.email && errors.email && (
                  <Text color="red.500" fontSize={12} mt={1}>
                    {errors.email}
                  </Text>
                )}
              </VStack>
              <VStack mt={4}>
                <Text fontSize={14} color={COLOR.APP.BLACk}>
                  Password
                </Text>
                <Input
                  borderRadius="lg"
                  borderColor={COLOR.APP.PRIMARY}
                  type={isPasswordVisible ? 'text' : 'password'}
                  value={values.password}
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  placeholder="********"
                  InputRightElement={
                    <Pressable
                      onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                    >
                      <Icon as={PasswordIcon} size={5} color="white" />
                    </Pressable>
                  }
                  isInvalid={!!(touched.password && errors.password)}
                />
                {touched.password && errors.password && (
                  <Text color="red.500" fontSize={12} mt={1}>
                    {errors.password}
                  </Text>
                )}
                {isToastVisible && (
                  <Toast
                    type={toast.type}
                    title={toast.title}
                    description={toast.description}
                    isDescriptionEnabled={toast.isDescriptionEnabled}
                    isTitleEnabled={toast.isTitleEnabled}
                  />
                )}
              </VStack>
              <HStack
                mt={4}
                w={"100%"}
                alignItems={"center"}
                justifyContent={"center"}
              >
                <Text>Don't have an account? </Text>
                <Pressable onPress={() => navigation.navigate('Signup')}>
                  {({ pressed }) => (
                    <Text
                      color={
                        pressed
                          ? COLOR.APP.PRIMARY
                          : COLOR.APP.PRIMARY_PRESSED
                      }
                    >
                      Signup
                    </Text>
                  )}
                </Pressable>
              </HStack>
              <Button
                mt={4}
                borderRadius={"lg"}
                onPress={() => handleSubmit()}
                isLoading={isSubmitting}
                isDisabled={isSubmitting}
              >
                <Text color={COLOR.APP.WHITE}>Login</Text>
              </Button>
            </Box>
          )}
        </Formik>
      </VStack>
    </Box>
  );
};

export default Login;

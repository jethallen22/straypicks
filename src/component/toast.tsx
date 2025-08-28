import React, {useState} from 'react';
import {Box, HStack, VStack, Text, Icon} from 'native-base';
import {CToast} from '../types/context/types';
import {isEqual} from 'lodash';
import {Image} from 'react-native-svg';
import {TOAST_ERROR, TOAST_SUCCESS, TOAST_WARNING} from '../utils/constant';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const Toast = ({
  type,
  title,
  description,
  isTitleEnabled,
  isDescriptionEnabled,
}: CToast) => {
  const [toastColor, setToastColor] = useState('');

  const handleToastColor = () => {
    if (isEqual(type, TOAST_SUCCESS)) {
    }
  };

  return (
    <Box
      //   h={'100px'}
      w={'100%'}
      p={3}
      my={3}
      backgroundColor={
        isEqual(type, TOAST_SUCCESS)
          ? '#A9ECAF'
          : isEqual(type, TOAST_WARNING)
          ? '#F9E8B2'
          : isEqual(type, TOAST_ERROR)
          ? '#F9B2B2'
          : '#F3F3F3'
      }
      borderColor={
        isEqual(type, TOAST_SUCCESS)
          ? '#15BF37'
          : isEqual(type, TOAST_WARNING)
          ? '#FAD500'
          : isEqual(type, TOAST_ERROR)
          ? '#FA0000'
          : '#C2C2C2'
      }
      borderRadius={'lg'}
    //   borderWidth={.5}
      borderLeftWidth={4}>
      <HStack>
        <Box justifyContent={'center'} alignItems={'center'}>
          <Icon
            as={<MaterialCommunityIcons name={'eye'} />}
            size={5}
            mr="2"
            color="white"
          />
        </Box>
        <VStack>
          {isTitleEnabled && (
            <HStack>
              <Text fontSize={14}>{title}</Text>
            </HStack>
          )}
          {isDescriptionEnabled && (
            <HStack>
              <Text fontSize={12}>{description}</Text>
            </HStack>
          )}
        </VStack>
      </HStack>
    </Box>
  );
};

export default Toast;

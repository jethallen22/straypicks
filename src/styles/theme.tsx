import {extendTheme} from 'native-base';
import { COLOR } from './colors';

interface IStyle {
  colorScheme: string;
}

export const theme = extendTheme({
  colors: {
    STRAYPICKS_PRIMARY: '#FFB700',
    STRAYPICKS_SECONDARY: '',
    primary: {
      50: '#ddf6ff',
      100: '#b0deff',
      200: '#82c6fb',
      300: '#53aff7',
      400: '#2598f3',
      500: '#0c7fda',
      600: '#0062aa',//primary
      700: '#00467b',
      800: '#002a4d',
      900: '#000f1f',
    },
    secondary: {
      50: '#ddf6ff',
      100: '#b1deff',
      200: '#82c6fb',
      300: '#53aff7',
      400: '#2698f3', //secondary
      500: '#0c7ed9',
      600: '#0062aa',
      700: '#00467b',
      800: '#002a4c',
      900: '#000f1f',
    },
    gray: '#787878',
  },
  components: {
    Input: {
      defaultProps: {
        _focus: {
          borderColor: COLOR.APP.PRIMARY,
        },
      },
    },
    ModalHeader: {
      baseStyle: {
        borderColor: '#FAFAFA',
      },
    },
    ModalFooter: {
      baseStyle: {
        borderColor: '#FAFAFA',
      },
    },
    Button: {
      variants: {
        link: {
          _text: {
            color: 'primary.400',
            fontWeight: 'bold',
          },
          _pressed: {
            _text: {
              color: 'secondary.400',
              fontWeight: 'bold',
            },
          },
        },
        solid: {
          bg: COLOR.APP.PRIMARY,
          _pressed: {
            bg: COLOR.APP.PRIMARY_PRESSED,
          },
          _text: {
            color: 'white',
            fontWeight: 'bold',
          },
        },
        outline: ({colorScheme}: IStyle) => {
          return {
            borderColor: `${colorScheme}.400`,
            _text: {
              color: `${colorScheme}.400`,
              fontWeight: 'bold',
            },
            _pressed: {
              bg: `${colorScheme}.400`,
              _text: {
                color: 'white',
                fontWeight: 'bold',
              },
            },
          };
        },
      },
    },
  },
  fontConfig: {
    Poppins: {
      100: {
        normal: 'Poppins-Thin',
        italic: 'Poppins-ThinItalic',
      },
      200: {
        normal: 'Poppins-ExtraLight',
        italic: 'Poppins-ExtraLightItalic',
      },
      300: {
        normal: 'Poppins-Light',
        italic: 'Poppins-LightItalic',
      },
      400: {
        normal: 'Poppins-Regular',
        italic: 'Poppins-Italic',
      },
      500: {
        normal: 'Poppins-Medium',
        italic: 'Poppins-MediumItalic',
      },
      600: {
        normal: 'Poppins-SemiBold',
        italic: 'Poppins-SemiBoldItalic',
      },
      700: {
        normal: 'Poppins-Bold',
        italic: 'Poppins-BoldItalic',
      },
      800: {
        normal: 'Poppins-ExtraBold',
        italic: 'Poppins-ExtraBold',
      },
      900: {
        normal: 'Poppins-Black',
        italic: 'Poppins-BlackItalic',
      },
    },
  },
  fonts: {
    heading: 'Poppins',
    body: 'Poppins',
    mono: 'Poppins',
  },
});

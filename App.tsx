import React from 'react';
import {NativeBaseProvider} from 'native-base';
import {theme} from './src/styles/theme';

import Navigation from './src/navigation/navigation';

const App = () => {
  return (
    <NativeBaseProvider theme={theme}>
      <Navigation />
    </NativeBaseProvider>
  );
};

export default App;

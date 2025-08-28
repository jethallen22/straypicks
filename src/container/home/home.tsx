import React from 'react';
import {Box, Text, Button} from 'native-base';

const Home = () => {
  const handleSignOut = () => {};
  return (
    <Box>
      <Text> Welcome back!</Text>
      <Button onPress={handleSignOut}>
        <Text>Signout</Text>
      </Button>
    </Box>
  );
};

export default Home;

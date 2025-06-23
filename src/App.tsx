import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';

import {Theme} from '@shared/utils/themes';

import PinInput from '@shared/components/inputs/PinInput';
import ParentScrollView from '@shared/components/container/ParentScrollView';

import RightHeaderContainer from '@shared/components/container/RightHeaderContainer';
import ScreenHeaderDescription from '@shared/components/screen-header/ScreenHeaderDescription';
import {hideSplash} from 'specs/NativeSplashScreen';

function App(): React.JSX.Element {
  const [pin, setPin] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      hideSplash();
    }, 1000); // Hide after 1 second (adjust as needed)

    return () => clearTimeout(timer);
  }, []);

  return (
    <GestureHandlerRootView>
      <SafeAreaProvider>
        <ParentScrollView
          screenTitle={
            <ScreenHeaderDescription
              title={'Welcome to Pawfect'}
              description='pet management app'
              rightContainer={
                <RightHeaderContainer
                  leftIcon='notification'
                  rightIcon='chevronLeft'
                />
              }
            />
          }>
          <View>
            <PinInput value={pin} onChangeText={val => setPin(val)} />
          </View>
        </ParentScrollView>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  iconButton: {
    borderWidth: 1,
    borderColor: Theme.black,
  },
  container: {
    flexDirection: 'row',
  },
});

export default App;

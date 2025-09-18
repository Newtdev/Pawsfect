import React, {useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';

import PinInput from '@shared/components/inputs/PinInput';
import ParentScrollView from '@shared/components/container/ParentScrollView';
import RightHeaderContainer from '@shared/components/screenHeader/RightHeaderContainer';
import ScreenHeaderDescription from '@shared/components/screenHeader/ScreenHeaderDescription';
import Theme from '@shared/utils/themes';
import {KeyboardProvider} from 'react-native-keyboard-controller';

function App(): React.JSX.Element {
  const [pin, setPin] = useState('');
  const ref = useRef(null);
  //
  return (
    <GestureHandlerRootView>
      <KeyboardProvider>
        <SafeAreaProvider>
          <ParentScrollView
            screenTitle={
              <ScreenHeaderDescription
                title={'Welcome to Pawfect'}
                description="pet management app"
                rightContainer={
                  <RightHeaderContainer
                    leftIcon="notification"
                    rightIcon="chevronLeft"
                  />
                }
              />
            }>
            <View>
              <PinInput
                ref={ref}
                value={pin}
                onChangeText={val => setPin(val)}
                onFulfill={() => {}}
              />
              <PinInput
                ref={ref}
                value={pin}
                onChangeText={val => setPin(val)}
                onFulfill={() => {}}
              />
              <PinInput
                ref={ref}
                value={pin}
                onChangeText={val => setPin(val)}
                onFulfill={() => {}}
              />
              <PinInput
                ref={ref}
                value={pin}
                onChangeText={val => setPin(val)}
                onFulfill={() => {}}
              />
              <PinInput
                ref={ref}
                value={pin}
                onChangeText={val => setPin(val)}
                onFulfill={() => {}}
              />
              <PinInput
                ref={ref}
                value={pin}
                onChangeText={val => setPin(val)}
                onFulfill={() => {}}
              />
              <PinInput
                ref={ref}
                value={pin}
                onChangeText={val => setPin(val)}
                onFulfill={() => {}}
              />
              <PinInput
                ref={ref}
                value={pin}
                onChangeText={val => setPin(val)}
                onFulfill={() => {}}
              />
            </View>
          </ParentScrollView>
        </SafeAreaProvider>
      </KeyboardProvider>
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

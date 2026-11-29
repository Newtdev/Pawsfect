import React from 'react';
import {View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import ParentScrollView from '@shared/components/container/ParentScrollView';
import RightHeaderContainer from '@shared/components/screenHeader/RightHeaderContainer';
import ScreenHeaderDescription from '@shared/components/screenHeader/ScreenHeaderDescription';
import {screenOptions} from './config';
import InputField from '@shared/components/inputs/PawfectInput';
import ActionButton, {
  ButtonTypeEnum,
} from '@shared/components/buttons/ActionButton';
import {clientRequest} from 'src/core/service/api-usage';

interface AppNavigationStackParam {
  [x: string]: undefined;
}
const AppNavigationStack =
  createNativeStackNavigator<AppNavigationStackParam>();
const onSubmit = async () => {
  try {
    const response = await clientRequest.post(
      'login',
      {
        email: 'dummy@gmail.com',
        password: 'dummydata',
      },
      false,
    );
  } catch (error) {}
};
const HomeScreen = () => {
  // const [pin, setPin] = useState('');
  // const ref = useRef(null);
  return (
    <ParentScrollView
      //containerStyle={{flex: 1, backgroundColor: 'red'}}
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
      <View
      // style={{
      //   height: '100%',
      //   flex: 1,
      //   justifyContent: 'space-between',
      //   marginTop: 30,
      // }}
      >
        <InputField />
        <ActionButton
          variant={ButtonTypeEnum.Primary}
          name="Submit"
          onPress={onSubmit}
        />
      </View>
    </ParentScrollView>
  );
};

function AppNavigation() {
  return (
    <NavigationContainer>
      <AppNavigationStack.Navigator screenOptions={screenOptions}>
        <AppNavigationStack.Screen name="Home" component={HomeScreen} />
      </AppNavigationStack.Navigator>
    </NavigationContainer>
  );
}
export default AppNavigation;

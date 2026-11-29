import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {screenOptions} from './config';
import AuthStackNavigator from 'src/core/navigation/AuthNavigation';

interface AppNavigationStackParam {
  [x: string]: undefined;
}
const AppNavigationStack =
  createNativeStackNavigator<AppNavigationStackParam>();

// const onSubmit = async () => {
//   try {
//     const response = await clientRequest.post(
//       'login',
//       {
//         email: 'dummy@gmail.com',
//         password: 'dummydata',
//       },
//       false,
//     );
//   } catch (error) {}
// };
// const HomeScreen = () => {

//   return (
//     <ParentScrollView
//       //containerStyle={{flex: 1, backgroundColor: 'red'}}
//       screenTitle={
//         <ScreenHeaderDescription
//           title={'Welcome to Pawfect'}
//           description="pet management app"
//           rightContainer={
//             <RightHeaderContainer
//               leftIcon="notification"
//               rightIcon="chevronLeft"
//             />
//           }
//         />
//       }>
//       <View
//       // style={{
//       //   height: '100%',
//       //   flex: 1,
//       //   justifyContent: 'space-between',
//       //   marginTop: 30,
//       // }}
//       >
//         <InputField />
//         <ActionButton
//           variant={ButtonTypeEnum.Primary}
//           name="Submit"
//           onPress={onSubmit}
//         />
//       </View>
//     </ParentScrollView>
//   );
// };
function AppNavigation() {
  return (
    <NavigationContainer>
      <AuthStackNavigator />
    </NavigationContainer>
  );
}
export default AppNavigation;

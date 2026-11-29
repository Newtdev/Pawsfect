import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {screenOptions} from './config';
import Login from '@features/auth/screen/Login/Login';
import type {APP_SCREENS} from '@shared/types';

type AuthNavigatorParam = {
  // [x: string]: undefined;
  Login: undefined;
};
const AppNavigationStack = createNativeStackNavigator<AuthNavigatorParam>();

const AuthStackScreen: APP_SCREENS<AuthNavigatorParam> = [
  {name: 'Login', component: Login},
];
function AuthStackNavigator() {
  return (
    <AppNavigationStack.Navigator screenOptions={screenOptions}>
      {AuthStackScreen.map(({name, component}) => {
        return (
          <AppNavigationStack.Screen
            key={name}
            name={name}
            component={component}
          />
        );
      })}
    </AppNavigationStack.Navigator>
  );
}
export default AuthStackNavigator;

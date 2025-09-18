import React from 'react';
import {View, type ViewStyle} from 'react-native';

import type {IconName, ViewPropsType} from '@shared/types';

import IconButton from '@shared/components/buttons/IconButton';
import {buttons, rightHeaderStyles} from '@shared/components/styles';
import Theme from '@shared/utils/themes';

interface RightHeaderContainerProps {
  leftIcon: IconName;
  rightIcon: IconName;
  containerStyle?: ViewPropsType;
  leftIconButtonStyle?: ViewStyle;
  rightIconButtonStyle?: ViewStyle;
}

export default function RightHeaderContainer({
  leftIcon,
  rightIcon,
  containerStyle = {},
  leftIconButtonStyle = {},
  rightIconButtonStyle,
}: Readonly<RightHeaderContainerProps>) {
  return (
    <View style={[rightHeaderStyles.container, containerStyle]}>
      <IconButton
        icon={leftIcon}
        height={15}
        width={15}
        buttonStyle={[
          {
            ...buttons.iconButtonWithBorder,
            ...leftIconButtonStyle,
          },
          rightHeaderStyles.iconButton,
        ]}
      />
      <IconButton
        icon={rightIcon}
        fill={Theme.black}
        height={15}
        width={15}
        buttonStyle={[
          {
            ...buttons.iconButtonWithBorder,
            ...rightIconButtonStyle,
          },
          rightHeaderStyles.iconButton,
        ]}
      />
    </View>
  );
}

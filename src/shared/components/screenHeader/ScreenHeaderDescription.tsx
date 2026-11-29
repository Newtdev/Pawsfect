import React from 'react';
import {View} from 'react-native';
import type {JSX, ReactElement} from 'react';

import type {ViewPropsType} from '@shared/types';

import Body from '@shared/components/text/Body';
import Caption from '@shared/components/text/Caption';
import If from '@shared/components/container/If';
import IconButton from '@shared/components/buttons/IconButton';
import {
  screenHeaderStyle,
  buttons,
  screenHeaderDescriptionStyles,
} from '@shared/components/styles';
import Theme from '@shared/utils/themes';

interface ScreenTitleProps {
  title: string;
  description: string;
  titleStyle?: ViewPropsType;
  descriptionStyle?: ViewPropsType;
  containerStyle?: ViewPropsType;
  showBackButton?: boolean;
  rightContainer?: ReactElement;
  onBackButtonPress?: () => void;
}

export default function ScreenHeaderDescription({
  title = 'Title',
  description = 'Description',
  containerStyle = {},
  rightContainer,
  showBackButton = true,
  onBackButtonPress,
}: Readonly<ScreenTitleProps>): JSX.Element {
  return (
    <View
      style={[screenHeaderStyle.container, containerStyle]}
      accessible={true}
      accessibilityRole="header"
      accessibilityLabel={`${title}. ${description}`}>
      {showBackButton && (
        <IconButton
          icon="chevronLeft"
          fill={Theme.black}
          height={15}
          width={15}
          buttonStyle={{
            ...buttons.iconButtonWithBorder,
            ...screenHeaderStyle.iconButton,
          }}
          accessibilityLabel="Go back"
          accessibilityRole="button"
          onPress={onBackButtonPress}
        />
      )}
      <View
        style={screenHeaderDescriptionStyles.descritionContainer}
        accessible={true}
        accessibilityRole="text"
        accessibilityLabel={`${title}. ${description}`}>
        <If condition={title}>
          <Body
            variant="bodyMedium"
            textStyle={{
              ...screenHeaderStyle.title,
            }}
            accessibilityLabel={title}>
            {title}
          </Body>
        </If>
        <If condition={description}>
          <Caption
            variant="captionMedium"
            textStyle={{
              ...screenHeaderDescriptionStyles.description,
            }}
            accessibilityRole="text"
            accessibilityLabel={description}>
            {description}
          </Caption>
        </If>
      </View>
      <If condition={rightContainer}>{rightContainer}</If>
    </View>
  );
}

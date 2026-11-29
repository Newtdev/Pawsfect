import React from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type TextStyle,
} from 'react-native';

import type {InputFieldProps} from '@shared/types';
import {horizontalScale, verticalScale} from '@shared/utils/helpers';
import textCompVariant from '@shared/utils/text';
import Theme from '@shared/utils/themes';
import {textInputStyles} from '@shared/components/styles';
import If from '@shared/components/container/If';

function InputField({
  textInputStyle,
  value,
  isFocused = false,
  forwardRef,
  onPress,
  rightComponent,
  leftComponent,
  width = horizontalScale(327),
  height = verticalScale(54),
  containerStyle,
  accessibilityLabel,
  accessibilityHint,
  accessible = true,
  ...props
}: Readonly<InputFieldProps>): React.JSX.Element {
  const COLOUR_SCHEME_PLACEHOLDER_COLOUR = Theme.grey2;
  const TEXT_STYLE = textCompVariant.captionLarge;

  const styles = textInputStyles(isFocused);

  return (
    <Pressable
      onPress={onPress}
      style={StyleSheet.flatten([styles.container, containerStyle])}
      accessible={accessible}
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityRole="button">
      <If condition={leftComponent}>
        <View style={styles.leftIconContainer}>{leftComponent}</View>
      </If>
      <TextInput
        ref={forwardRef}
        onPressIn={onPress}
        value={value}
        style={
          {
            height,

            ...TEXT_STYLE,
            ...styles.textField,
            ...textInputStyle,
          } as TextStyle
        }
        placeholderTextColor={COLOUR_SCHEME_PLACEHOLDER_COLOUR}
        underlineColorAndroid="transparent"
        accessible={accessible}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityRole="search"
        {...props}
      />
      <If condition={rightComponent}>
        <View style={styles.rightIconContainer}>{rightComponent}</View>
      </If>
    </Pressable>
  );
}

export default InputField;

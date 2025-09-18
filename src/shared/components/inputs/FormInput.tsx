import React, {type JSX, useState} from 'react';
import {View} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import textCompVariant from '@shared/utils/text';
import IconButton from '@shared/components/buttons/IconButton';
import If from '@shared/components/container/If';
import InputField from '@shared/components/inputs/PawfectInput';
import Caption from '@shared/components/text/Caption';
import {SHAKE_OFFSET} from '@shared/utils/constant';
import {formInputStyles} from '@shared/components/styles';

interface FormInputProps {
  placeholder?: string;
  label?: string;
  rightComponentHeading?: string;
  containerStyle?: object;
  rightComponent?: React.ReactNode;
  leftComponent?: React.ReactNode;
  inputTextStyle?: object;
  children?: React.ReactNode;
  accessibilityLabel?: string;
  error?: string;
  [key: string]: unknown;
}

export default function FormInput({
  placeholder = 'Placeholder',
  containerStyle = {},
  inputTextStyle = {},
  accessibilityLabel,
  error,
  ...props
}: Readonly<FormInputProps>): JSX.Element {
  const [isFocused, setIsFocused] = useState(false);

  const offset = useSharedValue(0);
  const style = useAnimatedStyle(() => ({
    transform: [{translateX: offset.value}],
  }));

  const handlePress = () => {
    offset.value = withRepeat(
      withTiming(SHAKE_OFFSET, {duration: 100}),
      5,
      true,
    );
  };

  return (
    <Animated.View style={[containerStyle, style]}>
      <InputField
        placeholder={placeholder}
        onFocus={() => props.onFocus ?? setIsFocused(true)}
        onBlur={() => props.onBlur ?? setIsFocused(false)}
        isFocused={isFocused}
        leftComponent={<IconButton name="notification" />}
        rightComponent={<IconButton name="notification" />}
        textInputStyle={{
          ...inputTextStyle,
        }}
        accessibilityLabel={accessibilityLabel ?? placeholder}
        {...props}
        accessibilityHint=""
      />
      <If condition={error}>
        <View style={formInputStyles.errorContainer}>
          <Caption
            variant={textCompVariant.captionMedium as never}
            textStyle={formInputStyles.error}>
            {error ?? ''}
          </Caption>
        </View>
      </If>
    </Animated.View>
  );
}

import React, {
  forwardRef,
  type ForwardedRef,
  type JSX,
  useState,
  useCallback,
  useEffect,
  useMemo,
  useRef,
} from 'react';
import {Platform, TextInput, View} from 'react-native';
import Animated from 'react-native-reanimated';

import useClipboard from '@hooks/useClipboard';
import useShakeAnimation from '@hooks/useShakeAnimation';

import InputField from '@shared/components/inputs/PawfectInput';
import {pinInputStyles} from '@shared/components/styles';

interface State {
  focused: boolean;
  showError: boolean;
  showSuccess: boolean;
}

interface PinInputProps {
  value: string;
  codeLength?: number;
  autoFocus?: boolean;
  cellWidth?: number;
  cellHeight?: number;
  error?: string;
  onFulfill?: (code: string) => void;
  onChangeText?: (text: string) => void;
  secureTextEntry?: boolean;
  success?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;

  cellFocusedStyle?: object;
  pinErrorMessage?: string;
  messageType?: 'default' | 'success' | 'warning' | 'error';
}

const autoComplete = Platform.select({
  android: 'sms-otp',
  default: 'one-time-code',
});

const PinInput = forwardRef(
  (props: PinInputProps, ref: ForwardedRef<TextInput>): JSX.Element => {
    const {
      value = '23234',
      codeLength = 5,
      autoFocus = true,
      cellWidth = 54,
      cellHeight = 54,
      error,
      onFulfill,
      onChangeText,
      secureTextEntry = false,
      success,
      onFocus = () => {},
      onBlur = () => {},
      cellFocusedStyle = {},
    } = props;
    const {shakeStyle, handleShake} = useShakeAnimation();
    const {getOTPFromClipboard} = useClipboard();

    const styles = pinInputStyles(cellWidth, cellHeight);

    const [state, setState] = useState<State>({
      focused: false,
      showError: false,
      showSuccess: false,
    });

    const handleFocus = useCallback(() => {
      onFocus();

      setState(prev => ({...prev, focused: true}));
    }, [onFocus]);

    const handleBlur = useCallback(() => {
      onBlur();
      setState(prev => ({...prev, focused: false}));
    }, [onBlur]);

    const handleInputChange = useCallback(
      async (code: string) => {
        const copiedOTP = await getOTPFromClipboard();
        const otpCode = code ?? copiedOTP;
        const isPasted = code.includes(copiedOTP ?? '');
        const sanitized = otpCode?.replace(/\D/g, '');
        onChangeText?.(sanitized ?? '');
        if (isPasted) {
          onChangeText?.(sanitized ?? '');
        }

        if (sanitized?.length === codeLength) {
          onFulfill?.(sanitized);
        }
      },
      [codeLength, getOTPFromClipboard, onChangeText, onFulfill],
    );

    useEffect(() => {
      if (error || success) {
        const type = error ? 'showError' : 'showSuccess';

        setState(prev => ({...prev, [type]: true}));
        handleShake();
      }
    }, [error, handleShake, success]);

    const renderCells = useMemo(
      () =>
        Array.from({length: codeLength}).map((_, index) => {
          const isFocused = state.focused && index === value.length;
          const forceFocus =
            value.length === codeLength && index === codeLength - 1;
          const cellFocused = isFocused || forceFocus;

          return (
            <View
              key={`pin-cell-${index + 1}`}
              style={[
                styles.inputField,
                cellFocused && styles.cellFocusedDefault,
                state.showError && styles.error,
                state.showSuccess && styles.success,
                cellFocusedStyle,
              ]}>
              <TextInput
                value={value[index]}
                editable={false}
                secureTextEntry={true}
                style={{...styles.inputFieldContainerStyle, ...styles.cellText}}
              />
            </View>
          );
        }),
      [
        codeLength,
        value,
        state.focused,
        state.showError,
        state.showSuccess,

        styles,
        cellFocusedStyle,
      ],
    );
    const refs = useRef(null);

    return (
      <View style={[shakeStyle, styles.cellWrapperContainer]}>
        <Animated.View style={styles.cellWrapper}>{renderCells}</Animated.View>

        <InputField
          forwardRef={ref}
          disableFullscreenUI={true}
          value={value}
          onChangeText={handleInputChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          autoFocus={autoFocus}
          keyboardType="number-pad"
          maxLength={codeLength}
          selection={{start: value.length, end: value.length}}
          secureTextEntry={secureTextEntry}
          spellCheck={false}
          returnKeyType="done"
          style={styles.textStyleRef}
          autoComplete={autoComplete}
          containerStyle={styles.inputFieldContainerStyle}
        />
      </View>
    );
  },
);

export default PinInput;

//eslint - plugin - react - native - a11y;

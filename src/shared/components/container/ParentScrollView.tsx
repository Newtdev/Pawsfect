import React, {type JSX, useMemo, useCallback, type ReactElement} from 'react';
import {Keyboard, StatusBar, type ViewStyle} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {KeyboardAwareScrollView} from 'react-native-keyboard-controller';

import Theme from '@shared/utils/themes';
import If from '@shared/components/container/If';
import {container} from '@shared/components/styles';
import PawfectButton from '@shared/components/buttons/PawfectButton';

interface ParentScrollViewProps {
  children: React.ReactNode;
  backgroundColor?: string;
  showsVerticalScrollIndicator?: boolean;
  noPadding?: boolean;
  containerStyle?: ViewStyle;
  onScroll?: () => void;
  enableAutomaticScroll?: boolean;
  onTouchParentView?: () => void;
  statusBarStyle?: 'light-content' | 'dark-content';
  screenTitle?: ReactElement;
  disableScrollOnKeyboardHide?: boolean;
  keyboardAvoidViewEnabled?: boolean;
}

export default function ParentScrollView({
  children,
  backgroundColor = Theme.primary.light,
  showsVerticalScrollIndicator = false,
  noPadding = false,
  containerStyle = {},
  onScroll = () => {},
  onTouchParentView = () => {},
  keyboardAvoidViewEnabled = true,
  disableScrollOnKeyboardHide = false,
  screenTitle,
}: Readonly<ParentScrollViewProps>): JSX.Element {
  const {top, bottom} = useSafeAreaInsets();

  const containerStyles = container();

  const parentStyleWithInsets = useMemo<ViewStyle>(
    () => ({
      ...(noPadding
        ? containerStyles.parent
        : containerStyles.parentWithPadding),
      paddingBottom: bottom,
      marginTop: top,
    }),
    [top, bottom, containerStyles, noPadding],
  );

  const onPressParentScrollView = useCallback(() => {
    Keyboard.dismiss();
    onTouchParentView?.();
  }, [onTouchParentView]);

  const onStartShouldSetResponder = useCallback(() => true, []);

  return (
    <>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={backgroundColor}
        translucent={!backgroundColor}
      />
      <KeyboardAwareScrollView
        bottomOffset={50}
        disableScrollOnKeyboardHide={disableScrollOnKeyboardHide}
        enabled={keyboardAvoidViewEnabled}
        testID="aware_scroll_view_container"
        style={parentStyleWithInsets}
        contentContainerStyle={containerStyle}
        showsVerticalScrollIndicator={showsVerticalScrollIndicator}
        scrollEventThrottle={15}
        onScroll={onScroll}
        onStartShouldSetResponder={onStartShouldSetResponder}>
        <PawfectButton
          onPress={onPressParentScrollView}
          style={containerStyles.parent}
          accessible={false}>
          <>
            <If condition={screenTitle}>{screenTitle}</If>
            {children}
          </>
        </PawfectButton>
      </KeyboardAwareScrollView>
    </>
  );
}

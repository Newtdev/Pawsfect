import React, {type JSX, useMemo, useCallback} from 'react';
import {Keyboard, StatusBar, type ViewStyle} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {KeyboardAwareScrollView} from 'react-native-keyboard-controller';

import Theme from '@shared/utils/themes';
import If from '@shared/components/container/If';
import {container} from '@shared/components/styles';
import PawfectButton from '@shared/components/buttons/PawfectButton';
import type {ParentScrollViewProps} from '@shared/types';

export default function ParentScrollView({
  children,
  backgroundColor = Theme.primary.default,
  showsVerticalScrollIndicator = false,
  colouredStatusBar = true,
  containerStyle = {},
  onScroll = () => {},
  onTouchParentView = () => {},
  keyboardAvoidViewEnabled = true,
  disableScrollOnKeyboardHide = false,
  screenTitle,
  bottomOffset = 100,
}: Readonly<ParentScrollViewProps>): JSX.Element {
  const {top, bottom} = useSafeAreaInsets();

  const containerStyles = container();

  const parentStyleWithInsets = useMemo<ViewStyle>(
    () => ({
      ...containerStyles.parent,
      paddingBottom: bottom,
      ...(!colouredStatusBar && {marginTop: top}),
      backgroundColor,
    }),
    [containerStyles.parent, bottom, colouredStatusBar, top, backgroundColor],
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
        backgroundColor={'blue'}
        translucent={!!backgroundColor}
      />
      <KeyboardAwareScrollView
        bottomOffset={bottomOffset}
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
          accessible={false}
          activeOpacity={1}>
          <>
            <If condition={screenTitle}>{screenTitle}</If>
            {children}
          </>
        </PawfectButton>
      </KeyboardAwareScrollView>
    </>
  );
}

import {View} from 'react-native';
import React, {useMemo} from 'react';

import type {ViewPropsType} from '@shared/types';
import PawfectButton from '@shared/components/buttons/PawfectButton';
import {styles} from '@shared/components/styles';
import Caption from '@shared/components/text/Caption';

interface TabProps {
  content: string;
  isActive?: boolean;
  buttonStyle?: ViewPropsType;
  [x: string]: unknown;
}
export default function Tab({
  content,
  isActive = false,
  buttonStyle,
  ...props
}: Readonly<TabProps>) {
  const activeTabText = useMemo(
    () => (isActive ? styles.activeTabText : styles.caption),
    [isActive],
  );
  const activeTabLine = useMemo(
    () =>
      isActive
        ? {...styles.bottomLine, ...styles.activeTabLine}
        : styles.bottomLine,
    [isActive],
  );
  return (
    <PawfectButton
      buttonStyle={[styles.container, buttonStyle]}
      accessible={true}
      accessibilityRole="tab"
      accessibilityState={{selected: isActive}}
      accessibilityLabel={content}
      {...props}>
      <>
        <Caption variant={'captionMedium'} textStyle={activeTabText}>
          {content}
        </Caption>
        <View style={activeTabLine} />
      </>
    </PawfectButton>
  );
}

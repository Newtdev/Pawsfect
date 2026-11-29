import React, {useMemo, type JSX} from 'react';

import type {ViewPropsType} from '@shared/types';
import textCompVariant from '@shared/utils/text';
import Theme from '@shared/utils/themes';
import PawfectButton from '@shared/components/buttons/PawfectButton';
import {chipStyle} from '@shared/components/styles';
import Caption from '@shared/components/text/Caption';

export interface IconButtonProps {
  buttonContainerStyle?: ViewPropsType;
  chipButtonStyle?: ViewPropsType;
  content: string;
  [x: string]: unknown;
  excluded?: boolean;
}

export default function Chip({
  buttonContainerStyle,
  chipButtonStyle,
  content,
  excluded = false,
  ...props
}: Readonly<IconButtonProps>): JSX.Element {
  const style = useMemo(
    () =>
      excluded
        ? {
            borderColor: Theme.error.default,
            backgroundColor: Theme.error.transparent,
          }
        : {
            borderColor: Theme.primary.default,
            backgroundColor: Theme.primary.transparent,
          },
    [excluded],
  );

  // Accessibility label and state
  const accessibilityLabel = `${content}${excluded ? ', excluded' : ''}`;
  const accessibilityState = {selected: !excluded, disabled: !!props.disabled};

  return (
    <PawfectButton
      containerStyle={buttonContainerStyle}
      buttonStyle={[{...chipStyle.chip, ...style}, chipButtonStyle]}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={accessibilityState}
      {...props}>
      <Caption
        variant={textCompVariant.captionSmall as never}
        textStyle={chipStyle.body}>
        {content}
      </Caption>
    </PawfectButton>
  );
}

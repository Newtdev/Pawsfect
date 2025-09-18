import React, {type JSX} from 'react';

import type {IconName, ViewPropsType} from '@shared/types';
import {verticalScale, horizontalScale} from '@shared/utils/helpers';
import PawfectButton from '@shared/components/buttons/PawfectButton';
import {buttons} from '@shared/components/styles';
import SVGWrapper from '@shared/components/SVGWrapper';

export interface IconButtonProps {
  buttonContainerStyle?: ViewPropsType;
  buttonStyle?: ViewPropsType;
  icon?: IconName;
  colour?: string;
  height?: number;
  width?: number;
  accessibilityLabel?: string;
  accessible?: boolean;
  fill?: string;
  [x: string]: unknown;
}

export default function IconButton({
  buttonContainerStyle,
  buttonStyle,
  icon = 'notification',
  height = verticalScale(24),
  width = horizontalScale(24),
  accessibilityLabel,
  accessible = true,
  fill,
  ...props
}: Readonly<IconButtonProps>): JSX.Element {
  return (
    <PawfectButton
      containerStyle={buttonContainerStyle}
      buttonStyle={[buttons.iconButtonWithBorder, buttonStyle]}
      accessibilityLabel={accessibilityLabel ?? `${icon} button`}
      accessible={accessible}
      {...props}>
      <SVGWrapper
        name={icon}
        height={height}
        width={width}
        fill={fill}
        accessibilityLabel={accessibilityLabel ?? `${icon} icon`}
        accessible={false}
      />
    </PawfectButton>
  );
}

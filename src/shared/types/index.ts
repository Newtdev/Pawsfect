import type {ReactElement, Ref} from 'react';
import type {
  TouchableOpacityProps,
  View,
  StyleProp,
  TextStyle,
  ViewStyle,
  TextInput,
} from 'react-native';

type FontWeightStyle =
  | '100'
  | '200'
  | '300'
  | '400'
  | '500'
  | '600'
  | '700'
  | '800'
  | '900';

export type TextVariantStyle = {
  fontSize: number;
  fontFamily: string;
  fontWeight: FontWeightStyle;
  lineHeight?: number;
  fontStyle?: 'normal' | 'italic';
};

export type IconName = 'notification' | 'logo' | 'filter' | 'chevronLeft';

export type ViewPropsType = StyleProp<ViewStyle>;
export type TextPropsType = StyleProp<TextStyle>;

export interface PawfectButtonProps extends TouchableOpacityProps {
  children: ReactElement;
  containerStyle?: ViewPropsType;
  buttonStyle?: ViewPropsType;
  disabledStyle?: ViewPropsType;
  buttonRef?: Ref<View>;
  disabled?: boolean;
  onPress?: () => void;
}

export type FontKey =
  | 'thinItalic'
  | 'thin'
  | 'extraLight'
  | 'extraLightItalic'
  | 'light'
  | 'lightItalic'
  | 'italic'
  | 'regular'
  | 'medium'
  | 'mediumItalic'
  | 'semiBold'
  | 'semiboldItalic'
  | 'bold'
  | 'boldItalic'
  | 'extraBold'
  | 'extraBoldItalic'
  | 'black'
  | 'blackItalic';

export type APP_SCREENS<
  T extends Record<string, object | undefined>,
  K = unknown,
> = Array<
  {
    name: keyof T;
    component: React.ComponentType;
    options?: object;
  } & K
>;

export interface ParentScrollViewProps {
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
  colouredStatusBar?: boolean;
  bottomOffset?: number;
}

export type InputFieldProps = {
  textInputStyle?: TextStyle;
  value?: string;
  isFocused?: boolean;
  forwardRef?: React.Ref<TextInput>;
  onPress?: () => void;
  rightComponent?: React.ReactNode;
  leftComponent?: React.ReactNode;
  leftContainerStyle?: ViewPropsType;
  containerStyle?: ViewPropsType;
  width?: number;
  height?: number;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessible?: boolean;
  [key: string]: unknown;
};

import {type StyleProp, StyleSheet} from 'react-native';

import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '@shared/utils/helpers';
import Theme from '@shared/utils/themes';
import Fonts from '@shared/utils/fonts';

export const container = (
  backgroundColor: string = '',
): StyleSheet.NamedStyles<{[key: string]: StyleProp<unknown>}> => ({
  parent: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor,
  },
  parentWithPadding: {
    flex: 1,
    flexDirection: 'column',
    paddingHorizontal: horizontalScale(14),
  },
});

export const headerStyle = () =>
  StyleSheet.create({
    textStyle: {},
  });

export const buttons = StyleSheet.create({
  button: {
    borderRadius: 6,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    columnGap: 16,
    alignItems: 'center',
    paddingVertical: verticalScale(12),
    paddingHorizontal: horizontalScale(32),
  },
  iconButtonWithBorder: {
    height: verticalScale(30),
    width: horizontalScale(30),
    borderRadius: moderateScale(100),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  chip: {},
});

export const textInputStyles = (isFocused: boolean, error: boolean = false) => {
  const isFocusedStyle = isFocused && Theme.primary.default;
  const isErrorStyle = error && Theme.error.default;
  return StyleSheet.create({
    container: {
      backgroundColor: Theme.primary.light,
      paddingHorizontal: horizontalScale(13),
      borderRadius: moderateScale(30),
      borderWidth: 1,
      borderColor: isFocusedStyle || isErrorStyle || Theme.primary.transparent,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-evenly',
    },
    textField: {
      paddingHorizontal: horizontalScale(13),
      width: '90%',
    },

    rightIconContainer: {
      width: horizontalScale(48),
      height: verticalScale(48),
      alignItems: 'center',
      justifyContent: 'center',
    },
    leftIconContainer: {
      width: horizontalScale(30),
      height: verticalScale(48),
      alignItems: 'center',
      justifyContent: 'center',
    },
    labelContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    labelHeading: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: verticalScale(4),
    },
  });
};

export const screenHeaderStyle = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 41,
  },
  title: {
    textTransform: 'none',
    color: Theme.black,
  },
  iconButton: {
    borderColor: Theme.black,
  },
});

export const buttonStyles = StyleSheet.create({
  button: {
    borderRadius: moderateScale(36),
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    columnGap: 6,
    alignItems: 'center',
    height: verticalScale(56),
    width: horizontalScale(350),
    paddingVertical: verticalScale(1),
    paddingHorizontal: horizontalScale(16),
  },
});

export const chipStyle = StyleSheet.create({
  chip: {
    paddingVertical: moderateScale(8),
    paddingHorizontal: moderateScale(24),
    borderWidth: 1,
    borderRadius: moderateScale(16),
    height: verticalScale(31),
  },
  body: {
    color: Theme.grey0,
  },
});

export const styles = StyleSheet.create({
  container: {
    rowGap: 6,
    justifyContent: 'center',
  },
  caption: {
    color: Theme.grey1,
  },
  bottomLine: {},
  activeTabText: {
    color: Theme.primary.default,
  },
  activeTabLine: {
    borderWidth: moderateScale(1),
    borderColor: Theme.primary.default,
  },
});

export const rightHeaderStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',

    columnGap: moderateScale(15),
  },
  iconButton: {
    borderColor: Theme.black,
  },
});

export const screenHeaderDescriptionStyles = StyleSheet.create({
  description: {
    color: Theme.grey0,
  },

  descritionContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    rowGap: 2,
  },
});

export const screenTitleStyles = StyleSheet.create({
  rightContainer: {
    marginLeft: 'auto',
  },
});

export const formInputStyles = StyleSheet.create({
  errorContainer: {
    padding: horizontalScale(10),
  },
  error: {
    color: Theme.error.default,
  },
});

export const pinInputStyles = (cellWidth: number, cellHeight: number) =>
  StyleSheet.create({
    cellDefault: {
      borderWidth: 1,
    },
    cellFocusedDefault: {
      borderColor: Theme.primary.default,

      borderWidth: 1,
    },
    error: {
      borderColor: Theme.error.default,
      borderWidth: 1,
    },
    success: {
      borderColor: Theme.primary.transparent,
      borderWidth: 1,
    },
    inputFieldContainerStyle: {
      backgroundColor: 'transparent',
      width: '100%',
    },
    inputField: {
      backgroundColor: Theme.primary.transparent,
      width: horizontalScale(cellWidth),
      height: horizontalScale(cellHeight),
      marginRight: horizontalScale(8),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: moderateScale(8),
      borderWidth: 1,
      borderColor: Theme.primary.light,
      color: 'blue',
    },
    textStyle: {
      color: 'red',
    },
    cellWrapperContainer: {
      flexDirection: 'row',
      alignItems: 'stretch',
      justifyContent: 'center',
    },
    cellWrapper: {
      position: 'absolute',
      height: '100%',
      flexDirection: 'row',
      alignItems: 'center',
    },
    textStyleRef: {
      height: horizontalScale(48),
      marginBottom: horizontalScale(20),
      flex: 1,
      opacity: 0.019,

      textAlign: 'center',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'transparent',
    },
    cellText: {
      textAlign: 'center',
      color: 'red',
      fontFamily: Fonts.bold?.fontFamily,
      fontWeight: Fonts.bold?.fontWeight as '700',
      fontStyle: Fonts.bold?.fontStyle,
      fontSize: 30,
    },
  });

export const searchInputStyles = StyleSheet.create({
  inputContainerStyle: {
    backgroundColor: Theme.white,
  },
  iconStyle: {
    backgroundColor: Theme.secondary,
    paddingVertical: verticalScale(8),
    paddingHorizontal: horizontalScale(8),
    height: verticalScale(30),
    width: horizontalScale(30),
  },
});

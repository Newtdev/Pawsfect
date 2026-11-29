import React from 'react';
import {Image, Platform, StyleSheet, View} from 'react-native';
import {t} from 'i18next';
import {Controller, useForm} from 'react-hook-form';

import ParentScrollView from '@shared/components/container/ParentScrollView';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
  isTablet,
} from '@shared/utils/helpers';
import useOrientation from '@hooks/useOrientation';
import InputField from '@shared/components/inputs/PawfectInput';
import Header from '@shared/components/text/Header';
import image from 'src/core/assets/image';
import Theme from '@shared/utils/themes';
import textCompVariant from '@shared/utils/text';
import SubHeader from '@shared/components/text/SubHeader';
import PawfectButton from '@shared/components/buttons/PawfectButton';
import Body from '@shared/components/text/Body';
import ActionButton, {
  ButtonTypeEnum,
} from '@shared/components/buttons/ActionButton';

type LoginFormProps = {
  email: string;
  password: string;
};

const Login = () => {
  const {isPortrait} = useOrientation();

  const loginStyle = styles(isPortrait);
  const {
    handleSubmit,
    control,
    formState: {errors},
  } = useForm<LoginFormProps>({
    //   resolver: yupResolver,
    defaultValues: {
      email: 'dummy@gmail.com',
      password: 'dummydata',
    },
  });

  const activateBiometric = false;
  return (
    <ParentScrollView
      containerStyle={loginStyle.container}
      backgroundColor={Theme.primary.default}>
      <View style={loginStyle.subContainer}>
        <View style={loginStyle.header}>
          <Image
            source={image.Pets}
            style={loginStyle.heroImage}
            resizeMode="contain"
          />
        </View>

        <View style={loginStyle.textHeader}>
          <Header
            textStyle={loginStyle.titleColor}
            variant={textCompVariant.headerMedium}>
            {t('auth.login.header')}
          </Header>
          <SubHeader textStyle={loginStyle.titleColor}>
            {t('auth.login.descriptions')}
          </SubHeader>
        </View>
        <View style={loginStyle.form}>
          <Controller
            control={control}
            name="email"
            render={({field: {onChange, onBlur, value}}) => (
              <InputField
                placeholder={t('auth.login.email')}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                errorMessage={errors?.email?.message}
                leftIcon={{
                  type: 'ionicons',
                  name: 'mail-outline',
                  size: moderateScale(24),
                  color: '#6B7280',
                }}
              />
            )}
          />
          <Controller
            control={control}
            name="password"
            render={({field: {onChange, onBlur, value}}) => (
              <InputField
                placeholder={t('auth.login.password')}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                //   secureTextEntry={isShowPassword ? true : false}
                //   errorMessage={errors?.password?.message}
                //   leftIcon={{
                //     type: 'materialCommunityIcons',
                //     name: 'lock-outline',
                //     size: moderateScale(24),
                //     color: '#6B7280',
                //   }}
                //   rightIcon={{
                //     type: 'feather',
                //     // name: !isShowPassword ? 'eye' : 'eye-off',
                //     size: moderateScale(24),
                //     color: '#6B7280',
                //     // onPress: onPasswordVisibiltyChange,
                //   }}
              />
            )}
          />
          <PawfectButton
            style={loginStyle.forgotPassword}
            // onPress={onForgotPassword}
          >
            <Body textStyle={loginStyle.forgotPasswordText}>
              {t('auth.login.forget')}
            </Body>
          </PawfectButton>
        </View>
      </View>
      <View style={staticStyles.centered}>
        <ActionButton
          variant={ButtonTypeEnum.Default}
          //   onPress={handleSubmit(onSubmit)}
          isLoading={true}
          name={!activateBiometric ? t('button.signin') : t('button.biometric')}
        />

        <View style={loginStyle.footer}>
          <Body textStyle={loginStyle.footerText}>
            {t('auth.login.account')}
          </Body>

          <PawfectButton onPress={() => {}}>
            <Body textStyle={{...loginStyle.footerLink, color: Theme.white}}>
              {t('auth.login.signup')}
            </Body>
          </PawfectButton>
        </View>
      </View>
    </ParentScrollView>
  );
};

export default Login;

const styles = (isPortrait: boolean) =>
  StyleSheet.create({
    container: {
      //   flex: 1,
      justifyContent: 'space-between',
    },
    subContainer: {height: '100%'},

    header: {
      height: verticalScale(300),
      position: 'relative',
      justifyContent: 'flex-end',
      alignItems: 'center',
      paddingHorizontal: horizontalScale(24),
      paddingVertical: verticalScale(20),
    },
    textHeader: {
      paddingHorizontal: horizontalScale(16),
      rowGap: verticalScale(10),
      width: '100%',
      marginHorizontal: 'auto',

      marginTop: verticalScale(24),
    },
    heroImage: {
      position: 'absolute',
      width: '100%',
      aspectRatio: 1 / 2,
      height: isPortrait ? '90%' : '80%',
    },
    overlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0, 0, 0, 0.3)',
    },
    title: {
      fontSize: moderateScale(32),
      fontWeight: '700',
      textAlign: isTablet ? 'center' : 'justify',
    },
    subtitle: {
      fontSize: moderateScale(16),
      opacity: 0.9,
      textAlign: isTablet ? 'center' : 'justify',
    },
    form: {
      flex: 1,
      paddingVertical: verticalScale(16),
      paddingHorizontal: horizontalScale(16),
      rowGap: verticalScale(16),
      width: '100%',
      maxWidth: 900,
      marginHorizontal: 'auto',
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#F3F4F6',
      borderRadius: moderateScale(12),
      padding: verticalScale(16),
      gap: horizontalScale(12),
    },
    input: {
      flex: 1,
      fontSize: moderateScale(16),
      color: '#111827',
      ...Platform.select({
        web: {
          outlineStyle: 'none',
        },
      }),
    },
    forgotPassword: {
      alignSelf: 'flex-end',
    },
    forgotPasswordText: {
      color: Theme.white,
      fontSize: moderateScale(14),
    },

    footer: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 4,
      marginTop: 24,
    },
    footerText: {
      color: '#4B5563',
      fontSize: moderateScale(14),
    },
    footerLink: {
      fontSize: moderateScale(14),
      fontWeight: '600',
    },
    titleColor: {
      color: Theme.white,
    },
  });

const staticStyles = StyleSheet.create({
  centered: {
    marginHorizontal: 'auto',
  },
});

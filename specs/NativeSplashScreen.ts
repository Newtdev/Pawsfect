import { type TurboModule, TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
    show: () => void;
    hide:()=> void
}


let splashModule: Spec | null = null;

export const getSplashModule = (): Spec | null => {
  if (!splashModule) {
    try {
      splashModule =
          TurboModuleRegistry.getEnforcing<Spec>('NativeSplashScreen');
        
          console.log('🚀 ~ splashModule:', splashModule);

    } catch (e) {
      console.warn('NativeSplashScreen module not available', e);
    }
  }
  return splashModule;
};

// Safe methods to call
export const hideSplash = () => getSplashModule()?.hide();
export const showSplash = () => getSplashModule()?.show();



// export default TurboModuleRegistry.getEnforcing<Spec>('NativeSplashScreen');

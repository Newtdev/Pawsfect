package com.pawsfect

import com.facebook.react.BaseReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.module.model.ReactModuleInfo
import com.facebook.react.module.model.ReactModuleInfoProvider
import com.facebook.react.uimanager.ViewManager
import java.util.Collections


class NativeSplashScreenPackage : BaseReactPackage(){
    override fun getModule(name: String, reactContext: ReactApplicationContext): NativeModule? {
        return if (name == "NativeSplashScreenModule") {
            NativeSplashScreenModule(reactContext);
        } else {
            null
        }
    }



    override fun getReactModuleInfoProvider(): ReactModuleInfoProvider {
        return ReactModuleInfoProvider {
            val moduleInfos: MutableMap<String, ReactModuleInfo> = HashMap()

            moduleInfos["NativeSplashScreenModule"] = ReactModuleInfo(
                "NativeSplashScreenModule",   // moduleName: The name that JavaScript uses to access this module.
                // This must match the name in your JS/TS spec.
                "NativeSplashScreenModule",   // className: The native Java/Kotlin class name.
                canOverrideExistingModule = false,                  // canOverrideExistingModule: True if this module can override another.
                needsEagerInit = false,                  // needsEagerInit: True if this module should be initialized immediately.
                // Generally false for TurboModules to allow lazy loading.
                isCxxModule =                   // has         : Indicates it's a TurboModule (true for TurboModules).
                    false,                  // is           : Legacy (false for TurboModules).
                isTurboModule = true                   // lazyLoad   : Deprecated, generally ignored for TurboModules.
            )
            // Add metadata for any other TurboModules you have.
            moduleInfos
        }
    }



    // View Managers are registered here as usual, regardless of old/new architecture.
    override fun createViewManagers(reactContext: ReactApplicationContext): List<ViewManager<*, *>> {
        return Collections.emptyList()
    }

}


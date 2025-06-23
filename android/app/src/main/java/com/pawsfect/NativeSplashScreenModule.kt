package com.pawsfect

import android.annotation.SuppressLint
import android.util.Log
import android.view.View
import android.widget.ImageView // We'll assume a simple ImageView for the splash content
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.module.annotations.ReactModule
import com.facebook.react.bridge.UiThreadUtil

@ReactModule(name = "NativeSplashScreenModule")
class NativeSplashScreenModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    // A static reference to the splash view. This allows us to access it from anywhere
    // and ensures it persists across potential Activity recreations.
    companion object {
        @SuppressLint("StaticFieldLeak")
        private var splashImageView: ImageView? = null

        // Method to set the splash ImageView reference from MainActivity
        @JvmStatic
        fun setSplashImageView(imageView: ImageView?) {
            splashImageView = imageView
        }
    }

    override fun getName(): String {
        return "NativeSplashScreenModule"
    }

    // This method can be called from JavaScript to hide the splash screen
    @ReactMethod
    fun hide() {
        UiThreadUtil.runOnUiThread {
            if (splashImageView != null) {
                // Set visibility to GONE to remove it from the layout entirely
                splashImageView?.visibility = View.GONE
                Log.d("NativeSplashScreenModule", "Splash screen HIDDEN.")
            } else {
                Log.w("NativeSplashScreenModule", "splashImageView is null when calling hide().")
            }
        }
    }

    // This method can be called from JavaScript to show the splash screen (e.g., on re-entry)
    @ReactMethod

    fun show() {
        UiThreadUtil.runOnUiThread {
            if (splashImageView != null) {
                splashImageView?.visibility = View.VISIBLE
            } else {
                Log.w("NativeSplashScreenModule", "splashImageView is null when calling show().")
            }
        }
    }

}

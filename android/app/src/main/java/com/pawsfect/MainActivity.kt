package com.pawsfect

import android.os.Build
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate

import android.os.Bundle
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import android.view.ViewGroup

import android.widget.ImageView
import androidx.annotation.RequiresApi


class MainActivity : ReactActivity() {
    private var splashScreenImageView: ImageView? = null

    @RequiresApi(Build.VERSION_CODES.S)
    override fun onCreate(savedInstanceState: Bundle?) {
        //call before `super.onCreate`
        // THIS LINE IS CRUCIAL FOR ANDROID 12+ SPLASH SCREEN API
        installSplashScreen() // Initializes the new Splash Screen API
//        setTheme(R.style.AppTheme)

        super.onCreate(null)
        // --- Custom Overlay Splash Logic ---
        splashScreenImageView = ImageView(this).apply{
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
            setBackgroundColor(resources.getColor(R.color.green))
            setImageResource(R.drawable.middle)
            scaleType = ImageView.ScaleType.FIT_CENTER
        }
        val contentView = window.decorView as ViewGroup
        contentView.addView(splashScreenImageView, ViewGroup.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT,
            ViewGroup.LayoutParams.MATCH_PARENT
        ))
        NativeSplashScreenModule.setSplashImageView(splashScreenImageView!!)



    }
    /**
     * Returns the name of the main component registered from JavaScript. This is used to schedule
     * rendering of the component.
     */
    override fun getMainComponentName(): String = "Pawsfect"

  /**
   * Returns the instance of the [ReactActivityDelegate]. We use [DefaultReactActivityDelegate]
   * which allows you to enable New Architecture with a single boolean flags [fabricEnabled]
   */
  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)

    override fun onDestroy() {
        super.onDestroy()
        // Clean up: Ensure the splash view is removed from the window
        (window.decorView as ViewGroup).removeView(splashScreenImageView)
        NativeSplashScreenModule.setSplashImageView(splashScreenImageView) // Clear static reference
    }

}

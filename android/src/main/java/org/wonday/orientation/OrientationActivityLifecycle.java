package org.wonday.orientation;

import android.app.Activity;
import android.app.Application;
import android.os.Bundle;

/**
 * @deprecated OrientationModule now observes React Native's {@code LifecycleEventListener}
 * directly. Kept as a no-op so existing {@code MainApplication} registrations continue to compile.
 */
@Deprecated
public class OrientationActivityLifecycle implements Application.ActivityLifecycleCallbacks {
    private static volatile OrientationActivityLifecycle instance;

    public static OrientationActivityLifecycle getInstance() {
        if (instance == null) {
            synchronized (OrientationActivityLifecycle.class) {
                if (instance == null) {
                    instance = new OrientationActivityLifecycle();
                }
            }
        }
        return instance;
    }

    private OrientationActivityLifecycle() {}

    @Override
    public void onActivityCreated(Activity activity, Bundle savedInstanceState) {}

    @Override
    public void onActivityStarted(Activity activity) {}

    @Override
    public void onActivityResumed(Activity activity) {}

    @Override
    public void onActivityPaused(Activity activity) {}

    @Override
    public void onActivityStopped(Activity activity) {}

    @Override
    public void onActivitySaveInstanceState(Activity activity, Bundle outState) {}

    @Override
    public void onActivityDestroyed(Activity activity) {}
}

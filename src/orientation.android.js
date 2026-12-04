//
//  react-native-orientation-locker
//
//
//  Created by Wonday on 17/5/12.
//  Copyright (c) wonday.org All rights reserved.
//

"use strict";
const OrientationNative = require("react-native").NativeModules.Orientation;
const { NativeEventEmitter, Platform } = require("react-native");
let LocalEventEmitter;

// Before RN 0.65, NativeEventEmitter only forwarded addListener/removeListeners
// to the native module on iOS, not Android.
function needsManualAndroidListenerForwarding() {
  const rnVersion = Platform.constants && Platform.constants.reactNativeVersion;
  return Boolean(rnVersion && rnVersion.major === 0 && rnVersion.minor < 65);
}

function addNativeListener(eventName, handler) {
  LocalEventEmitter =
    LocalEventEmitter ?? new NativeEventEmitter(OrientationNative);
  const manual = needsManualAndroidListenerForwarding();
  if (manual) {
    OrientationNative.addListener(eventName);
  }
  const subscription = LocalEventEmitter.addListener(eventName, handler);
  if (!manual) {
    return subscription;
  }
  let removed = false;
  return {
    remove: () => {
      if (removed) {
        return;
      }
      removed = true;
      subscription.remove();
      OrientationNative.removeListeners(1);
    },
  };
}

var listeners = {};

var id = 0;
var META = "__listener_id";

var locked = false;

function getKey(listener) {
  if (!listener.hasOwnProperty(META)) {
    if (!Object.isExtensible(listener)) {
      return "F";
    }
    Object.defineProperty(listener, META, {
      value: "L" + ++id,
    });
  }
  return listener[META];
}

export default class Orientation {
  static configure = (_options) => {
    // ios only
  };

  static getOrientation = (cb) => {
    OrientationNative.getOrientation((orientation) => {
      cb(orientation);
    });
  };

  static getDeviceOrientation = (cb) => {
    OrientationNative.getDeviceOrientation((deviceOrientation) => {
      cb(deviceOrientation);
    });
  };

  static isLocked = () => {
    return locked;
  };

  static lockToPortrait = () => {
    locked = true;
    OrientationNative.lockToPortrait();
  };

  static lockToPortraitUpsideDown = () => {
    locked = true;
    OrientationNative.lockToPortraitUpsideDown();
  };

  static lockToLandscape = () => {
    locked = true;
    OrientationNative.lockToLandscape();
  };

  static lockToLandscapeRight = () => {
    locked = true;
    OrientationNative.lockToLandscapeRight();
  };

  static lockToLandscapeLeft = () => {
    locked = true;
    OrientationNative.lockToLandscapeLeft();
  };

  // OrientationMaskAllButUpsideDown
  static lockToAllOrientationsButUpsideDown = () => {
    locked = true;
  };

  static unlockAllOrientations = () => {
    locked = false;
    OrientationNative.unlockAllOrientations();
  };

  static addOrientationListener = (cb) => {
    var key = getKey(cb);
    listeners[key] = addNativeListener("orientationDidChange", (body) => {
      cb(body.orientation);
    });
  };

  static removeOrientationListener = (cb) => {
    var key = getKey(cb);
    if (!listeners[key]) {
      return;
    }
    listeners[key].remove();
    listeners[key] = null;
  };

  static addDeviceOrientationListener = (cb) => {
    var key = getKey(cb);
    listeners[key] = addNativeListener("deviceOrientationDidChange", (body) => {
      cb(body.deviceOrientation);
    });
  };

  static removeDeviceOrientationListener = (cb) => {
    var key = getKey(cb);
    if (!listeners[key]) {
      return;
    }
    listeners[key].remove();
    listeners[key] = null;
  };

  static addLockListener = (cb) => {
    var key = getKey(cb);
    listeners[key] = addNativeListener("lockDidChange", (body) => {
      cb(body.orientation);
    });
  };

  static removeLockListener = (cb) => {
    var key = getKey(cb);
    if (!listeners[key]) {
      return;
    }
    listeners[key].remove();
    listeners[key] = null;
  };

  static removeAllListeners = () => {
    for (var key in listeners) {
      if (!listeners[key]) {
        continue;
      }
      listeners[key].remove();
      listeners[key] = null;
    }
  };

  static getInitialOrientation = () => {
    return OrientationNative.initialOrientation;
  };

  static getAutoRotateState = (cb) => {
    OrientationNative.getAutoRotateState((state) => {
      cb(state);
    });
  };
}

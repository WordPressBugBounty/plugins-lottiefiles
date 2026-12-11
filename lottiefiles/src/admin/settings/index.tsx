/**
 * Copyright 2022 Design Barn Inc.
 */

import { TrackerProvider } from '@context/tracker-provider';
import { appDetails } from '@helpers/consts';
import { createTrackerBridge } from '@host';
import { DefaultIdentity } from '@lottiefiles/plugin-tracker';
import * as React from 'react';
import ReactDOM from 'react-dom';

import { deleteSettings, getSettings, updateSettings } from '../../api/settings';
import { getEpoch } from '../../utils';

import { App } from './App';

function initializeApp() {
  getSettings()
    .then(response => {
      const TRACKER_API_KEY = process.env.TRACKER_API_KEY;
      const TIME = getEpoch();
      const PLATFORM = appDetails.name;
      const APP_VERSION = appDetails.version;
      const SOURCE_ID = appDetails.hitcountsource;
      const settings = typeof response === 'object' && 'userData' in response ? response : null;
      const TOKEN = settings?.userData?.accessToken;
      const IS_ALLOW_TRACKING = settings?.shareUserData === true;
      const DEVICE_ID = IS_ALLOW_TRACKING ? new DefaultIdentity().initializeDeviceId() : '';

      // Initialize tracker host bridge
      return createTrackerBridge(
        TRACKER_API_KEY,
        TIME,
        PLATFORM,
        APP_VERSION,
        DEVICE_ID,
        SOURCE_ID,
        TOKEN,
        IS_ALLOW_TRACKING,
      );
    })
    .then(tracker => {
      const container = document.getElementById('lottiefiles-admin-settings');
      if (container) {
        ReactDOM.render(
          <TrackerProvider instance={tracker}>
            <App getSettings={getSettings} updateSettings={updateSettings} deleteSettings={deleteSettings} />
          </TrackerProvider>,
          container,
        );
      }
    })
    .catch(error => {
      console.error('Error initializing LottieFiles settings:', error);
    });
}

window.addEventListener('load', initializeApp);

/** This file contains all public configuration variables for different environments. */

const config = {
  development: {
    firebase: {
      apiKey: "AIzaSyB6jICg__HEdtZRcSoIoeUMau41jvKNwvU",
      authDomain: "setwithfriends-dev.web.app",
      databaseURL: "https://setwithfriends-dev.firebaseio.com",
      projectId: "setwithfriends-dev",
      storageBucket: "setwithfriends-dev.appspot.com",
      appId: "1:369319422608:web:b9038b38a1bd598048c615",
    },
  },
  preview: {
    firebase: {
      apiKey: "AIzaSyB6jICg__HEdtZRcSoIoeUMau41jvKNwvU",
      authDomain: "setwithfriends-dev.web.app",
      databaseURL: "https://setwithfriends-dev.firebaseio.com",
      projectId: "setwithfriends-dev",
      storageBucket: "setwithfriends-dev.appspot.com",
      messagingSenderId: "369319422608",
      appId: "1:369319422608:web:b9038b38a1bd598048c615",
      measurementId: "G-GN0204W8F7",
    },
  },
  production: {
    firebase: {
      apiKey: "AIzaSyCeKQ4rauZ_fq1rEIPJ8m5XfppwjtmTZBY",
      authDomain: "setwithfriends.com",
      databaseURL: "https://setwithfriends.firebaseio.com",
      projectId: "setwithfriends",
      storageBucket: "setwithfriends.appspot.com",
      messagingSenderId: "970544876139",
      appId: "1:970544876139:web:06295fe4079007f76abf2e",
      measurementId: "G-QDX193SN7R",
    },
  },
};

/** The environment of the application. */
export const env = import.meta.env.MODE || "development";

/** Indicates whether the app is running in development, on emulator. */
export const isDev = env === "development";

/** The version number (A.B.C) of the application, set by CI in production builds. */
export const version = import.meta.env.VITE_SWF_VERSION ?? null;

export default config[env];

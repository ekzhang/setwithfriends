export const isDev = import.meta.env.MODE === "development";
export const version = import.meta.env.VITE_APP_VERSION ?? null;

const firebase = isDev
  ? {
      apiKey: "demo-setparty",
      authDomain: "demo-setparty.firebaseapp.com",
      databaseURL: "https://demo-setparty-default-rtdb.firebaseio.com",
      projectId: "demo-setparty",
      storageBucket: "demo-setparty.appspot.com",
      appId: "1:000000000000:web:0000000000000000000000",
    }
  : {
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      appId: import.meta.env.VITE_FIREBASE_APP_ID,
    };

if (!isDev && Object.values(firebase).some((value) => !value)) {
  throw new Error(
    "Missing Firebase configuration. Set the VITE_FIREBASE_* variables.",
  );
}

export default { firebase };

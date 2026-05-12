import { initializeApp } from "firebase/app";
import { initializeFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyDQdvrtEVCg_52d7pPuoi4kwZlHgD9jp1g",

  authDomain: "xedulichhoanggia-551c6.firebaseapp.com",

  projectId: "xedulichhoanggia-551c6",

  storageBucket: "xedulichhoanggia-551c6.appspot.com",

  messagingSenderId: "967038885896",

  appId: "1:967038885896:web:b0bb1daccbc9753d68b1bd",

  measurementId: "G-8SGYMGWWKG",
};

const app = initializeApp(firebaseConfig);
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
});

export const auth = getAuth(app);

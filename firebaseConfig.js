// COLOQUE SEUS DADOS DO FIREBASE
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAXdXsGdHyVMeU-oJx7ib18cNCU6Urdt_0",
  authDomain: "aniversario---10.firebaseapp.com",
  projectId: "aniversario---10",
  storageBucket: "aniversario---10.firebasestorage.app",
  messagingSenderId: "555248520396",
  appId: "1:555248520396:web:faeb6eb77ca5a10fd9c669",
  measurementId: "G-VYLBSWGPGW"
};
const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
export const auth = getAuth(app);
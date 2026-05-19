  
// Importação das funções do Firebase
  import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
  import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
  import { getDatabase } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";
  
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDJJj1BZI_05nJbPDVw-iDprE625gNhJ9o",
    authDomain: "clube-do-livro-senai.firebaseapp.com",
    databaseURL: "https://clube-do-livro-senai-default-rtdb.firebaseio.com",
    projectId: "clube-do-livro-senai",
    storageBucket: "clube-do-livro-senai.firebasestorage.app",
    messagingSenderId: "523233262495",
    appId: "1:523233262495:web:c977b76e9c601694819baa",
    measurementId: "G-V3GNQT2TRR"
  };
  
  // Inicializando o Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const database = getDatabase(app);
  
  // Exportando as instâncias para serem usadas em outros módulos
  export { auth, database };
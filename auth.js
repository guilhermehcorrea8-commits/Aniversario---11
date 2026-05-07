import { auth } from "./firebaseConfig.js";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.12.0/firebase-auth.js";

/* LOGIN */
window.login = async () => {
  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value.trim();

  if (!email || !senha) {
    alert("Preencha todos os campos!");
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, senha);
    location.href = "main.html";
  } catch (e) {
    alert("Erro: " + traduzErro(e.code));
  }
};

/* CADASTRO */
window.cadastrar = async () => {
  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value.trim();

  if (!email || !senha) {
    alert("Preencha tudo!");
    return;
  }

  if (senha.length < 6) {
    alert("Senha precisa ter no mínimo 6 caracteres");
    return;
  }

  try {
    await createUserWithEmailAndPassword(auth, email, senha);
    alert("Conta criada com sucesso!");
    location.href = "index.html";
  } catch (e) {
    alert("Erro: " + traduzErro(e.code));
  }
};

/* LOGOUT */
window.logout = async () => {
  await signOut(auth);
  location.href = "index.html";
};

/* PROTEÇÃO */
onAuthStateChanged(auth, (user) => {
  const page = location.pathname.split("/").pop();

  if (!user && page === "main.html") {
    location.href = "index.html";
  }
});

/* TRADUZ ERROS FIREBASE */
function traduzErro(code) {
  switch (code) {
    case "auth/email-already-in-use":
      return "Email já cadastrado";
    case "auth/invalid-email":
      return "Email inválido";
    case "auth/user-not-found":
      return "Usuário não encontrado";
    case "auth/wrong-password":
      return "Senha incorreta";
    default:
      return code;
  }
}
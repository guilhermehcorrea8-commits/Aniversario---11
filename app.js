import { db, auth } from "./firebaseConfig.js";
import {
  ref,
  push,
  get,
  remove,
} from "https://www.gstatic.com/firebasejs/12.12.0/firebase-database.js";

let usuarioId;

/* LOGIN */
auth.onAuthStateChanged((user) => {
  if (!user) return;

  usuarioId = user.uid;
  document.getElementById("user").innerText = user.email;

  carregar();
});

/* AVATAR */
function avatar(nome) {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(
    nome
  )}&background=22c55e&color=fff`;
}

/* CALCULAR DIAS */
function diasRestantes(data) {
  const hoje = new Date();
  const aniversario = new Date(data);

  aniversario.setFullYear(hoje.getFullYear());

  if (aniversario < hoje) {
    aniversario.setFullYear(hoje.getFullYear() + 1);
  }

  const diff = aniversario - hoje;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

/* SALVAR */
window.salvar = async () => {
  const nome = document.getElementById("nome").value.trim();
  const data = document.getElementById("data").value;
  const presente = document.getElementById("presente").value.trim();

  if (!nome || !data) {
    alert("Preencha nome e data!");
    return;
  }

  try {
    await push(ref(db, "users/" + usuarioId), {
      nome,
      data,
      presente,
      createdAt: Date.now(),
    });

    limparInputs();
    carregar();
  } catch (e) {
    alert("Erro: " + e.message);
  }
};

function limparInputs() {
  document.getElementById("nome").value = "";
  document.getElementById("data").value = "";
  document.getElementById("presente").value = "";
}

/* EXCLUIR */
window.excluir = async (id) => {
  if (!confirm("Excluir?")) return;

  await remove(ref(db, `users/${usuarioId}/${id}`));
  carregar();
};

/* CARREGAR */
async function carregar() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "Carregando...";

  const snap = await get(ref(db, "users/" + usuarioId));
  const dados = snap.val();

  if (!dados) {
    lista.innerHTML = "<p>Nenhum aniversário ainda</p>";

    gerarGrafico(Array(12).fill(0)); // mais correto
    return;
  }

  const array = Object.entries(dados).map(([id, p]) => ({
    id,
    ...p,
    dias: diasRestantes(p.data),
  }));

  /* 🔥 ORDENA PELO MAIS PRÓXIMO */
  array.sort((a, b) => a.dias - b.dias);

  lista.innerHTML = "";

  let meses = Array(12).fill(0);

  array.forEach((p) => {
    const mes = new Date(p.data).getMonth();
    meses[mes]++;

    const div = document.createElement("div");
    div.className = "card-aniver";

    div.innerHTML = `
      <img src="${avatar(p.nome)}">
      <div>
        <h3>${p.nome}</h3>
        <p>🎁 ${p.presente || "Nenhum"}</p>
        <span class="dias ${p.dias === 0 ? "hoje" : ""}">
          ${p.dias === 0 ? "🎉 HOJE!" : p.dias + " dias"}
        </span>
      </div>
      <button onclick="excluir('${p.id}')">🗑</button>
    `;

    lista.appendChild(div);
  });

  gerarGrafico(meses);
}

/* GRÁFICO */
function gerarGrafico(meses) {
  const canvas = document.getElementById("grafico");

  if (!canvas || typeof Chart === "undefined") return;

  // 🔥 CORREÇÃO AQUI
  if (window.grafico && typeof window.grafico.destroy === "function") {
    window.grafico.destroy();
  }

  window.grafico = new Chart(canvas, {
    type: "bar",
    data: {
      labels: [
        "Jan","Fev","Mar","Abr","Mai","Jun",
        "Jul","Ago","Set","Out","Nov","Dez"
      ],
      datasets: [{
        label: "Aniversários",
        data: meses,
        backgroundColor: "#22c55e",
        borderRadius: 8,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: "#fff" }
        }
      },
      scales: {
        x: {
          ticks: { color: "#fff" },
          grid: { color: "rgba(255,255,255,0.1)" }
        },
        y: {
          beginAtZero: true,
          ticks: { color: "#fff" },
          grid: { color: "rgba(255,255,255,0.1)" }
        }
      }
    }
  });
}               
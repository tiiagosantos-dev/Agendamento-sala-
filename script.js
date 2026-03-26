import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA1wkq5dk32mzHJSCCavLLsNSkEX9GkRz4",
  authDomain: "agendamento-sala-d93c0.firebaseapp.com",
  projectId: "agendamento-sala-d93c0",
  storageBucket: "agendamento-sala-d93c0.appspot.com",
  messagingSenderId: "861112910610",
  appId: "1:861112910610:web:8259358dc4991193bf29cb"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 📦 DADOS
const TIMES = [
  { label: "07:00", end: "07:50" },
  { label: "08:00", end: "08:50" },
  { label: "09:00", end: "09:50" },
  { label: "10:10", end: "11:00" },
  { label: "11:10", end: "12:00" },
  { label: "13:00", end: "13:50" },
  { label: "14:00", end: "14:50" },
  { label: "15:00", end: "15:50" }
];

const DAYS = ["Seg", "Ter", "Qua", "Qui", "Sex"];

let bookings = {};
let currentUser = "";
let isAdmin = false;
let pendingSlot = null;

let currentWeek = new Date();

// 🔥 CORRIGIDO (sempre começa segunda)
function getWeekId(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d.setDate(diff));
  return monday.toISOString().split("T")[0];
}

// 🚀 INIT
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("btnLogin")?.addEventListener("click", doLogin);
  document.getElementById("btnConfirm")?.addEventListener("click", confirmBooking);
  document.getElementById("btnCancel")?.addEventListener("click", closeModal);
  document.getElementById("btnLogout")?.addEventListener("click", logout);

  document.getElementById("prevWeek")?.addEventListener("click", () => {
    currentWeek.setDate(currentWeek.getDate() - 7);
    updateWeekDisplay();
    loadBookings();
  });

  document.getElementById("nextWeek")?.addEventListener("click", () => {
    currentWeek.setDate(currentWeek.getDate() + 7);
    updateWeekDisplay();
    loadBookings();
  });

  updateWeekDisplay();
  loadBookings();
});

// 🔐 LOGIN
function doLogin() {
  const user = document.getElementById("loginName").value.trim();
  const pwd = document.getElementById("loginPassword").value;

  if (!user) return alert("Digite seu nome!");

  if (pwd === "598632") {
    isAdmin = true;
  } else if (pwd === "1234") {
    isAdmin = false;
  } else {
    return alert("Senha incorreta!");
  }

  currentUser = user;

  document.getElementById("loginOverlay").style.display = "none";

  const userChip = document.getElementById("userChipName");
  if (userChip) {
    userChip.textContent = isAdmin ? user + " (Admin)" : user;
  }

  render();
}

// 🚪 LOGOUT
function logout() {
  location.reload();
}

// 📥 FIREBASE
async function loadBookings() {
  try {
    const weekId = getWeekId(currentWeek);

    const snap = await getDoc(doc(db, "agendamentos", weekId));

    bookings = snap.exists() ? snap.data().dados || {} : {};

  } catch (e) {
    console.error("Erro Firebase:", e);
    bookings = {};
  }

  render();
}

// 💾 SALVAR
async function saveBookings() {
  try {
    const weekId = getWeekId(currentWeek);

    await setDoc(doc(db, "agendamentos", weekId), {
      dados: bookings
    });

  } catch (e) {
    console.error("Erro ao salvar:", e);
  }
}

// 🎨 RENDER
function render() {
  renderGrid();
  renderMyBookings();
  updateStats();
}

// 🔥 GRID CORRIGIDO (com cabeçalho)
function renderGrid() {
  const grid = document.getElementById("scheduleGrid");
  if (!grid) return;

  grid.innerHTML = "";

  // Cabeçalho
  grid.appendChild(document.createElement("div"));

  DAYS.forEach(day => {
    const header = document.createElement("div");
    header.className = "day-header";
    header.innerText = day;
    grid.appendChild(header);
  });

  TIMES.forEach((time, i) => {
    const timeCell = document.createElement("div");
    timeCell.className = "time-cell";
    timeCell.innerText = `${time.label} - ${time.end}`;
    grid.appendChild(timeCell);

    DAYS.forEach(day => {
      const key = `${day}-${i}`;
      const booking = bookings[key];

      const cell = document.createElement("div");
      const btn = document.createElement("button");
      btn.className = "slot-btn";

      if (!booking) {
        btn.classList.add("free");
        btn.innerText = "+ Livre";
        btn.onclick = () => openModal(key, time);
      } else if (booking.teacher === currentUser || isAdmin) {
        btn.classList.add("mine");
        btn.innerHTML = `<strong>${booking.subject}</strong><small>${booking.teacher}</small>`;
        btn.onclick = () => deleteBooking(key);
      } else {
        btn.classList.add("taken");
        btn.innerHTML = `<strong>${booking.subject}</strong><small>${booking.teacher}</small>`;
      }

      cell.appendChild(btn);
      grid.appendChild(cell);
    });
  });
}

// RESTANTE IGUAL 👇

function renderMyBookings() {
  const list = document.getElementById("bookingsList");
  const empty = document.getElementById("emptyMessage");

  if (!list || !empty) return;

  list.innerHTML = "";

  const minhas = Object.entries(bookings).filter(
    ([_, b]) => b.teacher === currentUser
  );

  if (minhas.length === 0) {
    empty.style.display = "block";
    return;
  }

  empty.style.display = "none";

  minhas.forEach(([key, b]) => {
    const div = document.createElement("div");
    div.className = "booking-item";

    div.innerHTML = `
      <div class="booking-card">
        <div><strong>${key}</strong></div>
        <div>${b.time}</div>
        <div>${b.subject}</div>
      </div>
    `;

    div.onclick = () => deleteBooking(key);

    list.appendChild(div);
  });
}

function updateStats() {
  const totalSlots = TIMES.length * DAYS.length;
  const ocupados = Object.keys(bookings).length;

  const minhas = Object.values(bookings).filter(
    b => b.teacher === currentUser
  ).length;

  document.getElementById("statFree").textContent = totalSlots - ocupados;
  document.getElementById("statMine").textContent = minhas;
}

function openModal(key, time) {
  pendingSlot = { key, time };

  const modal = document.getElementById("modalOverlay");
  const timeLabel = document.getElementById("modalTime");

  if (!modal || !timeLabel) {
    console.error("Modal não encontrado!");
    return;
  }

  modal.style.display = "flex";
  timeLabel.innerText = time.label;
}

function confirmBooking() {
  if (!pendingSlot) return;

  const subject = document.getElementById("subjectInput").value.trim();
  if (!subject) return alert("Digite a matéria!");

  bookings[pendingSlot.key] = {
    teacher: currentUser,
    subject,
    time: pendingSlot.time.label
  };

  saveBookings();
  closeModal();
  render();
}

function deleteBooking(key) {
  if (!confirm("Deseja apagar este agendamento?")) return;

  delete bookings[key];
  saveBookings();
  render();
}

function closeModal() {
  const modal = document.getElementById("modalOverlay");

  if (modal) {
    modal.style.display = "none";
  }

  pendingSlot = null;
}

function formatWeek(date) {
  const d = new Date(date);

  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);

  const inicio = new Date(d.setDate(diff));
  const fim = new Date(inicio);
  fim.setDate(inicio.getDate() + 4);

  return `${inicio.toLocaleDateString("pt-BR")} - ${fim.toLocaleDateString("pt-BR")}`;
}

function updateWeekDisplay() {
  const el = document.getElementById("weekLabel");
  if (el) {
    el.innerText = "Semana: " + formatWeek(currentWeek);
  }
}
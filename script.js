const questions = [
  { question: "Saat mempelajari materi baru, apa yang paling membantumu?", answers: [
    ["Melihat gambar, diagram, atau rangkuman berwarna", "visual"],
    ["Mendengar penjelasan dari guru atau teman", "auditori"],
    ["Mencoba langsung contoh atau praktik", "kinestetik"]
  ]},
  { question: "Ketika mengingat informasi, kamu biasanya...", answers: [
    ["Membayangkan tulisan, bentuk, atau posisi catatan", "visual"],
    ["Mengingat suara atau penjelasan yang didengar", "auditori"],
    ["Mengingat aktivitas saat melakukannya", "kinestetik"]
  ]},
  { question: "Metode belajar kelompok yang paling kamu sukai adalah...", answers: [
    ["Membuat mind map atau poster bersama", "visual"],
    ["Diskusi dan saling menjelaskan materi", "auditori"],
    ["Mengerjakan eksperimen atau simulasi", "kinestetik"]
  ]},
  { question: "Saat membaca petunjuk melakukan sesuatu, kamu lebih suka...", answers: [
    ["Melihat ilustrasi atau langkah bergambar", "visual"],
    ["Mendengarkan seseorang membacakannya", "auditori"],
    ["Langsung mencoba sambil mengikuti arahan", "kinestetik"]
  ]},
  { question: "Ketika menghafal materi, kamu cenderung...", answers: [
    ["Menulis ulang dan memberi warna pada poin penting", "visual"],
    ["Mengucapkan atau merekam materi lalu mendengarnya", "auditori"],
    ["Berjalan, menggunakan gerakan, atau membuat praktik", "kinestetik"]
  ]},
  { question: "Aktivitas kelas yang paling membuatmu fokus adalah...", answers: [
    ["Presentasi dengan slide dan visual menarik", "visual"],
    ["Penjelasan lisan dan tanya jawab", "auditori"],
    ["Praktikum, permainan, atau kegiatan langsung", "kinestetik"]
  ]},
  { question: "Jika harus memahami konsep yang rumit, kamu akan...", answers: [
    ["Mencari bagan, video animasi, atau infografik", "visual"],
    ["Meminta penjelasan dan membicarakannya", "auditori"],
    ["Mencari contoh nyata lalu mempraktikkannya", "kinestetik"]
  ]},
  { question: "Waktu luang untuk belajar, kamu lebih mungkin memilih...", answers: [
    ["Membaca catatan visual atau menonton video", "visual"],
    ["Mendengarkan podcast atau belajar bersama", "auditori"],
    ["Membuat proyek kecil atau latihan langsung", "kinestetik"]
  ]}
];

const styleInfo = {
  visual: { label: "Visual", icon: "👀", tips: [
    "Gunakan mind map, diagram, dan kartu ringkasan.",
    "Tandai kata kunci dengan warna secara konsisten.",
    "Ubah materi panjang menjadi bagan atau infografik."
  ]},
  auditori: { label: "Auditori", icon: "🎧", tips: [
    "Coba menjelaskan materi dengan suara sendiri.",
    "Diskusikan topik dengan teman atau kelompok belajar.",
    "Rekam rangkuman singkat lalu dengarkan kembali."
  ]},
  kinestetik: { label: "Kinestetik", icon: "🏃", tips: [
    "Selingi belajar dengan latihan dan praktik langsung.",
    "Gunakan simulasi, eksperimen, atau contoh nyata.",
    "Bagi sesi belajar menjadi bagian singkat dengan jeda gerak."
  ]}
};

const landing = document.getElementById("home");
const quizApp = document.getElementById("quizApp");
const quizContent = document.getElementById("quizContent");
let currentQuestion = 0;
let answers = Array(questions.length).fill(null);

document.getElementById("startQuiz").addEventListener("click", startQuiz);
document.getElementById("startQuizBottom").addEventListener("click", startQuiz);
document.getElementById("exitQuiz").addEventListener("click", showLanding);
document.getElementById("backHome").addEventListener("click", (event) => {
  event.preventDefault();
  showLanding();
});

function startQuiz() {
  currentQuestion = 0;
  answers = Array(questions.length).fill(null);
  landing.hidden = true;
  quizApp.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderQuestion();
}

function showLanding() {
  quizApp.hidden = true;
  landing.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const item = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  quizContent.innerHTML = `
    <div class="progress-head">
      <span>Pertanyaan ${currentQuestion + 1} dari ${questions.length}</span>
      <span>${Math.round(progress)}%</span>
    </div>
    <div class="progress-track"><div class="progress-fill" style="width: ${progress}%"></div></div>
    <h1 class="question-title">${item.question}</h1>
    <div class="options">
      ${item.answers.map((answer, index) => `
        <button type="button" class="option ${answers[currentQuestion] === index ? "selected" : ""}" data-answer="${index}">
          ${String.fromCharCode(65 + index)}. ${answer[0]}
        </button>
      `).join("")}
    </div>
    <div class="quiz-bottom">
      <button type="button" class="btn btn-secondary" id="previousQuestion" ${currentQuestion === 0 ? "disabled" : ""}>Sebelumnya</button>
      <button type="button" class="btn" id="nextQuestion" ${answers[currentQuestion] === null ? "disabled" : ""}>
        ${currentQuestion === questions.length - 1 ? "Lanjut" : "Berikutnya"}
      </button>
    </div>
  `;

  quizContent.querySelectorAll("[data-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      answers[currentQuestion] = Number(button.dataset.answer);
      renderQuestion();
    });
  });

  document.getElementById("previousQuestion").addEventListener("click", () => {
    if (currentQuestion > 0) {
      currentQuestion--;
      renderQuestion();
    }
  });

  document.getElementById("nextQuestion").addEventListener("click", () => {
    if (answers[currentQuestion] === null) return;
    if (currentQuestion < questions.length - 1) {
      currentQuestion++;
      renderQuestion();
    } else {
      renderLeadForm();
    }
  });
}

function calculateResult() {
  const scores = { visual: 0, auditori: 0, kinestetik: 0 };
  answers.forEach((answerIndex, questionIndex) => {
    const category = questions[questionIndex].answers[answerIndex][1];
    scores[category]++;
  });

  // Jika seri, kategori pertama dalam urutan ini menjadi hasil utama.
  const order = ["visual", "auditori", "kinestetik"];
  return order.reduce((best, category) => scores[category] > scores[best] ? category : best, order[0]);
}

function renderLeadForm() {
  quizContent.innerHTML = `
    <div class="progress-head"><span>Langkah terakhir</span><span>Data peserta</span></div>
    <div class="progress-track"><div class="progress-fill" style="width: 100%"></div></div>
    <h1 class="question-title">Hasil kuismu hampir siap 🎉</h1>
    <p>Isi nama dan email untuk melihat ringkasan gaya belajar dan tipsmu.</p>
    <form class="form-grid" id="leadForm">
      <div class="form-field">
        <label for="participantName">Nama</label>
        <input id="participantName" name="name" type="text" maxlength="60" placeholder="Contoh: Alya" autocomplete="name" required>
      </div>
      <div class="form-field">
        <label for="participantEmail">Email</label>
        <input id="participantEmail" name="email" type="email" placeholder="nama@email.com" autocomplete="email" required>
      </div>
      <button class="btn" type="submit">Lihat Hasil Kuis →</button>
    </form>
    <p class="helper-text">Untuk demo ini, data hanya dipakai sementara di halaman. Data tidak dikirim atau disimpan ke server.</p>
  `;

  document.getElementById("leadForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("participantName").value.trim();
    if (!name) return;
    renderResult(name, calculateResult());
  });
}

function renderResult(name, category) {
  const result = styleInfo[category];
  const safeName = escapeHTML(name);

  quizContent.innerHTML = `
    <div class="result">
      <div class="result-icon">${result.icon}</div>
      <p>Hai, ${safeName}! Kecenderungan gaya belajarmu:</p>
      <h2>${result.label}</h2>
      <p>Jawabanmu paling banyak mengarah pada pendekatan ${result.label.toLowerCase()}. Ini bisa menjadi salah satu petunjuk untuk mencoba strategi belajar yang terasa nyaman.</p>
      <div class="tip-box">
        <h3>Tips yang bisa kamu coba</h3>
        <ul>${result.tips.map((tip) => `<li>${tip}</li>`).join("")}</ul>
      </div>
      <p class="helper-text">Catatan: hasil ini merupakan refleksi sederhana, bukan tes ilmiah. Kamu bisa memiliki kombinasi beberapa pendekatan belajar dan strategi terbaik dapat berbeda tergantung materi.</p>
      <div class="result-actions">
        <button type="button" class="btn" id="retryQuiz">Ulangi Kuis</button>
        <button type="button" class="btn btn-secondary" id="resultHome">Kembali ke Beranda</button>
      </div>
    </div>
  `;

  document.getElementById("retryQuiz").addEventListener("click", startQuiz);
  document.getElementById("resultHome").addEventListener("click", showLanding);
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

// =========================================
// 1. GET HTML ELEMENTS
// =========================================

// Halaman
const searchPage = document.getElementById("searchPage");
const resultPage = document.getElementById("resultPage");

// Form pencarian
const searchForm = document.getElementById("searchForm");
const fullNameInput = document.getElementById("fullName");
const nimInput = document.getElementById("nim");

// Pesan dan tombol
const errorMessage = document.getElementById("errorMessage");
const submitButton = document.getElementById("submitButton");
const backButton = document.getElementById("backButton");

// Bagian hasil
const resultCard = document.getElementById("resultCard");
const resultStatus = document.getElementById("resultStatus");
const resultContent = document.getElementById("resultContent");


// =========================================
// 2. SEARCH APLLICANT
// =========================================

searchForm.addEventListener("submit", function(event) {

  // Mencegah halaman refresh saat form dikirim
  event.preventDefault();

  // Bersihkan pesan error sebelumnya
  errorMessage.textContent = "";

  // Ambil input pengguna
  const inputName = fullNameInput.value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

  const inputNim = nimInput.value.trim();

  // Validasi input kosong
  if (!inputName || !inputNim) {

    errorMessage.textContent =
      "Nama lengkap dan NIM wajib diisi.";

    return;
  }

  // Ubah tombol selama pencarian
  submitButton.disabled = true;
  submitButton.textContent = "MEMERIKSA...";

  // Simulasi loading
  setTimeout(function() {

    // Cari peserta berdasarkan nama dan NIM
    const applicant = applicants.find(function(person) {

      const registeredName = person.name
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");

      const registeredNim = String(person.nim).trim();

      return (
        registeredName === inputName &&
        registeredNim === inputNim
      );

    });

    // Aktifkan kembali tombol
    submitButton.disabled = false;
    submitButton.innerHTML =
      'PERIKSA HASIL SELEKSI <span>→</span>';

    // Jika data tidak ditemukan
    if (!applicant) {

      errorMessage.textContent =
        "Data tidak ditemukan. Periksa kembali nama dan NIM kamu.";

      return;
    }

    // Jika data ditemukan, tampilkan hasil
    showResult(applicant);

  }, 700);

});


// =========================================
// 3. DISPLAY RESULT
// =========================================

function showResult(applicant) {

  // Sembunyikan halaman pencarian
  searchPage.classList.add("hidden");

  // Tampilkan halaman hasil
  resultPage.classList.remove("hidden");

  // Bersihkan class hasil sebelumnya
  resultCard.classList.remove("not-accepted");

  // Reset animasi kartu
  resultCard.style.animation = "none";

  // Memulai ulang animasi
  void resultCard.offsetWidth;

  resultCard.style.animation =
    "revealCard 0.8s ease both";


  // =====================================
  // A. APPLICANT ACCEPTED
  // =====================================

  if (applicant.status === "lolos") {

    resultStatus.style.display = "none";

    resultContent.innerHTML = `

      <h2>SELAMAT!</h2>

      <p class="accepted-text">
        Kamu diterima sebagai
      </p>

      <p class="position">
        ${escapeHTML(applicant.position)}
      </p>

      <div class="result-details">

        <div class="detail-row">
          <span>Nama</span>
          <span>${escapeHTML(applicant.name)}</span>
        </div>

        <div class="detail-row">
          <span>Divisi</span>
          <span>${escapeHTML(applicant.division)}</span>
        </div>

      </div>

    `;

    // Confetti untuk peserta lolos
    startConfetti();

  }


  // =====================================
  // B. APPLICANT NOT ACCEPTED
  // =====================================

  else if (applicant.status === "tidak_lolos") {

    resultStatus.style.display = "none";

    resultCard.classList.add("not-accepted");

    resultContent.innerHTML = `

      <p class="accepted-text">
        Halo, ${applicant.name}
      </p>

      <h2>MAAF</h2>

<p class="encouragement">
        Kamu belum dapat bergabung dengan Imajatos pada Kabinet Pranata Karya.
        Tetap semangat dan jangan pantang menyerah. Kesempatan lain masih terbuka untukmu!
      </p>
    `;

    // Tidak ada confetti untuk peserta tidak lolos
    stopConfetti();

  }

  else {

    errorMessage.textContent =
      "Status peserta tidak valid.";

    resultPage.classList.add("hidden");
    searchPage.classList.remove("hidden");

  }

}


// =========================================
// 4. ESCAPE HTML
// =========================================

// Mengamankan teks peserta agar tidak
// ditafsirkan sebagai elemen HTML.

function escapeHTML(value) {

  return String(value ?? "").replace(/[&<>"']/g, function(char) {

    const entities = {

      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"

    };

    return entities[char];

  });

}


// =========================================
// 5. BACK TO SEARCH PAGE
// =========================================

backButton.addEventListener("click", function() {

  // Hentikan confetti
  stopConfetti();

  // Tampilkan kembali halaman pencarian
  resultPage.classList.add("hidden");

  searchPage.classList.remove("hidden");

  // Kosongkan form
  searchForm.reset();

  // Hapus pesan error
  errorMessage.textContent = "";

  // Kembalikan posisi halaman ke atas
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


// =========================================
// 6. CONFETTI SETUP
// =========================================

const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");

let confettiPieces = [];
let confettiAnimation = null;


// Menyesuaikan ukuran canvas dengan layar

function resizeCanvas() {

  const ratio = window.devicePixelRatio || 1;

  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;

  ctx.setTransform(
    ratio,
    0,
    0,
    ratio,
    0,
    0
  );

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();


// =========================================
// 7. START CONFETTI
// =========================================

function startConfetti() {

  // Hentikan animasi sebelumnya
  stopConfetti();

  // Warna confetti mengikuti palet JATOS
  const colors = [

    "#110515",
    "#221545",
    "#68388D",
    "#B26FCB",
    "#E8DDEE",
    "#FFFFFF"

  ];

  // Membuat potongan confetti
  confettiPieces = Array.from(
    { length: 110 },
    function() {

      return {

        x: Math.random() * window.innerWidth,

        y: -Math.random() * window.innerHeight,

        size: Math.random() * 7 + 3,

        speed: Math.random() * 3 + 2,

        drift: Math.random() * 2 - 1,

        rotation: Math.random() * 360,

        color: colors[
          Math.floor(Math.random() * colors.length)
        ]

      };

    }
  );

  const startTime = performance.now();

  const duration = 4500;


  // Animasi confetti

  function animate(now) {

    ctx.clearRect(
      0,
      0,
      window.innerWidth,
      window.innerHeight
    );

    confettiPieces.forEach(function(piece) {

      // Gerakan jatuh
      piece.y += piece.speed;

      piece.x += piece.drift;

      piece.rotation += 3;


      // Gambar confetti
      ctx.save();

      ctx.translate(piece.x, piece.y);

      ctx.rotate(
        piece.rotation * Math.PI / 180
      );

      ctx.fillStyle = piece.color;

      ctx.fillRect(
        -piece.size / 2,
        -piece.size / 2,
        piece.size,
        piece.size * 0.65
      );

      ctx.restore();

    });


    // Hapus confetti yang sudah keluar layar
    confettiPieces = confettiPieces.filter(
      function(piece) {

        return piece.y < window.innerHeight + 20;

      }
    );


    // Lanjutkan animasi
    if (
      now - startTime < duration &&
      confettiPieces.length > 0
    ) {

      confettiAnimation =
        requestAnimationFrame(animate);

    }

    else {

      stopConfetti();

    }

  }


  confettiAnimation =
    requestAnimationFrame(animate);

}


// =========================================
// 8. STOP CONFETTI
// =========================================

function stopConfetti() {

  // Batalkan animasi yang berjalan
  if (confettiAnimation !== null) {

    cancelAnimationFrame(confettiAnimation);

    confettiAnimation = null;

  }

  // Kosongkan semua potongan confetti
  confettiPieces = [];

  // Bersihkan layar canvas
  ctx.clearRect(
    0,
    0,
    window.innerWidth,
    window.innerHeight
  );

}
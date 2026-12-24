import {
  PANJANG_KATA,
  periksaTebakan,
  statusGame,
  validasiTebakan,
} from "./logika.js";
import { DAFTAR_KATA, JAWABAN } from "./kata.js";

// Elemen halaman yang akan diubah-ubah.
const semuaKotak = document.querySelectorAll(".kotak");
const semuaTombol = document.querySelectorAll("[data-tombol]");
const pesan = document.querySelector(".pesan");
const tombolMainLagi = document.querySelector(".main-lagi");

// State: semua yang perlu diingat selama game berjalan.
let jawaban;
let riwayat; // tebakan yang sudah dikirim
let ketikan; // huruf yang sedang diketik

function mulaiGame() {
  jawaban = JAWABAN[Math.floor(Math.random() * JAWABAN.length)];
  riwayat = [];
  ketikan = "";
  pesan.textContent = "";
  gambar();
}

// Menerima "A" sampai "Z", "ENTER", atau "HAPUS".
function tekan(tombol) {
  if (statusGame(riwayat, jawaban) !== "main") return;

  pesan.textContent = "";
  if (tombol === "ENTER") {
    kirimTebakan();
  } else if (tombol === "HAPUS") {
    ketikan = ketikan.slice(0, -1);
  } else if (ketikan.length < PANJANG_KATA) {
    ketikan += tombol;
  }
  gambar();
}

function kirimTebakan() {
  const kesalahan = validasiTebakan(ketikan, DAFTAR_KATA);
  if (kesalahan) {
    pesan.textContent = kesalahan;
    return;
  }

  riwayat.push(ketikan);
  ketikan = "";

  const status = statusGame(riwayat, jawaban);
  if (status === "menang") pesan.textContent = "Benar, kamu menang!";
  if (status === "kalah") pesan.textContent = `Jawabannya: ${jawaban}`;
}

// Menyamakan tampilan dengan state.
function gambar() {
  const warnaRiwayat = riwayat.map((kata) => periksaTebakan(kata, jawaban));

  gambarPapan(warnaRiwayat);
  gambarKeyboard(warnaRiwayat);
  tombolMainLagi.hidden = statusGame(riwayat, jawaban) === "main";
}

function gambarPapan(warnaRiwayat) {
  const isiPapan = [...riwayat, ketikan];

  semuaKotak.forEach((kotak, nomor) => {
    const baris = Math.floor(nomor / PANJANG_KATA);
    const kolom = nomor % PANJANG_KATA;

    kotak.textContent = isiPapan[baris]?.[kolom] ?? "";
    gantiWarna(kotak, warnaRiwayat[baris]?.[kolom]);
  });
}

function gambarKeyboard(warnaRiwayat) {
  const warnaHuruf = {};

  // Dari yang terlemah ke terkuat, jadi hijau menimpa kuning dan abu.
  for (const warna of ["abu", "kuning", "hijau"]) {
    riwayat.forEach((kata, baris) => {
      for (let i = 0; i < kata.length; i++) {
        if (warnaRiwayat[baris][i] === warna) warnaHuruf[kata[i]] = warna;
      }
    });
  }

  semuaTombol.forEach((tombol) => {
    gantiWarna(tombol, warnaHuruf[tombol.dataset.tombol]);
  });
}

function gantiWarna(elemen, warna) {
  elemen.classList.remove("hijau", "kuning", "abu");
  if (warna) elemen.classList.add(warna);
}

// Keyboard di layar.
semuaTombol.forEach((tombol) => {
  tombol.addEventListener("click", () => tekan(tombol.dataset.tombol));
});

// Keyboard fisik.
document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.altKey || event.metaKey) return;
  if (statusGame(riwayat, jawaban) !== "main") return;

  if (event.key === "Enter") {
    // Tanpa ini, Enter juga menekan tombol layar yang terakhir diklik.
    event.preventDefault();
    if (!event.repeat) tekan("ENTER");
  } else if (event.key === "Backspace") {
    tekan("HAPUS");
  } else if (/^[a-z]$/i.test(event.key)) {
    tekan(event.key.toUpperCase());
  }
});

tombolMainLagi.addEventListener("click", mulaiGame);

mulaiGame();

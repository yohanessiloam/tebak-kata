export const PANJANG_KATA = 5;
export const MAKS_TEBAKAN = 6;

// Membandingkan tebakan dengan jawaban, huruf demi huruf.
// Hasilnya array berisi "hijau", "kuning", atau "abu".
export function periksaTebakan(tebakan, jawaban) {
  const hasil = Array(tebakan.length).fill("abu");
  const sisaHuruf = jawaban.split("");

  // Putaran 1: tandai yang hijau, lalu coret hurufnya dari sisa.
  for (let i = 0; i < tebakan.length; i++) {
    if (tebakan[i] === jawaban[i]) {
      hasil[i] = "hijau";
      sisaHuruf[i] = null;
    }
  }

  // Putaran 2: huruf lain jadi kuning hanya kalau masih ada sisanya.
  for (let i = 0; i < tebakan.length; i++) {
    if (hasil[i] === "hijau") continue;

    const posisi = sisaHuruf.indexOf(tebakan[i]);
    if (posisi !== -1) {
      hasil[i] = "kuning";
      sisaHuruf[posisi] = null;
    }
  }

  return hasil;
}

// Mengembalikan pesan kesalahan, atau null kalau tebakannya sah.
export function validasiTebakan(tebakan, daftarKata) {
  if (tebakan.length !== PANJANG_KATA) {
    return `Kata harus ${PANJANG_KATA} huruf`;
  }
  if (!daftarKata.has(tebakan)) {
    return "Kata tidak ada di daftar";
  }
  return null;
}

// riwayat = array semua tebakan yang sudah diterima.
export function statusGame(riwayat, jawaban) {
  if (riwayat.at(-1) === jawaban) return "menang";
  if (riwayat.length >= MAKS_TEBAKAN) return "kalah";
  return "main";
}

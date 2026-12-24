# Tebak Kata

Game tebak kata 5 huruf dalam bahasa Indonesia, terinspirasi dari Wordle. Dibuat dengan HTML, CSS, dan JavaScript murni, tanpa framework dan tanpa proses build.

**[Mainkan di browser](https://yohanessiloam.github.io/tebak-kata/)**, di laptop atau HP, tanpa instal apa pun.

Proyek ini juga jadi bahan belajar ngoding, jadi kodenya sengaja dibuat sederhana dan diberi komentar.

<img src="gambar/tampilan.png" alt="Papan permainan setelah menang: tebakan TIKUS lalu BATUK" width="300">

## Cara main

Tebak kata rahasia dalam 6 kesempatan. Setelah menekan Enter, tiap huruf diberi warna:

| Warna | Artinya |
|---|---|
| Hijau | Huruf benar dan posisinya benar |
| Kuning | Huruf ada di jawaban, tapi posisinya salah |
| Abu-abu | Huruf tidak ada di jawaban, atau jumlahnya sudah habis terpakai |

Contoh dengan jawaban `BATUK`:

| Tebakan | Hasil |
|---|---|
| `TIKUS` | 🟨⬜🟨🟩⬜ |
| `KAKAK` | ⬜🟩⬜⬜🟩 |

Pada `KAKAK`, hanya K terakhir yang berwarna karena jawabannya cuma punya satu K.

Aturan lain:

- Kata yang kurang dari 5 huruf atau tidak ada di daftar akan ditolak tanpa mengurangi kesempatan.
- Bisa dimainkan dengan keyboard fisik atau keyboard di layar.
- Tekan **Main lagi** setelah selesai untuk mendapat kata acak baru.

## Menjalankan di komputer sendiri

Yang dibutuhkan: browser modern dan Python 3 untuk server lokal.

```powershell
git clone https://github.com/yohanessiloam/tebak-kata.git
cd tebak-kata
python -m http.server 8000 --bind 127.0.0.1
```

Buka <http://127.0.0.1:8000>, lalu tekan `Ctrl+C` di terminal untuk menghentikan server.

`index.html` tidak bisa dibuka langsung dengan klik dua kali, karena browser memblokir `import` antar file JavaScript tanpa server.

## Menjalankan tes

Butuh [Node.js](https://nodejs.org/) (dicoba di versi 24). Tidak perlu `npm install` karena proyek ini tidak memakai paket tambahan.

```powershell
npm test
```

Tesnya memeriksa aturan game dan daftar kata. Tampilan halaman belum punya tes otomatis di repo ini.

## Isi proyek

| File | Isi |
|---|---|
| `index.html` | Kerangka halaman: papan, keyboard, dan pesan |
| `style.css` | Tampilan dan warna |
| `logika.js` | Aturan game, tidak menyentuh halaman sama sekali |
| `main.js` | Menghubungkan input, aturan game, dan halaman |
| `kata.js` | Daftar jawaban dan kata tambahan |
| `kata-tebakan.js` | Kata dari Wordnet Bahasa yang boleh dipakai menebak |
| `kata-hunspell.js` | Kata dari kamus ejaan hunspell-id yang boleh dipakai menebak |
| `logika.test.js` | Tes aturan game |
| `kata.test.js` | Tes daftar kata |
| `LISENSI-KATA.txt` | Lisensi Wordnet Bahasa |
| `LISENSI-HUNSPELL.txt` | Lisensi hunspell-id |

## Cara kerjanya

```text
tombol ditekan → state berubah → halaman digambar ulang
```

State-nya hanya tiga variabel di `main.js`: `jawaban`, `riwayat` (tebakan yang sudah dikirim), dan `ketikan` (huruf yang sedang diketik). Fungsi `gambar()` selalu menyusun ulang papan dan keyboard dari ketiganya.

Aturan game ada di `logika.js`:

| Fungsi | Hasil |
|---|---|
| `periksaTebakan(tebakan, jawaban)` | Array warna, misalnya `["hijau", "abu", ...]` |
| `validasiTebakan(tebakan, daftarKata)` | Pesan kesalahan, atau `null` kalau tebakannya sah |
| `statusGame(riwayat, jawaban)` | `"main"`, `"menang"`, atau `"kalah"` |

`periksaTebakan` bekerja dalam dua putaran supaya huruf dobel dihitung dengan benar. Putaran pertama menandai huruf hijau dan mencoretnya dari jawaban. Putaran kedua mencari huruf kuning dari huruf yang tersisa.

## Memperbarui versi online

Game ini di-host di GitHub Pages dari branch `main`. Setiap `git push` ke `main` otomatis memperbarui situsnya, biasanya dalam beberapa menit.

## Mengubah game

**Menambah kata.** Semua kata ditulis dengan huruf kapital dan harus 5 huruf.

- Supaya kata bisa ditebak, tambahkan ke `KATA_TAMBAHAN` di `kata.js`.
- Supaya kata bisa jadi jawaban, tambahkan ke `JAWABAN` di `kata.js`. Kata itu otomatis bisa ditebak juga.

Jalankan `npm test` setelahnya untuk memastikan panjang katanya benar dan tidak ada jawaban yang dobel.

**Mengganti warna.** Ubah nilai di bagian `:root` di `style.css`.

## Keterbatasan

- Daftar tebakan berisi hampir 8.000 kata, tapi sebagian kata gaul dan kata berimbuhan belum ada. Nama orang dan tempat memang tidak dimasukkan.
- Sebagian kata Melayu dan kata yang jarang dipakai ikut diterima sebagai tebakan.
- Daftar jawaban bisa dilihat siapa saja lewat alat developer di browser, karena seluruh game berjalan di sisi pemain.
- Permainan yang sedang berjalan hilang kalau halaman dimuat ulang.

## Ide pengembangan

- Statistik kemenangan
- Tombol bagikan hasil
- Mode gelap
- Kata harian yang sama untuk semua pemain

## Sumber kata dan lisensi

**Wordnet Bahasa.** Kata di `kata-tebakan.js` diambil dari [Wordnet Bahasa](https://wn-msa.sourceforge.net/) melalui [Open Multilingual Wordnet](https://github.com/omwn/omw-data/tree/main/wns/msa), lalu disaring jadi kata 5 huruf. Data itu berlisensi MIT, dan teks lengkapnya ada di [`LISENSI-KATA.txt`](LISENSI-KATA.txt).

**hunspell-id.** Kata di `kata-hunspell.js` diambil dari [kamus ejaan hunspell-id](https://github.com/shuLhan/hunspell-id), lalu disaring dengan cara yang sama. File itu berlisensi LGPL versi 3, dan teks lengkapnya ada di [`LISENSI-HUNSPELL.txt`](LISENSI-HUNSPELL.txt).

Kode game ini sendiri belum diberi lisensi.

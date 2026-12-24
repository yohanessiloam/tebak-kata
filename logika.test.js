import { test } from "node:test";
import assert from "node:assert/strict";
import { periksaTebakan, validasiTebakan, statusGame } from "./logika.js";

test("semua huruf hijau kalau tebakan sama dengan jawaban", () => {
  assert.deepEqual(periksaTebakan("BATUK", "BATUK"), [
    "hijau", "hijau", "hijau", "hijau", "hijau",
  ]);
});

test("huruf yang salah posisi jadi kuning, yang tidak ada jadi abu", () => {
  assert.deepEqual(periksaTebakan("TIKUS", "BATUK"), [
    "kuning", "abu", "kuning", "hijau", "abu",
  ]);
});

test("huruf dobel di tebakan tidak dihitung lebih dari yang ada di jawaban", () => {
  assert.deepEqual(periksaTebakan("KAKAK", "BATUK"), [
    "abu", "hijau", "abu", "abu", "hijau",
  ]);
});

const daftarContoh = new Set(["BATUK", "TIKUS"]);

test("tebakan yang ada di daftar diterima", () => {
  assert.equal(validasiTebakan("TIKUS", daftarContoh), null);
});

test("tebakan yang terlalu pendek ditolak", () => {
  assert.equal(validasiTebakan("BATU", daftarContoh), "Kata harus 5 huruf");
});

test("tebakan yang tidak dikenal ditolak", () => {
  assert.equal(
    validasiTebakan("XXXXX", daftarContoh),
    "Kata tidak ada di daftar",
  );
});

test("game masih main selama belum benar dan kesempatan masih ada", () => {
  assert.equal(statusGame([], "BATUK"), "main");
  assert.equal(statusGame(Array(5).fill("TIKUS"), "BATUK"), "main");
});

test("menang kalau tebakan terakhir benar, termasuk di kesempatan ke-6", () => {
  assert.equal(statusGame(["TIKUS", "BATUK"], "BATUK"), "menang");
  assert.equal(
    statusGame([...Array(5).fill("TIKUS"), "BATUK"], "BATUK"),
    "menang",
  );
});

test("kalah kalau 6 tebakan habis tanpa jawaban benar", () => {
  assert.equal(statusGame(Array(6).fill("TIKUS"), "BATUK"), "kalah");
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { DAFTAR_KATA, JAWABAN } from "./kata.js";

test("semua kata terdiri dari 5 huruf kapital", () => {
  const salah = [...DAFTAR_KATA].filter((kata) => !/^[A-Z]{5}$/.test(kata));
  assert.deepEqual(salah, []);
});

test("jawaban minimal 200 kata dan tidak ada yang dobel", () => {
  const dobel = JAWABAN.filter((kata, i) => JAWABAN.indexOf(kata) !== i);
  assert.deepEqual(dobel, []);
  assert.ok(JAWABAN.length >= 200, `baru ${JAWABAN.length} kata`);
});

test("semua jawaban bisa ditebak", () => {
  const hilang = JAWABAN.filter((kata) => !DAFTAR_KATA.has(kata));
  assert.deepEqual(hilang, []);
});

test("kata umum di luar daftar jawaban tetap diterima", () => {
  const contoh = [
    "UNTUK", "SUDAH", "KALAU", "HARUS", "ABADI", // kata dasar
    "JAMBU", "BAKMI", "PECAL", "DODOL", // makanan
    "TEMUI", "AJARI", "OBATI", // berimbuhan
    "GALAU", "BAPER", "CAPEK", // sehari-hari
  ];
  for (const kata of contoh) {
    assert.ok(DAFTAR_KATA.has(kata), `${kata} belum ada`);
  }
});

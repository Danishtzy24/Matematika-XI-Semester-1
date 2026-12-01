# Matematika — Kelas XI · Semester 1

Website materi Matematika kelas XI semester ganjil sesuai kisi-kisi: **bunga, anuitas, fungsi komposisi & invers, dan matriks** — 5 bab, 28 topik, 80 soal berpembahasan. Tiap topik diawali **Pengertian & gambaran konsep**: definisi, tabel makna simbol, intuisi "kenapa rumusnya bekerja", dan diagram SVG konsep.

Pendekatan belajarnya berbeda dari mapel lain:

- **Papan pengerjaan** di tiap topik: contoh soal dibongkar per langkah (rumus → substitusi → hasil) dengan **tip + alasan** tiap langkah, **gambar bantu SVG baru** (chart bunga dengan kolom legenda, papan matriks berlabel, strip langkah lega — tanpa tumpang-tindih), dan penanda langkah yang bisa di-scroll bebas.
- **Lab matriks interaktif** di peta bab 5: isi matriks 2×2 / 3×3 sendiri, lalu hitung penjumlahan, pengurangan, perkalian skalar, perkalian matriks, determinan, dan invers — jawaban dicek langsung.
- Semua rumus ter-render **KaTeX**; detail tiap topik terstruktur: Diketahui & strategi → Rumus inti → Alur penyelesaian → Hasil akhir → Jebakan soal.

Plus fitur shell: peta bab per topik, cek pemahaman, latihan per bab & campuran, pencarian Ctrl+K, mode gelap, navigasi bawah di ponsel. Palet situs: **merah terracotta** (#b03a2e).

## Menjalankan

```bash
npm install
npm run dev      # pengembangan
npm run build    # produksi ke dist/
```

Konten materi ada di `src/content.ts`; data pertemuan di `src/data.ts`; lab matriks di `src/lab.ts`.

By Danishtzy24

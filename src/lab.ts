/* =============================================================
   LAB MATRIKS — kalkulator interaktif 2×2 dan 3×3
   penjumlahan, pengurangan, perkalian skalar, perkalian matriks,
   determinan, dan invers (2×2 langsung, 3×3 lewat adjoin).
   ============================================================= */
import { $, $$, icon } from './lib';

type M = number[][];

const fmt = (x: number) => {
  const r = Math.round(x * 1000) / 1000;
  return String(r);
};

function parseM(scope: ParentNode, sel: string, n: number): M {
  const vals = $$<HTMLInputElement>(`${sel} input`, scope).map(i => {
    const v = i.value.trim().replace(',', '.');
    const x = Number(v);
    return Number.isFinite(x) ? x : 0;
  });
  const m: M = [];
  for (let r = 0; r < n; r++) m.push(vals.slice(r * n, r * n + n));
  return m;
}

const htmlM = (m: M, cls = '') => `<table class="mx-r ${cls}">${m.map(row => `<tr>${row.map(x => `<td>${fmt(x)}</td>`).join('')}</tr>`).join('')}</table>`;

function add(a: M, b: M, s = 1): M { return a.map((row, i) => row.map((x, j) => x + s * b[i][j])); }
function scalar(a: M, k: number): M { return a.map(row => row.map(x => x * k)); }
function mul(a: M, b: M): M { return a.map(row => b[0].map((_, j) => row.reduce((s, x, k) => s + x * b[k][j], 0))); }
function det2(a: M) { return a[0][0] * a[1][1] - a[0][1] * a[1][0]; }
function det3(a: M) {
  return a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1])
    - a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0])
    + a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0]);
}
function minor(a: M, r: number, c: number): M { return a.filter((_, i) => i !== r).map(row => row.filter((_, j) => j !== c)); }
function inverse(a: M): M | null {
  const n = a.length;
  const d = n === 2 ? det2(a) : det3(a);
  if (Math.abs(d) < 1e-12) return null;
  if (n === 2) return [[a[1][1] / d, -a[0][1] / d], [-a[1][0] / d, a[0][0] / d]];
  const adj: M = a.map((_, i) => a.map((__, j) => {
    const mnr = minor(a, j, i);
    const sgn = (i + j) % 2 === 0 ? 1 : -1;
    return sgn * det2(mnr);
  }));
  return adj.map(row => row.map(x => x / d));
}

export function matrixLabHTML(): string {
  const cells = (id: string, n: number) => Array.from({ length: n * n }, (_, i) => `<input inputmode="decimal" aria-label="Elemen ${i + 1}" value="${[1, 2, 3, 4, 5, 6, 7, 8, 9][i] ?? ''}">`).join('');
  return `<div class="mx-lab" id="mx-lab">
    <div class="mx-head"><span class="mx-tag">${icon('grid')} Lab matriks</span>
      <div class="mx-size" role="group" aria-label="Ukuran matriks">
        <button type="button" class="sel" data-act="mx-size" data-n="2">2 × 2</button>
        <button type="button" data-act="mx-size" data-n="3">3 × 3</button>
      </div>
    </div>
    <div class="mx-mats">
      <div class="mx-m" data-m="a"><b>A</b><div class="mx-grid mx-2">${cells('a', 2)}</div></div>
      <div class="mx-m" data-m="b"><b>B</b><div class="mx-grid mx-2">${cells('b', 2)}</div></div>
    </div>
    <div class="mx-ops" role="group" aria-label="Operasi">
      <button type="button" data-act="mx-op" data-op="add">${icon('columns')} A + B</button>
      <button type="button" data-act="mx-op" data-op="sub">${icon('x')} A − B</button>
      <button type="button" data-act="mx-op" data-op="skal">${icon('flip')} k × A <input class="mx-k" data-k inputmode="decimal" value="2" aria-label="Skalar k"></button>
      <button type="button" data-act="mx-op" data-op="mul">${icon('shuffle')} A × B</button>
      <button type="button" data-act="mx-op" data-op="det">${icon('scale')} det A</button>
      <button type="button" data-act="mx-op" data-op="inv">${icon('repeat')} A⁻¹</button>
    </div>
    <div class="mx-out" aria-live="polite"><span class="mx-note">Isi matriks di atas, lalu pilih operasi. Untuk A × B: baris A dikalikan kolom B.</span></div>
  </div>`;
}

export function mountLab(): () => void {
  const root = document.getElementById('mx-lab');
  if (!root) return () => {};
  let n = 2;
  const render = () => {
    $$('.mx-m', root).forEach(g => {
      const grid = g.querySelector<HTMLElement>('.mx-grid')!;
      const vals = $$<HTMLInputElement>('input:not(.mx-k)', grid).map(i => i.value);
      grid.classList.toggle('mx-2', n === 2);
      grid.classList.toggle('mx-3', n === 3);
      grid.innerHTML = Array.from({ length: n * n }, (_, i) => `<input inputmode="decimal" aria-label="Elemen ${i + 1}" value="${vals[i] ?? [1, 2, 3, 4, 5, 6, 7, 8, 9][i] ?? ''}">`).join('');
    });
  };
  const out = (body: string, note?: string) => {
    $('.mx-out', root)!.innerHTML = `${note ? `<span class="mx-note">${note}</span>` : ''}${body}`;
  };
  const op = (kind: string) => {
    const a = parseM(root, '[data-m="a"]', n);
    const b = parseM(root, '[data-m="b"]', n);
    try {
      if (kind === 'add') out(`${htmlM(a)} <span class="mx-sign">+</span> ${htmlM(b)} <span class="mx-sign">=</span> ${htmlM(add(a, b))}`, 'Jumlahkan elemen yang posisinya sama.');
      else if (kind === 'sub') out(`${htmlM(a)} <span class="mx-sign">−</span> ${htmlM(b)} <span class="mx-sign">=</span> ${htmlM(add(a, b, -1))}`, 'Kurangkan elemen yang posisinya sama.');
      else if (kind === 'skal') {
        const kEl = root.querySelector<HTMLInputElement>('[data-k]')!;
        const k = Number(kEl.value.trim().replace(',', '.')) || 0;
        out(`${fmt(k)} × ${htmlM(a)} <span class="mx-sign">=</span> ${htmlM(scalar(a, k))}`, 'Semua elemen dikali skalar yang sama.');
      } else if (kind === 'mul') out(`${htmlM(a)} × ${htmlM(b)} <span class="mx-sign">=</span> ${htmlM(mul(a, b))}`, 'Baris A · kolom B, lalu dijumlah.');
      else if (kind === 'det') {
        const d = n === 2 ? det2(a) : det3(a);
        out(n === 2
          ? `det A = ${fmt(a[0][0])}×${fmt(a[1][1])} − ${fmt(a[0][1])}×${fmt(a[1][0])} <span class="mx-sign">=</span> <b>${fmt(d)}</b>`
          : `det A (Sarrus) <span class="mx-sign">=</span> <b>${fmt(d)}</b>`,
          n === 2 ? 'Rumus 2×2: ad − bc.' : 'Aturan Sarrus: jumlah diagonal turun dikurangi diagonal naik.');
      } else if (kind === 'inv') {
        const inv = inverse(a);
        if (!inv) out('<b class="mx-err">det A = 0 → matriks tidak punya invers.</b>', 'Syarat invers: determinan ≠ 0.');
        else out(`${htmlM(a)}<sup class="mx-sign">−1</sup> <span class="mx-sign">=</span> <span class="mx-frac">1/${fmt(n === 2 ? det2(a) : det3(a))}</span> ${htmlM(inv.map(r => r.map(x => x * (n === 2 ? det2(a) : det3(a)))))}${n === 2 ? '' : ' (adjoin ÷ det)'}`, n === 2 ? 'Tukar diagonal utama, negasikan diagonal lain, bagi det.' : 'Adjoin (matriks kofaktor transpose) dibagi det.');
      }
    } catch { out('<b class="mx-err">Ada input yang belum benar.</b>'); }
  };
  root.addEventListener('click', e => {
    if ((e.target as HTMLElement).classList.contains('mx-k')) return;
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-act]');
    if (!el) return;
    const act = el.dataset.act!;
    if (act === 'mx-size') {
      n = Number(el.dataset.n);
      $$<HTMLButtonElement>('[data-act="mx-size"]', root).forEach(x => x.classList.toggle('sel', x === el));
      render();
    } else if (act === 'mx-op') op(el.dataset.op!);
  });
  return () => {};
}

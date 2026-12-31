// Foto sebenar Flymodem M86 dan kotaknya (daripada gambar pengguna, dipotong oleh tools/cut.py). Disimpan sekali dalam SVG tetap, dipanggil dengan <use>
document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute"><defs><image id="dvI" href="assets/m86.png" x="-110" y="-351" width="220" height="702"/><image id="bxI" href="assets/m86-kotak.png" x="-353" y="-165.5" width="706" height="331"/></defs></svg>`);
const imgs = ['assets/m86.png', 'assets/m86-kotak.png'].map(u => { const i = new Image(); i.src = u; return i.decode(); });
// peranti 220x702 berpusat 0,0; on = lampu gelang menyala
const dev = (t, on = 1) => `<ellipse cx="24" cy="352" rx="120" ry="20" fill="#000" opacity=".16"/><use href="#dvI"/>` + (on ? C(-25, -248, 66, 'none', `stroke="${CY}" stroke-width="7" opacity="${(on * (.55 + .4 * Math.sin(t * 5))).toFixed(2)}"`) : '');
const box = `<use href="#bxI"/>`;
const sim = D('M-110 -150H50L110 -90V130A20 20 0 0 1 90 150H-90A20 20 0 0 1 -110 130Z', '#2f97ff') + R(-62, -20, 124, 120, 18, '#ffd76a') + L('M-62 20H-18V-20M-62 60H-18V100M62 20H18V-20M62 60H18V100M-18 20V60M18 20V60', '#b98500', 6) + T('SIM', -18, -66, 60, 900, W);
const ban = (r, k) => C(0, 0, r, 'none', `stroke="${RED}" stroke-width="${r * .17}"`) + L(`M${-r * .7} ${-r * .7}L${r * .7} ${r * .7}`, RED, r * .17, k);
const gift = R(-52, -14, 104, 66, 8, RED) + R(-62, -36, 124, 32, 8, '#ff6673') + R(-11, -36, 22, 88, 0, Y) + L('M0 -38C-50 -92 -62 -34 0 -38C62 -34 50 -92 0 -38', Y, 12);
// 5 ikon peranti kecil
const ICO = [R(-17, -32, 34, 64, 8, B) + R(-11, -22, 22, 40, 2, W), R(-32, -24, 64, 42, 6, B) + R(-25, -17, 50, 28, 2, W) + R(-40, 20, 80, 9, 4, B), R(-25, -33, 50, 66, 8, PU) + R(-18, -24, 36, 46, 2, W), R(-36, -26, 72, 46, 6, K) + R(-29, -19, 58, 32, 2, CY) + R(-14, 22, 28, 8, 3, K), R(-38, -16, 76, 40, 18, PU) + R(-26, 0, 20, 6, 2, W) + R(-19, -7, 6, 20, 2, W) + C(14, 7, 5, W) + C(24, -1, 5, W)];

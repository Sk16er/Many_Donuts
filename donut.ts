let A = 0, B = 0;
const chars = ".,-~:;=!*#$@";

process.stdout.write("\x1b[2J");

setInterval(() => {
  const z = Array(1760).fill(0);
  const b = Array(1760).fill(" ");

  for (let j = 0; j < 628; j += 7)
    for (let i = 0; i < 628; i += 2) {
      const c = Math.sin(i);
      const d = Math.cos(j);
      const e = Math.sin(A);
      const f = Math.sin(j);
      const g = Math.cos(A);
      const h = d + 2;
      const D = 1 / (c * h * e + f * g + 5);
      const l = Math.cos(i);
      const m = Math.cos(B);
      const n = Math.sin(B);
      const t = c * h * g - f * e;

      const x = (40 + 30 * D * (l * h * m - t * n)) | 0;
      const y = (12 + 15 * D * (l * h * n + t * m)) | 0;
      const o = x + 80 * y;
      const N = (8 * ((f * e - c * d * g) * m - c * d * e - f * g - l * d * n)) | 0;

      if (y > 0 && y < 22 && x > 0 && x < 80 && D > z[o]) {
        z[o] = D;
        b[o] = chars[Math.max(N, 0)];
      }
    }

  process.stdout.write("\x1b[H");
  let out = "";
  for (let i = 0; i < 1760; i++)
    out += i % 80 ? b[i] : "\n";
  process.stdout.write(out);

  A += 0.04;
  B += 0.02;
}, 30);

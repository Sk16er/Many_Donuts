let A = 0, B = 0;
const chars = ".,-~:;=!*#$@";

process.stdout.write("\x1b[2J");

setInterval(() => {
  let z = Array(1760).fill(0);
  let b = Array(1760).fill(" ");

  for (let j = 0; j < 628; j += 7) {
    for (let i = 0; i < 628; i += 2) {
      let c = Math.sin(i);
      let d = Math.cos(j);
      let e = Math.sin(A);
      let f = Math.sin(j);
      let g = Math.cos(A);
      let h = d + 2;
      let D = 1 / (c * h * e + f * g + 5);
      let l = Math.cos(i);
      let m = Math.cos(B);
      let n = Math.sin(B);
      let t = c * h * g - f * e;

      let x = (40 + 30 * D * (l * h * m - t * n)) | 0;
      let y = (12 + 15 * D * (l * h * n + t * m)) | 0;
      let o = x + 80 * y;
      let N = (8 * ((f * e - c * d * g) * m - c * d * e - f * g - l * d * n)) | 0;

      if (y > 0 && y < 22 && x > 0 && x < 80 && D > z[o]) {
        z[o] = D;
        b[o] = chars[N > 0 ? N : 0];
      }
    }
  }

  process.stdout.write("\x1b[H");
  let out = "";
  for (let k = 0; k < 1760; k++) {
    out += k % 80 ? b[k] : "\n";
  }
  process.stdout.write(out);

  A += 0.04;
  B += 0.02;
}, 30);

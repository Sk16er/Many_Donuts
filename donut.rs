use std::{thread, time};
use std::f64::consts::*;

fn main() {
    let mut a = 0.0;
    let mut b = 0.0;
    print!("\x1b[2J");
    loop {
        let mut z = [0.0; 1760];
        let mut buf = [' '; 1760];

        for j in (0..628).step_by(7) {
            for i in (0..628).step_by(2) {
                let c = (i as f64).sin();
                let d = (j as f64).cos();
                let e = a.sin();
                let f = (j as f64).sin();
                let g = a.cos();
                let h = d + 2.0;
                let D = 1.0 / (c * h * e + f * g + 5.0);
                let l = (i as f64).cos();
                let m = b.cos();
                let n = b.sin();
                let t = c * h * g - f * e;

                let x = (40.0 + 30.0 * D * (l * h * m - t * n)) as i32;
                let y = (12.0 + 15.0 * D * (l * h * n + t * m)) as i32;
                let o = (x + 80 * y) as usize;
                let N = (8.0 * ((f * e - c * d * g) * m - c * d * e - f * g - l * d * n)) as i32;

                if y > 0 && y < 22 && x > 0 && x < 80 && D > z[o] {
                    z[o] = D;
                    buf[o] = ".,-~:;=!*#$@".chars().nth(N.max(0) as usize).unwrap();
                }
            }
        }

        print!("\x1b[H");
        for i in 0..1760 {
            if i % 80 == 0 {
                print!("\n");
            } else {
                print!("{}", buf[i]);
            }
        }
        a += 0.04;
        b += 0.02;
        thread::sleep(time::Duration::from_millis(30));
    }
}

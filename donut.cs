using System;
using System.Threading;

class Donut {
    static void Main() {
        double A = 0, B = 0;
        Console.Write("\x1b[2J");
        while (true) {
            double[] z = new double[1760];
            char[] b = new char[1760];
            Array.Fill(b, ' ');

            for (int j = 0; j < 628; j += 7)
            for (int i = 0; i < 628; i += 2) {
                double c = Math.Sin(i);
                double d = Math.Cos(j);
                double e = Math.Sin(A);
                double f = Math.Sin(j);
                double g = Math.Cos(A);
                double h = d + 2;
                double D = 1 / (c * h * e + f * g + 5);
                double l = Math.Cos(i);
                double m = Math.Cos(B);
                double n = Math.Sin(B);
                double t = c * h * g - f * e;

                int x = (int)(40 + 30 * D * (l * h * m - t * n));
                int y = (int)(12 + 15 * D * (l * h * n + t * m));
                int o = x + 80 * y;
                int N = (int)(8 * ((f * e - c * d * g) * m - c * d * e - f * g - l * d * n));

                if (y > 0 && y < 22 && x > 0 && x < 80 && D > z[o]) {
                    z[o] = D;
                    b[o] = ".,-~:;=!*#$@"[Math.Max(N, 0)];
                }
            }

            Console.Write("\x1b[H");
            for (int k = 0; k < 1760; k++)
                Console.Write(k % 80 == 0 ? '\n' : b[k]);

            A += 0.04;
            B += 0.02;
            Thread.Sleep(30);
        }
    }
}

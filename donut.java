public class Donut {
    public static void main(String[] args) throws Exception {
        double A = 0, B = 0;
        System.out.print("\033[2J");
        for (;;) {
            double[] z = new double[1760];
            char[] b = new char[1760];
            java.util.Arrays.fill(b, ' ');

            for (int j = 0; j < 628; j += 7) {
                for (int i = 0; i < 628; i += 2) {
                    double c = Math.sin(i);
                    double d = Math.cos(j);
                    double e = Math.sin(A);
                    double f = Math.sin(j);
                    double g = Math.cos(A);
                    double h = d + 2;
                    double D = 1 / (c * h * e + f * g + 5);
                    double l = Math.cos(i);
                    double m = Math.cos(B);
                    double n = Math.sin(B);
                    double t = c * h * g - f * e;

                    int x = (int)(40 + 30 * D * (l * h * m - t * n));
                    int y = (int)(12 + 15 * D * (l * h * n + t * m));
                    int o = x + 80 * y;
                    int N = (int)(8 * ((f * e - c * d * g) * m - c * d * e - f * g - l * d * n));

                    if (y > 0 && y < 22 && x > 0 && x < 80 && D > z[o]) {
                        z[o] = D;
                        b[o] = ".,-~:;=!*#$@".charAt(Math.max(N, 0));
                    }
                }
            }
            System.out.print("\033[H");
            for (int k = 0; k < 1760; k++)
                System.out.print(k % 80 == 0 ? '\n' : b[k]);
            A += 0.04;
            B += 0.02;
            Thread.sleep(30);
        }
    }
}

#include <iostream>
#include <cmath>
#include <unistd.h>

int main() {
    float A = 0, B = 0;
    std::cout << "\x1b[2J";
    while (true) {
        float z[1760] = {0};
        char b[1760];
        std::fill_n(b, 1760, ' ');

        for (int j = 0; j < 628; j += 7) {
            for (int i = 0; i < 628; i += 2) {
                float c = sin(i);
                float d = cos(j);
                float e = sin(A);
                float f = sin(j);
                float g = cos(A);
                float h = d + 2;
                float D = 1 / (c * h * e + f * g + 5);
                float l = cos(i);
                float m = cos(B);
                float n = sin(B);
                float t = c * h * g - f * e;

                int x = 40 + 30 * D * (l * h * m - t * n);
                int y = 12 + 15 * D * (l * h * n + t * m);
                int o = x + 80 * y;
                int N = 8 * ((f * e - c * d * g) * m - c * d * e - f * g - l * d * n);

                if (y > 0 && y < 22 && x > 0 && x < 80 && D > z[o]) {
                    z[o] = D;
                    b[o] = ".,-~:;=!*#$@"[N > 0 ? N : 0];
                }
            }
        }

        std::cout << "\x1b[H";
        for (int k = 0; k < 1760; k++)
            std::cout << (k % 80 ? b[k] : '\n');

        A += 0.04;
        B += 0.02;
        usleep(30000);
    }
}

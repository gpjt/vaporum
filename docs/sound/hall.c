// Diffuse room reflections. Read and write mono float32 samples at 24 kHz
// in the host's byte order. Run once per dry exchange, including its tail.
#include <stdio.h>

static const int delay[] = {661, 773, 839, 947, 1013, 1193, 1373, 1523,
                            113, 193, 307, 463};
static float history[12][2048];

int main(void) {
    int pos[12] = {0};
    float x;
    while (fread(&x, sizeof x, 1, stdin) == 1) {
        float wet = 0;
        // Eight feedback comb filters in parallel.
        for (int j = 0; j < 8; j++) {
            float *p = &history[j][pos[j]];
            wet += *p;
            *p = x + *p * (.80f - .022f * j);
        }
        wet *= .25f;

        // Four all-pass stages in series break up distinct echoes.
        for (int j = 8; j < 12; j++) {
            float *p = &history[j][pos[j]];
            float y = *p - .60f * wet;
            *p = wet + .60f * y;
            wet = y;
        }
        for (int j = 0; j < 12; j++) {
            if (++pos[j] == delay[j]) pos[j] = 0;
        }
        float out = x * .105f + wet * .97f;
        if (fwrite(&out, sizeof out, 1, stdout) != 1) return 1;
    }
    return ferror(stdin) || fflush(stdout);
}

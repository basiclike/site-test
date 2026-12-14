#include <stdio.h>

int main(void) {
    /* ① 크기를 생략하고 점수 90, 75, 82, 68, 95로 초기화한다. */
    int scores[] = {0};

    /* ② sizeof로 칸의 수를 구한다. */
    size_t count = 0;

    /* ③ 반복문으로 모든 칸을 출력하고 합계를 낸다. */
    int sum = 0;

    printf("\n합계: %d\n", sum);

    /* ④ 인덱스 1의 칸을 80으로 바꾸고 합계를 다시 낸다. 415가 나와야 한다. */

    return 0;
}

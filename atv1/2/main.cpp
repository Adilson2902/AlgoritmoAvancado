#include "../../algoritmos.h"
#include <iostream>

void exibir(const exercicios::Vetor& v) {
    for (int numero : v) std::cout << numero << ' ';
    std::cout << '\n';
}

int main() {
    exercicios::Vetor v{9,8,7,6,5,4,3,2,1};
    exibir(v);
    exercicios::merge_sort(v, exibir);
}

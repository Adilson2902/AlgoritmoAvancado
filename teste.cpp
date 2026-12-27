// g++ -std=c++14 -Wall -Wextra -pedantic teste.cpp -o teste && ./teste
#include "algoritmos.h"
#include <cassert>
#include <random>

int main() {
    using namespace exercicios;
    std::mt19937 gerador(42);
    for (int tamanho = 0; tamanho <= 250; ++tamanho) {
        Vetor vetor;
        for (int i = 0; i < tamanho; ++i) vetor.push_back(static_cast<int>(gerador() % 31) - 15);
        Vetor controle = vetor;
        std::sort(controle.begin(), controle.end());
        int etapas = 0;
        merge_sort(vetor, [&](const Vetor&) { ++etapas; });
        assert(vetor == controle);
        assert(etapas == std::max(0, tamanho - 1));
    }
    assert(fatfor(0) == 1 && fatfor(12) == 479001600);
    for (int i = 0; i <= 12; ++i) {
        assert(fatfor(i) == fatwhile(i) && fatfor(i) == fatrecursivo(i));
    }
    for (int n : {-1, 13}) {
        try { fatrecursivo(n); assert(false); }
        catch (const std::out_of_range&) {}
    }
}

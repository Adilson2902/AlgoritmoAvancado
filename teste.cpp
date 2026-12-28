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
        unsigned long long esperado = 0;
        Vetor copia = vetor;
        for (std::size_t i = 0; i < copia.size(); ++i)
            for (std::size_t j = i + 1; j < copia.size(); ++j)
                esperado += copia[i] > copia[j];
        assert(ordenar_contando(copia) == esperado);
        Vetor controle = vetor;
        std::sort(controle.begin(), controle.end());
        int etapas = 0;
        merge_sort(vetor, [&](const Vetor&) { ++etapas; });
        assert(vetor == controle && copia == controle);
        assert(etapas == std::max(0, tamanho - 1));
    }
    Vetor decrescente(100000);
    for (int i = 0; i < 100000; ++i) decrescente[i] = -i;
    assert(ordenar_contando(decrescente) == 4999950000ULL);
    assert(fatfor(0) == 1 && fatfor(12) == 479001600);
    for (int i = 0; i <= 12; ++i) {
        assert(fatfor(i) == fatwhile(i) && fatfor(i) == fatrecursivo(i));
    }
    for (int n : {-1, 13}) {
        try { fatrecursivo(n); assert(false); }
        catch (const std::out_of_range&) {}
    }
}

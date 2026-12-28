#pragma once
#include <algorithm>
#include <cstddef>
#include <functional>
#include <stdexcept>
#include <vector>

namespace exercicios {
using Vetor = std::vector<int>;
using Passo = std::function<void(const Vetor&)>;

// Cada chamada trabalha no intervalo semiaberto [inicio, fim).
inline unsigned long long ordenar(Vetor& v, Vetor& aux, std::size_t inicio, std::size_t fim, const Passo& passo) {
    if (fim - inicio < 2) return 0;
    const auto meio = inicio + (fim - inicio) / 2;
    auto inversoes = ordenar(v, aux, inicio, meio, passo);
    inversoes += ordenar(v, aux, meio, fim, passo);
    auto i = inicio, j = meio;
    for (auto k = inicio; k < fim; ++k) {
        const bool esquerda = j == fim || (i < meio && v[i] <= v[j]);
        // Ao retirar um elemento da direita, todos os restantes à esquerda são maiores.
        if (!esquerda) inversoes += meio - i;
        aux[k] = esquerda ? v[i++] : v[j++];
    }
    std::copy(aux.begin() + inicio, aux.begin() + fim, v.begin() + inicio);
    if (passo) passo(v);
    return inversoes;
}

inline unsigned long long ordenar_contando(Vetor& v, const Passo& passo = {}) {
    Vetor aux(v.size());
    return ordenar(v, aux, 0, v.size(), passo);
}

inline void merge_sort(Vetor& v, const Passo& passo = {}) {
    ordenar_contando(v, passo);
}

inline void validar(int n) {
    if (n < 0 || n > 12) throw std::out_of_range("Digite um inteiro de 0 a 12.");
}

inline long fatwhile(int n) {
    validar(n);
    long f = 1;
    while (n > 1) f *= n--;
    return f;
}

inline long fatfor(int n) {
    validar(n);
    long f = 1;
    for (int i = 2; i <= n; ++i) f *= i;
    return f;
}

inline long fatrecursivo(int n) {
    validar(n);
    return n == 0 ? 1 : n * fatrecursivo(n - 1);
}
}

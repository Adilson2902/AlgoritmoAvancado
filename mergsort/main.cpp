#include "../algoritmos.h"
#include <iostream>
#include <sstream>

// Sem argumentos, usa o vetor original. Exemplo alternativo: ./ordenar 5 3 5 -2
int main(int argc, char** argv) {
    exercicios::Vetor v;
    if (argc == 1) v = {7, 8, 3, 4, 6, 2, 1, 5};
    for (int i = 1; i < argc; ++i) {
        std::istringstream entrada(argv[i]);
        int numero;
        if (!(entrada >> numero) || !entrada.eof()) {
            std::cerr << "Informe apenas números inteiros.\n";
            return 1;
        }
        v.push_back(numero);
    }
    exercicios::merge_sort(v);
    for (int numero : v) std::cout << numero << ' ';
    std::cout << '\n';
}

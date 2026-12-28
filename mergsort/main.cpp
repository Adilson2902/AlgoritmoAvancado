#include "../algoritmos.h"
#include <iostream>
#include <sstream>
#include <string>

// Sem argumentos, usa o vetor original. Exemplo alternativo: ./ordenar 5 3 5 -2
int main(int argc, char** argv) {
    exercicios::Vetor v;
    const bool contar = argc > 1 && std::string(argv[1]) == "--inversoes";
    const int inicio = contar ? 2 : 1;
    if (argc == inicio) v = {7, 8, 3, 4, 6, 2, 1, 5};
    for (int i = inicio; i < argc; ++i) {
        std::istringstream entrada(argv[i]);
        int numero;
        if (!(entrada >> numero) || !entrada.eof()) {
            std::cerr << "Informe apenas números inteiros.\n";
            return 1;
        }
        v.push_back(numero);
    }
    const auto inversoes = exercicios::ordenar_contando(v);
    for (int numero : v) std::cout << numero << ' ';
    std::cout << '\n';
    if (contar) std::cout << "Inversões: " << inversoes << '\n';
}

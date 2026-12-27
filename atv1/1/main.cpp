#include "../../algoritmos.h"
#include <iostream>

int main() {
    std::cout << "Inteiro de 0 a 12: ";
    int n;
    if (!(std::cin >> n) || n < 0 || n > 12) {
        std::cerr << "Valor inválido.\n";
        return 1;
    }
    std::cout << "while: " << exercicios::fatwhile(n)
              << "\nfor: " << exercicios::fatfor(n)
              << "\nrecursivo: " << exercicios::fatrecursivo(n) << '\n';
}

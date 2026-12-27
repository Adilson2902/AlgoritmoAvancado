# Ordenação por intercalação

**C++ · Divisão e conquista**

O exemplo de merge sort divide o vetor em duas metades, ordena cada parte e intercala os resultados. A pasta de atividades reúne dois outros exercícios independentes.

## Por onde começar

- [mergsort/main.cpp](./mergsort/main.cpp)
- [atv1/1/main.cpp](./atv1/1/main.cpp)
- [atv1/2/main.cpp](./atv1/2/main.cpp)

## Execução local

```bash
g++ -std=c++14 mergsort/main.cpp -o ordenar
./ordenar
```

## Como conferir

A entrada do exemplo é `7 8 3 4 6 2 1 5`. Confira a sequência crescente na saída. O vetor auxiliar tem tamanho fixo de oito posições e precisa acompanhar qualquer aumento da entrada.

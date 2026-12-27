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

## Comparador de ordenação

Confronte cinco algoritmos no mesmo vetor e descubra como o formato da entrada altera o trabalho.

Baixe o repositório e abra [o painel local](ordenacao/index.html) no navegador. O exemplo já vem preenchido. Use inteiros separados por vírgula ou espaço. Os índices originais permitem conferir a estabilidade nos empates. Use **Fixar referência**, altere os parâmetros e clique em **Analisar** para comparar os indicadores.

Até 500 valores. Cada comparação de chaves vale uma operação. A escrita inclui o vetor auxiliar do merge e a troca vale duas escritas. O placar ponderado não representa tempo real. A análise roda localmente e não altera a aplicação. Use dados fictícios. O CSV respeita a busca e a ordenação. O JSON inclui toda a entrada e os parâmetros.

Para testar o cálculo com Node.js 18 ou superior, execute `node --test ordenacao/ordenacao.test.cjs`.

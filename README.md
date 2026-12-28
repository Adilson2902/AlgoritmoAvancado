# Ordenação por intercalação

**C++ · Divisão e conquista**

O exemplo de merge sort divide o vetor em duas metades, ordena cada parte e intercala os resultados. A pasta de atividades reúne dois outros exercícios independentes.

## Contar inversões

Execute `./ordenar --inversoes 3 1 1`. A saída mostra a sequência ordenada e duas inversões. Os dois valores 1 são iguais e não contam entre si. A função `ordenar_contando` devolve o número de pares fora de ordem durante a própria intercalação em O(n log n), usando O(n) de espaço auxiliar.

Para validar, use `g++ -std=c++14 teste.cpp -o teste && ./teste`. A suíte confere a contagem por força bruta em vetores pequenos e inclui um caso que excede 32 bits.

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

A entrada do exemplo é `7 8 3 4 6 2 1 5`. Confira a sequência crescente na saída. O vetor auxiliar acompanha o tamanho da entrada.

## Comparador de ordenação

Confronte cinco algoritmos no mesmo vetor e descubra como o formato da entrada altera o trabalho.

Baixe o repositório e abra [o painel local](ordenacao/index.html) no navegador. O exemplo já vem preenchido. Use inteiros separados por vírgula ou espaço. Os índices originais permitem conferir a estabilidade nos empates. Use **Fixar referência**, altere os parâmetros e clique em **Analisar** para comparar os indicadores.

Até 500 valores. Cada comparação de chaves vale uma operação. A escrita inclui o vetor auxiliar do merge e a troca vale duas escritas. O placar ponderado não representa tempo real. A análise roda localmente e não altera a aplicação. Use dados fictícios. O CSV respeita a busca e a ordenação. O JSON inclui toda a entrada e os parâmetros.

Para testar o cálculo com Node.js 18 ou superior, execute `node --test ordenacao/ordenacao.test.cjs`.

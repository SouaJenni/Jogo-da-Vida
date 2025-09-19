## O Jogo da Vida

O Jogo da Vida de Conway não é um jogo comum: na verdade, é uma simulação matemática criada por John Horton Conway em 1970. Ele mostra como, a partir de regras simples, podem surgir padrões complexos e interessantes.

A ideia é simular a evolução de uma população de células em um tabuleiro, onde cada célula pode estar viva ou morta. A cada rodada (ou geração), as células mudam de estado de acordo com regras bem simples.

### Regras:
1. Toda célula morta com exatamente três vizinhos vivos torna-se viva (nascimento).
2. Toda célula viva com menos de dois vizinhos vivos morre por isolamento.
3. Toda célula viva com mais de três vizinhos vivos morre por superpopulação.
4. Toda célula viva com dois ou três vizinhos vivos permanece viva.

Mesmo com regras tão simples, o jogo gera formas incríveis: blocos estáveis, padrões que se movem pelo tabuleiro, e até estruturas que parecem “máquinas”.  

Este projeto foi desenvolvido utilizando a linguagem JavaScrip e a biblioteca P5.js.

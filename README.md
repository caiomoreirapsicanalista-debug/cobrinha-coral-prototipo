# Cobrinha Coral · Da escolha à partida

**Caio Câmara Moreira · Studio Lobo Branco**  
Formação UI/UX Designer · DIO · Protótipo de duas telas para celular

Como saber se o jogo tem paredes antes de começar? A Cobrinha Coral mostra as duas opções lado a lado. O botão repete o nome da escolha e a partida confirma o resultado no próprio tabuleiro.

**[Jogar no navegador](https://caiomoreirapsicanalista-debug.github.io/cobrinha-coral-prototipo/)** · [Explorar o protótipo no Figma](https://www.figma.com/proto/RGso9brjOaocw569S5jhN6/Cobrinha-Coral-%C2%B7-Da-escolha-%C3%A0-partida-%E2%80%94-Studio-Lobo-Branco?node-id=110979848-8&scaling=scale-down&content-scaling=fixed&page-id=110979848%3A2&starting-point-node-id=110979848%3A8)

![Seleção do Labirinto e início da partida, com o mesmo cenário do Recife nas duas telas](images/fluxo.png)

## Experimente

- [Abrir a apresentação no Figma](https://www.figma.com/proto/RGso9brjOaocw569S5jhN6/Cobrinha-Coral-%C2%B7-Da-escolha-%C3%A0-partida-%E2%80%94-Studio-Lobo-Branco?node-id=110979848-8&scaling=scale-down&content-scaling=fixed&page-id=110979848%3A2&starting-point-node-id=110979848%3A8) para experimentar a escolha, a partida, a pausa e a volta ao menu. A apresentação começa em Campo aberto e se ajusta à altura e à largura da tela.
- [Abrir o projeto no editor do Figma](https://www.figma.com/design/RGso9brjOaocw569S5jhN6/Cobrinha-Coral-%C2%B7-Da-escolha-%C3%A0-partida-%E2%80%94-Studio-Lobo-Branco?node-id=110979848-8) para examinar as camadas, os componentes e as conexões. O acesso segue as permissões do arquivo. Quem preferir trabalhar em uma cópia pode importar [Cobrinha-Coral.fig](Cobrinha-Coral.fig) nos próprios rascunhos.
- Para jogar offline, baixe o projeto, extraia a pasta e abra [index.html](index.html). O jogo funciona sem instalação ou conta. O Figma simula o fluxo da interface.
- **Versão anterior** — [wireframe de média fidelidade](https://www.figma.com/design/h9bT5UMEih94Eepu62AnlN?node-id=1-2).

### Um caminho para testar

1. Toque em **Labirinto**. O cartão ganha um contorno e uma marca de seleção. O botão muda para **Jogar no labirinto**.
2. Comece a partida. Confira o título, o placar e as paredes. Pause e continue.
3. Use **Trocar tabuleiro**. Labirinto continua selecionado. Toque em **Campo aberto** e inicie outra partida. As paredes desaparecem.

No navegador, deslize sobre o tabuleiro ou use as setas do teclado para virar. Cada leão vale um ponto e aumenta a cobra em uma casa. As bordas livres levam ao lado oposto. A partida acaba se a cabeça tocar o corpo ou uma parede. O recorde de cada modo fica no navegador quando o armazenamento local está disponível.

## Das aulas à interface

| Decisão | Aplicação na Cobrinha Coral |
| --- | --- |
| Arquitetura da informação | A escolha e a partida, antes reunidas, agora têm telas próprias de 390 × 844 px. A grade dá lugar ao tabuleiro assim que o jogador começa. |
| Grid View | Dois cartões de 167 px, com 12 px entre eles, oferecem a mesma informação na mesma ordem. A miniatura mostra o desenho das paredes. |
| Tipografia e cor | Pixelify Sans marca os títulos e os números. Inter acompanha a leitura das regras e das ações. Texto, contorno e marca de seleção comunicam a escolha mesmo sem distinguir o vermelho. |
| Componentes e Auto Layout | A assinatura do Studio é um componente com seis instâncias. Os botões alinham ícone e texto. A grade mantém a distância entre as duas opções. |
| Escrita de interface | O botão anuncia onde a partida começa. “Trocar tabuleiro” explica aonde a pessoa volta. |
| Continuidade | A paisagem em pixel art do Recife aparece inteira no menu e em um recorte na partida. O objetivo continua visível sem cobrir o tabuleiro. |

## Como o Figma está organizado

O arquivo tem duas páginas de trabalho. **Da escolha à partida** contém o fluxo do jogador. **Componentes** guarda a assinatura reutilizada. A interface tem duas telas, com seis quadros para apresentar os estados de cada uma.

| Modo | Tela 1 · Escolha | Tela 2 · Partida | Estado de pausa |
| --- | --- | --- | --- |
| Campo aberto | [Cartão selecionado](images/escolha0.png) | [Sem paredes](images/partida0.png) | Continuar ou trocar de tabuleiro |
| Labirinto | [Cartão selecionado](images/escolha1.png) | [Com paredes](images/partida1.png) | Continuar ou trocar de tabuleiro |

As 12 conexões foram testadas na apresentação do Figma. Em cada modo, foi possível mudar a seleção, começar, pausar, continuar e voltar à escolha tanto da partida quanto da pausa. Nos dois retornos, o cartão do modo anterior permaneceu marcado. As imagens nesta pasta são prévias das composições. O arquivo editável separa os textos, os botões, as miniaturas e as ilustrações.

## Código e validação

O HTML organiza os controles. CSS Grid monta os cartões e Flexbox alinha rótulos e ícones. JavaScript controla a navegação, os gestos, a pausa, a pontuação e o movimento. A arte usa SVG. Não há servidor de aplicação.

| Arquivo | Função |
| --- | --- |
| `index.html` e `estilo.css` | Estrutura semântica, estados de foco e adaptação à tela |
| `desenhos.js` e `arte.js` | Malha, personagens, cenário e miniaturas |
| `motor.js` | Regras da partida, movimento e colisões |
| `jogo.js` | Escolha do modo, atualização do tabuleiro e controles |
| `testes/motor.test.cjs` | Testes automatizados em Node.js, sem pacotes externos |

Para repetir os testes, na pasta do projeto execute `node --test testes/motor.test.cjs`. A verificação técnica cobre os dois modos, o labirinto com 87 paredes, as passagens nas quatro bordas, a captura do leão, o crescimento, as colisões e a vitória. O [roteiro de usabilidade](roteiro-de-teste.md) serve para observar a primeira partida com uma pessoa.

**Créditos.** Projeto e identidade do Studio Lobo Branco. A arte e o motor evoluem a partir da [primeira versão do desafio](https://github.com/caiomoreirapsicanalista-debug/cobrinha-coral-wireframe). Licenças de [Inter](assets/inter.txt), [Pixelify Sans](assets/Pixelify-OFL.txt) e [Lucide](assets/lucide.txt).


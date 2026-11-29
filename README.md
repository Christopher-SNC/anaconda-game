# 🐍 Anaconda Game

Jogo da cobrinha desenvolvido para a avaliação C3 da disciplina de Desenvolvimento Web do curso de Análise e Desenvolvimento de Sistemas da FAESA.

## Sobre o projeto

O Anaconda Game é uma versão do clássico jogo da cobrinha, desenvolvida utilizando HTML, CSS e JavaScript puro, sem frameworks ou bibliotecas externas.

O objetivo é controlar a cobrinha, consumir frutas, aumentar sua pontuação e evitar colisões com as paredes e com o próprio corpo.

## Como jogar

1. Selecione o nível de dificuldade.
2. Clique no botão Iniciar.
3. Utilize os controles direcionais para movimentar a cobrinha.
4. Consuma as frutas para crescer e ganhar pontos.
5. Evite colisões com as paredes e com o próprio corpo.
6. Utilize os botões Pausar, Continuar ou Reiniciar quando necessário.

Cada fruta consumida vale 10 pontos. Para vencer, o jogador deverá ocupar todas as 400 células do tabuleiro, alcançando 3.970 pontos.

## Controles

| Movimento | Teclado |
|---|---|
| Cima | ↑ ou W |
| Baixo | ↓ ou S |
| Esquerda | ← ou A |
| Direita | → ou D |

Em dispositivos móveis, utilize os quatro botões direcionais disponíveis na tela.

## Níveis de dificuldade

| Dificuldade | Intervalo de movimentação |
|---|---|
| Fácil | 300 ms |
| Normal | 200 ms |
| Difícil | 100 ms |

Cada dificuldade possui seu próprio recorde, armazenado localmente no navegador.

## Funcionalidades

- Tabuleiro de 20 × 20 células.
- Movimentação automática da cobrinha.
- Geração aleatória de frutas em posições livres.
- Sistema de crescimento e pontuação.
- Detecção de colisões.
- Condições de vitória e derrota.
- Pausa, continuação e reinício da partida.
- Três níveis de dificuldade.
- Recordes independentes por dificuldade.
- Armazenamento utilizando localStorage.
- Tratamento de falhas de armazenamento.
- Interface responsiva.
- Controles por teclado e dispositivos móveis.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Git
- GitHub

## Estrutura do projeto

- index.html — Estrutura da interface.
- css/estilo.css — Estilização e responsividade.
- js/jogo.js — Lógica e funcionalidades do jogo.
- README.md — Documentação do projeto.

## Testes e qualidade

O projeto foi desenvolvido progressivamente, com testes manuais e versionamento utilizando Git.

Foram realizadas três auditorias técnicas com o Codex, incluindo testes isolados de movimentação, colisões, pontuação, recordes, reinício e condição de vitória.

Os problemas identificados foram corrigidos e reavaliados.

## Declaração de uso de inteligência artificial

Durante o desenvolvimento deste projeto, foram utilizadas ferramentas de inteligência artificial como apoio ao aprendizado, planejamento, explicação de conceitos, fornecimento de exemplos de código, orientação de implementação, identificação e correção de erros.

O ChatGPT foi utilizado para auxiliar nas etapas de desenvolvimento e na compreensão dos conceitos de HTML, CSS e JavaScript.

O Codex foi utilizado como ferramenta de auditoria técnica, revisão de código e execução de testes isolados.

As implementações, correções, testes manuais e commits foram realizados pelo aluno, com apoio das orientações e dos trechos de código fornecidos pela inteligência artificial.

## Links

- Repositório: https://github.com/Christopher-SNC/anaconda-game
- Jogo publicado: https://christopher-snc.github.io/anaconda-game/

## Autor

Christopher Soares Nascimento Coutinho

Análise e Desenvolvimento de Sistemas — FAESA

Disciplina: Desenvolvimento Web

Avaliação C3 — 2026

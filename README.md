# FlowLens IA

Aplicacao em React + Vite para simular a analise de gargalos em uma linha de envase de bebidas.

O projeto ainda nao integra IA real nem backend. A experiencia usa dados mockados e estado local para demonstrar o fluxo principal da aplicacao.

## Funcionalidades

- Dashboard com indicadores simulados da linha de envase.
- Tabela de ultimas analises por etapa da linha.
- Tela Nova analise com seletores e dados gerais da linha:
  - Linha de producao
  - Produto
  - Turno
  - Responsavel
  - Data
  - Meta de producao
  - Producao realizada
  - Tempo disponivel
  - Tempo parado
  - Refugo geral
  - Tempo medio de setup
- Tela Etapas da Linha de Envase com cards editaveis para:
  - Lavagem
  - Envase
  - Tampagem
  - Rotulagem
  - Inspecao
  - Paletizacao
- Cada etapa permite preencher tempo esperado, tempo real, numero de paradas, percentual de refugo e observacoes.
- Botao Gerar Analise valida os campos das etapas e prepara a navegacao para Resultado da Analise.
- Navegacao local entre Dashboard, Nova analise, Etapas da Linha de Envase e Resultado da Analise.

## Contexto simulado

O fluxo atual esta alinhado para uma linha de envase de bebidas, com exemplo padrao:

- Linha: Linha 03
- Produto: Refrigerante 2L
- Turno: 2o
- Responsavel: Rafaela

## Fluxo atual

```text
Dashboard
↓
Nova analise
↓
Etapas da Linha de Envase
↓
Resultado da Analise
```

A tela Resultado da Analise ainda e apenas um placeholder. Os calculos, a identificacao do gargalo, o relatorio e a futura integracao com IA serao implementados em uma etapa posterior.

## Tecnologias

- React
- Vite
- Lucide React

## Rodar localmente

No Windows, se o PowerShell bloquear `npm`, use `npm.cmd`.

```bash
npm.cmd install
npm.cmd run dev
```

Depois abra a URL exibida pelo Vite no navegador.

## Build

```bash
npm.cmd run build
```

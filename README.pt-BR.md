# ara1985 · Recipe Writing Studio

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Escreva receitas que quem cozinha cansado consegue seguir: rendimento, tempos honestos, passos claros.**

## O que faz

Confere uma ficha de receita antes de publicar: tempo total e ativo (preparo + cozimento + descanso), fator de escala para um novo rendimento, lotação de ingredientes por passo, pontuação de clareza e tempo de leitura, com alertas para passos lotados, descanso escondido e escala não linear de sal, especiarias e fermento.

## Demo (determinística, offline)

```bash
./bin/ara1985 demo
./bin/ara1985 recipe exemplo/recipe.json
```

```json
{
  "difficulty": "medium",
  "servings": 4,
  "scaled_servings": 8,
  "scale_factor": 2,
  "total_min": 65,
  "active_min": 41,
  "ingredients": 9,
  "steps": 6,
  "ingredients_per_step": 1.5,
  "clarity_score": 100,
  "reading_min": 1.2,
  "warnings": [
    "rest_included"
  ]
}
```

![Print](assets/print.png)

Gráfico gerado pela própria ferramenta (`./bin/ara1985 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1985 serve        # http://127.0.0.1:19850
./bin/ara1985 --version
make check
```

Depois abra o endereço impresso (só 127.0.0.1). A interface é trilíngue: inglês padrão, com seletor PT/ES e preferência salva.

## API local

| Endpoint | Descrição |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1985","porta":19850}` |
| `GET /api/demo` | resultado da demo determinística |
| `POST /api/recipe` | cálculo principal, corpo JSON como `exemplo/recipe.json` |

Todos os endpoints são JSON local; nada sai da sua máquina.

## Testes

```bash
make check
```

Os testes cobrem os cálculos do núcleo, validação, determinismo do gráfico, a página trilíngue (mesmas chaves i18n em EN/PT/ES) e os três READMEs.

## Privacidade

Local-first: só escuta em 127.0.0.1, zero dependências, sem CDN, sem telemetria, sem rede externa.

## Limites honestos

A clareza é uma heurística sobre quantidades, não um teste de sabor: não julga gosto, segurança alimentar nem se os tempos cabem no seu forno. Cozinhe a receita uma vez como escrita e confira alérgenos e temperaturas internas numa fonte confiável.

## Licença

MIT © 2026 allyxzs. Parte da família ARA (19xx — Comida, Sabor & Origens).

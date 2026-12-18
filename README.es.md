# ara1985 · Recipe Writing Studio

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Escribe recetas que quien cocina cansado pueda seguir: rendimiento, tiempos honestos, pasos claros.**

## Qué hace

Revisa una ficha de receta antes de publicarla: tiempo total y activo (preparación + cocción + reposo), factor de escala a un nuevo rendimiento, saturación de ingredientes por paso, puntuación de claridad y tiempo de lectura, con avisos para pasos saturados, reposo oculto y escala no lineal de sal, especias y levadura.

## Demo (determinista, sin conexión)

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

![Captura](assets/print.png)

Gráfico generado por la propia herramienta (`./bin/ara1985 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1985 serve        # http://127.0.0.1:19850
./bin/ara1985 --version
make check
```

Luego abre la dirección impresa (solo 127.0.0.1). La interfaz es trilingüe: inglés por defecto, con selector PT/ES y preferencia guardada.

## API local

| Endpoint | Descripción |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1985","porta":19850}` |
| `GET /api/demo` | resultado de la demo determinista |
| `POST /api/recipe` | cálculo principal, cuerpo JSON como `exemplo/recipe.json` |

Todos los endpoints son JSON local; nada sale de tu máquina.

## Pruebas

```bash
make check
```

Las pruebas cubren los cálculos del núcleo, la validación, el determinismo del gráfico, la página trilingüe (mismas claves i18n en EN/PT/ES) y los tres README.

## Privacidad

Local-first: solo escucha en 127.0.0.1, cero dependencias, sin CDN, sin telemetría, sin red externa.

## Límites honestos

La claridad es una heurística sobre cantidades, no una prueba de sabor: no juzga el gusto, la seguridad alimentaria ni si los tiempos encajan en tu horno. Cocina la receta una vez tal como está escrita y verifica alérgenos y temperaturas internas en una fuente confiable.

## Licencia

MIT © 2026 allyxzs. Parte de la familia ARA (19xx — Comida, Sabor y Orígenes).

---
title: Salud Hub
summary: Junta mis datos de comida, entrenamiento, sueño y peso en un solo lugar, con un coach de IA que los lee.
outcome: "Aplicación personal que uso en el teléfono, con datos de Garmin, Hevy, Zepp y Open Food Facts."
order: 5
year: "2026"
status: in-progress
role: Diseño y desarrollo completo
stack:
  - Python
  - Django 5.2
  - Django REST Framework
  - PostgreSQL 18
  - Procrastinate
  - React
  - TypeScript
  - API de Claude
  - Docker Compose
links: {}
privateNote: El código es privado, porque la aplicación guarda mis datos de salud.
featured: false
---

Salud Hub es una aplicación web instalable que reúne lo que como, entreno, duermo y peso, y se lo da como contexto a un coach de IA.

## Problema

Mis datos de salud estaban repartidos en varias aplicaciones y ninguna veía el cuadro completo: el reloj sabe cómo dormí, otra aplicación sabe qué levanté y otra cuánto peso.

## Cómo funciona

- **Reúne los datos.** Sincroniza Garmin, Hevy y Zepp, y registra comidas con código de barras a través de Open Food Facts.
- **Evita contar dos veces.** Si dos fuentes informan lo mismo, una sola cuenta para cada día.
- **El coach propone y yo decido.** Puede sugerir objetivos, planes y rutinas, pero no aplica un cambio sin mi aprobación.
- **El gasto tiene tope.** Cada consulta a la IA descuenta de un presupuesto. Si una llamada se corta y no se sabe si se cobró, no se repite a ciegas.

## Resultado

La uso desde el teléfono, por una red privada. Tiene 43 pruebas de backend y 24 recorridos de navegador, en escritorio y en móvil emulado, según el último registro del repositorio.

## Cómo verificar esto

El repositorio es privado y la aplicación no tiene registro público. Puedo mostrarla con datos de ejemplo en una llamada.

---
title: Relevo
summary: Reparte los cupos de una máquina entre agentes de IA para que lo urgente pase primero, sin matar a los que ya están trabajando.
outcome: "Segundo lugar de Infraestructura y Dev Tools en Hack Infra Futuro 2026. Hecho en 24 horas y publicado en npm."
order: 2
year: "2026"
status: done
role: Política de prioridades editable en vivo, cupos según CPU y memoria, control de ejecuciones, conexión a modelos y a herramientas MCP, y el pitch
team:
  size: 4
  note: con Felipe Jara, Alejandra Campos y Matías Sánchez
event:
  name: Hack Infra Futuro 2026, diciembre de 2026
  hours: 24
  award: Segundo lugar del Track 05 (Infraestructura y Dev Tools)
stack:
  - TypeScript
  - Node.js 22
  - Pi Durable
  - SQLite
  - MCP
  - Server-Sent Events
links:
  repo: https://github.com/fjararibet/relevo
  npm: https://www.npmjs.com/package/relevo-ai
image:
  alt: "Panel de Relevo con ocho ejecuciones: dos corriendo, cinco en cola y una esperando una señal, más el uso de CPU, memoria y cupos."
  caption: El panel con una flota de ejemplo. Los colores dicen quién trabaja, quién espera turno y quién espera una señal.
license: MIT (declarada en el README)
featured: true
---

Relevo es un scheduler para agentes de IA: cuando llega algo urgente y la máquina está llena, un agente de fondo guarda su avance, cede su lugar y después sigue donde iba.

## Problema

Una máquina o una cuenta de API aguanta cierta cantidad de agentes a la vez, y un agente puede trabajar durante horas. Si llega algo urgente con todo ocupado, quedan tres salidas: pagar una máquina más grande, matar a un agente y perder lo que llevaba, o esperar. Las colas durables, como Temporal o Inngest, ordenan lo que está esperando, pero no sacan a un agente que ya está corriendo.

## Cómo funciona

Cada agente avanza por pasos: una llamada al modelo o a una herramienta. Al terminar un paso, su progreso queda guardado, y ese es el momento seguro para ceder. Relevo aprovecha esos puntos: el agente de fondo cede el cupo, lo urgente entra y el de fondo vuelve a la cola para retomar en el paso siguiente.

- La prioridad es un número de 0 a 100 y la política se cambia desde el panel con agentes en curso.
- Un agente que espera una señal o una hora no ocupa cupo.
- Si el servidor se reinicia, cada agente sigue desde su último punto seguro, con su lugar en la cola.
- Los cupos bajan o suben según objetivos de CPU y memoria.

## Mi parte

Fuimos cuatro. 35 de los 149 commits (sin contar merges) son míos. Hice la política de scheduling editable, el ajuste de cupos según la carga de la máquina, la cancelación, el cambio de prioridad y el drenado antes de reiniciar. También conecté los proveedores de modelos y los servidores MCP, y armé el deck y el guion del pitch.

## Resultado

**En nuestra simulación con 8 cupos, la espera p95 de lo urgente bajó de 178 a 6 segundos**, y el trabajo de fondo completó casi lo mismo: 53,3 tareas por hora en vez de 53,4. La medición usa un modelo simulado.

Quedamos en segundo lugar del track y fuimos uno de los 15 equipos que presentaron en el escenario.

## Límites

Es un solo proceso en una sola máquina, y las herramientas de los agentes corren sin aislamiento, así que solo sirve con agentes de confianza. El repositorio no tiene pruebas automáticas: en 24 horas comprobamos todo a mano contra un servidor en marcha.

## Cómo verificar esto

- **Probarlo:** con Node.js 22.19 o posterior, `npx relevo-ai` y abrir `http://127.0.0.1:3000`. No pide credenciales: trae un modelo de prueba local.
- **Código:** [github.com/fjararibet/relevo](https://github.com/fjararibet/relevo). La política está en `src/policy.ts` y el scheduler en `src/scheduler.ts`.
- **Mis commits:** aparecen como Manuel Sepulveda en el historial.

---
title: Quipu
summary: Un pago a un contratista que se congela si sus trabajadores avisan, de forma anónima, que les deben el sueldo.
outcome: "Proyecto individual, hecho en cinco días para la hackatón Build Your Bridge. La demo funciona completa en la red de pruebas de Stellar."
order: 3
year: "2026"
status: done
role: Diseño y desarrollo completo (contrato, pruebas de conocimiento cero, pagos, aplicación web y despliegue)
event:
  name: Build Your Bridge (Stellar Chile, Stellar Türkiye y Rise In), diciembre de 2026
stack:
  - Rust
  - Soroban SDK
  - Semaphore v4 (Groth16)
  - TypeScript
  - Next.js
  - PostgreSQL
  - Drizzle ORM
  - Fystack (wallets MPC)
  - Playwright
links:
  repo: https://github.com/mansep12/quipu
  demo: https://quipu.mansep.xyz
  video: https://www.youtube.com/watch?v=8mB6LIh7fWk
image:
  alt: "Pantalla del contratista en Quipu: confirma que pagó los sueldos de 22 personas, con cero de los tres avisos que congelan el pago."
  caption: La vista del contratista en la demo, en inglés. Cada nudo de la cuerda es un paso que quedó registrado en la red.
license: MIT
featured: true
---

Quipu retiene el pago mensual de un contratista en un contrato y lo libera solo si no hay suficientes trabajadores que avisen que les deben el sueldo, sin revelar quién avisó.

## Problema

Un hospital le paga a una empresa de aseo, y esa empresa les paga a quienes limpian. Si la empresa se queda con la plata, los trabajadores esperan. Reclamar les puede costar el trabajo, así que muchos no dicen nada y el hospital se entera tarde.

## Cómo funciona

1. Cada trabajador genera un secreto en su teléfono. A la lista solo entra una huella pública de ese secreto.
2. El hospital deposita el pago en el contrato.
3. El contratista declara que pagó los sueldos y se abre un plazo.
4. Durante el plazo, cualquier trabajador puede avisar que no le pagaron. Su teléfono genera una prueba de conocimiento cero que dice «soy uno de la lista» sin decir cuál.
5. Con pocos avisos, el contratista cobra. Si llegan a tres (en la demo), el pago se congela: el contratista paga y declara de nuevo, o la parte de los sueldos vuelve al hospital.

El contrato verifica cada prueba por sí mismo. Cada persona avisa una vez por ronda y el trabajador no necesita wallet ni saldo. Nadie puede cambiar las reglas después, porque el contrato no tiene administrador.

Es la misma pregunta de [mi tesis](/investigacion), llevada a otro problema: comprobar que alguien puede participar sin saber quién es.

## Resultado

**Tres avisos desde tres navegadores distintos congelaron un pago en la red de pruebas, y se liberó tras una segunda declaración.** También corrí un pago completo de 10 USDC de prueba entre dos wallets de Fystack.

El contrato tiene 75 pruebas: unitarias, de ataque, de bordes de tiempo y de secuencias aleatorias.

## Límites

- Corre solo en la red de pruebas y no tiene auditoría profesional.
- En la demo, 21 de los 22 trabajadores son simulados.
- El contrato no comprueba que los sueldos se paguen: solo sabe cuántas personas dijeron que no.
- Con pocos trabajadores, el anonimato protege menos.

## Cómo verificar esto

- **Demo:** [quipu.mansep.xyz](https://quipu.mansep.xyz). Sin registro ni dinero real; toma unos cinco minutos y se puede jugar cada rol desde un navegador.
- **Código:** [github.com/mansep12/quipu](https://github.com/mansep12/quipu). La verificación de la prueba está en `contracts/levanta/src/proof.rs`, y lo que no está protegido, en `docs/SECURITY.md`.
- **En la red:** el [pago congelado desde tres navegadores](https://stellar.expert/explorer/testnet/tx/c6dbb337b96ae41dfa477b12cb9406929a998ae27965ed202668160c869e8165) y su [liberación](https://stellar.expert/explorer/testnet/tx/ce895b0579f238cd852204f3019966e530235b53d12f57bffe4f86779baa6c45). La red de pruebas se reinicia de vez en cuando y los enlaces pueden dejar de resolver.

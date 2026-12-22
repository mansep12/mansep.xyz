---
title: Kuantis
summary: Quita los datos personales de documentos PDF en español para poder compartirlos, con revisión humana y sin que salgan de la institución.
outcome: "Producto propio en desarrollo, pensado para clínicas y estudios jurídicos bajo la nueva ley chilena de datos personales (21.719)."
order: 4
year: "2026"
status: in-progress
role: Producto, diseño y desarrollo completo
stack:
  - Python
  - FastAPI
  - SQLite cifrado (SQLCipher)
  - spaCy
  - Presidio
  - ONNX Runtime
  - React
  - TypeScript
  - Docker
links: {}
privateNote: El código es privado. Puedo mostrar el producto en una llamada.
image:
  alt: "Una hoja clínica ficticia antes y después: el nombre pasa a ser Paciente 1, el RUT y la ficha quedan tachados y la comuna se reemplaza por la región."
  caption: Ejemplo con datos ficticios. A la izquierda, lo que Kuantis propone; a la derecha, la copia que sale.
featured: true
---

Kuantis toma PDF con datos personales, propone qué ocultar, espera que una persona lo revise y entrega una copia limpia solo si pasa una verificación final.

## Problema

Una clínica o un estudio jurídico muchas veces tiene que entregar copias de documentos sin exponer a las personas que aparecen en ellos. Hacerlo a mano es lento, y un rectángulo negro sobre el texto no siempre borra lo que hay debajo. La Ley 21.719 aumenta la exigencia sobre los datos sensibles, y subir esos documentos a un servicio en la nube suele no ser opción.

## Cómo funciona

- **Detecta en capas.** Reglas para lo que se puede validar, como el dígito verificador del RUT; un modelo entrenado en texto clínico en español para los nombres, y un tercer modelo que busca lo que se escapó.
- **Reconoce a la misma persona.** «Bernardita Espinoza», «Sra. Espinoza» y «la paciente» reciben el mismo seudónimo en todos los documentos del caso.
- **Aplica una política por sector.** Tachar, reemplazar, generalizar o conservar, con reglas propias para salud y justicia.
- **Una persona aprueba.** La máquina propone y nada sale sin revisión.
- **Verifica el archivo final.** Vuelve a leer el PDF que se va a entregar, con dos lectores de texto y OCR. Si sobrevive un dato que debía desaparecer, bloquea la entrega.

Corre completo en un equipo de la institución, sin conexiones hacia afuera.

## Resultado

**En 300 documentos sintéticos, ninguno de los 1.987 identificadores directos llegó completo a una copia entregada.** La verificación bloqueó 73 de esos documentos. La prueba corrió sin revisión humana.

Mide identificadores como nombres y RUT. Todavía no detecta por sí solo otros datos sensibles, como los ingresos de una persona, y esa es una de las razones por las que la revisión humana es obligatoria.

## Qué falta

Leer documentos escaneados, el instalador para Windows y un piloto con documentos reales. Hasta ahora todo se probó con datos ficticios.

## Cómo verificar esto

El repositorio es privado porque es un producto. Si quieres verlo funcionando con un expediente ficticio, escríbeme y lo muestro en una llamada.

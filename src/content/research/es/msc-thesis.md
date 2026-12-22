---
title: "Publicación segura de estadísticas agregadas en votación electrónica verificable"
summary: "Cómo publicar las estadísticas de una votación electrónica sin que revelen por quién votó cada persona."
institution: "CLCERT, Universidad de Chile"
advisors: ["Alejandro Hevia", "Camilo Gómez"]
status: "Aprobada; queda la defensa."
year: "2026"
kind: "thesis"
---

Tesis para el Magíster en Ciencias, mención Computación, de la Universidad de Chile. Por la doble titulación, la misma tesis completa también Ingeniería Civil en Computación.

### El problema

En una votación electrónica verificable, cada votante puede comprobar que su voto se contó tal como lo emitió, y cualquiera puede comprobar que el resultado corresponde a los votos registrados. Todo eso sin que nadie sepa por quién votó cada persona.

Además del total, a una organización le suele interesar publicar estadísticas: cómo votó cada grupo, por ejemplo cada facultad o cada estamento. Ahí aparece el riesgo. Si en un grupo votaron tres personas y las tres eligieron la misma opción, el resultado de ese grupo revela el voto de cada una. Cruzar dos etiquetas que por separado parecen inofensivas puede producir grupos así de chicos, y un resultado muy desbalanceado permite inferir bastante aunque el grupo no sea tan pequeño.

### Por qué tiene que ser verificable

Una salida simple es que la autoridad electoral revise los datos en privado y decida qué publicar. Pero entonces hay que confiar en ella: nadie más puede comprobar que esas estadísticas salen de los votos realmente emitidos. Una votación verificable existe justamente para no depender de esa confianza, y las estadísticas que la acompañan deberían cumplir la misma regla.

### Qué propone

Un mecanismo criptográfico que decide qué estadísticas se pueden publicar sin abrir los conteos. Las reglas se fijan antes de la elección, la decisión se toma sobre datos cifrados y queda evidencia pública tanto si una estadística se publica como si se suprime. Así cualquiera puede comprobar la decisión, igual que el resultado.

Lo validé con un prototipo en Python: en todos los casos evaluados, la decisión sobre datos cifrados coincidió con la que se tomaría viendo los conteos. El contexto es UParticipa, un sistema de votación electrónica verificable; el prototipo es independiente y no está integrado a ese sistema.

Publicaré el texto después de la defensa.

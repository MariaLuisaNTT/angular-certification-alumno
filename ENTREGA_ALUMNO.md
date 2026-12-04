# Entrega · Certificación Angular

## Datos

- Nombre:
- Fecha Día 1:
- Fecha de entrega del ejercicio:
- Herramientas externas utilizadas:

## Día 1 · Test general

Pega aquí la exportación generada por la aplicación.

G01: A

G02: A

G03: D

G04: B

G05: A

G06: D

G07: A

G08: B

G09: D

G10: C

G11: A

G12: B

G13: C

G14: B

G15: B

G16: A

G17: D

G18: B

G19: A

G20: C

## Día 1 · Análisis de código

Pega aquí la exportación, incluidas las justificaciones.

C01: D
Justificación: Los signals solo pueden editarse con set/update.

C02: C
Justificación: Llamamos al valor, por lo que no necesitamos "count()" y un signal puede contener números.

C03: A
Justificación: No se debería crear un nuevo objeto.

C04: B
Justificación: Trackear por item.id suele ser una buena práctica.

C05: A
Justificación: setValue funciona en este contexto.

C06: B
Justificación: Anidar suscripciones es una mala práctica.

C07: A
Justificación: Al liberar la suscripción se puede añadir una función para guardar el valor del componente.

C08: C
Justificación: @for permite arrays y track admite otras opciones además de $index.

C09: B
Justificación: Routes funciona fuera de NgModules, loadComponent crea un import dinámico.

C10: A
Justificación: El usuario podría ejecutar código al escribirlo en el campo.

## Ejercicio de casa

El ejercicio se entrega directamente en `src/app/take-home/users/`. No es necesario documentar aquí las decisiones técnicas de la implementación.

## Comandos ejecutados

```text
npm run build
npm test
```

## Incidencias conocidas

Indica aquí cualquier requisito no completado o error que permanezca.

> El live coding se realiza en directo el Día 2 y no forma parte de esta entrega previa.

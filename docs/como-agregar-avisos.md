# Cómo agregar un aviso breve en la portada

Los avisos están en `src/data/avisos.yml`. El recuadro "Avisos" aparece junto al título de la portada cuando hay al menos uno vigente; si no hay, se ven los temas de investigación.

Desde GitHub en el navegador: abre `src/data/avisos.yml`, pulsa el lápiz (Edit), agrega el aviso y pulsa "Commit changes". En un par de minutos aparece en el sitio.

```yaml
avisos:
  - fecha: 2027-02-01
    titulo: Inician clases del semestre 2027-2
  - fecha: 2027-01-15
    titulo: Taller de primeros auxilios
    texto: 10:00 en el anfiteatro. Cupo limitado.
    enlace: https://...
    hasta: 2027-01-16
```

- **Campos obligatorios:** solo `fecha` (año-mes-día) y `titulo`. `texto`, `enlace` y `hasta` son opcionales.
- **Orden:** los avisos se ordenan solos, con el más próximo arriba.
- **Vencimiento:** cada aviso se quita solo al pasar su fecha, o la de `hasta` si la pones. El sitio se vuelve a construir cada noche para limpiarlos.
- **Formato:** cada aviso empieza con un guion. Respeta los espacios del ejemplo, porque YAML depende de la sangría.

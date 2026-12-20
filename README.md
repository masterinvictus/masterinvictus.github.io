# MASTER INVICTUS 『M.I』 — Sitio Web Oficial (v2)

Museo digital, palmarés histórico (290 títulos) y salón de hazañas del clan **Master Invictus** (PES & eFootball, fundado en 2018).

## Estructura del proyecto
- `index.html` — Aplicación web con navegación por secciones (Inicio, Palmarés, Hazañas, Estadísticas, Historia, Plantilla e Identidad).
- `data.js` — Base de datos editable con los 290 títulos, las fichas de Hazañas (#100 y #200), directiva y plantilla (58 jugadores).
- `assets/` — Escudos históricos (2018–2023, Cruyff y HD 290), camiseta oficial, banners de las finales #100 y #200, escudos rivales, retratos de protagonistas y capturas originales de WhatsApp.

## ¿Cómo sumar un título nuevo (ej. #291)?
1. Abre `data.js` en GitHub y pulsa el ícono del lápiz (**Edit this file**).
2. En `palmares: [` agrega una línea nueva al principio:
   ```js
   {"torneo": "NOMBRE DEL TORNEO", "fed": "FEDERACIÓN", "fecha": "DD/MM/AAAA", "anio": 2027, "era": "eFootball"},
   ```
3. Pulsa **Commit changes**. En menos de 1 minuto la web actualizará automáticamente todos los contadores, gráficos y la vitrina.

## ¿Cómo agregar una nueva Hazaña (ej. Trofeo #300)?
Agrega un bloque nuevo dentro de `hazanas: [ ... ]` en `data.js` indicando `"trophyNro": 300`, sube las imágenes a `assets/` y automáticamente el Trofeo #300 en el Palmarés quedará enlazado a su nueva crónica y acta de duelos.

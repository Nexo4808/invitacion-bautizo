# Invitación de bautizo

Sitio estático de una sola plantilla: HTML, CSS y JavaScript, sin base de datos ni backend.

Al abrir el enlace aparece primero una carta interactiva. Al tocarla, se anima la solapa y se revela la invitación.

## Personalizar los datos

Edita el objeto `EVENT` al inicio de `app.js`: fecha en formato `AAAA-MM-DD`, hora del contador en `HH:MM`, datos de `ceremony` y `party`, sus mapas (`ceremony.mapsUrl` y `mapsUrl` para la fiesta), y los nombres de padres (`parents.father`, `parents.mother`) y padrinos (`godparents.godfather`, `godparents.godmother`). El contador usa la hora local configurada en `countdownTime`. Escribe el WhatsApp con código de país y solo dígitos (por ejemplo, `5215512345678`). Cambia también los textos de presentación en `index.html` si lo deseas.

Los enlaces siguen el formato `/invitacion/JUAN/p2`. El último segmento (`p2`) limita el selector a dos lugares; si se omite, el límite es uno. También se admiten nombres con guiones, por ejemplo `/invitacion/ANA-MARIA/p3`. El valor cero prepara un aviso de que la persona no asistirá.

## Ejecutar localmente

Abre `index.html` en el navegador para revisar el diseño. Para probar una URL personalizada en local, inicia un servidor estático desde esta carpeta, por ejemplo con Python:

```sh
python -m http.server 8000
```

Después visita `http://localhost:8000/?invitacion=JUAN&cupo=2` para simular un invitado con dos lugares. El hosting publicado permite además la ruta limpia `/invitacion/JUAN/p2`.

## Publicar en GitHub Pages

Sube estos archivos a un repositorio y activa **Settings → Pages** para publicar desde la rama principal y la carpeta raíz (`/(root)`). `404.html` repite la plantilla para que GitHub Pages pueda servir las rutas personalizadas; calcula el prefijo del sitio antes de `/invitacion/`, así que funciona en la raíz y bajo la ruta de un repositorio (`usuario.github.io/nombre-repo/invitacion/JUAN/p2`).

En una URL de proyecto de GitHub Pages, incluye el prefijo del repositorio (`/nombre-repo/`) en el enlace. Para URLs limpias sin ese prefijo, configura un dominio propio.

WhatsApp Click-to-Chat solo abre la conversación con el texto precargado; la persona invitada todavía debe tocar **Enviar**. No se registra ni se guarda el RSVP en el sitio.

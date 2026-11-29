# Helena · Mis 15 — Invitación

Invitación completa de los 15 de Helena: portada con foto, cuenta regresiva, lugar con mapa, dress code, galería y confirmación de asistencia con pedido de canción. Hecha en **Next.js**, lista para **Vercel** y sin base de datos (las confirmaciones van a una planilla de Google).

## Probar localmente

```bash
npm install
npm run dev
```

Abrí http://localhost:3000

## Editar los datos

Todo lo editable está en **`app/data.js`**: fecha, salón, mapa, dress code (prendas y restricción), valor de la tarjeta, alias, fecha límite y WhatsApp.

## Cambiar las fotos

Las fotos de Helena viven en **`public/fotos/`** (achicadas a 1400px para que la página cargue rápido):

- `helena-hero.jpg` → foto de la portada, dentro del arco.
- `helena-retrato.jpg` → foto enmarcada junto a la cuenta regresiva.
- `galeria-01.jpg` … `galeria-10.jpg` → galería.

Si querés agregar o quitar fotos de la galería, cambiá la cantidad en `galeria` dentro de `app/data.js`.

## Sobre de bienvenida

Al entrar se ve un sobre cerrado (`app/Envelope.js`). Al tocarlo se abre, sale la tarjeta y aparece la invitación; ese mismo toque arranca la música. El fondo floral está en `public/deco/toile.jpg`.

## Confirmaciones (Google Sheet)

La sección **"Confirmá tu asistencia"** (`app/Rsvp.js`) pide nombre, si viene o no y, si viene, cantidad de personas, restricciones alimentarias y una canción para la fiesta. Cada respuesta se guarda como una fila en una planilla de Google tuya.

> **Estado actual:** ya está configurado. `rsvp.scriptUrl` en `app/data.js` apunta a la aplicación web de la planilla de Helena, así que el botón **Enviar** guarda cada respuesta ahí. Los pasos de abajo sirven si alguna vez hay que rehacerlo con otra planilla.

Configuración (una sola vez, ~5 minutos):

1. Creá una planilla nueva en [sheets.google.com](https://sheets.google.com) (por ejemplo "Confirmaciones Helena 15").
2. En la planilla: **Extensiones → Apps Script**.
3. Borrá lo que aparece y pegá todo el contenido de **`apps-script/rsvp.gs`**. Guardá (💾).
4. Arriba a la derecha: **Implementar → Nueva implementación**.
5. En el engranaje ⚙️ elegí **Aplicación web** y completá:
   - **Ejecutar como:** Yo
   - **Quién tiene acceso:** Cualquier persona
6. **Implementar**. Google te va a pedir permisos: elegí tu cuenta → *Configuración avanzada* → *Ir a … (no seguro)* → **Permitir** (es tu propio script).
7. Copiá la **URL de la aplicación web** (termina en `/exec`). Si la abrís en el navegador tiene que decir que la planilla está lista.
8. Pegala en **`app/data.js`**, en `rsvp.scriptUrl`:
   ```js
   export const rsvp = {
     scriptUrl: "https://script.google.com/macros/s/XXXXXXXX/exec",
   };
   ```
9. Subí el cambio a GitHub (Vercel vuelve a publicar solo) y mandá una confirmación de prueba: tiene que aparecer como fila en la planilla.

La planilla queda con las columnas **Fecha y hora · Nombre · Asiste · Personas · Restricciones · Canción**. La suma de *Personas* es el total de invitados y la columna *Canción* es la lista para el DJ.

> Mientras `scriptUrl` esté vacío, el botón **Enviar** abre WhatsApp (al número de `app/data.js`) con las respuestas ya escritas, así el formulario funciona desde el primer día.
>
> Si más adelante cambiás el script, usá **Implementar → Administrar implementaciones → editar → Versión nueva** para que la misma URL siga funcionando.

## Subir a Vercel

1. Subí esta carpeta a un repositorio de GitHub.
2. En [vercel.com](https://vercel.com) → **Add New → Project** → importá el repo.
3. Vercel detecta Next.js solo. Click en **Deploy**. Listo ✅

> El "Save the Date" corto está en la carpeta `save-the-date/` (repo aparte).

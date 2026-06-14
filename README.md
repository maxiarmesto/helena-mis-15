# Helena · Mis 15 — Invitación

Invitación completa de los 15 de Helena: portada con foto, cuenta regresiva, lugar con mapa, dress code, galería y reserva de tarjeta. Hecha en **Next.js**, lista para **Vercel** y sin base de datos.

## Probar localmente

```bash
npm install
npm run dev
```

Abrí http://localhost:3000

## Editar los datos

Todo lo editable está en **`app/data.js`**: fecha, salón, mapa, dress code (links de Pinterest), valor de la tarjeta, alias, fecha límite y WhatsApp.

## Cambiar las fotos

Las fotos viven en **`public/fotos/`**. Reemplazá los archivos manteniendo los nombres:

- `hero.webp` → foto grande de portada.
- `foto-1.jpg` … `foto-6.jpg` → galería.

Si querés agregar o quitar fotos de la galería, editá el array `galeria` en `app/data.js`.

> Las imágenes actuales son **placeholders** y deben reemplazarse por las reales.

## Subir a Vercel

1. Subí esta carpeta a un repositorio de GitHub.
2. En [vercel.com](https://vercel.com) → **Add New → Project** → importá el repo.
3. Vercel detecta Next.js solo. Click en **Deploy**. Listo ✅

> El "Save the Date" corto está en la carpeta `save-the-date/` (repo aparte).

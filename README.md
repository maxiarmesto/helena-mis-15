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

Las fotos de Helena viven en **`public/fotos/`** (achicadas a 1400px para que la página cargue rápido):

- `helena-hero.jpg` → foto de la portada, dentro del arco.
- `helena-retrato.jpg` → foto enmarcada junto a la cuenta regresiva.
- `galeria-01.jpg` … `galeria-13.jpg` → galería.

Si querés agregar o quitar fotos de la galería, cambiá la cantidad en `galeria` dentro de `app/data.js`.

## Sobre de bienvenida

Al entrar se ve un sobre cerrado (`app/Envelope.js`). Al tocarlo se abre, sale la tarjeta y aparece la invitación; ese mismo toque arranca la música. El fondo floral está en `public/deco/toile.jpg`.

## Subir a Vercel

1. Subí esta carpeta a un repositorio de GitHub.
2. En [vercel.com](https://vercel.com) → **Add New → Project** → importá el repo.
3. Vercel detecta Next.js solo. Click en **Deploy**. Listo ✅

> El "Save the Date" corto está en la carpeta `save-the-date/` (repo aparte).

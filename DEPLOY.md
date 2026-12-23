# Guía para subir DaniBridge gratis a internet (HTTPS) en Render

DaniBridge se publica como **Static Site** en Render (100% gratis, con **HTTPS automático**, CDN global y **sin dormirse** por inactividad), incluyendo todas las ilustraciones de los puentes, avatares y los audios de ElevenLabs.

## Paso 1: Subirlo a tu repositorio privado de GitHub
1. Crea un repositorio **Private** llamado `DaniBridge` en [github.com/new](https://github.com/new) (déjalo vacío, sin README ni `.gitignore`).
2. El repositorio local y el remoto `origin` ya están listos; solo sube la rama `main`:
   ```powershell
   cd "e:\Antigravity projects\DaniBridge"
   git push -u origin main
   ```

## Paso 2: Publicarlo gratis en Render (HTTPS automático)
1. Entra a [render.com](https://render.com) → **New → Blueprint** → selecciona tu repositorio privado **`DaniBridge`**.
2. Render detectará automáticamente el archivo `render.yaml` (`danibridge`, build con `npm install && npm run build`, carpeta `dist/`).
3. Pulsa **Apply** → en ~2 minutos tendrás tu enlace público seguro con HTTPS (`https://danibridge.onrender.com`).

## Actualizaciones futuras
Cada vez que hagamos cambios nuevos en DaniBridge, solo hay que hacer commit y `git push`, y Render actualizará la página pública automáticamente.

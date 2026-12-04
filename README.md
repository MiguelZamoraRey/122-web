# Refugio 122 · Terminal

Web estática con estética de terminal de Fallout para la partida **El último villancico**.
Funciona sin servidor ni base de datos: todo se guarda en el navegador.

## Arrancar

```bash
pnpm install
pnpm dev
```

Abre `http://localhost:4321`.

Para probarlo en el móvil o en otro portátil de la misma red, usa la IP que
aparece en la terminal al arrancar (`http://192.168.x.x:4321`).

## Páginas

| Ruta | Qué hace |
| --- | --- |
| `/` | Terminal de arranque y menú. |
| `/archivos` | Archivos públicos y archivos clasificados de los cinco personajes. |
| `/marcador` | Pantalla grande con el Espíritu Navideño y el registro de cambios. |
| `/control` | Panel del supervisor: cambiar la puntuación, abrir archivos, ver códigos. |
| `/hackeo` | Página oculta del protocolo de anulación. No está en el menú; se abre desde `/control` o por URL. |

## Protocolo de anulación (`/hackeo`)

Es el módulo opcional para la vía física: PEM + batería, pistola + dardos, llave de
NOEL-7 y el código de Paula. La página no está en el menú de arriba; se llega desde
`/control` o escribiendo `/hackeo` en la barra de direcciones.

- Marca **Llave de NOEL-7 conseguida** para abrir la ventana de **60 segundos**.
- Marca **Tarjeta de autorización conseguida** y escribe el código `V4ULT-0511`.
- Si el tiempo se agota, el sistema se bloquea. Pulsa **Reiniciar módulo** para volver a intentarlo.

El PDF opcional `Protocolo_Anulacion_Opcional.pdf` contiene la explicación para el
director y la tarjeta que se entrega a Paula.

## Cambiar el contenido

Casi todo está en **`src/data/contenido.ts`**:

- `CONFIG.espirituInicial`: la puntuación con la que empieza la partida (62).
- `CONFIG.claveSupervisor`: la clave de `/control` (por defecto `NOEL-7`).
- `CONFIG.horaPuerta`: la hora que se muestra (24:00).
- `PERSONAJES`: nombres, roles, códigos y secretos.
- `ARCHIVOS_PUBLICOS`: los textos que pueden leer todos.

Los códigos por defecto son:

```
122-SARAI
122-JUAN
122-MARIO
122-PAULA
122-ESTHER
```

Escribe esos códigos en las fichas impresas (o cámbialos en `contenido.ts`).

## Cómo se usa en la partida

1. Abre `/marcador` en el portátil conectado al proyector.
2. Abre `/control` en otra pestaña. Entra con `NOEL-7`.
3. Desde `/control` cambias la puntuación con los botones o con un valor exacto.
   El marcador se actualiza solo en la otra pestaña.
4. Cuando entregues una ficha, pulsa **Abrir** en el archivo de ese personaje
   o deja que el jugador introduzca su código en `/archivos`.

La puntuación y los archivos abiertos se guardan en `localStorage`, así que
sobreviven a recargas. **Cada navegador tiene su propio estado**: el marcador
del proyector es la referencia. Si quieres que varios móviles vean el mismo
marcador en tiempo real haría falta un pequeño backend (Cloudflare KV o
Durable Objects); esta versión está pensada para una pantalla compartida.

## Publicar en Cloudflare

El proyecto es estático. Hay dos caminos; el primero es el que está preparado.

### Workers con assets estáticos (recomendado)

Ya existe `wrangler.jsonc` apuntando a `./dist`. En Cloudflare Workers Builds:

- **Build command:** `pnpm build`
- **Deploy command:** `pnpm run deploy`
- **Root directory:** la raíz del repo (donde está `package.json`)
- **Node:** 22 o superior (hay `.nvmrc`)

El Worker se llamará `refugio-122` y quedará en
`https://refugio-122.<tu-subdominio>.workers.dev`. Si quieres otro nombre,
cámbialo en `wrangler.jsonc` antes de desplegar.

Para probar el deploy en local:

```bash
pnpm build
pnpm exec wrangler deploy --dry-run
```

Si Cloudflare te dio el error `packages field missing or empty`, era por un
`pnpm-workspace.yaml` sin el campo `packages`. El archivo incluido ya lo tiene,
y además aprueba los scripts de `esbuild` y `workerd`:

```yaml
packages:
  - '.'

allowBuilds:
  esbuild: true
  workerd: true
```

No borres ese archivo: pnpm 12 lo necesita para instalar Wrangler en el build.

### Pages

Si prefieres Cloudflare Pages:

- **Build command:** `pnpm build`
- **Build output directory:** `dist`
- **Node:** 22 o superior

No hace falta adaptador ni configuración especial.

## Nota sobre los secretos

Los textos de los archivos clasificados están en el JavaScript de la web. El
código de la ficha evita que se abran por accidente, pero alguien con las
herramientas del navegador podría leerlos. Para una partida de mesa es
suficiente; no es un sistema de seguridad.

## Estructura

```
src/
  components/Marco.astro   → cabecera, pie y capas CRT
  data/contenido.ts        → textos, códigos y configuración
  lib/estado.ts            → puntuación y archivos en localStorage
  pages/index.astro        → arranque y menú
  pages/archivos.astro     → lector de archivos
  pages/marcador.astro     → pantalla del marcador
  pages/control.astro      → panel del supervisor
  styles/terminal.css      → todo el estilo
```

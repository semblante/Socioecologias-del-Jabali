# Socioecologías del jabalí — estado

**Qué es:** Sitio bilingüe del proyecto Fondecyt Regular 1260739 «Socioecologías del jabalí», liderado por Manuel Tironi (PUC), sobre el jabalí como zona de contacto socioecológica en el peweñantu de la Araucanía andina, en colaboración con la Asociación Indígena Winkulmapu. Astro 5 con SSR y PocketBase como CMS.
**Etapa:** producción (sitio live en `https://ecologiasdeljabali.cl`; cliente aún no valida contenido y `heroMedia`).
**Actualizado:** 2026-10-27

> Este repo **ya no usa Keystatic ni Cloudflare**. Migró a PocketBase en julio de 2026 y el
> deploy es Railway. El legacy se borró el 2026-08-03.

## Hecho

- Astro 5 con `@astrojs/node` en SSR (`prerender = false` en todas las rutas) y PocketBase como CMS.
- 9 colecciones definidas en `scripts/pb-schema.mjs`: `cuaderno`, `equipo`, `publicaciones`, `objetivos`, `metodos`, `sitios`, `productos`, `galeria`, `paginas`, con `locale`, `translationKey`, `status` y lectura pública para `published`, `reviewed` y `placeholder`.
- Lectura de contenido en runtime en `src/lib/content.ts`; seed idempotente desde `src/content/` con `pnpm pb:seed`.
- Rutas en español e inglés: `/`, `/proyecto`, `/proyecto/objetivos` → ancla, `/proyecto/metodologia` → ancla, `/territorio`, `/territorio/winkulmapu`, `/territorio/[slug]`, `/equipo`, `/cuaderno`, `/cuaderno/[slug]`, `/archivo`, `/publicaciones`, `/productos`, `/contacto`, más `/en/...`. Redirección de `/bitacora` a `/cuaderno`.
- Contenido alineado a correcciones de Tironi (2026-08-20): portada (bajada + about), proyecto largo con objetivos y metodología, territorio Winkulmapu, perfiles de equipo + tesistas, lead del cuaderno.
- Hero full-bleed con playlist (`paginas.heroMedia`: `.mp4/.webm` o imagen): reproducción nativa + crossfade entre clips y tinte de campo; sin media usa atmósfera. Logo del sello bajó a la sección «Sobre el proyecto».
- Equipo: grupo `tesista` en schema; Francisco Colipe como Co-Investigador; Fernanda Fuentes y Marcelo Alvarado Lincopi.
- Dirección visual «Sello de campo» documentada en `docs/design-sello-de-campo.md`, con tokens en `src/styles/tokens.css`.
- Tipografías: Newsreader, Instrument Sans, Geist Mono.
- Marca: sello vectorial en `public/brand/`.
- Deploy en Railway con servicios `web` y `pocketbase` y volumen en `/pb_data`.
- PocketBase prod con schema, seed y admin editor (`editor@ecologiasdeljabali.cl`). La clave la fija el cliente en el panel: el arranque solo crea la cuenta si no existe (`POCKETBASE_ADMIN_RESET=1` la repone). Cambios de esquema: migración en `pocketbase/pb_migrations`, publicada con `railway up` al servicio `pocketbase`.
- Validación automatizada: `pnpm validate:prod`.
- Assets OG: `/brand/icon-512.png` y `/brand/icon-180.png`.
- Dominio `ecologiasdeljabali.cl` operativo en producción; HTTPS verificado con HTTP 200 el 2026-09-17. Railway queda como origen de despliegue.
- Ajustes Tironi (desplegados 2026-09-24, commit `766176d`; PocketBase prod con `pb:schema` y `pb:seed --create-only`): portada con título display (Archivo condensada) y banda espectral; sello como marca de agua en «Sobre el proyecto»; «Territorio de trabajo» a todo el ancho con polígono aproximado de zona (`public/geo/zona-trabajo.geojson`); franja de imágenes desde `galeria` (5 fotos de relleno de Wikimedia Commons con crédito); marca CEDEL recortada de `jabali2.mp4` y franja Bushnell de `jabali1.mp4`; textos de portada y territorio movidos a PocketBase (`paginas` home `content`, nueva key `territorio`); `pb:seed -- --create-only`; tutorial en `docs/cliente.md`. Pasada transversal: encabezados de página con voz display, sistema de movimiento (menú, enlaces, filas, botones, cambio de página, entrada al scroll) y arreglo del espaciado de párrafos en `.prose`. Segunda pasada: sistema tipográfico cerrado (Archivo para títulos, Newsreader solo lectura), índice de integrantes en Equipo, relieve propio por vista con fundido, filtros y etiquetas sin pastilla. Bugs corregidos: al navegar con el menú las vistas llegaban sin su CSS (`client-nav.ts` no sincronizaba el `<head>`) y el footer quedaba invisible tras navegar (`reveal.ts`). Tercera pasada: carga sin salto de fuente con títulos letra a letra, header que se atenúa al tocar fondo, móvil con marca en dos líneas y header al 20 % al bajar, entrada fluorescente de títulos (interruptor `siteConfig.intro`: `flicker` | `sweep`), sello como marca de agua en el pie, acento del mapa en «Sobre el proyecto». Bug corregido: la mono nunca cargaba (el token pedía "Geist Mono" y la fuente se registra como "Geist Mono Variable"), todo el meta salía en Courier New.
- **JABALI-007 (2026-10-27):** título de portada en Archivo a peso 600, sin animación por letra ni movimiento de entrada; se retiró solo la banda espectral de portada. El polígono de Manuel reemplaza la aproximación en `public/geo/zona-trabajo.geojson`: un anillo exterior de 1418 puntos y un hueco interior de 176, sin simplificar; `WORK_ZONE.approximate = false`. La guía vigente está en `docs/design-sello-de-campo.md`.
- **Guía /guia legible (2026-11-18):** título chico de uso interno, índice, cuerpo en sans, avisos en recuadro y tablas partidas por sección (Portada / Resto del sitio) con columnas Colección, Registro y Campo; en móvil cada fila se apila como ficha. Se quitó «No necesitas saber programar ni usar Git». Fuente: `docs/cliente.md`; estilos en `src/pages/guia.astro`.
- **Mapa sin puntos (2026-11-18):** se quitaron los marcadores rojo y verdes de todos los mapas porque no eran dato entregado por Manuel; el encuadre queda centrado en el KMZ. Ver «Coordenadas de sitios» en pendientes.
- **JABALI-008 (2026-10-27):** los encabezados interiores aparecen completos con un fundido de opacidad de 650 ms tras cargar las fuentes. Sin split ni parpadeo; con `prefers-reduced-motion` aparecen al instante. El hilo espectral conserva su color y entrada continua. Ver `docs/design-sello-de-campo.md`.

## JABALI-003 (local, sin publicar)

2026-09-25, rama `jabali-003-idioma`. El selector de idioma del Cuaderno usa el slug real del `translationKey`. Un alias `/en/<slug-es>` redirige al slug inglés. Sin contraparte visible, el otro idioma va al índice del Cuaderno y no se anuncia como traducción. Verificación: `node --test src/lib/cuaderno-locale.test.ts` y `pnpm build`. No es un deploy.

## Por hacer (en orden)

- **Contenido en el panel tras el deploy:** `home` → `content` («Sobre el proyecto») está vacío en prod y usa el texto de respaldo del código; pegarlo si se quiere editable.
- **Coordenadas de sitios:** desde el 2026-11-18 los mapas no muestran puntos (`SITE_MARKERS_VERIFIED = false` en `src/lib/geo.ts`). Las coordenadas del panel eran estimaciones, no dato de Manuel, y el KMZ solo trae el polígono de gobernanza. Los mapas de Territorio, portada, Acuerdo Winkulmapu y Puesco-Lanín se centran en ese polígono; los casos secundarios quedan sin mapa. Cuando Manuel entregue coordenadas, cargarlas en `sitios` (ES y EN) y pasar el interruptor a `true`.
- **Media de portada:** Tironi debe entregar video o imagen de terreno; pegar URL/ruta en `paginas` → home → `heroMedia`.
- Validación de contenido por el cliente: pasar registros de `reviewed` a `published`.
- Reemplazar las fotos de relleno de `galeria` por imágenes de terreno del equipo.
- Fotos: el cliente las sube en la colección `fotos` (archivo real, un registro para ambos idiomas, miniatura de 1600 px); se suman a `galeria`. `cover`, `sitios.imagen` y `heroMedia` siguen siendo texto URL/ruta.
- Partir `src/styles/components.css` si molesta el monolito.
- Decidir si se quitan `@astrojs/react`, `react` y `react-dom`.

## Riesgos y bloqueos

- Si `PUBLIC_POCKETBASE_URL` no está configurado en producción, todas las páginas fallan al consultar la API.
- Hipótesis detalladas ya no viven en una página propia; el texto canónico de proyecto está en `paginas` key `proyecto`.
- `pnpm pb:seed` sin `--create-only` pisa lo que el cliente editó en el panel. En prod usar siempre `--create-only`.
- Sin backups documentados del volumen de PocketBase, un redeploy mal hecho puede perder contenido editado por el cliente.
- Falta cerrar el nombre público vs dominio.

## Distinción Cuaderno / Archivo

- **Cuaderno:** entradas narrativas de campo (diario).
- **Archivo:** galería visual.
- No hay sección «Noticias»; el home teaseriza el Cuaderno.

## Público (lo que lee la web de Wildcard)

- nombre comercial: Socioecologías del jabalí
- cliente: Manuel Tironi, Fondecyt Regular 1260739 (PUC)
- una línea: Sitio bilingüe de investigación con CMS propio y diseño editorial de campo, para un proyecto Fondecyt en la Araucanía.
- logo: `public/brand/logo-mark.svg`
- url publicada: `https://ecologiasdeljabali.cl` (verificada 2026-09-17; Railway es el origen de despliegue)

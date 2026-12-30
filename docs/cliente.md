# Guía para editar el sitio

Todo el contenido se edita desde el panel de PocketBase. Los cambios aparecen en el sitio apenas
guardas: no hay que publicar ni esperar nada.

## 1. Entrar al panel

1. Abre el enlace **Editar contenido** al pie de cualquier página del sitio, o entra directo a
   [pocketbase-production-6f98.up.railway.app/\_/](https://pocketbase-production-6f98.up.railway.app/_/).
2. Inicia sesión con el correo y la contraseña que te entregó el equipo técnico.
3. A la izquierda está la lista de **colecciones** (`paginas`, `cuaderno`, `equipo`…). Cada
   colección es una tabla de registros.

> **Si olvidas la contraseña,** pídele a Pablo una nueva. El botón de recuperar contraseña no
> funciona: el correo de acceso no recibe mensajes.

¿Prefieres una versión con un botón «Editar» junto a cada texto?
[Ábrela aquí](https://claude.ai/artifact/3TuUyRiJMzRKVjACGg3zgo).

## 2. Editar un texto

1. Entra a la colección, por ejemplo **paginas**.
2. Cada texto está dos veces: en español y en inglés. Para ver solo el español, escribe
   `locale = "es"` en la barra de búsqueda y presiona Enter.
3. Haz clic en la fila que quieres cambiar. Se abre un panel a la derecha con sus campos.
4. Cambia el texto en el campo que corresponda (la tabla del punto 3 dice cuál).
5. Presiona **Save changes**, abajo a la derecha.
6. Recarga la página del sitio para ver el cambio.
7. Si corresponde, repite en inglés con `locale = "en"`.

> **Lo más común:** cerrar el panel sin presionar **Save changes**. El cambio se pierde.

> **Si aparece un recuadro rojo al guardar,** falta un campo obligatorio: `title`,
> `translationKey`, `status` o `locale`. Complétalo y guarda de nuevo.

## 3. Dónde está cada texto

### Portada

| En el sitio | Colección | Registro | Campo |
|---|---|---|---|
| Título grande | `paginas` | `home` | `title` |
| Frase en cursiva bajo el título | `paginas` | `home` | `tagline` |
| Párrafo de presentación | `paginas` | `home` | `intro` |
| Video o imagen de fondo | `paginas` | `home` | `heroMedia` |
| Texto «Sobre el proyecto» | `paginas` | `home` | `content` ([español](https://pocketbase-production-6f98.up.railway.app/_/#/collections?collectionId=yj01lbx4dbffq1t&recordId=7fveqdtx1lqfdai), [inglés](https://pocketbase-production-6f98.up.railway.app/_/#/collections?collectionId=yj01lbx4dbffq1t&recordId=e7n3i8qrhun5o74)) |
| Texto del bloque «Territorio de trabajo» | `paginas` | `territorio` | `description` |
| Fotos de «Registro de campo» | `fotos` | una por foto | `foto`, `titulo`, `orden` ([cómo subirlas](#4-subir-fotos)) |

### Resto del sitio

| En el sitio | Colección | Registro | Campo |
|---|---|---|---|
| Territorio: bajada | `paginas` | `territorio` | `tagline` |
| Territorio: introducción | `paginas` | `territorio` | `intro` |
| Territorio: casos secundarios | `paginas` | `territorio` | `content` |
| Cada sitio (Puesco-Lanín, Panqui…) | `sitios` | uno por sitio | `nombre`, `aporte`, `content` |
| El proyecto | `paginas` | `proyecto` | `title`, `description`, `content` |
| Contacto | `paginas` | `contacto` | `content` |
| Archivo (fotos) | `fotos` | una por foto | `foto`, `titulo`, `pie` |
| Entradas del Cuaderno | `cuaderno` | una por entrada | `title`, `description`, `pubDate`, `content`, `imagenes` |
| Perfiles del equipo | `equipo` | uno por persona | `name`, `role`, `affiliation`, `bio`, `foto` |

Los sitios también tienen un campo `coordenadas` («lat, lng»). Por ahora el mapa no lo dibuja:
los puntos vuelven cuando estén verificados.

La lista de **Instituciones** (al pie y en Contacto) no está en el panel: pídele el cambio a Pablo.

### Formato de los campos `content`

| Para escribir | Escribe así |
|---|---|
| *Cursiva* | `*cursiva*` |
| **Negrita** | `**negrita**` |
| Un párrafo nuevo | Deja una línea en blanco |
| Un enlace | `[texto](https://enlace)` |

## 4. Subir fotos

Se arrastran al panel, igual en los tres lugares: JPG, PNG o WebP, hasta 15 MB cada una. Cada foto
se sube una sola vez y aparece en español y en inglés.

### En «Registro de campo» y Archivo

1. Entra al panel y abre [la sección fotos](https://pocketbase-production-6f98.up.railway.app/_/#/collections?collectionId=e2yva5ei7tlcqyy).
2. Presiona **New record**, arriba a la derecha.
3. En `foto`, arrastra la imagen o búscala en tu computador o teléfono.
4. Escribe el `titulo`.
5. Presiona **Create**. La foto ya está en el sitio.

| Campo | Para qué sirve | ¿Obligatorio? |
|---|---|---|
| `foto` | La imagen | Sí |
| `orden` | El lugar de la foto: 1, 2, 3… | No |
| `titulo` | Nombre de la foto | Sí |
| `pie` | Texto que la acompaña | No |
| `autoria` | Quién la tomó | No |
| `fecha` | Cuándo se tomó. Vacía, cuenta el día en que la subiste | No |
| `titulo_en`, `pie_en` | Versión en inglés. Vacíos, se muestra el español | No |
| `oculta` | Márcala para sacar la foto del sitio sin borrarla | No |

**Para elegir el orden,** abre una foto, escribe un número en `orden`, justo debajo de la foto, y guarda. La 1 va primero (y es la
grande de la portada), después la 2, la 3…

- La portada muestra las **5 primeras**. Archivo las muestra todas, en el mismo orden.
- Las fotos sin número van después, de la `fecha` más reciente a la más antigua.
- Ordenar la lista dentro del panel, tocando el título de una columna, no cambia el sitio.

### En una entrada del Cuaderno

1. Abre [el Cuaderno](https://pocketbase-production-6f98.up.railway.app/_/#/collections?collectionId=o368uimfecu3do8) y toca la entrada.
2. Arrastra una o varias fotos a `imagenes`, al final del formulario.
3. Presiona **Save changes**.

La primera foto abre la entrada; las demás van después del texto. Para cambiar el orden, arrástralas
dentro del mismo campo.

### En Equipo

1. Abre [el equipo](https://pocketbase-production-6f98.up.railway.app/_/#/collections?collectionId=hhhu2ae47kf2j7m) y toca a la persona, en cualquiera de los dos idiomas.
2. Arrastra su foto a `foto`, al final del formulario.
3. Presiona **Save changes**.

Se recorta sola en formato retrato. Quien no tiene foto se ve igual que antes.

> **Antes de subir:** el archivo original queda accesible en internet. Si la foto guarda la
> ubicación donde se tomó y es un lugar que no quieres revelar, quítasela antes.

## 5. Qué se ve y qué no

Cada registro tiene un campo **status**:

| status | ¿Se ve en el sitio? |
|---|---|
| `published` | Sí |
| `reviewed` | Sí |
| `placeholder` | Sí |
| `draft` | No. Sirve para dejar algo a medio escribir. |

## 6. Español e inglés

Las dos versiones de un mismo texto comparten el campo **translationKey**. No lo cambies: es lo
que las une y lo que hace funcionar el botón ES/EN.

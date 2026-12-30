/// <reference path="../pb_data/types.d.ts" />
// Pedido de Manuel (30-dic-2026): imágenes en el Cuaderno, fotos en Equipo, orden de las fotos
// y el texto «Sobre el proyecto» a la vista en el panel.
// Mismas definiciones que en scripts/pb-schema.mjs.
migrate(
  (db) => {
    const dao = new Dao(db);
    try {
      ['cuaderno', 'equipo', 'fotos', 'paginas'].forEach((name) => dao.findCollectionByNameOrId(name));
    } catch (_) {
      return; // Panel recién creado: `pnpm pb:schema` ya define estos campos.
    }
    const add = (name, field) => {
      const collection = dao.findCollectionByNameOrId(name);
      if (collection.schema.getFieldByName(field.name)) return;
      collection.schema.addField(new SchemaField(field));
      dao.saveCollection(collection);
    };
    const images = (name, maxSelect, thumb) => ({
      name,
      type: 'file',
      required: false,
      options: {
        maxSelect,
        maxSize: 15 * 1024 * 1024,
        mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
        thumbs: [thumb],
        protected: false,
      },
    });

    add('cuaderno', images('imagenes', 12, '1600x0'));
    add('equipo', images('foto', 1, '480x0'));
    add('fotos', { name: 'orden', type: 'number', required: false, options: { min: 0, max: null, noDecimal: true } });

    // `cover` nunca se mostró en el sitio y se confunde con `imagenes`. Se quita solo si nadie lo usó.
    const cuaderno = dao.findCollectionByNameOrId('cuaderno');
    const cover = cuaderno.schema.getFieldByName('cover');
    if (cover) {
      const used = new DynamicModel({ total: 0 });
      db.newQuery("SELECT COUNT(*) AS total FROM {{cuaderno}} WHERE COALESCE([[cover]], '') != ''").one(used);
      if (used.total === 0) {
        cuaderno.schema.removeField(cover.id);
        dao.saveCollection(cuaderno);
      }
    }

    // El sitio mostraba este texto desde el código mientras el campo estaba vacío: por eso no se
    // encontraba en el panel. Solo se escribe si sigue vacío.
    const about = {
      es: 'Las especies invasoras no son entidades unívocas: son zonas de contacto donde se dan cita —y producen— múltiples conocimientos, relaciones y tensiones. En la Araucanía andina, el jabalí se ha convertido en un problema para las comunidades mapuche que han convivido con el chancho por décadas.',
      en: 'Invasive species are not univocal entities: they are contact zones where multiple knowledges, relations, and tensions gather —and are produced. In the Andean Araucanía, wild boar has become a problem for Mapuche communities that have lived with the chancho for decades.',
    };
    for (const locale of ['es', 'en']) {
      db.newQuery(
        "UPDATE {{paginas}} SET [[content]] = {:text} WHERE [[key]] = 'home' AND [[locale]] = {:locale} AND TRIM(COALESCE([[content]], '')) = ''",
      )
        .bind({ text: about[locale], locale })
        .execute();
    }
  },
  (db) => {
    // Quita los campos nuevos (y las imágenes que tengan). El texto de portada se conserva.
    const dao = new Dao(db);
    for (const [name, field] of [['cuaderno', 'imagenes'], ['equipo', 'foto'], ['fotos', 'orden']]) {
      const collection = dao.findCollectionByNameOrId(name);
      const found = collection.schema.getFieldByName(field);
      if (!found) continue;
      collection.schema.removeField(found.id);
      dao.saveCollection(collection);
    }
  },
);

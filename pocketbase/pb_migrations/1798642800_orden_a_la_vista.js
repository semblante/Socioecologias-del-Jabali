/// <reference path="../pb_data/types.d.ts" />
// 30-dic-2026. `orden` quedaba al final del formulario y Manuel no lo veía: pasa justo debajo de la foto.
// Además, los subtítulos de la página del proyecto en inglés estaban en español.
function moveField(dao, name, after) {
  const collection = dao.findCollectionByNameOrId('fotos');
  const fields = JSON.parse(JSON.stringify(collection.schema));
  const from = fields.findIndex((f) => f.name === name);
  if (from < 0) return;
  const [field] = fields.splice(from, 1);
  fields.splice(fields.findIndex((f) => f.name === after) + 1, 0, field);
  // Mismos identificadores: solo cambia el lugar, los datos quedan igual.
  collection.schema = new Schema(fields);
  dao.saveCollection(collection);
}

migrate(
  (db) => {
    const dao = new Dao(db);
    try {
      ['fotos', 'paginas'].forEach((name) => dao.findCollectionByNameOrId(name));
    } catch (_) {
      return; // Panel recién creado: `pnpm pb:schema` ya define este orden.
    }
    moveField(dao, 'orden', 'foto');

    for (const [es, en] of [['## Objetivos', '## Objectives'], ['## Metodología', '## Methodology']]) {
      db.newQuery(
        "UPDATE {{paginas}} SET [[content]] = REPLACE([[content]], {:es}, {:en}) WHERE [[key]] = 'proyecto' AND [[locale]] = 'en'",
      )
        .bind({ es, en })
        .execute();
    }
  },
  (db) => {
    // El texto corregido se conserva.
    moveField(new Dao(db), 'orden', 'oculta');
  },
);

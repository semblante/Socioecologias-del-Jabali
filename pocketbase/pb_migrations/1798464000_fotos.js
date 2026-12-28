/// <reference path="../pb_data/types.d.ts" />
// Colección `fotos`: subida directa del equipo. Se aplica al arrancar, sin clave de administrador.
// Misma definición que en scripts/pb-schema.mjs.
migrate(
  (db) => {
    const dao = new Dao(db);
    try {
      dao.findCollectionByNameOrId('fotos');
      return;
    } catch (_) {
      // no existe todavía
    }
    const text = (name, required) => ({ name, type: 'text', required: !!required, options: {} });
    const visible = '@request.auth.id != "" || oculta = false';
    const auth = '@request.auth.id != ""';
    return dao.saveCollection(
      new Collection({
        name: 'fotos',
        type: 'base',
        listRule: visible,
        viewRule: visible,
        createRule: auth,
        updateRule: auth,
        deleteRule: auth,
        schema: [
          {
            name: 'foto',
            type: 'file',
            required: true,
            options: {
              maxSelect: 1,
              maxSize: 15 * 1024 * 1024,
              mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
              thumbs: ['1600x0'],
              protected: false,
            },
          },
          text('titulo', true),
          text('pie'),
          text('autoria'),
          { name: 'fecha', type: 'date', options: {} },
          text('titulo_en'),
          text('pie_en'),
          { name: 'oculta', type: 'bool', options: {} },
        ],
      }),
    );
  },
  (db) => {
    const dao = new Dao(db);
    return dao.deleteCollection(dao.findCollectionByNameOrId('fotos'));
  },
);

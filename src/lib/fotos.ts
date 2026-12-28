import type { Locale } from '../config/site';

export type FotoRow = Record<string, unknown> & { id: string };

/** Un registro de `fotos` (subido desde el panel) con la forma de una entrada de galería. */
export function mapFoto(row: FotoRow, locale: Locale, pbUrl: string) {
  const text = (key: string) => String((locale === 'en' && row[`${key}_en`]) || row[key] || '');
  const file = encodeURIComponent(String(row.foto));
  return {
    id: row.id,
    slug: row.id,
    content: '',
    data: {
      titulo: text('titulo'),
      // Miniatura de 1600 px: las fotos de teléfono pesan demasiado para servirlas enteras.
      imagen: `${pbUrl.replace(/\/$/, '')}/api/files/${row.collectionId}/${row.id}/${file}?thumb=1600x0`,
      pie: text('pie') || undefined,
      autoria: row.autoria ? String(row.autoria) : undefined,
      fecha: new Date(String(row.fecha || row.created)),
      sitio: undefined as string | undefined,
      tags: [] as string[],
      locale,
      translationKey: row.id,
      status: 'published',
    },
  };
}

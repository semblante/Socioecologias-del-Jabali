import type { Locale } from '../config/site';

export type FotoRow = Record<string, unknown> & { id: string };

/** Dirección de una imagen subida al panel, en miniatura: los originales pesan demasiado. */
export function fileThumb(row: FotoRow, file: unknown, pbUrl: string, thumb: string) {
  return `${pbUrl.replace(/\/$/, '')}/api/files/${row.collectionId}/${row.id}/${encodeURIComponent(String(file))}?thumb=${thumb}`;
}

/** Imágenes de un campo de archivo. Si este idioma no tiene, usa las de su traducción: se suben una vez. */
export function sharedImages(row: FotoRow, rows: FotoRow[], field: string, pbUrl: string, thumb: string): string[] {
  const files = (r?: FotoRow) => [r?.[field] ?? []].flat().filter(Boolean);
  const source = files(row).length
    ? row
    : rows.find((r) => r.id !== row.id && row.translationKey && r.translationKey === row.translationKey && files(r).length);
  return source ? files(source).map((file) => fileThumb(source, file, pbUrl, thumb)) : [];
}

type Sortable = { data: { orden?: number; fecha?: Date; subida?: string } };

/** Primero las que tienen `orden` (1, 2, 3…); el resto, de la más reciente a la más antigua. */
export function compareFotos(a: Sortable, b: Sortable) {
  const byOrden = (a.data.orden || Infinity) - (b.data.orden || Infinity) || 0;
  const byFecha = (b.data.fecha?.valueOf() ?? 0) - (a.data.fecha?.valueOf() ?? 0);
  // Misma fecha (fotos de un mismo taller): en el orden en que se subieron.
  return byOrden || byFecha || (a.data.subida ?? '').localeCompare(b.data.subida ?? '');
}

/** Un registro de `fotos` (subido desde el panel) con la forma de una entrada de galería. */
export function mapFoto(row: FotoRow, locale: Locale, pbUrl: string) {
  const text = (key: string) => String((locale === 'en' && row[`${key}_en`]) || row[key] || '');
  return {
    id: row.id,
    slug: row.id,
    content: '',
    data: {
      titulo: text('titulo'),
      imagen: fileThumb(row, row.foto, pbUrl, '1600x0'),
      pie: text('pie') || undefined,
      autoria: row.autoria ? String(row.autoria) : undefined,
      fecha: new Date(String(row.fecha || row.created)),
      orden: Number(row.orden) || undefined,
      subida: String(row.created ?? ''),
      sitio: undefined as string | undefined,
      tags: [] as string[],
      locale,
      translationKey: row.id,
      status: 'published',
    },
  };
}

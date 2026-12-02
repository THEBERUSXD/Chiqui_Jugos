export const CATEGORIES = [
  'Jugos y bebidas',
  'Desayunos',
  'Almuerzos',
  'Asados',
  'Comidas rápidas',
  'Otros',
]

export const DEFAULT_PRODUCTS = [
  { id: 1, nombre: 'Jugo natural', categoria: 'Jugos y bebidas', descripcion: 'Descripción del jugo aquí.', precio: null, imagen: null },
  { id: 2, nombre: 'Limonada', categoria: 'Jugos y bebidas', descripcion: 'Descripción de la bebida aquí.', precio: null, imagen: null },
  { id: 3, nombre: 'Desayuno especial', categoria: 'Desayunos', descripcion: 'Descripción del desayuno aquí.', precio: null, imagen: null },
  { id: 4, nombre: 'Desayuno tradicional', categoria: 'Desayunos', descripcion: 'Descripción del plato aquí.', precio: null, imagen: null },
  { id: 5, nombre: 'Almuerzo del día', categoria: 'Almuerzos', descripcion: 'Descripción del almuerzo aquí.', precio: null, imagen: null },
  { id: 6, nombre: 'Plato especial', categoria: 'Almuerzos', descripcion: 'Descripción del plato aquí.', precio: null, imagen: null },
  { id: 7, nombre: 'Parrillada', categoria: 'Asados', descripcion: 'Descripción del asado aquí.', precio: null, imagen: null },
  { id: 8, nombre: 'Carne a la parrilla', categoria: 'Asados', descripcion: 'Descripción del producto aquí.', precio: null, imagen: null },
  { id: 9, nombre: 'Hamburguesa', categoria: 'Comidas rápidas', descripcion: 'Descripción de la hamburguesa aquí.', precio: null, imagen: null },
  { id: 10, nombre: 'Salchipapa', categoria: 'Comidas rápidas', descripcion: 'Descripción de la salchipapa aquí.', precio: null, imagen: null },
  { id: 11, nombre: 'Producto especial', categoria: 'Otros', descripcion: 'Descripción del producto aquí.', precio: null, imagen: null },
]

export function fromDatabaseProduct(row) {
  return {
    id: row.id,
    nombre: row.name,
    categoria: row.category,
    descripcion: row.description ?? '',
    precio: row.price == null ? null : Number(row.price),
    imagen: row.image_url ?? null,
    activo: row.is_active,
  }
}

export function normalizeProductDraft(draft) {
  const name = String(draft.name ?? '').trim()
  const category = String(draft.category ?? '').trim()
  const priceText = String(draft.price ?? '').trim()
  const price = priceText === '' ? null : Number(priceText)

  if (!name) throw new Error('Escribe el nombre del producto.')
  if (!category) throw new Error('Selecciona una categoría.')
  if (price !== null && (!Number.isFinite(price) || price < 0)) {
    throw new Error('El precio debe ser un número igual o mayor que cero.')
  }

  return {
    name,
    category,
    description: String(draft.description ?? '').trim(),
    price,
    image_url: String(draft.image_url ?? '').trim() || null,
    is_active: draft.is_active !== false,
  }
}

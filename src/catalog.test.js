import test from 'node:test'
import assert from 'node:assert/strict'
import { fromDatabaseProduct, normalizeProductDraft } from './catalog.js'

test('normalizes product text and a numeric price for saving', () => {
  assert.deepEqual(
    normalizeProductDraft({
      name: '  Jugo de mango  ',
      category: ' Jugos y bebidas ',
      description: '  Natural  ',
      price: '8500',
      image_url: '',
      is_active: true,
    }),
    {
      name: 'Jugo de mango',
      category: 'Jugos y bebidas',
      description: 'Natural',
      price: 8500,
      image_url: null,
      is_active: true,
    },
  )
})

test('requires a product name', () => {
  assert.throws(
    () => normalizeProductDraft({ name: ' ', category: 'Jugos y bebidas' }),
    /nombre del producto/i,
  )
})

test('requires a product category', () => {
  assert.throws(
    () => normalizeProductDraft({ name: 'Jugo de mango', category: ' ' }),
    /categoría/i,
  )
})

test('rejects negative product prices', () => {
  assert.throws(
    () => normalizeProductDraft({
      name: 'Jugo de mango',
      category: 'Jugos y bebidas',
      price: '-1',
    }),
    /precio/i,
  )
})

test('maps database products to the storefront product shape', () => {
  assert.deepEqual(
    fromDatabaseProduct({
      id: 'product-1',
      name: 'Jugo de mango',
      category: 'Jugos y bebidas',
      description: 'Natural',
      price: '8500.00',
      image_url: '/mango.jpg',
      is_active: true,
    }),
    {
      id: 'product-1',
      nombre: 'Jugo de mango',
      categoria: 'Jugos y bebidas',
      descripcion: 'Natural',
      precio: 8500,
      imagen: '/mango.jpg',
      activo: true,
    },
  )
})

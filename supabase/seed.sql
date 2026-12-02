insert into public.products (name, category, description, price, image_url, sort_order)
values
  ('Jugo natural', 'Jugos y bebidas', 'Descripción del jugo aquí.', null, null, 1),
  ('Limonada', 'Jugos y bebidas', 'Descripción de la bebida aquí.', null, null, 2),
  ('Desayuno especial', 'Desayunos', 'Descripción del desayuno aquí.', null, null, 3),
  ('Desayuno tradicional', 'Desayunos', 'Descripción del plato aquí.', null, null, 4),
  ('Almuerzo del día', 'Almuerzos', 'Descripción del almuerzo aquí.', null, null, 5),
  ('Plato especial', 'Almuerzos', 'Descripción del plato aquí.', null, null, 6),
  ('Parrillada', 'Asados', 'Descripción del asado aquí.', null, null, 7),
  ('Carne a la parrilla', 'Asados', 'Descripción del producto aquí.', null, null, 8),
  ('Hamburguesa', 'Comidas rápidas', 'Descripción de la hamburguesa aquí.', null, null, 9),
  ('Salchipapa', 'Comidas rápidas', 'Descripción de la salchipapa aquí.', null, null, 10),
  ('Producto especial', 'Otros', 'Descripción del producto aquí.', null, null, 11)
on conflict (name, category) do nothing;

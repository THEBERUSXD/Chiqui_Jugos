# Chiqui Jugos

Sitio de catálogo y pedidos para Chiqui Jugos, creado con React y Vite. El panel privado permite administrar nombres, categorías, descripciones, precios, fotos y visibilidad de productos.

## Primer inicio

```bash
npm install
npm run dev
```

Abre `/admin` para acceder al panel. Para que el catálogo se guarde y se actualice en la web pública, configura Supabase siguiendo [`SUPABASE_SETUP.md`](./SUPABASE_SETUP.md). Sin esa conexión, el sitio conserva los productos de demostración y el panel muestra las instrucciones de configuración.

## Comandos

- `npm run dev`: iniciar el servidor local.
- `npm test`: ejecutar las pruebas.
- `npm run lint`: revisar el código.
- `npm run build`: compilar para producción.

## Seguridad del panel

El panel usa Supabase Auth. Las políticas RLS limitan los cambios a usuarios incluidos en `public.admin_users`; la clave `service_role` nunca debe ir en el navegador. El SQL de tablas, permisos e imágenes está en `supabase/schema.sql` y los productos de ejemplo en `supabase/seed.sql`.

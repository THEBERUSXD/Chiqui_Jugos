# Configurar el panel de productos

El panel del catálogo vive en `/admin`. Los datos se guardan en Supabase; al cambiar un producto, el sitio público lo lee inmediatamente, sin reconstruir ni volver a publicar Vercel.

## 1. Crear y preparar Supabase

1. Crea un proyecto en [supabase.com](https://supabase.com/).
2. En el proyecto, abre **SQL Editor** y ejecuta primero `supabase/schema.sql` y luego `supabase/seed.sql`. Esto crea el catálogo, las reglas de acceso y el espacio público para las imágenes.
3. En **Authentication → Users**, crea tu usuario administrador. En la configuración de Authentication, desactiva el registro público si no lo necesitas; no hace falta añadir una pantalla de registro al sitio.
4. Copia el UUID de ese usuario y ejecútalo en SQL Editor:

   ```sql
   insert into public.admin_users (user_id)
   values ('PEGA_AQUI_EL_UUID_DEL_USUARIO')
   on conflict (user_id) do nothing;
   ```

5. En la configuración de API del proyecto, copia la **Project URL** y la clave pública **anon/publishable**. No uses la `service_role` key en la web.

## 2. Conectar el proyecto

Para desarrollo local, crea `.env.local` en la raíz del proyecto con:

```env
VITE_SUPABASE_URL=https://TU_PROYECTO.supabase.co
VITE_SUPABASE_ANON_KEY=TU_CLAVE_PUBLICA_ANON_O_PUBLISHABLE
```

En Vercel, añade esas mismas variables en **Project Settings → Environment Variables** para Production y los otros entornos que uses. Después vuelve a desplegar el proyecto.

La clave anon/publishable se entrega al navegador; la seguridad depende de las políticas RLS incluidas en `supabase/schema.sql`. Nunca pongas la `service_role` key en variables `VITE_` ni en código del navegador.

## 3. Usar el panel

Abre `https://TU-SITIO.vercel.app/admin` e inicia sesión con el usuario creado en Supabase. Desde allí puedes agregar, editar, ocultar o eliminar productos, cambiar precio y subir una foto JPG, PNG o WebP de hasta 5 MB. El catálogo público muestra solo los productos activos.

Para probar localmente, ejecuta `npm install` y `npm run dev`, y abre `http://localhost:5173/admin`.

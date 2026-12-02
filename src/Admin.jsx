import { useEffect, useState } from 'react'
import { CATEGORIES, fromDatabaseProduct, normalizeProductDraft } from './catalog.js'
import { isSupabaseConfigured, supabase } from './supabase.js'
import './Admin.css'

const emptyDraft = () => ({
  name: '',
  category: CATEGORIES[0],
  description: '',
  price: '',
  image_url: '',
  is_active: true,
})

function validateImage(file) {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
  if (!allowedTypes.includes(file.type)) {
    throw new Error('La imagen debe ser JPG, PNG o WebP.')
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('La imagen no puede pesar más de 5 MB.')
  }
}

function AdminPage() {
  const [session, setSession] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [authorized, setAuthorized] = useState(false)
  const [authorizedUserId, setAuthorizedUserId] = useState(null)
  const [checkedUserId, setCheckedUserId] = useState(null)
  const [products, setProducts] = useState([])
  const [draft, setDraft] = useState(emptyDraft)
  const [editingId, setEditingId] = useState(null)
  const [imageFile, setImageFile] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!supabase) return undefined

    let mounted = true
    supabase.auth.getSession().then(({ data }) => {
      if (mounted) {
        setSession(data.session)
        setAuthLoading(false)
      }
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (mounted) setSession(nextSession)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!session || !supabase) return undefined

    let cancelled = false
    async function loadAdminCatalog() {
      setError('')
      const { data: adminRecord, error: adminError } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', session.user.id)
        .maybeSingle()

      if (adminError) throw adminError
      if (!adminRecord) {
        setAuthorized(false)
        setAuthorizedUserId(null)
        setCheckedUserId(session.user.id)
        return
      }

      const { data, error: productsError } = await supabase
        .from('products')
        .select('id, name, category, description, price, image_url, is_active')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true })

      if (productsError) throw productsError
      if (!cancelled) {
        setAuthorized(true)
        setAuthorizedUserId(session.user.id)
        setCheckedUserId(session.user.id)
        setProducts(data.map(fromDatabaseProduct))
      }
    }

    loadAdminCatalog().catch((loadError) => {
      if (!cancelled) {
        setAuthorized(false)
        setAuthorizedUserId(null)
        setCheckedUserId(session.user.id)
        setError(`No se pudo cargar el catálogo: ${loadError.message}`)
      }
    })

    return () => {
      cancelled = true
    }
  }, [session])

  const canManage = Boolean(session && authorized && authorizedUserId === session.user.id)
  const accessChecking = Boolean(session && checkedUserId !== session.user.id && !error)

  async function handleLogin(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    setMessage('')
    const { error: loginError } = await supabase.auth.signInWithPassword({ email, password })
    if (loginError) setError('No se pudo iniciar sesión. Revisa el correo y la contraseña.')
    setBusy(false)
  }

  async function handleLogout() {
    setBusy(true)
    const { error: logoutError } = await supabase.auth.signOut()
    if (logoutError) setError(logoutError.message)
    setBusy(false)
  }

  function editProduct(product) {
    setDraft({
      name: product.nombre,
      category: product.categoria,
      description: product.descripcion,
      price: product.precio == null ? '' : String(product.precio),
      image_url: product.imagen ?? '',
      is_active: product.activo !== false,
    })
    setEditingId(product.id)
    setImageFile(null)
    setMessage('')
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function resetForm() {
    setDraft(emptyDraft())
    setEditingId(null)
    setImageFile(null)
  }

  async function handleSave(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    setMessage('')

    try {
      let imageUrl = draft.image_url
      if (imageFile) {
        validateImage(imageFile)
        const safeName = imageFile.name.toLowerCase().replace(/[^a-z0-9._-]+/g, '-')
        const imagePath = `${crypto.randomUUID()}-${safeName}`
        const { error: uploadError } = await supabase.storage
          .from('product-images')
          .upload(imagePath, imageFile, { contentType: imageFile.type, cacheControl: '3600' })
        if (uploadError) throw uploadError
        imageUrl = supabase.storage.from('product-images').getPublicUrl(imagePath).data.publicUrl
      }

      const productData = normalizeProductDraft({ ...draft, image_url: imageUrl })
      const result = editingId
        ? await supabase.from('products').update(productData).eq('id', editingId)
        : await supabase.from('products').insert(productData)
      if (result.error) throw result.error

      const { data, error: loadError } = await supabase
        .from('products')
        .select('id, name, category, description, price, image_url, is_active')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true })
      if (loadError) throw loadError
      setProducts(data.map(fromDatabaseProduct))
      setMessage(editingId ? 'Producto actualizado.' : 'Producto agregado.')
      resetForm()
    } catch (saveError) {
      setError(saveError.message || 'No se pudo guardar el producto.')
    } finally {
      setBusy(false)
    }
  }

  async function deleteProduct(product) {
    if (!window.confirm(`¿Eliminar “${product.nombre}” del menú?`)) return
    setBusy(true)
    setError('')
    setMessage('')
    const { error: deleteError } = await supabase.from('products').delete().eq('id', product.id)
    if (deleteError) {
      setError(`No se pudo eliminar: ${deleteError.message}`)
    } else {
      setProducts((current) => current.filter((item) => item.id !== product.id))
      if (editingId === product.id) resetForm()
      setMessage('Producto eliminado.')
    }
    setBusy(false)
  }

  if (!isSupabaseConfigured) {
    return (
      <main className="admin-page">
        <section className="admin-setup-card">
          <a className="admin-back-link" href="/">← Volver a Chiqui Jugos</a>
          <span className="admin-kicker">Panel de productos</span>
          <h1>Falta conectar Supabase</h1>
          <p>Configura las variables de Supabase y la base de datos siguiendo <code>SUPABASE_SETUP.md</code>. Después podrás entrar aquí para administrar el menú.</p>
        </section>
      </main>
    )
  }

  if (authLoading) {
    return <main className="admin-page"><p className="admin-status">Cargando panel…</p></main>
  }

  if (!session) {
    return (
      <main className="admin-page">
        <section className="admin-login-card">
          <a className="admin-back-link" href="/">← Volver a Chiqui Jugos</a>
          <span className="admin-kicker">Administración</span>
          <h1>Inicia sesión</h1>
          <p>Accede con la cuenta administradora del catálogo.</p>
          <form onSubmit={handleLogin} className="admin-form">
            <label>Correo electrónico
              <input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </label>
            <label>Contraseña
              <input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
            </label>
            {error && <p className="admin-error" role="alert">{error}</p>}
            <button className="admin-primary-button" disabled={busy}>{busy ? 'Entrando…' : 'Entrar'}</button>
          </form>
        </section>
      </main>
    )
  }

  return (
    <main className="admin-page">
      <div className="admin-shell">
        <header className="admin-header">
          <div>
            <a className="admin-back-link" href="/">← Ver sitio</a>
            <span className="admin-kicker">Chiqui Jugos</span>
            <h1>Administrar menú</h1>
            <p>Cambia precios, nombres, descripciones e imágenes. Los cambios se reflejan en el sitio.</p>
          </div>
          <button className="admin-secondary-button" onClick={handleLogout} disabled={busy}>Cerrar sesión</button>
        </header>

        {error && <p className="admin-error admin-banner" role="alert">{error}</p>}
        {message && <p className="admin-success admin-banner" role="status">{message}</p>}

        {accessChecking ? (
          <section className="admin-setup-card"><p>Verificando permisos…</p></section>
        ) : !canManage && !error ? (
          <section className="admin-setup-card">
            <h2>Tu cuenta aún no tiene permisos</h2>
            <p>Agrega el UUID de esta cuenta a <code>public.admin_users</code> desde el SQL Editor de Supabase. Los pasos están en <code>SUPABASE_SETUP.md</code>.</p>
          </section>
        ) : canManage && (
          <div className="admin-layout">
            <section className="admin-panel">
              <h2>{editingId ? 'Editar producto' : 'Agregar producto'}</h2>
              <form className="admin-form" onSubmit={handleSave}>
                <label>Nombre
                  <input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} required maxLength={100} />
                </label>
                <label>Categoría
                  <select value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })}>
                    {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
                  </select>
                </label>
                <label>Descripción
                  <textarea value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} rows={3} maxLength={500} />
                </label>
                <label>Precio en pesos colombianos
                  <input type="number" min="0" step="1" inputMode="numeric" value={draft.price} onChange={(event) => setDraft({ ...draft, price: event.target.value })} placeholder="Ej. 12000" />
                </label>
                <label>Foto del producto (JPG, PNG o WebP; máximo 5 MB)
                  <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => setImageFile(event.target.files?.[0] ?? null)} />
                </label>
                {draft.image_url && !imageFile && <img className="admin-current-image" src={draft.image_url} alt={`Imagen actual de ${draft.name}`} />}
                {imageFile && <p className="admin-file-name">Foto seleccionada: {imageFile.name}</p>}
                <label className="admin-checkbox">
                  <input type="checkbox" checked={draft.is_active} onChange={(event) => setDraft({ ...draft, is_active: event.target.checked })} />
                  Mostrar en el menú
                </label>
                <div className="admin-form-actions">
                  <button className="admin-primary-button" disabled={busy}>{busy ? 'Guardando…' : editingId ? 'Guardar cambios' : 'Agregar producto'}</button>
                  {editingId && <button type="button" className="admin-secondary-button" onClick={resetForm} disabled={busy}>Cancelar</button>}
                </div>
              </form>
            </section>

            <section className="admin-panel admin-products-panel">
              <h2>Productos ({products.length})</h2>
              {products.length === 0 ? <p>Aún no hay productos. Agrega el primero con el formulario.</p> : (
                <div className="admin-product-list">
                  {products.map((product) => (
                    <article className="admin-product-row" key={product.id}>
                      {product.imagen ? <img src={product.imagen} alt="" /> : <div className="admin-product-placeholder">🍊</div>}
                      <div className="admin-product-copy">
                        <strong>{product.nombre}</strong>
                        <span>{product.categoria} · {product.precio == null ? 'Precio por definir' : `$${product.precio.toLocaleString('es-CO')}`}</span>
                        {product.activo === false && <small>Oculto en el menú</small>}
                      </div>
                      <div className="admin-product-actions">
                        <button className="admin-secondary-button" onClick={() => editProduct(product)} disabled={busy}>Editar</button>
                        <button className="admin-delete-button" onClick={() => deleteProduct(product)} disabled={busy}>Eliminar</button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </main>
  )
}

export default AdminPage

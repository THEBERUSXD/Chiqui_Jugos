import { useState } from 'react'
import './App.css'

// Número de WhatsApp del restaurante.
// Reemplaza este valor por el número real, con código de país.
const WHATSAPP = '573023410218'

const productos = [
  { id: 1, nombre: 'Jugo natural', categoria: 'Jugos y bebidas', descripcion: 'Descripción del jugo aquí.', precio: null, imagen: 'Agregar imagen del jugo' },
  { id: 2, nombre: 'Limonada', categoria: 'Jugos y bebidas', descripcion: 'Descripción de la bebida aquí.', precio: null, imagen: 'Agregar imagen de limonada' },
  { id: 3, nombre: 'Desayuno especial', categoria: 'Desayunos', descripcion: 'Descripción del desayuno aquí.', precio: null, imagen: 'Agregar imagen del desayuno' },
  { id: 4, nombre: 'Desayuno tradicional', categoria: 'Desayunos', descripcion: 'Descripción del plato aquí.', precio: null, imagen: 'Agregar imagen del plato' },
  { id: 5, nombre: 'Almuerzo del día', categoria: 'Almuerzos', descripcion: 'Descripción del almuerzo aquí.', precio: null, imagen: 'Agregar imagen del almuerzo' },
  { id: 6, nombre: 'Plato especial', categoria: 'Almuerzos', descripcion: 'Descripción del plato aquí.', precio: null, imagen: 'Agregar imagen del plato' },
  { id: 7, nombre: 'Parrillada', categoria: 'Asados', descripcion: 'Descripción del asado aquí.', precio: null, imagen: 'Agregar imagen del asado' },
  { id: 8, nombre: 'Carne a la parrilla', categoria: 'Asados', descripcion: 'Descripción del producto aquí.', precio: null, imagen: 'Agregar imagen de la carne' },
  { id: 9, nombre: 'Hamburguesa', categoria: 'Comidas rápidas', descripcion: 'Descripción de la hamburguesa aquí.', precio: null, imagen: 'Agregar imagen de hamburguesa' },
  { id: 10, nombre: 'Salchipapa', categoria: 'Comidas rápidas', descripcion: 'Descripción de la salchipapa aquí.', precio: null, imagen: 'Agregar imagen de salchipapa' },
  { id: 11, nombre: 'Producto especial', categoria: 'Otros', descripcion: 'Descripción del producto aquí.', precio: null, imagen: 'Agregar imagen del producto' },
]

const categorias = [
  'Todos',
  'Jugos y bebidas',
  'Desayunos',
  'Almuerzos',
  'Asados',
  'Comidas rápidas',
  'Otros',
]

function App() {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos')
  const [carrito, setCarrito] = useState([])

  const productosFiltrados =
    categoriaActiva === 'Todos'
      ? productos
      : productos.filter(
          (producto) => producto.categoria === categoriaActiva
        )

  function agregarAlCarrito(producto) {
    setCarrito((carritoActual) => {
      const existe = carritoActual.find(
        (item) => item.id === producto.id
      )

      if (existe) {
        return carritoActual.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      }

      return [...carritoActual, { ...producto, cantidad: 1 }]
    })
  }

  function cambiarCantidad(id, cambio) {
    setCarrito((carritoActual) =>
      carritoActual
        .map((item) =>
          item.id === id
            ? { ...item, cantidad: item.cantidad + cambio }
            : item
        )
        .filter((item) => item.cantidad > 0)
    )
  }

  function eliminarDelCarrito(id) {
    setCarrito((carritoActual) =>
      carritoActual.filter((item) => item.id !== id)
    )
  }

  const cantidadTotal = carrito.reduce(
    (total, item) => total + item.cantidad,
    0
  )

  const hayPreciosPendientes = carrito.some(
    (item) => item.precio == null
  )

  const total = carrito.reduce(
    (suma, item) => suma + (item.precio ?? 0) * item.cantidad,
    0
  )

  function pedirPorWhatsApp() {
    if (carrito.length === 0) return

    const detalle = carrito.map((item) => {
      const precio = item.precio == null
        ? 'Por definir'
        : `$${item.precio.toLocaleString('es-CO')}`

      const subtotal = item.precio == null
        ? 'Por definir'
        : `$${(item.precio * item.cantidad).toLocaleString('es-CO')}`

      return [
        `• ${item.nombre}`,
        `  Descripción: ${item.descripcion}`,
        `  Cantidad: ${item.cantidad}`,
        `  Precio unitario: ${precio}`,
        `  Subtotal: ${subtotal}`,
      ].join('\n')
    }).join('\n\n')

    const totalTexto = hayPreciosPendientes
      ? 'Pendiente de confirmar'
      : `$${total.toLocaleString('es-CO')}`

    const mensaje =
      `¡Hola! Quiero realizar el siguiente pedido en Chiqui Jugos:\n\n` +
      `${detalle}\n\n` +
      `Total: ${totalTexto}\n\n` +
      `Quedo atento/a a la confirmación del pedido.`

    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`

    window.open(url, '_blank')
  }

  return (
    <>
      <header className="encabezado">
        <div className="contenedor navegacion">
          <a href="#inicio" className="logo">🍊 Chiqui Jugos</a>

          <nav>
            <a href="#inicio">Inicio</a>
            <a href="#menu">Menú</a>
            <a href="#carrito">Mi carrito ({cantidadTotal})</a>
            <a href="#contacto">Contacto</a>
          </nav>

          <a href="#menu" className="boton boton-nav">
            Ver menú
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="contenedor hero-contenido">
            <div className="hero-texto">
              <span className="etiqueta">🍍 Sabor que refresca</span>
              <h1>
                ¡Disfruta el sabor
                <span> de lo natural!</span>
              </h1>
              <p>
                Comida deliciosa, bebidas refrescantes
                y mucho sabor en cada pedido.
              </p>
              <a href="#menu" className="boton">
                Explorar menú →
              </a>
            </div>

            <div className="hero-imagen">
              <span>🥭</span>
              <span>🍊</span>
              <span>🍍</span>
              <div className="hero-mensaje">
                Frescura en cada momento
              </div>
            </div>
          </div>
        </section>

        <section className="menu-seccion" id="menu">
          <div className="contenedor">
            <span className="etiqueta">Nuestro menú</span>
            <h2>¿Qué se te antoja hoy?</h2>
            <p className="subtitulo">
              Explora nuestras diferentes categorías.
            </p>

            <div className="categorias">
              {categorias.map((categoria) => (
                <button
                  key={categoria}
                  className={
                    categoriaActiva === categoria
                      ? 'categoria activa'
                      : 'categoria'
                  }
                  onClick={() => setCategoriaActiva(categoria)}
                >
                  {categoria}
                </button>
              ))}
            </div>

            <div className="productos-grid">
              {productosFiltrados.map((producto) => (
                <article className="producto-card" key={producto.id}>
                  <div className="producto-imagen">
                    <span>📷</span>
                    <p>{producto.imagen}</p>
                  </div>

                  <div className="producto-info">
                    <span className="producto-categoria">
                      {producto.categoria}
                    </span>
                    <h3>{producto.nombre}</h3>
                    <p>{producto.descripcion}</p>

                    <div className="producto-pie">
                      <strong>
                        {producto.precio == null
                          ? 'Precio por definir'
                          : `$${producto.precio.toLocaleString('es-CO')}`}
                      </strong>
                      <button
                        className="agregar-boton"
                        onClick={() => agregarAlCarrito(producto)}
                      >
                        + Agregar
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="carrito-seccion" id="carrito">
          <div className="contenedor">
            <span className="etiqueta">Tu pedido</span>
            <h2>Mi carrito 🛒</h2>

            {carrito.length === 0 ? (
              <div className="carrito-vacio">
                <span>🛍️</span>
                <h3>Tu carrito está vacío</h3>
                <p>Agrega algunos productos del menú para comenzar.</p>
                <a href="#menu" className="boton">
                  Explorar menú
                </a>
              </div>
            ) : (
              <div className="carrito-contenido">
                {carrito.map((item) => (
                  <article className="carrito-item" key={item.id}>
                    <div className="carrito-producto">
                      <h3>{item.nombre}</h3>
                      <p>{item.descripcion}</p>
                      <strong>
                        {item.precio == null
                          ? 'Precio por definir'
                          : `$${item.precio.toLocaleString('es-CO')} c/u`}
                      </strong>
                    </div>

                    <div className="carrito-controles">
                      <button onClick={() => cambiarCantidad(item.id, -1)}>
                        −
                      </button>
                      <strong>{item.cantidad}</strong>
                      <button onClick={() => cambiarCantidad(item.id, 1)}>
                        +
                      </button>
                    </div>

                    <button
                      className="eliminar-boton"
                      onClick={() => eliminarDelCarrito(item.id)}
                    >
                      Quitar
                    </button>
                  </article>
                ))}

                <div className="carrito-total">
                  <span>Total del pedido</span>
                  <strong>
                    {hayPreciosPendientes
                      ? 'Pendiente de confirmar'
                      : `$${total.toLocaleString('es-CO')}`}
                  </strong>
                </div>

                <p className="aviso-precios">
                  Los precios pendientes se confirmarán por WhatsApp.
                </p>

                <button
                  className="whatsapp-boton"
                  onClick={pedirPorWhatsApp}
                >
                  <span>💬</span> Pedir por WhatsApp
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer id="contacto">
        <div className="contenedor">
          <h3>🍊 Chiqui Jugos</h3>
          <p>¡Sabor y frescura en cada momento!</p>
        </div>
      </footer>
    </>
  )
}

export default App
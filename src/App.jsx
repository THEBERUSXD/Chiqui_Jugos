import './App.css'

function App() {
  return (
    <>
      <header className="encabezado">
        <div className="contenedor navegacion">
          <a href="#" className="logo">🍊 Chiqui Jugos</a>

          <nav>
            <a href="#inicio">Inicio</a>
            <a href="#menu">Menú</a>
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
              Descubre todo lo que tenemos para ti.
            </p>

            <div className="menu-vacio">
              <span>🍹</span>
              <h3>Próximamente nuestro menú</h3>
              <p>
                Estamos preparando algo delicioso.
              </p>
            </div>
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
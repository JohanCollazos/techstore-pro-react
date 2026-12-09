import { useState } from 'react'
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import ProductCard from './ProductCard.jsx';
import Contador from './Contador.jsx'

const productos = [
  {
    nombre: "Mouse Inalambrico",
    descripcion: "Mouse ergonómico, conexion Bluetooth",
    precio: "$89.900",
    imagen: "https://images.unsplash.com/photo-1707592691247-5c3a1c7ba0e3?w=400&h=300&fit=crop"
  },
  {
    nombre: "Teclado Mecanico",
    descripcion: "Mouse Switches azules, retroiluminado RGB",
    precio: "$149.900",
    imagen: "https://images.unsplash.com/photo-1688966861542-600082fc6172?w=400&h=300&fit=crop"
  },
  {
    nombre: "Monitor 24 Pulgadas",
    descripcion: "Full HD, 75Hz, panel IPS",
    precio: "$899.900",
    imagen: "https://images.unsplash.com/photo-1551645120-d70bfe84c826?w=400&h=300&fit=crop"
  },
  {
    nombre: "Audifonos Bluetooth",
    descripcion: "Cancelación de ruido, 20h de batería",
    precio: "$199.900",
    imagen: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop"
  }
];

function App() {

  const [busqueda, setBusqueda] = useState("")


  return (
    <main className="max-w-6xL mx-auto px-6 py-10 flex flex-col gap-10">

      <Navbar />
      <Contador />

      <input
        type="text"
        placeholder="Buscar producto..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        className="w-full max-w-md px-4 py-2 border-2 border-slate-200 rounded-lg"
      />

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {productos
          .filter((p) => p.nombre.toLowerCase().includes(busqueda.toLowerCase()))
          .map((p) => (
            <ProductCard
              key={p.nombre}
              nombre={p.nombre}
              descripeion={p.descripcion}
              precio={p.precio}
              imagen={p.imagen}
            />
          ))}

      </section>


      <Footer />
    </main>
  )
}

export default App



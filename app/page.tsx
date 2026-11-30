import ProductCard from "./ProductCard";

// 🧪 Datos de prueba directos, sin getProducts()
const productosPrueba = [
  {
    id: 1,
    nombre: 'Audífonos XYZ',
    descripcion: 'Cancelación de ruido activa',
    brand: 'TechSound',
    coverImg: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj0rLWZxHfXMAseyStnxO8kdc8iUUaXTx41zpPJHPubA&s=1',
    price: 600,
    stock: 15,
    rating: 4.8,
  },
  {
    id: 2,
    nombre: 'Bocina Portátil Pro',
    descripcion: 'Bluetooth 5.3 resistente al agua',
    brand: 'JBL',
    coverImg: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3jGskZ85HVQacvlUlg4Zt_LEt--ZF56STer3rTwowrA&s=1',
    price: 899,
    stock: 8,
    rating: 4.5,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Tienda de Tecnología</h1>
        <p className="text-gray-500">Los mejores productos para ti</p>
      </div>

      <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
        {productosPrueba.map((producto) => (
          <ProductCard 
            key={producto.id} 
            product={producto}
          />
        ))}
      </div>
    </div>
  );
}
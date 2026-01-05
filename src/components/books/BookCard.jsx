import { StarIcon } from '../common/Icons';
import { useCart } from '../../context/CartContext';

export default function BookCard({ book }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(book);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Imagen del libro */}
      <div className="relative h-72 bg-gray-200">
        {book.coverUrl ? (
          <img
            src={book.coverUrl}
            alt={book.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x400?text=Sin+Imagen';
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <span className="text-6xl">📕</span>
          </div>
        )}
        
        {/* Badge de rating */}
        {book.rating && (
          <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 flex items-center space-x-1 shadow-md">
            <StarIcon className="w-4 h-4 text-yellow-400" filled />
            <span className="text-sm font-semibold">{book.rating}</span>
          </div>
        )}
      </div>

      {/* Información del libro */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 mb-2 min-h-[3.5rem]">
          {book.title}
        </h3>
        
        <p className="text-sm text-gray-600 mb-2">
          {book.author}
        </p>
        
        {book.publishYear && (
          <p className="text-xs text-gray-500 mb-3">
            Publicado: {book.publishYear}
          </p>
        )}

        {/* Precio y botón */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold text-primary-600">
            ${book.price}
          </span>
          
          <button
            onClick={handleAddToCart}
            className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 font-medium text-sm"
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
}

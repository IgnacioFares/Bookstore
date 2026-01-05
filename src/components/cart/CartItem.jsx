import { useCart } from '../../context/CartContext';
import { TrashIcon, PlusIcon, MinusIcon } from '../common/Icons';

export default function CartItem({ item }) {
  const { removeFromCart, updateQuantity } = useCart();

  const incrementQuantity = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const decrementQuantity = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  const itemTotal = (parseFloat(item.price) * item.quantity).toFixed(2);

  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Imagen */}
      <div className="flex-shrink-0 w-20 h-28 bg-gray-200 rounded overflow-hidden">
        {item.coverUrl ? (
          <img
            src={item.coverUrl}
            alt={item.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/80x112?text=📕';
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <span className="text-3xl">📕</span>
          </div>
        )}
      </div>

      {/* Información */}
      <div className="flex-grow">
        <h3 className="font-semibold text-gray-900 line-clamp-2">{item.title}</h3>
        <p className="text-sm text-gray-600">{item.author}</p>
        <p className="text-primary-600 font-bold mt-1">${item.price}</p>
      </div>

      {/* Controles de cantidad */}
      <div className="flex items-center gap-2">
        <button
          onClick={decrementQuantity}
          className="p-1 rounded bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          <MinusIcon className="w-4 h-4 text-gray-600" />
        </button>
        
        <span className="w-8 text-center font-semibold">{item.quantity}</span>
        
        <button
          onClick={incrementQuantity}
          className="p-1 rounded bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          <PlusIcon className="w-4 h-4 text-gray-600" />
        </button>
      </div>

      {/* Total y eliminar */}
      <div className="flex flex-col items-end gap-2">
        <p className="font-bold text-lg text-gray-900">${itemTotal}</p>
        <button
          onClick={handleRemove}
          className="text-red-600 hover:text-red-700 transition-colors"
          title="Eliminar"
        >
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

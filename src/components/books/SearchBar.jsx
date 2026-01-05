import { useState } from 'react';
import { MagnifyingGlassIcon } from '../common/Icons';

export default function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm);
    }
  };

  const handleCategoryClick = (category) => {
    setSearchTerm(category);
    onSearch(category);
  };

  const popularCategories = [
    'Fiction',
    'Science Fiction',
    'Fantasy',
    'Mystery',
    'Romance',
    'Thriller',
    'History',
    'Biography'
  ];

  return (
    <div className="w-full">
      {/* Barra de búsqueda */}
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="relative max-w-2xl mx-auto">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar libros por título, autor o género..."
            className="w-full px-4 py-3 pl-12 pr-4 text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          <button
            type="submit"
            className="absolute left-3 top-1/2 transform -translate-y-1/2"
          >
            <MagnifyingGlassIcon className="w-6 h-6 text-gray-400" />
          </button>
        </div>
      </form>

      {/* Categorías populares */}
      <div className="flex flex-wrap gap-2 justify-center">
        {popularCategories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryClick(category)}
            className="px-4 py-2 bg-white border border-gray-300 rounded-full text-sm text-gray-700 hover:bg-primary-50 hover:border-primary-500 hover:text-primary-700 transition-colors duration-200"
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}

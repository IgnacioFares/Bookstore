import { useState, useEffect } from 'react';
import SearchBar from '../components/books/SearchBar';
import BookGrid from '../components/books/BookGrid';
import { searchBooks, getBooksBySubject } from '../services/booksApi';

export default function HomePage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cargar libros populares al inicio
  useEffect(() => {
    loadInitialBooks();
  }, []);

  const loadInitialBooks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getBooksBySubject('bestsellers', 24);
      setBooks(data);
    } catch (err) {
      setError('Error al cargar los libros. Por favor, intenta de nuevo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    setLoading(true);
    setError(null);
    try {
      const data = await searchBooks(query, 24);
      setBooks(data);
    } catch (err) {
      setError('Error al buscar libros. Por favor, intenta de nuevo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Descubre tu próxima aventura
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Miles de libros esperando por ti
            </p>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="bg-white py-8 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SearchBar onSearch={handleSearch} />
        </div>
      </section>

      {/* Books Section */}
      <section id="books" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Libros Destacados
          </h2>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          <BookGrid books={books} loading={loading} />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Acerca de BookStore
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              Somos una tienda en línea dedicada a ofrecer la mejor selección de libros 
              para todos los gustos. Desde bestsellers hasta joyas ocultas, encontrarás 
              tu próxima lectura favorita aquí.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <span className="text-4xl mb-4 block">📚</span>
                <h3 className="font-semibold text-lg mb-2">Amplio Catálogo</h3>
                <p className="text-gray-600">Miles de títulos disponibles</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <span className="text-4xl mb-4 block">🚚</span>
                <h3 className="font-semibold text-lg mb-2">Envío Rápido</h3>
                <p className="text-gray-600">Recibe tus libros en tiempo récord</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <span className="text-4xl mb-4 block">💰</span>
                <h3 className="font-semibold text-lg mb-2">Mejores Precios</h3>
                <p className="text-gray-600">Ofertas y descuentos especiales</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Contacto
            </h2>
            <p className="text-lg text-gray-700">
              ¿Tienes alguna pregunta? Estamos aquí para ayudarte
            </p>
          </div>

          <form className="bg-white shadow-md rounded-lg p-8">
            <div className="mb-6">
              <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
                Nombre
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Tu nombre"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="tu@email.com"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">
                Mensaje
              </label>
              <textarea
                id="message"
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Tu mensaje..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
              onClick={(e) => {
                e.preventDefault();
                alert('¡Mensaje enviado! (Demo)');
              }}
            >
              Enviar Mensaje
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

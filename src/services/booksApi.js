const BASE_URL = 'https://openlibrary.org';

/**
 * Buscar libros por query
 * @param {string} query - Término de búsqueda
 * @param {number} limit - Número de resultados
 * @returns {Promise} - Promise con los resultados
 */
export const searchBooks = async (query, limit = 20) => {
  try {
    const response = await fetch(
      `${BASE_URL}/search.json?q=${encodeURIComponent(query)}&limit=${limit}`
    );
    
    if (!response.ok) {
      throw new Error('Error al buscar libros');
    }
    
    const data = await response.json();
    
    return data.docs.map(book => ({
      id: book.key,
      title: book.title,
      author: book.author_name?.[0] || 'Autor desconocido',
      authors: book.author_name || ['Autor desconocido'],
      publishYear: book.first_publish_year,
      isbn: book.isbn?.[0],
      coverUrl: book.cover_i 
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
        : null,
      pages: book.number_of_pages_median,
      price: generateRandomPrice(),
      rating: generateRandomRating(),
    }));
  } catch (error) {
    console.error('Error fetching books:', error);
    throw error;
  }
};

/**
 * Obtener libros populares por tema
 * @param {string} subject - Tema/categoría
 * @param {number} limit - Número de resultados
 */
export const getBooksBySubject = async (subject, limit = 20) => {
  try {
    const response = await fetch(
      `${BASE_URL}/subjects/${subject}.json?limit=${limit}`
    );
    
    if (!response.ok) {
      throw new Error('Error al obtener libros');
    }
    
    const data = await response.json();
    
    return data.works.map(book => ({
      id: book.key,
      title: book.title,
      author: book.authors?.[0]?.name || 'Autor desconocido',
      authors: book.authors?.map(a => a.name) || ['Autor desconocido'],
      coverUrl: book.cover_id 
        ? `https://covers.openlibrary.org/b/id/${book.cover_id}-L.jpg`
        : null,
      price: generateRandomPrice(),
      rating: generateRandomRating(),
    }));
  } catch (error) {
    console.error('Error fetching books by subject:', error);
    throw error;
  }
};

/**
 * Obtener detalles de un libro específico
 * @param {string} bookId - ID del libro (formato: /works/OL123W)
 */
export const getBookDetails = async (bookId) => {
  try {
    const response = await fetch(`${BASE_URL}${bookId}.json`);
    
    if (!response.ok) {
      throw new Error('Error al obtener detalles del libro');
    }
    
    const data = await response.json();
    
    return {
      id: data.key,
      title: data.title,
      description: typeof data.description === 'string' 
        ? data.description 
        : data.description?.value || 'Sin descripción disponible',
      subjects: data.subjects || [],
      coverUrl: data.covers?.[0]
        ? `https://covers.openlibrary.org/b/id/${data.covers[0]}-L.jpg`
        : null,
    };
  } catch (error) {
    console.error('Error fetching book details:', error);
    throw error;
  }
};

// Funciones auxiliares para generar datos de ejemplo
function generateRandomPrice() {
  return (Math.random() * (50 - 10) + 10).toFixed(2);
}

function generateRandomRating() {
  return (Math.random() * (5 - 3.5) + 3.5).toFixed(1);
}

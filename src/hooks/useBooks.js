import { useState, useCallback } from 'react';
import { searchBooks, getBooksBySubject } from '../services/booksApi';

export const useBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchBooksBySubject = useCallback(async (subject, limit = 24) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getBooksBySubject(subject, limit);
      setBooks(data);
      return data;
    } catch (err) {
      const errorMessage = 'Error al cargar los libros. Por favor, intenta de nuevo.';
      setError(errorMessage);
      console.error(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const searchBooksQuery = useCallback(async (query, limit = 24) => {
    setLoading(true);
    setError(null);
    try {
      const data = await searchBooks(query, limit);
      setBooks(data);
      return data;
    } catch (err) {
      const errorMessage = 'Error al buscar libros. Por favor, intenta de nuevo.';
      setError(errorMessage);
      console.error(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    books,
    loading,
    error,
    fetchBooksBySubject,
    searchBooksQuery,
    clearError,
  };
};

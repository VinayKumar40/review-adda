import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/books';

/**
 * Search books via Backend API (MongoDB + Google Books API hybrid)
 */
export const searchBooksApi = async (query = '', genre = '') => {
  try {
    const response = await axios.get(`${API_BASE_URL}/search`, {
      params: { q: query, genre }
    });
    return response.data?.data || [];
  } catch (error) {
    console.warn('Backend search API unavailable, falling back to Google Books API:', error.message);
    try {
      const googleResponse = await axios.get(`https://www.googleapis.com/books/v1/volumes`, {
        params: { q: query }
      });
      return googleResponse.data.items || [];
    } catch (fallbackError) {
      console.error('Google Books API fallback also failed:', fallbackError.message);
      return [];
    }
  }
};

/**
 * Fetch 35 Genre-based Sections (Carousels)
 */
export const getGenreSectionsApi = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/genres`);
    return response.data?.data || {};
  } catch (error) {
    console.warn('Backend genre API unavailable:', error.message);
    return {};
  }
};

/**
 * Fetch Curated Featured Collections
 */
export const getCuratedCollectionsApi = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/collections`);
    return response.data?.data || {};
  } catch (error) {
    console.warn('Backend collections API unavailable:', error.message);
    return {};
  }
};

/**
 * Fetch Book Details by ID or Google Books ID
 */
export const getBookByIdApi = async (id) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/${id}`);
    return response.data?.data || null;
  } catch (error) {
    console.warn(`Backend book details API for ID ${id} unavailable:`, error.message);
    return null;
  }
};

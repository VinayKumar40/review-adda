import Book from '../models/Book.js';

/**
 * Checks if a URL returns an image.
 */
const verifyImageUrl = async (url) => {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    const contentType = response.headers.get('content-type');
    return response.ok && contentType && contentType.startsWith('image/');
  } catch (error) {
    return false;
  }
};

/**
 * Higher resolution cover image generator from Google Books imageLinks
 */
const extractGoogleCovers = (imageLinks) => {
  if (!imageLinks) return null;

  let thumb = imageLinks.thumbnail || imageLinks.smallThumbnail || '';
  if (thumb.startsWith('http://')) thumb = thumb.replace('http://', 'https://');

  let highRes = imageLinks.extraLarge || imageLinks.large || imageLinks.medium || imageLinks.small || thumb;
  if (highRes.startsWith('http://')) highRes = highRes.replace('http://', 'https://');

  if (highRes.includes('&zoom=')) {
    highRes = highRes.replace(/&zoom=\d/, '&zoom=2'); // Get medium/large resolution
  }

  return { thumbnail: thumb, highRes };
};

/**
 * Cover Image Service
 * Resolves missing book covers with a fallback chain.
 */
export const resolveCoverImage = async (bookData, imageLinks) => {
  const { isbn, googleBooksId } = bookData;

  // 1. Try Google Books API imageLinks first
  const googleCovers = extractGoogleCovers(imageLinks);
  if (googleCovers && googleCovers.highRes) {
    return {
      coverImage: googleCovers.highRes,
      thumbnail: googleCovers.thumbnail,
      highResCover: googleCovers.highRes
    };
  }

  // 2. Check if we already have it cached in MongoDB
  try {
    const filter = googleBooksId ? { googleBooksId } : { isbn };
    const existingBook = await Book.findOne(filter);
    if (existingBook && existingBook.highResCover && !existingBook.highResCover.includes('unsplash.com')) {
      return {
        coverImage: existingBook.coverImage,
        thumbnail: existingBook.thumbnail,
        highResCover: existingBook.highResCover
      };
    }
  } catch (error) {
    console.warn('MongoDB cover cache check failed:', error.message);
  }

  // 3. Fallback to Open Library Covers API
  if (isbn) {
    const openLibraryUrl = `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false`;
    const isValid = await verifyImageUrl(openLibraryUrl);
    
    if (isValid) {
      return {
        coverImage: openLibraryUrl,
        thumbnail: `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg?default=false`,
        highResCover: openLibraryUrl
      };
    }
  }

  // 4. Fallback default to ensure absolutely every book has an image
  const fallbackCover = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800';
  return {
    coverImage: fallbackCover,
    thumbnail: fallbackCover,
    highResCover: fallbackCover
  };
};

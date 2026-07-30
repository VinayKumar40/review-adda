import { GoogleGenerativeAI } from '@google/generative-ai';
import { searchGoogleBooks, REAL_WORLD_FALLBACK_BOOKS } from './googleBooksService.js';
import Review from '../models/Review.js';

let genAI = null;
if (process.env.GEMINI_API_KEY) {
  genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
}

export const processAIQuery = async (query) => {
  try {
    let targetBook = null;
    const lowerQuery = query.toLowerCase();

    // 1. Try to match any known fallback book title inside the query first
    // This allows "Tell me about Balidaan" to find "Balidaan" instead of searching the whole sentence.
    const matchedFallback = REAL_WORLD_FALLBACK_BOOKS.find(b => {
      const mainTitle = b.title.toLowerCase().split(':')[0].trim();
      return lowerQuery.includes(mainTitle);
    });

    if (matchedFallback) {
      targetBook = matchedFallback;
    } else {
      // 2. Fallback to searching the raw query via Google Books
      const books = await searchGoogleBooks(query, '');
      if (books.length > 0) {
        targetBook = books[0];
      }
    }

    if (!targetBook) {
      return {
        response: `I couldn't find any specific book related to your query: "${query}". Try providing a book title or author.`,
        relatedBook: null
      };
    }

    // 2. Gather data for the LLM
    const bookReviews = await Review.find({ book: targetBook._id || targetBook.id })
      .sort({ createdAt: -1 })
      .limit(5);

    const reviewSnippets = bookReviews.map(r => `Rating: ${r.rating}/5 - ${r.comment}`).join('\n');
    
    const context = `
      User asked: "${query}"
      
      I found this book matching their request:
      Title: ${targetBook.title}
      Author: ${targetBook.authorName || (targetBook.authors ? targetBook.authors.join(', ') : 'Unknown')}
      Average Rating: ${targetBook.averageRating || 4.5}
      Number of Ratings: ${targetBook.ratingsCount || 10}
      Description: ${targetBook.description || 'No description available.'}
      
      Local Reviews:
      ${reviewSnippets || 'No local reviews yet.'}
    `;

    // 3. Generate response using LLM (or fallback if no key)
    if (!genAI) {
      // Fallback response if no GEMINI_API_KEY is provided
      return {
        response: `**${targetBook.title}** by ${targetBook.authorName}\n\n**Average Rating:** ⭐ ${targetBook.averageRating || 4.5} (${targetBook.ratingsCount || 10} ratings)\n\n**Description:** ${targetBook.description?.substring(0, 300)}...\n\n*Note: Add GEMINI_API_KEY to your .env to enable the full AI Assistant.*`,
        relatedBook: targetBook
      };
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const prompt = `
      You are an expert AI Book Assistant on a Book Review Platform.
      Based on the context provided, answer the user's question directly.
      
      Context:
      ${context}

      Format your response in Markdown. Include:
      - Book title and Author
      - Average rating and Number of ratings
      - Overall reader opinion
      - Major Pros (as bullet points)
      - Major Cons (as bullet points)
      - Who should read it
      - Similar books you recommend (just list 2-3 titles)

      If review data is limited, state that clearly and use the description to deduce pros/cons. Do not invent fake reviews.
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    return {
      response: text,
      relatedBook: targetBook
    };

  } catch (error) {
    console.error('AI Service Error:', error);
    return {
      response: "Sorry, I encountered an error while trying to process your request. Please try again later.",
      relatedBook: null
    };
  }
};

import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, BookOpen, Loader2 } from 'lucide-react';
import BookCard from '../../components/cards/BookCard';

export default function AIAssistantPage() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hello! I am your AI Book Assistant. I can summarize reviews, help you decide if a book is worth reading, or recommend similar books. What would you like to know?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef(null);

  const suggestedPrompts = [
    "Tell me whether Balidaan is worth reading.",
    "What do readers think about 2 States?",
    "Summarize the reviews of Wings of Fire.",
    "Recommend books similar to The Silent Patient."
  ];

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (query) => {
    if (!query.trim()) return;

    const userMessage = { role: 'user', content: query };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/ai/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });
      const data = await response.json();

      if (data.success) {
        setMessages(prev => [
          ...prev, 
          { 
            role: 'assistant', 
            content: data.data.response,
            relatedBook: data.data.relatedBook
          }
        ]);
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: 'Oops! Something went wrong on the server.' }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Failed to connect to the AI service.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[80vh] max-h-[800px] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      
      {/* Header */}
      <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-white leading-tight">AI Book Assistant</h1>
          <p className="text-xs text-slate-400">Powered by Gemini AI</p>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-700">
        
        {messages.length === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
            {suggestedPrompts.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSubmit(prompt)}
                className="text-left p-3 rounded-xl bg-slate-800/50 hover:bg-slate-700 border border-slate-700 text-sm text-slate-300 transition"
              >
                "{prompt}"
              </button>
            ))}
          </div>
        )}

        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] md:max-w-[70%] rounded-2xl p-4 ${
              msg.role === 'user' 
                ? 'bg-amber-500 text-slate-950 rounded-tr-sm' 
                : 'bg-slate-800 text-slate-200 rounded-tl-sm border border-slate-700'
            }`}>
              
              {/* Parse Markdown-like bold text (simple version) */}
              <div className="whitespace-pre-wrap text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: msg.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
              
              {msg.relatedBook && (
                <div className="mt-4 p-3 bg-slate-900 rounded-xl border border-slate-700 flex items-start gap-3">
                  <div className="w-12 h-16 bg-slate-950 rounded overflow-hidden shrink-0">
                    {msg.relatedBook.thumbnail || msg.relatedBook.coverImage ? (
                      <img src={msg.relatedBook.thumbnail || msg.relatedBook.coverImage} alt={msg.relatedBook.title} className="w-full h-full object-cover" />
                    ) : (
                      <BookOpen className="w-6 h-6 m-auto text-slate-600 mt-5" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm line-clamp-1">{msg.relatedBook.title}</h4>
                    <p className="text-xs text-slate-400">{msg.relatedBook.authorName}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-[10px] font-bold px-1.5 py-0.5 bg-amber-500/20 text-amber-400 rounded">
                        ⭐ {msg.relatedBook.averageRating || 4.5}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-800 rounded-2xl p-4 rounded-tl-sm border border-slate-700 flex items-center gap-2">
              <Loader2 className="w-4 h-4 text-amber-400 animate-spin" />
              <span className="text-xs text-slate-400">AI is analyzing books and reviews...</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-slate-950 border-t border-slate-800">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSubmit(input); }}
          className="relative flex items-center"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about a book, reviews, or recommendations..."
            className="w-full bg-slate-900 border border-slate-700 text-slate-200 rounded-xl pl-4 pr-12 py-3.5 focus:outline-none focus:border-amber-500 transition shadow-inner"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 p-2 rounded-lg bg-amber-500 text-slate-950 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-amber-400 transition"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

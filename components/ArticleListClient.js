'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import ArticleCard from '@/components/ArticleCard';
import { Search, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { parseSpanishDateToYYYYMMDD } from '@/lib/dateUtils';

const PAGE_SIZE = 18;

export default function ArticleListClient({ initialArticles, categories, initialPage = 1 }) {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('categoria');
  const queryParam = searchParams.get('q') || '';
  const pageParam = Math.max(1, parseInt(searchParams.get('pagina') || String(initialPage), 10) || 1);

  const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'Todos');
  const [prevCategoryParam, setPrevCategoryParam] = useState(categoryParam);
  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [prevQueryParam, setPrevQueryParam] = useState(queryParam);
  const [selectedDate, setSelectedDate] = useState('');
  const [currentPage, setCurrentPage] = useState(pageParam);
  const [prevPageParam, setPrevPageParam] = useState(pageParam);

  if (categoryParam !== prevCategoryParam) {
    setPrevCategoryParam(categoryParam);
    setSelectedCategory(categoryParam || 'Todos');
    setCurrentPage(1);
  }

  if (queryParam !== prevQueryParam) {
    setPrevQueryParam(queryParam);
    setSearchQuery(queryParam);
    setCurrentPage(1);
  }

  if (pageParam !== prevPageParam) {
    setPrevPageParam(pageParam);
    setCurrentPage(pageParam);
  }

  // Filter by category
  let filteredArticles =
    selectedCategory === 'Todos'
      ? initialArticles
      : initialArticles.filter((a) => a.category === selectedCategory);

  // Filter by search query
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    filteredArticles = filteredArticles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        (a.excerpt && a.excerpt.toLowerCase().includes(q)) ||
        (a.category && a.category.toLowerCase().includes(q))
    );
  }

  // Filter by date using unified Spanish date parser
  if (selectedDate) {
    filteredArticles = filteredArticles.filter(
      (a) => parseSpanishDateToYYYYMMDD(a.date) === selectedDate
    );
  }

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const visibleArticles = filteredArticles.slice(startIdx, startIdx + PAGE_SIZE);

  const buildPageHref = (pageNum) => {
    const params = new URLSearchParams();
    if (selectedCategory !== 'Todos') params.set('categoria', selectedCategory);
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (pageNum > 1) params.set('pagina', String(pageNum));
    const qs = params.toString();
    return qs ? `/articulos?${qs}` : '/articulos';
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
    const url = cat === 'Todos' ? '/articulos' : `/articulos?categoria=${encodeURIComponent(cat)}`;
    window.history.replaceState(null, '', url);
  };

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
    setCurrentPage(1);
  };

  return (
    <>
      <div className="flex flex-col items-center gap-6 mb-12">
        {/* Search Bar Input */}
        <div className="relative w-full max-w-md">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Buscar artículos por título o palabra clave..."
            className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white border border-slate-200 text-sm font-medium text-slate-800 placeholder:text-slate-400 shadow-sm focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setCurrentPage(1);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-full cursor-pointer"
              aria-label="Limpiar búsqueda"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2">
          <button
            onClick={() => handleCategoryChange('Todos')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
              selectedCategory === 'Todos'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                : 'bg-gray-100/80 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Todos
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                  : 'bg-gray-100/80 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Date filter calendar */}
        <div className="flex items-center gap-3 bg-gray-50/80 border border-gray-200/60 rounded-full px-5 py-2 hover:bg-white hover:shadow-sm focus-within:bg-white focus-within:ring-2 focus-within:ring-indigo-100 focus-within:border-indigo-300 transition-all">
          <label
            htmlFor="date-filter"
            className="text-sm font-semibold text-indigo-900/80 flex items-center gap-2 cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-indigo-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            Filtrar fecha:
          </label>
          <div className="relative flex items-center">
            <input
              id="date-filter"
              type="date"
              value={selectedDate}
              onChange={handleDateChange}
              className="text-sm font-medium text-gray-700 bg-transparent border-none focus:ring-0 p-0 cursor-pointer outline-none [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-60 hover:[&::-webkit-calendar-picker-indicator]:opacity-100 transition-opacity"
            />
          </div>
          {selectedDate && (
            <>
              <div className="h-4 w-[1px] bg-gray-300 mx-1"></div>
              <button
                onClick={() => {
                  setSelectedDate('');
                  setCurrentPage(1);
                }}
                className="text-gray-400 hover:text-red-500 transition-colors p-1 cursor-pointer"
                title="Borrar filtro"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-400 text-center mb-6">
        {filteredArticles.length} artículo{filteredArticles.length !== 1 ? 's' : ''} encontrado
        {filteredArticles.length !== 1 ? 's' : ''}
        {totalPages > 1 && ` • Página ${safePage} de ${totalPages}`}
      </p>

      {/* Results */}
      {filteredArticles.length === 0 ? (
        <p className="text-center text-gray-500 py-12">
          No hay artículos con estos filtros. Prueba cambiando la categoría o la fecha.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {visibleArticles.map((article, index) => (
            <ArticleCard key={article.id} article={article} priority={index < 3} />
          ))}
        </div>
      )}

      {/* Crawlable URL-based pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Paginación de artículos"
          className="mt-14 flex flex-wrap items-center justify-center gap-2"
        >
          {safePage > 1 && (
            <Link
              href={buildPageHref(safePage - 1)}
              onClick={() => setCurrentPage(safePage - 1)}
              className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
            >
              <ChevronLeft className="w-4 h-4" /> Anterior
            </Link>
          )}
          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
            <Link
              key={pageNum}
              href={buildPageHref(pageNum)}
              onClick={() => setCurrentPage(pageNum)}
              className={`w-10 h-10 inline-flex items-center justify-center rounded-xl text-sm font-bold transition ${
                pageNum === safePage
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                  : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {pageNum}
            </Link>
          ))}
          {safePage < totalPages && (
            <Link
              href={buildPageHref(safePage + 1)}
              onClick={() => setCurrentPage(safePage + 1)}
              className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
            >
              Siguiente <ChevronRight className="w-4 h-4" />
            </Link>
          )}
        </nav>
      )}
    </>
  );
}

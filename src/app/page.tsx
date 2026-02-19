'use client';

import { useState, useEffect } from 'react';
import SearchForm from '@/components/SearchForm';
import FlightCard, { Flight } from '@/components/FlightCard';

const POPULAR_DESTINATIONS = [
  { city: 'London', code: 'LHR', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=300&q=80' },
  { city: 'Tokyo', code: 'NRT', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=300&q=80' },
  { city: 'New York', code: 'JFK', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=300&q=80' },
  { city: 'Singapore', code: 'SIN', image: 'https://images.unsplash.com/photo-1525625230556-8e8adca12411?auto=format&fit=crop&w=300&q=80' },
];

export default function Home() {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('recent_searches');
    if (saved) setRecentSearches(JSON.parse(saved));
  }, []);

  const handleSearch = async (flightNumber: string) => {
    setIsLoading(true);
    setHasSearched(true);

    // Save to recent searches
    const updatedSearches = [flightNumber, ...recentSearches.filter(s => s !== flightNumber)].slice(0, 5);
    setRecentSearches(updatedSearches);
    localStorage.setItem('recent_searches', JSON.stringify(updatedSearches));

    try {
      const response = await fetch(`/api/flights?flightNumber=${flightNumber}`);
      const data = await response.json();
      setFlights(data);
    } catch (error) {
      console.error('Search failed:', error);
      setFlights([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-6 py-20 flex flex-col items-center gap-16">
      <header className="text-center flex flex-col items-center gap-4">
        <div className="relative w-24 h-24 mb-2 animate-in fade-in zoom-in duration-1000">
          <img
            src="/logo.png"
            alt="SkyTrace Logo"
            className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(251,191,36,0.5)]"
          />
        </div>
        <h1 className="text-7xl font-black glow-text tracking-tighter mb-4">
          SkyTrace
        </h1>
        <p className="text-xl text-slate-400 font-light">
          追踪全球航班，掌握实时动态
        </p>
      </header>

      <section className="w-full flex flex-col items-center gap-8">
        <div className="glass-card w-full p-8 flex justify-center">
          <SearchForm onSearch={handleSearch} isLoading={isLoading} />
        </div>

        {recentSearches.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3 animate-in fade-in slide-in-from-top-2 duration-500">
            <span className="text-xs text-slate-500 uppercase tracking-widest self-center mr-2">最近查询:</span>
            {recentSearches.map((s) => (
              <button
                key={s}
                onClick={() => handleSearch(s)}
                className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs hover:bg-white/10 hover:border-[#fbbf24]/50 transition-all"
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="w-full space-y-6">
        {flights.length > 0 ? (
          flights.map((flight) => (
            <FlightCard key={flight.flightNumber} flight={flight} />
          ))
        ) : hasSearched && !isLoading ? (
          <div className="glass-card p-12 text-center text-slate-400">
            <p className="text-lg">未找到匹配的航班号。</p>
            <p className="text-sm mt-2">请尝试查询 CX888, UA123, CA981 或 SQ833。</p>
          </div>
        ) : !hasSearched && (
          <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-1000">
            <h3 className="text-center text-sm font-bold uppercase tracking-[0.3em] text-[#fbbf24]">热门目的地推荐</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {POPULAR_DESTINATIONS.map((dest) => (
                <div key={dest.code} className="group relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer">
                  <img src={dest.image} alt={dest.city} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:via-black/40 transition-all" />
                  <div className="absolute bottom-4 left-4">
                    <div className="text-lg font-bold">{dest.city}</div>
                    <div className="text-xs text-[#fbbf24] font-medium">{dest.code}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <footer className="mt-20 text-slate-500 text-sm">
        &copy; 2026 SkyTrace Premium. 版权所有。
      </footer>
    </main>
  );
}

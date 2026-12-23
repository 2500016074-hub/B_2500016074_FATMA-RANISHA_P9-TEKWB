import { useState, useEffect } from 'react';
import { mvsData } from '../data/mvs';
import MVCard from '../components/MVCard';

function MVList() {
  const [mvs, setMvs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');

  useEffect(() => {
    const timer = setTimeout(() => {
      setMvs(mvsData);
      setLoading(false);
    }, 450);

    return () => clearTimeout(timer);
  }, []);

  const categories = ['Semua', 'Girl Group', 'Boy Group', 'Soloist'];

  const filteredMVs = mvs.filter((mv) => {
    const matchCategory = category === 'Semua' || mv.category === category;
    const matchSearch =
      mv.title.toLowerCase().includes(search.toLowerCase()) ||
      mv.artist.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem 2rem', color: '#94a3b8' }}>
        <p style={{ fontSize: '1.1rem' }}>Memuat daftar MV K-Pop...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '2.5rem 4%', maxWidth: '1320px', margin: '0 auto' }}>
      <h1 style={{
        fontFamily: "'Cinzel', serif",
        fontSize: '2rem',
        marginBottom: '0.5rem',
      }}>
        DAFTAR MUSIC VIDEO
      </h1>
      <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>
        Temukan MV dari grup dan solois K-Pop favoritmu.
      </p>

      {/* Search & Filter */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        flexWrap: 'wrap',
        marginBottom: '2.5rem',
      }}>
        <input
          type="text"
          placeholder="Cari judul lagu atau nama idol..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: '1 1 280px',
            padding: '12px 16px',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.12)',
            backgroundColor: '#111116',
            color: 'white',
            fontSize: '0.95rem',
            outline: 'none',
          }}
        />

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              style={{
                padding: '10px 18px',
                borderRadius: '8px',
                border: category === cat ? 'none' : '1px solid rgba(255,255,255,0.12)',
                background:
                  category === cat
                    ? 'linear-gradient(135deg, #ff2e93 0%, #8a2be2 100%)'
                    : '#111116',
                color: 'white',
                fontWeight: category === cat ? '700' : '500',
                cursor: 'pointer',
                fontSize: '0.9rem',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid MV */}
      {filteredMVs.length > 0 ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '1.5rem',
        }}>
          {filteredMVs.map((mv) => (
            <MVCard key={mv.id} mv={mv} showRank={false} />
          ))}
        </div>
      ) : (
        <p style={{ textAlign: 'center', color: '#64748b', padding: '3rem' }}>
          MV yang kamu cari tidak ditemukan.
        </p>
      )}
    </div>
  );
}

export default MVList;
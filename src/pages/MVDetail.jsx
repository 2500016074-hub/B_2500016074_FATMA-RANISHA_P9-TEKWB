import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { mvsData } from '../data/mvs';

function MVDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [mv, setMv] = useState(null);

  useEffect(() => {
    const found = mvsData.find((item) => item.id === Number(id));
    setMv(found || null);
  }, [id]);

  if (!mv) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem 2rem' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>MV Tidak Ditemukan</h2>
        <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
          Data MV dengan ID "{id}" tidak ada di katalog.
        </p>
        <button
          onClick={() => navigate('/mvs')}
          className="btn-neon"
          style={{ padding: '10px 24px' }}
        >
          Kembali ke Daftar MV
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '2.5rem 4%', maxWidth: '1040px', margin: '0 auto' }}>
      {/* Breadcrumb */}
      <p style={{ marginBottom: '1.5rem', color: '#94a3b8', fontSize: '0.9rem' }}>
        <Link to="/mvs" style={{ color: '#ff2e93', fontWeight: '600' }}>Daftar MV</Link>
        {' > '}
        <span style={{ color: '#f8fafc' }}>{mv.title} ({mv.artist})</span>
      </p>

      {/* Video Player YouTube Embed */}
      <div style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '16 / 9',
        borderRadius: '14px',
        overflow: 'hidden',
        boxShadow: '0 16px 40px rgba(255, 46, 147, 0.2)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        marginBottom: '2rem',
        backgroundColor: '#000',
      }}>
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${mv.youtubeId}`}
          title={`${mv.title} - ${mv.artist}`}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      {/* Info Detail MV */}
      <div style={{
        backgroundColor: '#111116',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '14px',
        padding: '2rem',
      }}>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <span style={{
            fontSize: '0.75rem',
            fontWeight: '700',
            padding: '4px 12px',
            borderRadius: '4px',
            backgroundColor: mv.status === 'Trending' ? '#ff2e93' : '#7c3aed',
          }}>
            {mv.status}
          </span>
          <span style={{
            fontSize: '0.75rem',
            fontWeight: '600',
            padding: '4px 12px',
            borderRadius: '4px',
            backgroundColor: 'rgba(255,255,255,0.08)',
            color: '#cbd5e1',
          }}>
            {mv.category}
          </span>
        </div>

        <h1 style={{ fontFamily: "'Cinzel', serif", fontSize: '2rem', marginBottom: '0.25rem' }}>
          {mv.title}
        </h1>
        <p style={{ color: '#ff2e93', fontSize: '1.1rem', fontWeight: '600', marginBottom: '1.25rem' }}>
          {mv.artist}
        </p>

        <p style={{ color: '#cbd5e1', lineHeight: 1.75, marginBottom: '1.5rem' }}>
          {mv.description}
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem',
          paddingTop: '1.25rem',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          fontSize: '0.9rem',
        }}>
          <div>
            <span style={{ color: '#64748b', display: 'block', fontSize: '0.8rem' }}>Genre</span>
            <strong>{mv.genre}</strong>
          </div>
          <div>
            <span style={{ color: '#64748b', display: 'block', fontSize: '0.8rem' }}>Tanggal Rilis</span>
            <strong>{mv.releaseDate}</strong>
          </div>
          <div>
            <span style={{ color: '#64748b', display: 'block', fontSize: '0.8rem' }}>Popularitas</span>
            <strong>{mv.views}</strong>
          </div>
        </div>
      </div>

      <button
        onClick={() => navigate(-1)}
        style={{
          marginTop: '2rem',
          padding: '10px 24px',
          backgroundColor: 'rgba(255,255,255,0.08)',
          color: 'white',
          border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '0.95rem',
        }}
      >
        &larr; Kembali
      </button>
    </div>
  );
}

export default MVDetail;
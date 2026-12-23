import { Link } from 'react-router-dom';

function MVCard({ mv, showRank = false, displayRank }) {
  return (
    <Link
      to={`/mvs/${mv.id}`}
      className="mv-card"
      style={{
        display: 'block',
        position: 'relative',
        borderRadius: '12px',
        backgroundColor: '#111116',
        border: '1px solid rgba(255, 255, 255, 0.07)',
        overflow: 'visible',
        marginLeft: showRank ? '14px' : '0',
      }}
    >
      {/* Container Poster */}
      <div style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '16 / 10',
        borderRadius: '12px 12px 0 0',
        overflow: 'hidden',
        backgroundColor: '#1a1a24',
      }}>
        <img
          src={mv.thumbnail}
          alt={mv.title}
          className="mv-poster"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
        {/* Overlay gradient gelap di bagian bawah gambar */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(17,17,22,0.9) 0%, transparent 50%)',
        }} />
      </div>

      {/* Angka Ranking Besar (Hanya tampil jika showRank=true) */}
      {showRank && <span className="rank-number">{displayRank ?? mv.rank}</span>}

      {/* Info MV */}
      <div style={{
        padding: '14px 16px 16px',
        paddingLeft: showRank ? '28px' : '16px',
      }}>
        <h3 style={{
          fontSize: '1.05rem',
          fontWeight: '700',
          color: '#f8fafc',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          marginBottom: '4px',
        }}>
          {mv.title} — {mv.artist}
        </h3>
        <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '2px' }}>
          {mv.genre}
        </p>
        <p style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '10px' }}>
          {mv.releaseDate}
        </p>
        <span style={{
          display: 'inline-block',
          fontSize: '0.7rem',
          fontWeight: '700',
          padding: '3px 10px',
          borderRadius: '4px',
          backgroundColor: mv.status === 'Trending' ? '#ff2e93' : '#7c3aed',
          color: 'white',
          letterSpacing: '0.5px',
        }}>
          {mv.status}
        </span>
      </div>
    </Link>
  );
}

export default MVCard;
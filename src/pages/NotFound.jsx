import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '6rem 2rem' }}>
      <h1 style={{
        fontFamily: "'Cinzel', serif",
        fontSize: '6rem',
        background: 'linear-gradient(90deg, #ff2e93, #8a2be2)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginBottom: '0',
      }}>
        404
      </h1>
      <h2 style={{ marginBottom: '0.75rem' }}>Halaman Tidak Ditemukan</h2>
      <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>
        Maaf, halaman MV yang kamu cari tidak tersedia.
      </p>
      <Link to="/" className="btn-neon" style={{ padding: '12px 28px' }}>
        Kembali ke Home
      </Link>
    </div>
  );
}

export default NotFound;
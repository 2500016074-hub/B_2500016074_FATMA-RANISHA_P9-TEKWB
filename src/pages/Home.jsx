import { Link } from 'react-router-dom';
import { mvsData } from '../data/mvs';
import MVCard from '../components/MVCard';

function Home() {
  const featuredMV = mvsData.find((mv) => mv.id === 17) || mvsData[0]; // ENHYPEN - XO sebagai hero
  const trendingMVs = mvsData.filter((mv) => mv.status === 'Trending');
  const rankedTrendingMVs = [...trendingMVs];
  const xoIndex = rankedTrendingMVs.findIndex((mv) => mv.id === 17);
  const supernovaIndex = rankedTrendingMVs.findIndex((mv) => mv.id === 1);
  if (xoIndex !== -1 && supernovaIndex !== -1) {
    [rankedTrendingMVs[xoIndex], rankedTrendingMVs[supernovaIndex]] = [
      rankedTrendingMVs[supernovaIndex],
      rankedTrendingMVs[xoIndex],
    ];
  }
  const comebackMVs = mvsData.filter((mv) => mv.status === 'Comeback');

  return (
    <div>
      {/* HERO SECTION */}
      <section style={{
        position: 'relative',
        minHeight: '520px',
        display: 'flex',
        alignItems: 'center',
        padding: '4rem 4%',
        overflow: 'hidden',
      }}>
        {/* Background Image */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${featuredMV.thumbnail})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.55) saturate(1.2)',
          zIndex: 0,
        }} />

        {/* Gradient Overlay gelap di sisi kiri & bawah agar teks super kontras */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(90deg, rgba(8,8,10,0.98) 0%, rgba(8,8,10,0.82) 45%, rgba(8,8,10,0.2) 100%), linear-gradient(0deg, #08080a 0%, transparent 30%)',
          zIndex: 1,
        }} />

        {/* Konten Hero */}
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '620px' }}>
          <span style={{
            display: 'inline-block',
            backgroundColor: '#ff2e93',
            color: 'white',
            fontSize: '0.72rem',
            fontWeight: '800',
            letterSpacing: '1.5px',
            padding: '5px 12px',
            borderRadius: '4px',
            marginBottom: '1.2rem',
          }}>
            K-POP MV HUB
          </span>

          <h1 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
            fontWeight: '900',
            lineHeight: 1.15,
            marginBottom: '1rem',
            textShadow: '0 4px 20px rgba(0,0,0,0.6)',
          }}>
            TEMUKAN MV K-POP<br />TERBAIK &amp; TRENDING
          </h1>

          <p style={{
            color: '#cbd5e1',
            fontSize: '1.05rem',
            lineHeight: 1.65,
            marginBottom: '0.75rem',
          }}>
            Jelajahi daftar Music Video idol K-Pop favoritmu lengkap dengan
            tanggal rilis, genre, sinopsis konsep, dan pemutar MV langsung.
          </p>

          <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '2rem' }}>
            MV unggulan saat ini:{' '}
            <strong style={{ color: '#f8fafc' }}>
              {featuredMV.title} — {featuredMV.artist}
            </strong>
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link
              to="/mvs"
              className="btn-neon"
              style={{ padding: '12px 26px', fontSize: '0.95rem' }}
            >
              Lihat Semua MV
            </Link>
            <Link
              to={`/mvs/${featuredMV.id}`}
              style={{
                padding: '12px 24px',
                fontSize: '0.95rem',
                fontWeight: '600',
                borderRadius: '6px',
                border: '1px solid rgba(255,255,255,0.25)',
                backgroundColor: 'rgba(255,255,255,0.06)',
                color: 'white',
              }}
            >
              ▶ Putar {featuredMV.title}
            </Link>
          </div>
        </div>
      </section>

      {/* TRENDING NOW */}
      <section style={{ padding: '2rem 4%' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem',
        }}>
          <h2 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: '1.4rem',
            letterSpacing: '1px',
          }}>
            TRENDING NOW
          </h2>
          <Link to="/mvs" style={{ color: '#ff2e93', fontSize: '0.9rem', fontWeight: '600' }}>
            Semua MV &rarr;
          </Link>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '1.8rem',
        }}>
          {rankedTrendingMVs.map((mv, index) => (
            <MVCard key={mv.id} mv={mv} showRank={true} displayRank={index + 1} />
          ))}
        </div>
      </section>

      {/* COMEBACK PILIHAN */}
      <section style={{ padding: '2rem 4%' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem',
        }}>
          <h2 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: '1.4rem',
            letterSpacing: '1px',
          }}>
            COMEBACK PILIHAN
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '1.5rem',
        }}>
          {comebackMVs.map((mv, index) => (
            <MVCard key={mv.id} mv={mv} showRank={true} displayRank={index + 1} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
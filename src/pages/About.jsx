function About() {
  const biodata = [
    { label: 'Nama', value: 'Fatma Ranisha' },
    { label: 'NIM', value: '2500016074' },
    { label: 'Kelas Praktikum', value: 'B' },
    { label: 'Program Studi', value: 'Sistem Informasi' },
    { label: 'Fakultas', value: 'Sains dan Teknologi Terapan' },
    { label: 'Universitas', value: 'Universitas Ahmad Dahlan' },
    { label: 'Semester', value: '3' },
  ];

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '4rem 2rem' }}>
      <h1 style={{
        fontFamily: "'Cinzel', serif",
        fontSize: '2rem',
        marginBottom: '1rem',
        color: '#ff2e93',
      }}>
        TENTANG KPOPVIBE
      </h1>
      <p style={{ lineHeight: 1.8, color: '#cbd5e1', marginBottom: '1rem' }}>
        <strong>KPOPVIBE</strong> adalah aplikasi web katalog Music Video (MV) K-Pop
        yang dibangun menggunakan React, Vite, dan React Router DOM sebagai tugas
        Praktikum 12 mata kuliah Teknologi Web.
      </p>
      <p style={{ lineHeight: 1.8, color: '#cbd5e1', marginBottom: '2.5rem' }}>
        Terinspirasi dari tampilan platform streaming modern bertema gelap,
        website ini menerapkan navigasi Single Page Application (SPA) tanpa reload
        halaman, dynamic routing menggunakan parameter URL, serta fitur pencarian
        dan filter kategori secara langsung.
      </p>

      {/* Kartu Profil Pembuat */}
      <div style={{
        backgroundColor: '#111116',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '14px',
        padding: '2rem',
        boxShadow: '0 10px 30px rgba(255, 46, 147, 0.12)',
      }}>
        <h2 style={{
          fontFamily: "'Cinzel', serif",
          fontSize: '1.3rem',
          letterSpacing: '1px',
          marginBottom: '1.5rem',
          color: '#f8fafc',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          paddingBottom: '0.75rem',
        }}>
          PROFIL PEMBUAT
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.25rem',
        }}>
          {biodata.map((item) => (
            <div key={item.label}>
              <span style={{
                display: 'block',
                fontSize: '0.75rem',
                color: '#ff2e93',
                fontWeight: '700',
                letterSpacing: '0.8px',
                textTransform: 'uppercase',
                marginBottom: '4px',
              }}>
                {item.label}
              </span>
              <strong style={{ fontSize: '1rem', color: '#f8fafc' }}>
                {item.value}
              </strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
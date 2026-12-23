import { NavLink } from 'react-router-dom';

function Navbar() {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? '#ffffff' : '#cbd5e1',
    fontWeight: isActive ? '700' : '500',
    fontSize: '0.9rem',
    padding: '8px 18px',
    borderRadius: '6px',
    backgroundColor: isActive ? '#ff2e93' : 'transparent',
    transition: 'all 0.25s ease',
  });

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 4%',
      height: '72px',
      backgroundColor: 'rgba(8, 8, 10, 0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    }}>
      <NavLink
        to="/"
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: '1.5rem',
          fontWeight: '900',
          letterSpacing: '2px',
          background: 'linear-gradient(90deg, #ff2e93, #a855f7)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        KPOPVIBE
      </NavLink>

      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
        <NavLink to="/" end style={linkStyle}>Home</NavLink>
        <NavLink to="/mvs" style={linkStyle}>Daftar MV</NavLink>
        <NavLink to="/about" style={linkStyle}>Tentang</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
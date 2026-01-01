/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react'; // Import ikon Hamburger & Close
import logo from '../assets/logo.jpeg'; 

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // State untuk buka/tutup menu HP
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Tutup menu saat pindah halaman
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Fitur', path: '/fitur' },
    { name: 'Cara Kerja', path: '/cara-kerja' },
    { name: 'Testimoni', path: '/testimoni' },
    { name: 'Kontak', path: '/kontak' },
  ];

  return (
    <nav style={{
      position: 'fixed', top: 0, width: '100%', zIndex: 1000, 
      background: scrolled || isOpen ? 'rgba(46, 16, 101, 0.95)' : 'transparent', 
      backdropFilter: 'blur(12px)',
      borderBottom: scrolled || isOpen ? '1px solid rgba(255,255,255,0.1)' : 'none',
      transition: 'all 0.4s ease',
      padding: scrolled ? '15px 0' : '25px 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* LOGO */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px', zIndex: 1002 }}>
          <img src={logo} alt="Logo" style={{ width: '45px', height: '45px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.2)' }} />
          <span style={{ fontSize: '1.6rem', fontWeight: '800', color: 'white', letterSpacing: '-0.5px' }}>
            Smart<span style={{ color: '#c084fc' }}>Budget</span>
          </span>
        </Link>

        {/* --- MENU DESKTOP (Hilang di HP) --- */}
        <div className="desktop-menu" style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
          {navLinks.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.name} to={item.path} 
                style={{ 
                  textDecoration: 'none', 
                  color: isActive ? '#fff' : '#e9d5ff', 
                  fontWeight: isActive ? '700' : '500', 
                  fontSize: '0.95rem',
                  transition: 'all 0.3s ease',
                  borderBottom: isActive ? '2px solid #c084fc' : '2px solid transparent',
                  paddingBottom: '4px'
                }}
              >
                {item.name}
              </Link>
            );
          })}
          <a href="https://smartbudget.wasmer.app/index.php" target="_blank" rel="noopener noreferrer">
            <button style={{ 
              background: 'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)', 
              color: 'white', border: 'none', padding: '10px 28px', 
              borderRadius: '50px', fontWeight: '700', cursor: 'pointer', 
              transition: 'all 0.3s ease', boxShadow: '0 4px 15px rgba(124, 58, 237, 0.4)'
            }}>
              Login
            </button>
          </a>
        </div>

        {/* --- TOMBOL HAMBURGER (Muncul di HP) --- */}
        <div className="mobile-toggle" style={{ display: 'none', color: 'white', cursor: 'pointer', zIndex: 1002 }} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </div>

      </div>

      {/* --- MENU MOBILE (DROPDOWN) --- */}
      <div style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh',
        background: '#2e1065', zIndex: 1001,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '30px',
        transform: isOpen ? 'translateY(0)' : 'translateY(-100%)',
        opacity: isOpen ? 1 : 0,
        transition: 'all 0.4s ease-in-out'
      }}>
        {navLinks.map((item) => (
          <Link 
            key={item.name} to={item.path} 
            onClick={() => setIsOpen(false)}
            style={{ textDecoration: 'none', color: 'white', fontSize: '1.5rem', fontWeight: '700' }}
          >
            {item.name}
          </Link>
        ))}
        <a href="https://smartbudget.wasmer.app/index.php" target="_blank" rel="noopener noreferrer">
          <button style={{ 
            background: 'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)', 
            color: 'white', border: 'none', padding: '15px 40px', 
            borderRadius: '50px', fontWeight: '700', fontSize: '1.1rem'
          }}>
            Login Sekarang
          </button>
        </a>
      </div>

    </nav>
  );
};

export default Navbar;
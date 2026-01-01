import { TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section id="home" style={{ 
      paddingTop: '180px', paddingBottom: '100px', 
      textAlign: 'center', position: 'relative', overflow: 'hidden' 
    }}>
      <div style={{ position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)', width: '800px', height: '800px', background: '#7c3aed', filter: 'blur(180px)', opacity: 0.3, zIndex: -1 }}></div>

      <div className="container">
        <span style={{ 
          background: 'rgba(192, 132, 252, 0.1)', color: '#c084fc', 
          padding: '8px 20px', borderRadius: '50px', fontSize: '0.9rem', 
          marginBottom: '30px', display: 'inline-flex', alignItems: 'center', gap: '8px',
          border: '1px solid rgba(192, 132, 252, 0.2)' 
        }}>
          ✨ Aplikasi Keuangan #1 Pilihan Mahasiswa
        </span>

        <h1 className="title-gradient" style={{ fontSize: 'clamp(3.5rem, 6vw, 5.5rem)', fontWeight: '800', lineHeight: '1.1', marginBottom: '24px' }}>
          Atur Keuanganmu,<br/> 
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            Hidup Jadi Lebih Terarah 
            <TrendingUp size={60} color="#c084fc" style={{ filter: 'drop-shadow(0 0 10px rgba(192,132,252,0.5))' }} />
          </span>
        </h1>

        <p style={{ fontSize: '1.25rem', color: '#e9d5ff', maxWidth: '750px', margin: '0 auto 40px', lineHeight: 1.8 }}>
          Lupakan catatan manual yang membosankan. SmartBudget membantu Anda melacak pengeluaran, mengatur tabungan, dan mencapai target finansial dengan mudah.
        </p>

        {/* CONTAINER TOMBOL: Di HP akan jadi kolom (menumpuk) karena CSS class hero-buttons */}
        <div className="hero-buttons" style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
          
          <a 
            href="https://smartbudget.wasmer.app/registrasi.php" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ textDecoration: 'none', width: 'auto' }} 
          >
            <button className="btn-glow" style={{ 
              padding: '16px 0', width: '280px', fontSize: '1.1rem', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' 
            }}>
              Mulai Gratis <ArrowRight size={20} />
            </button>
          </a>

          <Link to="/fitur" style={{ textDecoration: 'none', width: 'auto' }}>
            <button className="btn-outline" style={{ 
              padding: '16px 0', width: '280px', fontSize: '1.1rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              Pelajari Dulu
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
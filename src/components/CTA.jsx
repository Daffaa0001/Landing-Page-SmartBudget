import { ArrowRight } from 'lucide-react';

const CTA = () => {
  return (
    <section style={{ padding: '80px 0' }}>
      <div className="container">
        <div style={{ 
          background: 'linear-gradient(135deg, #7c3aed 0%, #4c1d95 100%)', 
          borderRadius: '30px', padding: '60px 30px', textAlign: 'center',
          boxShadow: '0 20px 50px -10px rgba(124, 58, 237, 0.4)',
          position: 'relative', overflow: 'hidden'
        }}>
          {/* Hiasan Background (Lingkaran Transparan) */}
          <div style={{ position: 'absolute', top: '-50%', left: '-20%', width: '500px', height: '500px', background: 'white', opacity: 0.05, borderRadius: '50%' }}></div>
          <div style={{ position: 'absolute', bottom: '-50%', right: '-20%', width: '500px', height: '500px', background: 'white', opacity: 0.05, borderRadius: '50%' }}></div>

          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '20px', color: 'white', position: 'relative', zIndex: 2 }}>
            Siap Kendalikan Keuanganmu?
          </h2>
          <p style={{ color: '#e9d5ff', marginBottom: '40px', fontSize: '1.1rem', maxWidth: '600px', marginInline: 'auto', position: 'relative', zIndex: 2 }}>
            Bergabunglah dengan ribuan pengguna lain yang sudah merasakan kemudahan mengatur budget harian. Gratis selamanya!
          </p>
          
          {/* TOMBOL DAFTAR -> Mengarah ke registrasi.php */}
          <a href="https://smartbudget.wasmer.app/registrasi.php" target="_blank" rel="noopener noreferrer" style={{ position: 'relative', zIndex: 10 }}>
            <button style={{ 
              background: 'white', color: '#4c1d95', border: 'none', 
              padding: '16px 40px', borderRadius: '50px', fontWeight: '800', 
              fontSize: '1.1rem', cursor: 'pointer', boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
              display: 'inline-flex', alignItems: 'center', gap: '10px', transition: 'transform 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              Daftar Akun Gratis <ArrowRight size={20} />
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
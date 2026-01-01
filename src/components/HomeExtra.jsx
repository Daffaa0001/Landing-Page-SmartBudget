import { CheckCircle, XCircle, ChevronDown, Users, Star, ShieldCheck, Bell, LayoutGrid, WifiOff } from 'lucide-react';
import { useState } from 'react';

// 1. TRUSTED BY (Logo Mitra)
export const TrustedBy = () => (
  <section style={{ padding: '30px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(0,0,0,0.2)' }}>
    <div className="container" style={{ textAlign: 'center' }}>
      <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '20px', letterSpacing: '1px' }}>DIPERCAYA OLEH PENGGUNA DARI</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap', opacity: 0.6 }}>
        {['GOTO', 'TOKPED', 'SHOPEE', 'BANK JAGO', 'SEABANK'].map((brand, i) => (
          <span key={i} style={{ fontSize: '1.2rem', fontWeight: '800', color: 'white' }}>{brand}</span>
        ))}
      </div>
    </div>
  </section>
);

// 2. STATISTIK (Angka Pamer)
export const Stats = () => (
  <section style={{ padding: '60px 0' }}>
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap', textAlign: 'center' }}>
        {[
          { icon: <Users size={28} />, num: '15,000+', label: 'Pengguna Aktif' },
          { icon: <Star size={28} />, num: '4.9/5', label: 'Rating App Store' },
          { icon: <ShieldCheck size={28} />, num: '100%', label: 'Data Terenkripsi' },
        ].map((item, idx) => (
          <div key={idx} className="glass-card" style={{ padding: '20px 40px', display: 'flex', alignItems: 'center', gap: '15px', borderRadius: '50px' }}>
            <div style={{ color: '#c084fc' }}>{item.icon}</div>
            <div style={{ textAlign: 'left' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'white', margin: 0 }}>{item.num}</h3>
              <p style={{ margin: 0, color: '#a78bfa', fontSize: '0.8rem' }}>{item.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// 3. COMPARISON (Masalah vs Solusi)
export const Comparison = () => (
  <section style={{ padding: '100px 0' }}>
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'white', marginBottom: '15px' }}>Tinggalkan Cara Lama</h2>
        <p style={{ color: '#e9d5ff' }}>Kenapa ribuan orang beralih ke SmartBudget?</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', alignItems: 'stretch' }}>
        
        {/* Cara Lama */}
        <div className="glass-card card-bad" style={{ 
          background: 'rgba(239, 68, 68, 0.05)', 
          height: '100%', display: 'flex', flexDirection: 'column'
        }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#fca5a5', marginBottom: '30px' }}>❌ Cara Manual / Excel</h3>
          <ul style={{ listStyle: 'none', padding: 0, flex: 1 }}>
            {['Ribet input satu-satu', 'Rumus sering error', 'Tidak bisa diakses di HP', 'Data hilang kalau lupa save', 'Tampilan membosankan'].map((text, i) => (
              <li key={i} style={{ display: 'flex', gap: '10px', color: '#e9d5ff', marginBottom: '15px' }}>
                <XCircle size={20} color="#ef4444" style={{ flexShrink: 0 }} /> {text}
              </li>
            ))}
          </ul>
        </div>

        {/* SmartBudget */}
        <div className="glass-card card-good" style={{ 
          background: 'rgba(16, 185, 129, 0.05)', 
          transform: 'scale(1.02)',
          height: '100%', display: 'flex', flexDirection: 'column'
        }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#6ee7b7', marginBottom: '30px' }}>✅ SmartBudget App</h3>
          <ul style={{ listStyle: 'none', padding: 0, flex: 1 }}>
            {['Input otomatis & cepat', 'Analisis instan tanpa rumus', 'Aplikasi Mobile & Web', 'Auto-sync ke Cloud Aman', 'UI Modern & Dark Mode'].map((text, i) => (
              <li key={i} style={{ display: 'flex', gap: '10px', color: 'white', marginBottom: '15px', fontWeight: '500' }}>
                <CheckCircle size={20} color="#10b981" style={{ flexShrink: 0 }} /> {text}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  </section>
);

// 4. MOBILE SHOWCASE (Visualisasi HP)
export const MobileShowcase = () => (
  <section style={{ padding: '100px 0', background: 'linear-gradient(to bottom, #2e1065, #1e0b4b)' }}>
    <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '50px' }}>
      
      <div style={{ flex: 1, minWidth: '300px' }}>
        <span style={{ color: '#c084fc', fontWeight: '700', letterSpacing: '1px' }}>DASHBOARD INTERAKTIF</span>
        <h2 style={{ fontSize: '3rem', fontWeight: '800', color: 'white', marginTop: '10px', lineHeight: 1.1 }}>
          Pantau Uangmu <br/> Dalam Satu Genggaman
        </h2>
        <p style={{ fontSize: '1.1rem', color: '#e9d5ff', marginTop: '20px', lineHeight: 1.6, marginBottom: '40px' }}>
          Tidak perlu lagi buka laptop. Cek saldo, catat pengeluaran, dan lihat grafik langsung dari smartphone kamu.
        </p>
        
        {/* Fitur dengan Hover Effect */}
        <div style={{ display: 'grid', gap: '20px' }}>
          {[
            { icon: <Bell size={24} />, title: "Notifikasi Harian", desc: "Pengingat catat keuangan jam 8 malam." },
            { icon: <LayoutGrid size={24} />, title: "Widget Home Screen", desc: "Lihat saldo tanpa buka aplikasi." },
            { icon: <WifiOff size={24} />, title: "Mode Offline", desc: "Catat transaksi dimanapun tanpa internet." }
          ].map((item, i) => (
            <div key={i} className="feature-box" style={{ 
              display: 'flex', alignItems: 'center', gap: '20px', 
              background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '15px' 
            }}>
              <div style={{ background: '#c084fc', borderRadius: '12px', padding: '10px', color: '#2e1065' }}>
                {item.icon}
              </div>
              <div>
                <h4 style={{ margin: 0, fontWeight: '700', color: 'white' }}>{item.title}</h4>
                <p style={{ margin: 0, fontSize: '0.9rem', color: '#a78bfa' }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Visualisasi HP */}
      <div className="floating-element" style={{ position: 'relative', width: '320px', height: '620px', border: '10px solid #2e1065', borderRadius: '45px', background: '#0f172a', padding: '15px', boxShadow: '0 30px 80px rgba(124, 58, 237, 0.4)' }}>
        <div style={{ position: 'absolute', top: '0', left: '50%', transform: 'translateX(-50%)', width: '120px', height: '25px', background: '#2e1065', borderBottomLeftRadius: '15px', borderBottomRightRadius: '15px' }}></div>
        <div style={{ marginTop: '30px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'white', marginBottom: '20px' }}>
            <span>Halo, Budi 👋</span>
            <div style={{ width: '35px', height: '35px', background: '#c084fc', borderRadius: '50%' }}></div>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #a855f7, #7c3aed)', borderRadius: '20px', padding: '25px', color: 'white', marginBottom: '25px', boxShadow: '0 10px 20px rgba(168,85,247,0.3)' }}>
            <p style={{ fontSize: '0.8rem', opacity: 0.8 }}>Total Saldo</p>
            <h3 style={{ fontSize: '2rem', margin: '5px 0' }}>Rp 5.200.000</h3>
          </div>
          <p style={{ color: 'white', fontWeight: 'bold', marginBottom: '15px' }}>Pengeluaran Terbaru</p>
          {[1,2,3,4].map((_, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <div style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px' }}></div>
                <div style={{ width: '80px', height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '5px' }}></div>
              </div>
              <div style={{ width: '50px', height: '10px', background: 'rgba(239,68,68,0.4)', borderRadius: '5px' }}></div>
            </div>
          ))}
        </div>
      </div>

    </div>
  </section>
);

// 5. FAQ
export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  
  const faqs = [
    { q: "Apakah SmartBudget benar-benar gratis?", a: "Ya! Fitur dasar SmartBudget 100% gratis selamanya tanpa iklan yang mengganggu." },
    { q: "Apakah data keuangan saya aman?", a: "Sangat aman. Kami menggunakan enkripsi standar industri dan tidak menjual data Anda ke pihak ketiga." },
    { q: "Bisakah saya menggunakannya di HP?", a: "Tentu saja. SmartBudget didesain responsif untuk Laptop, Tablet, dan Smartphone." },
    { q: "Bagaimana cara menetapkan target tabungan?", a: "Cukup masuk ke menu 'Target', masukkan nominal impianmu, dan SmartBudget akan menghitung setoran harianmu." }
  ];

  return (
    <section style={{ padding: '100px 0', background: 'rgba(0,0,0,0.2)' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', textAlign: 'center', color: 'white', marginBottom: '50px' }}>Sering Ditanyakan</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {faqs.map((item, index) => (
            <div key={index} 
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              style={{ 
                background: 'rgba(255,255,255,0.05)', borderRadius: '15px', padding: '20px', 
                cursor: 'pointer', border: '1px solid rgba(255,255,255,0.1)', transition: 'all 0.3s' 
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4 style={{ margin: 0, color: 'white', fontWeight: '600' }}>{item.q}</h4>
                <ChevronDown size={20} color="#c084fc" style={{ transform: openIndex === index ? 'rotate(180deg)' : 'rotate(0)', transition: '0.3s' }} />
              </div>
              {openIndex === index && (
                <p style={{ marginTop: '15px', color: '#e9d5ff', lineHeight: '1.6' }}>{item.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
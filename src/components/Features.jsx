import { ClipboardList, Target, PieChart, ShieldCheck, BarChart3, Lightbulb, CheckCircle, Smartphone, Cloud, Coffee, ShoppingBag, CreditCard, Lock } from 'lucide-react';

const Features = () => {
  const list = [
    { icon: <ClipboardList size={32} />, title: "Pencatatan Transaksi", desc: "Catat setiap pemasukan dan pengeluaran dalam hitungan detik. Simpel dan cepat." },
    { icon: <Target size={32} />, title: "Target Tabungan", desc: "Tentukan target impianmu (HP, Motor, Rumah), dan pantau progresnya." },
    { icon: <PieChart size={32} />, title: "Anggaran Bulanan", desc: "Atur batas pengeluaran per kategori (Makan, Transport) agar tidak boncos." },
    { icon: <ShieldCheck size={32} />, title: "Mode Hemat", desc: "Dapatkan rekomendasi pengeluaran harian dan ikuti tantangan menabung." },
    { icon: <BarChart3 size={32} />, title: "Laporan Interaktif", desc: "Pahami ke mana uangmu pergi dengan grafik visual yang mudah dibaca." },
    { icon: <Lightbulb size={32} />, title: "Smart Insight", desc: "Dapatkan rangkuman pencapaian keuanganmu setiap akhir bulan." },
  ];

  return (
    <div style={{ background: '#2e1065', minHeight: '100vh', color: 'white' }}>
      
      {/* === SECTION 1: HEADER & GRID FITUR UTAMA === */}
      <section style={{ paddingTop: '160px', paddingBottom: '60px', textAlign: 'center' }}>
        <div className="container">
          <span style={{ color: '#c084fc', fontWeight: '700', letterSpacing: '2px', fontSize: '0.9rem', background: 'rgba(192, 132, 252, 0.1)', padding: '5px 15px', borderRadius: '20px' }}>
            FITUR LENGKAP
          </span>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: '800', marginTop: '20px', marginBottom: '20px' }}>
            Lebih Dari Sekadar <br/> <span className="title-gradient">Pencatat Pengeluaran</span>
          </h1>
          <p style={{ color: '#e9d5ff', maxWidth: '700px', margin: '0 auto 60px', fontSize: '1.2rem', lineHeight: 1.6 }}>
            SmartBudget dirancang dengan teknologi terbaru untuk membantu Anda mengelola uang, bukan hanya mencatatnya.
          </p>

          {/* Grid Fitur */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', textAlign: 'left' }}>
            {list.map((item, index) => (
              <div key={index} className="glass-card feature-card">
                <div className="icon-box">{item.icon}</div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '12px', color: 'white' }}>{item.title}</h3>
                <p style={{ color: '#e9d5ff', lineHeight: '1.7' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === SECTION 2: CARA HEMAT (SAVINGS SHOWCASE) === */}
      <section style={{ padding: '80px 0', background: 'rgba(0,0,0,0.2)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'white' }}>Cari Tahu Kebocoran Uangmu</h2>
            <p style={{ color: '#e9d5ff' }}>Analisis kebiasaanmu agar bisa menabung lebih banyak.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            {[
              { icon: <Coffee size={40} />, title: "Jajan Kopi", desc: "Kurangi jajan kopi harian, hemat hingga 1 juta/bulan." },
              { icon: <ShoppingBag size={40} />, title: "Belanja Impulsif", desc: "Setel limit belanja online agar tidak boncos di tanggal muda." },
              { icon: <CreditCard size={40} />, title: "Langganan", desc: "Lacak langganan aplikasi yang jarang kamu pakai." }
            ].map((item, i) => (
              <div key={i} className="glass-card" style={{ textAlign: 'center' }}>
                <div style={{ background: 'rgba(255,255,255,0.1)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: '#c084fc' }}>
                  {item.icon}
                </div>
                <h3 style={{ fontSize: '1.5rem', color: 'white', marginBottom: '10px' }}>{item.title}</h3>
                <p style={{ color: '#e9d5ff' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === SECTION 3: ANALYTICS & BUDGETING DEEP DIVE === */}
      <section style={{ padding: '100px 0' }}>
        <div className="container">
          {/* Highlight 1 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '60px', flexWrap: 'wrap-reverse', marginBottom: '100px' }}>
            <div style={{ flex: 1, minWidth: '300px' }}>
              <div className="glass-card" style={{ padding: '40px', background: 'linear-gradient(145deg, rgba(76, 29, 149, 0.8), rgba(46, 16, 101, 0.6))', border: '1px solid rgba(255,255,255,0.1)' }}>
                {['Makan & Minum', 'Transportasi', 'Investasi'].map((cat, i) => (
                  <div key={i} style={{ marginBottom: '25px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', color: '#fff', fontWeight: '600' }}>
                      <span>{cat}</span><span>{i === 2 ? '100%' : i === 1 ? '40%' : '70%'}</span>
                    </div>
                    <div style={{ height: '12px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', overflow: 'hidden' }}>
                      <div style={{ width: i === 2 ? '100%' : i === 1 ? '40%' : '70%', height: '100%', background: i === 2 ? '#10b981' : i === 1 ? '#3b82f6' : '#f43f5e', borderRadius: '10px' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ flex: 1, minWidth: '300px' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '20px' }}>Sistem Amplop Digital</h2>
              <p style={{ fontSize: '1.1rem', color: '#e9d5ff', lineHeight: '1.8', marginBottom: '30px' }}>
                Atur pos-pos pengeluaran Anda dengan mudah. Pisahkan uang jajan, tagihan, dan tabungan agar arus kas tetap positif.
              </p>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {['Notifikasi budget limit', 'Fleksibel ubah budget', 'Visualisasi warna-warni'].map((point, i) => (
                  <li key={i} style={{ display: 'flex', gap: '15px', marginBottom: '15px', color: 'white', fontWeight: '500', alignItems: 'center' }}>
                    <CheckCircle size={20} color="#10b981" /> {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Highlight 2 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '60px', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '300px' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '20px' }}>Analisis Mendalam</h2>
              <p style={{ fontSize: '1.1rem', color: '#e9d5ff', lineHeight: '1.8', marginBottom: '30px' }}>
                Fitur analitik kami memberitahu kebiasaan belanja Anda yang sebenarnya dalam bentuk grafik yang indah.
              </p>
              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                <div className="stat-box-hover" style={{ background: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.1)', minWidth: '140px' }}>
                  <h4 style={{ color: '#c084fc', fontSize: '1.8rem', margin: 0, fontWeight: '800' }}>+25%</h4>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#94a3b8' }}>Hemat Bulan Ini</p>
                </div>
                <div className="stat-box-hover" style={{ background: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.1)', minWidth: '140px' }}>
                  <h4 style={{ color: '#10b981', fontSize: '1.8rem', margin: 0, fontWeight: '800' }}>Aman</h4>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#94a3b8' }}>Kondisi Keuangan</p>
                </div>
              </div>
            </div>
            <div style={{ flex: 1, minWidth: '300px', display: 'flex', justifyContent: 'center' }}>
               <div style={{ position: 'relative', width: '320px', height: '320px', borderRadius: '50%', background: 'conic-gradient(#a855f7 0% 40%, #7c3aed 40% 70%, #c084fc 70% 100%)', boxShadow: '0 0 50px rgba(124, 58, 237, 0.4)', padding: '20px' }}>
                 <div style={{ width: '100%', height: '100%', background: '#2e1065', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', position: 'relative' }}>
                   <span style={{ fontSize: '0.9rem', color: '#e9d5ff', marginBottom: '5px' }}>Total Pengeluaran</span>
                   <span style={{ fontSize: '2rem', fontWeight: '800', color: 'white' }}>Rp 4.5jt</span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* === SECTION 4: SECURITY & SYNC (Banner Footer) === */}
      <section style={{ padding: '80px 0', background: 'linear-gradient(to right, #4c1d95, #2e1065)', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap', marginBottom: '50px' }}>
            {[
              { icon: <Smartphone size={24} color="#fff" />, title: "Multi-Device", desc: "HP, Tablet, Laptop" },
              { icon: <Cloud size={24} color="#fff" />, title: "Cloud Sync", desc: "Data Real-time" },
              { icon: <ShieldCheck size={24} color="#fff" />, title: "Privasi Aman", desc: "Enkripsi 256-bit" }
            ].map((item, i) => (
              <div key={i} className="icon-feature" style={{ display: 'flex', alignItems: 'center', gap: '15px', background: 'rgba(0,0,0,0.3)', padding: '15px 30px', borderRadius: '16px', minWidth: '220px' }}>
                <div style={{ background: '#7c3aed', padding: '10px', borderRadius: '12px', display: 'flex' }}>{item.icon}</div>
                <div style={{ textAlign: 'left' }}>
                  <h4 style={{ margin: 0, fontSize: '1rem', color: 'white', fontWeight: '700' }}>{item.title}</h4>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: '#d8b4fe' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          
          <h3 style={{ fontSize: '2rem', marginBottom: '30px', fontWeight: '800' }}>Siap Mengelola Uang Lebih Baik?</h3>
          <a href="https://smartbudget.wasmer.app/registrasi.php" target="_blank" rel="noopener noreferrer">
            <button className="btn-glow" style={{ padding: '15px 40px', fontSize: '1.1rem' }}>Coba Gratis Sekarang</button>
          </a>
        </div>
      </section>

    </div>
  );
};

export default Features;
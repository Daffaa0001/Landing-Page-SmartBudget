import { UserPlus, Wallet, PenTool, BarChart3, TrendingUp, PieChart, Lightbulb } from 'lucide-react';

const Steps = () => {
  // Data Langkah (Timeline)
  const steps = [
    { 
      icon: <UserPlus size={28} />, 
      title: "1. Daftar Akun Gratis", 
      desc: "Cukup gunakan email Google Anda. Tidak perlu KTP atau data sensitif lainnya. Dalam 30 detik, akun Anda siap digunakan." 
    },
    { 
      icon: <Wallet size={28} />, 
      title: "2. Buat Pos Anggaran", 
      desc: "Tentukan batas pengeluaran untuk Makan, Transport, dan Hiburan. Metode 'Amplop Digital' ini mencegah Anda boros di awal bulan." 
    },
    { 
      icon: <PenTool size={28} />, 
      title: "3. Catat Transaksi", 
      desc: "Setiap kali belanja, catat di aplikasi. Input super cepat, kurang dari 3 detik! Bisa dilakukan secara offline juga." 
    },
    { 
      icon: <BarChart3 size={28} />, 
      title: "4. Pantau Grafik Otomatis", 
      desc: "Lihat visualisasi pengeluaran Anda. Grafik lingkaran dan batang akan memberitahu kategori mana yang paling menguras dompet." 
    },
    { 
      icon: <TrendingUp size={28} />, 
      title: "5. Evaluasi & Tumbuh", 
      desc: "Setiap akhir bulan, SmartBudget memberikan 'Insight'. Lihat sisa uang Anda dan alokasikan ke tabungan impian." 
    }
  ];

  return (
    <div style={{ background: '#2e1065', minHeight: '100vh', color: 'white' }}>
      
      {/* === URUTAN 1: EDUKASI METODE 50/30/20 (PALING ATAS) === */}
      <section style={{ paddingTop: '160px', paddingBottom: '80px' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '50px', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '300px' }}>
              <span style={{ color: '#c084fc', fontWeight: 'bold', letterSpacing: '1px' }}>RAHASIA SMARTBUDGET</span>
              <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '20px', marginTop: '10px' }}>
                Menggunakan Prinsip <br/> <span style={{ color: '#a855f7' }}>50 / 30 / 20</span>
              </h2>
              <p style={{ color: '#e9d5ff', lineHeight: '1.8', fontSize: '1.1rem' }}>
                Aplikasi kami dirancang berdasarkan metode pengelolaan uang yang paling populer di dunia. Kami membantu Anda membagi pemasukan secara otomatis ke dalam 3 pos utama agar hidup lebih seimbang.
              </p>
              <div style={{ marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <PieChart color="#10b981" /> 
                  <div><strong style={{ color: 'white' }}>50% Kebutuhan:</strong> <span style={{ color: '#e9d5ff' }}>Makan, Kos, Listrik.</span></div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <PieChart color="#f59e0b" /> 
                  <div><strong style={{ color: 'white' }}>30% Keinginan:</strong> <span style={{ color: '#e9d5ff' }}>Nonton, Jajan, Hobi.</span></div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <PieChart color="#3b82f6" /> 
                  <div><strong style={{ color: 'white' }}>20% Tabungan:</strong> <span style={{ color: '#e9d5ff' }}>Dana Darurat & Investasi.</span></div>
                </div>
              </div>
            </div>
            
            <div style={{ flex: 1, minWidth: '300px', display: 'flex', justifyContent: 'center' }}>
              {/* Visualisasi Donut Chart */}
              <div style={{ position: 'relative', width: '300px', height: '300px', borderRadius: '50%', background: 'conic-gradient(#10b981 0% 50%, #f59e0b 50% 80%, #3b82f6 80% 100%)', boxShadow: '0 0 60px rgba(124, 58, 237, 0.4)' }}>
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '180px', height: '180px', background: '#2e1065', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                  <span style={{ fontSize: '2rem', fontWeight: '800', color: 'white' }}>100%</span>
                  <span style={{ color: '#a78bfa', fontSize: '0.9rem' }}>Terkelola</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === URUTAN 2: TIPS SUKSES (GRID CARDS) === */}
      <section style={{ padding: '80px 0', background: 'rgba(0,0,0,0.2)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800' }}>Tips Agar Konsisten</h2>
            <p style={{ color: '#e9d5ff' }}>Kunci keberhasilan aplikasi ini ada di tangan Anda.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
            {[
              { title: "Catat Langsung", text: "Jangan menunda. Catat pengeluaran maksimal 5 menit setelah transaksi agar tidak lupa." },
              { title: "Review Mingguan", text: "Luangkan waktu 10 menit di hari Minggu untuk melihat grafik pengeluaran mingguanmu." },
              { title: "Jujur pada Diri", text: "Catat sekecil apapun pengeluaran, termasuk biaya parkir. Uang receh seringkali jadi 'kebocoran halus'." }
            ].map((tip, i) => (
              <div key={i} className="glass-card feature-card" style={{ textAlign: 'center', padding: '30px' }}>
                <div style={{ background: 'rgba(255,255,255,0.1)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                  <Lightbulb size={30} color="#fbbf24" />
                </div>
                <h3 style={{ color: 'white', marginBottom: '10px' }}>{tip.title}</h3>
                <p style={{ color: '#e9d5ff', fontSize: '0.95rem' }}>{tip.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === URUTAN 3: TIMELINE LANGKAH (PALING BAWAH) === */}
      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '15px', color: 'white' }}>
              Mudah Dimulai, <br/> <span className="title-gradient">Dampak Besar</span>
            </h2>
            <p style={{ color: '#e9d5ff', maxWidth: '600px', margin: '0 auto' }}>
              Ikuti langkah sederhana ini untuk mengubah kekacauan finansial menjadi keteraturan yang menenangkan.
            </p>
          </div>

          <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
            {/* Garis Tengah */}
            <div style={{ position: 'absolute', left: '28px', top: '0', bottom: '0', width: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}></div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '50px' }}>
              {steps.map((item, index) => (
                <div key={index} style={{ display: 'flex', gap: '30px', position: 'relative' }}>
                  <div style={{ 
                    width: '60px', height: '60px', borderRadius: '50%', 
                    background: 'linear-gradient(135deg, #a855f7, #7c3aed)', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', flexShrink: 0, zIndex: 2,
                    boxShadow: '0 0 20px rgba(124, 58, 237, 0.5)', border: '4px solid #2e1065' 
                  }}>
                    {item.icon}
                  </div>
                  <div className="glass-card feature-card" style={{ flex: 1, padding: '25px', marginTop: '-10px' }}>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: '700', color: 'white', marginBottom: '10px' }}>{item.title}</h3>
                    <p style={{ color: '#e9d5ff', lineHeight: '1.7', margin: 0 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Steps;
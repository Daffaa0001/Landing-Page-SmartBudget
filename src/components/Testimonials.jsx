import { Star, Quote, Heart, Award, ThumbsUp } from 'lucide-react';

const Testimonials = () => {
  // Data Review
  const reviews = [
    { 
      name: "Putri A.", role: "Mahasiswa", 
      text: "Tampilan SmartBudget enak banget dilihat. Dark modenya bikin mata gak sakit pas nyatet pengeluaran malem-malem. Fitur gratisnya udah lebih dari cukup!" 
    },
    { 
      name: "Dimas R.", role: "Freelancer", 
      text: "Fitur Target Tabungan ngebantu banget buat beli laptop baru. Gue jadi tau pos mana yang harus dihemat. Makasih SmartBudget!" 
    },
    { 
      name: "Siti N.", role: "Ibu Rumah Tangga", 
      text: "Simpel, gak ribet, dan yang paling penting gratis. Saya jadi bisa pantau uang belanja harian dengan mudah tanpa perlu catat di buku." 
    },
    { 
      name: "Budi Santoso", role: "Karyawan Swasta", 
      text: "Dulu gaji selalu habis di tengah bulan. Setelah pakai fitur Anggaran Bulanan, saya jadi lebih disiplin dan cashflow jadi positif terus." 
    },
    { 
      name: "Reza K.", role: "Pemilik UMKM", 
      text: "Awalnya iseng coba, eh ternyata cocok. Laporannya visual banget, jadi saya tau persis kemana uang operasional pergi setiap minggunya." 
    },
    { 
      name: "Anisa W.", role: "First Jobber", 
      text: "Aplikasi keuangan terbaik yang pernah saya coba. Ringan, gak ada iklan yang ganggu, dan sinkronisasinya cepet banget antar HP dan Laptop." 
    },
    { 
      name: "Sarah L.", role: "Content Creator", 
      text: "Sebagai freelancer penghasilan gak tentu, aplikasi ini penyelamat banget buat tracking cashflow. Grafik pemasukannya bikin semangat kerja!" 
    },
    { 
      name: "Bayu P.", role: "Guru Honorer", 
      text: "Fitur mode hematnya nampol banget. Jadi sadar kalau sering jajan printilan yang bikin boros. Sekarang tabungan jadi lebih aman." 
    }
  ];

  return (
    <div style={{ background: '#2e1065', color: 'white', overflowX: 'hidden' }}>
      
      {/* === URUTAN 1: SPOTLIGHT CERITA INSPIRATIF === */}
      {/* Update: Padding diperbesar agar lebih lega */}
      <section style={{ paddingTop: '180px', paddingBottom: '100px', background: 'radial-gradient(circle at top right, rgba(124, 58, 237, 0.15), transparent 40%)' }}>
        <div className="container">
          <div className="glass-card" style={{ 
            background: 'linear-gradient(135deg, rgba(76, 29, 149, 0.6), rgba(46, 16, 101, 0.8))', 
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '50px', // Padding dalam diperbesar
            borderRadius: '30px',
            boxShadow: '0 20px 50px -10px rgba(0,0,0,0.3)'
          }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '60px' }}>
              
              {/* Text Area */}
              <div style={{ flex: 1, minWidth: '300px' }}>
                <div style={{ marginBottom: '25px' }}>
                  <span style={{ 
                    background: 'rgba(251, 191, 36, 0.15)', color: '#fbbf24', 
                    padding: '8px 18px', borderRadius: '50px', 
                    fontSize: '0.85rem', fontWeight: '800', letterSpacing: '1px' 
                  }}>
                    CERITA BULAN INI
                  </span>
                </div>
                
                <h2 style={{ fontSize: '2.2rem', fontWeight: '800', marginBottom: '25px', lineHeight: '1.3' }}>
                  "Saya Melunasi Hutang Kartu Kredit dalam <span style={{ color: '#c084fc' }}>6 Bulan</span>"
                </h2>
                
                <p style={{ color: '#e9d5ff', fontSize: '1.15rem', lineHeight: '1.9', fontStyle: 'italic', marginBottom: '30px' }}>
                  "Awalnya saya skeptis. Tapi fitur 'Anggaran' di SmartBudget benar-benar menampar saya. Saya sadar selama ini 40% gaji habis untuk jajan kopi dan langganan yang tidak perlu. Dengan fitur pengingat dan grafik, saya stop boros dan alihkan uangnya untuk bayar hutang."
                </p>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#fbbf24', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#451a03' }}>RW</div>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '700' }}>Rina Wulandari</h4>
                    <p style={{ color: '#a78bfa', margin: 0, fontSize: '0.9rem' }}>Desainer Grafis, Jakarta</p>
                  </div>
                </div>
              </div>

              {/* Visual Area */}
              <div style={{ flex: 1, minWidth: '300px', display: 'flex', justifyContent: 'center' }}>
                <div style={{ 
                  width: '280px', height: '280px', borderRadius: '50%', 
                  background: 'linear-gradient(135deg, #c084fc 0%, #a855f7 100%)', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', 
                  boxShadow: '0 20px 60px rgba(168, 85, 247, 0.4)',
                  position: 'relative'
                }}>
                  <Heart size={120} color="white" fill="rgba(255,255,255,0.2)" strokeWidth={1.5} />
                  {/* Dekorasi kecil */}
                  <div style={{ position: 'absolute', top: '20px', right: '20px', background: 'white', padding: '10px', borderRadius: '50%' }}>
                    <Quote size={20} color="#7c3aed" fill="#7c3aed" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* === URUTAN 2: GRID TESTIMONI === */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <span style={{ color: '#c084fc', fontWeight: '700', letterSpacing: '2px', fontSize: '0.9rem', textTransform: 'uppercase' }}>Kata Pengguna</span>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginTop: '15px', color: 'white' }}>Mereka Yang Telah Berhemat</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
            {reviews.map((item, i) => (
              <div key={i} className="glass-card feature-card" style={{ 
                display: 'flex', flexDirection: 'column', height: '100%',
                padding: '35px', // Padding lebih lega
                background: 'rgba(255,255,255,0.03)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '25px' }}>
                  <Quote size={32} color="#a855f7" style={{ opacity: 0.3 }} />
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {[1,2,3,4,5].map(star => <Star key={star} size={18} fill="#fbbf24" color="#fbbf24" />)}
                  </div>
                </div>
                
                <p style={{ fontStyle: 'italic', color: '#e9d5ff', marginBottom: '30px', fontSize: '1.05rem', lineHeight: '1.8', flex: 1 }}>
                  "{item.text}"
                </p>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '25px' }}>
                  <div style={{ 
                    width: '50px', height: '50px', borderRadius: '50%', 
                    background: 'linear-gradient(to bottom right, #4c1d95, #7c3aed)', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center', 
                    color: 'white', fontWeight: 'bold', fontSize: '1.1rem',
                    boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
                  }}>
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <h4 style={{ fontWeight: '700', color: '#fff', margin: 0, fontSize: '1rem' }}>{item.name}</h4>
                    <span style={{ fontSize: '0.85rem', color: '#a78bfa', fontWeight: '500' }}>{item.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === URUTAN 3: STATISTIK KEPUASAN === */}
      <section style={{ padding: '120px 0', background: 'linear-gradient(to top, rgba(0,0,0,0.3), transparent)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '60px', color: '#e9d5ff' }}>Bergabung dengan Komunitas Pintar</h2>
          
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '80px' }}>
            
            {/* Stat 1 */}
            <div style={{ transform: 'scale(1)', transition: 'transform 0.3s' }}>
              <div style={{ 
                display: 'flex', justifyContent: 'center', color: '#fbbf24', marginBottom: '20px',
                background: 'rgba(251, 191, 36, 0.1)', width: '80px', height: '80px', borderRadius: '50%',
                alignItems: 'center', margin: '0 auto' 
              }}>
                <ThumbsUp size={40} />
              </div>
              <h3 style={{ fontSize: '3rem', fontWeight: '800', margin: '15px 0 5px', color: 'white' }}>98%</h3>
              <p style={{ color: '#a78bfa', fontSize: '1.1rem' }}>Pengguna Merasa Terbantu</p>
            </div>
            
            {/* Stat 2 */}
            <div>
              <div style={{ 
                display: 'flex', justifyContent: 'center', color: '#c084fc', marginBottom: '20px',
                background: 'rgba(192, 132, 252, 0.1)', width: '80px', height: '80px', borderRadius: '50%',
                alignItems: 'center', margin: '0 auto' 
              }}>
                <Award size={40} />
              </div>
              <h3 style={{ fontSize: '3rem', fontWeight: '800', margin: '15px 0 5px', color: 'white' }}>Top 10</h3>
              <p style={{ color: '#a78bfa', fontSize: '1.1rem' }}>Aplikasi Produktivitas 2025</p>
            </div>

            {/* Stat 3 */}
            <div>
              <div style={{ 
                display: 'flex', justifyContent: 'center', color: '#f43f5e', marginBottom: '20px',
                background: 'rgba(244, 63, 94, 0.1)', width: '80px', height: '80px', borderRadius: '50%',
                alignItems: 'center', margin: '0 auto' 
              }}>
                <Heart size={40} />
              </div>
              <h3 style={{ fontSize: '3rem', fontWeight: '800', margin: '15px 0 5px', color: 'white' }}>50k+</h3>
              <p style={{ color: '#a78bfa', fontSize: '1.1rem' }}>Ulasan Bintang 5</p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default Testimonials;
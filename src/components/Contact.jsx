const Contact = () => {
  return (
    <section style={{ paddingTop: '140px', paddingBottom: '80px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '50px', alignItems: 'start' }}>
          
          <div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '20px' }}>Hubungi Kami</h2>
            <p style={{ color: '#e9d5ff', marginBottom: '30px', fontSize: '1.1rem' }}>
              Punya pertanyaan seputar aplikasi atau ingin memberikan saran? Tim support kami siap membantu Anda 24/7.
            </p>
            <div className="glass-card" style={{ padding: '20px' }}>
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ color: '#c084fc', marginBottom: '5px' }}>Email</h4>
                <p style={{ color: 'white', margin: 0 }}>support@smartbudget.id</p>
              </div>
              <div>
                <h4 style={{ color: '#c084fc', marginBottom: '5px' }}>Alamat</h4>
                <p style={{ color: 'white', margin: 0 }}>Jakarta Selatan, Indonesia</p>
              </div>
            </div>
          </div>

          <div className="glass-card">
            <h3 style={{ marginBottom: '20px' }}>Kirim Pesan</h3>
            <form>
              <input type="text" placeholder="Nama Lengkap" className="input-field" />
              <input type="email" placeholder="Alamat Email" className="input-field" />
              <textarea rows="5" placeholder="Tulis pesan Anda disini..." className="input-field"></textarea>
              <button type="button" className="btn-glow" style={{ width: '100%' }}>Kirim Pesan</button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
const About = () => {
  return (
    <section style={{ paddingTop: '140px', paddingBottom: '80px', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '30px' }}>Tentang SmartBudget</h2>
        <div className="glass-card">
          <p style={{ fontSize: '1.2rem', color: '#e9d5ff', lineHeight: '1.8' }}>
            Kami percaya bahwa <strong>kesehatan finansial</strong> adalah hak setiap orang. 
            SmartBudget hadir untuk menyederhanakan proses pengelolaan uang yang rumit menjadi pengalaman yang menyenangkan dan mudah dipahami, khusus untuk generasi muda Indonesia.
            <br/><br/>
            Dibangun dengan teknologi modern yang aman, cepat, dan transparan.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
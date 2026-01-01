const Footer = () => {
  return (
    <footer style={{ 
      padding: '25px 0', 
      textAlign: 'center', 
      background: '#1e0b4b', // Warna gelap footer
      borderTop: '1px solid rgba(255,255,255,0.05)' 
    }}>
      <div className="container">
        <p style={{ 
          color: '#a78bfa', // Warna teks ungu pudar
          fontSize: '0.9rem', 
          margin: 0,
          fontWeight: '500'
        }}>
          &copy; {new Date().getFullYear()} SmartBudget | Dibuat oleh Tim SmartBudget
        </p>
      </div>
    </footer>
  );
};

export default Footer;
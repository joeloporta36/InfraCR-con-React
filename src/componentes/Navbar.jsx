function Navbar(){
    return(
    <nav className="navbar" role="navigation" aria-label="Navegación principal">

    <a href="../paginprincipal.html" className="nav-brand" aria-label="InfraCR — Ir al inicio">

    
      <div className="nav-logo" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="#2ecc40" strokeWidth="2.2"
            strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
      </div>

      <span className="nav-brand-text">InfraCR</span>
    </a>

   
    <div className="nav-spacer"></div>

   
    <div className="nav-actions">

     
      <a href="#categorias" className="nav-btn nav-ghost">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6-3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>
        </svg>
      </a>

      <a href="#como-funciona" className="nav-btn nav-ghost">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 8v4l3 3"/>
        </svg>
    
      </a>

  
      <div className="nav-sep" aria-hidden="true"></div>

      <a href="../pages/selecion_de_login.html" className="nav-btn nav-outline">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round">
          <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
    
      </a>

  
      <a href="#categorias" className="nav-btn nav-solid">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
            strokeLinecap="round">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </a>
    </div>


    <button
      className="hamburger"
      id="hamburger-btn"
      aria-label="Abrir menú de navegación"
      aria-expanded="false"
      aria-controls="mobile-menu">
      <span></span>
      <span></span>
      <span></span>
    </button>

  </nav>

   );
}
export default Navbar
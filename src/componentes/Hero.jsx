function Hero(){
return(
<section className="hero" aria-label="Sección principal">

    <div className="hero-glow" aria-hidden="true"></div>

    <div className="hero-content">

    <div className="hero-badge">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" aria-hidden="true">
    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
    <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
        </svg>
        CR Plataforma Ciudadana
    </div>


    <h1>
        Ayúdanos a mejorar
        <span className="highlight">nuestro país</span>
    </h1>


    <p className="hero-sub">
        Reporta problemas de infraestructura en tu comunidad.
        Tu reporte llegará a la institución correspondiente
        para acelerar la solución.
    </p>

    <div className="hero-cta">

        <button
          className="btn-primary"
          onClick={() => document.getElementById('categorias')?.scrollIntoView({ behavior: 'smooth' })}
          ariaLabel="Ir a reportar un problema"
          type="button"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
            strokeLinecap="round" aria-hidden="true">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
          Reportar problema
        </button>

        <a href="#categorias" className="btn-secondary">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" aria-hidden="true">
            <path d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6-3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>
        </svg>
        Ver mapa
        </a>

    </div>

    </div>

</section>
)
}
export default Hero
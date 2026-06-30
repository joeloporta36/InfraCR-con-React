
function Hero(){
return(
    <>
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
          aria-label="Ir a reportar un problema"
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


  <div className="stats-strip" role="region" aria-label="Estadísticas de impacto de InfraCR">

   
    <div className="stat-cell reveal">
      <div className="stat-icon-box" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round">
          <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
        </svg>
      </div>
      <div className="stat-info">
       
        <span className="stat-value" data-target="12430">12,430+</span>
        <span className="stat-label">Reportes enviados</span>
      </div>
    </div>

    
    <div className="stat-cell reveal reveal-d1">
      <div className="stat-icon-box" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round">
          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      </div>
      <div className="stat-info">
        <span className="stat-value" data-target="8100">8,100+</span>
        <span className="stat-label">Problemas resueltos</span>
      </div>
    </div>


    <div className="stat-cell reveal reveal-d2">
      <div className="stat-icon-box" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round">
          <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
          <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
        </svg>
      </div>
      <div className="stat-info">
        <span className="stat-value" data-target="82">82</span>
        <span className="stat-label">Municipalidades conectadas</span>
      </div>
    </div>

  
    <div className="stat-cell reveal reveal-d3">
      <div className="stat-icon-box" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round">
          <path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
        </svg>
      </div>
      <div className="stat-info">
        <span className="stat-value" data-target="25000">25,000+</span>
        <span className="stat-label">Ciudadanos activos</span>
      </div>
    </div>

  </div>

   <section className="categories" id="categorias" aria-labelledby="cat-titulo">


    <div className="section-head reveal">
      <span className="eyebrow">¿Qué deseas reportar?</span>
      <h2 className="section-title" id="cat-titulo">Categorías</h2>
    </div>

  
    <div className="cat-grid">


      <div className="cat-card reveal"
           tabIndex="0"
           role="button"
           aria-label="Reportar un problema de semáforos"
           onClick= {() => alert('Próximamente: formulario de reporte para Semáforos')}>
        
        <div className="cat-icon" aria-hidden="true">🚦</div>
        <span className="cat-name">Semáforos</span>
        <span className="cat-desc">Semáforos dañados, mal sincronizados o completamente apagados</span>
        <span className="cat-link" aria-hidden="true">
          Reportar
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
               strokeLinecap="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </span>
      </div>

      <div className="cat-card reveal reveal-d1"
           tabIndex="0"
           role="button"
           aria-label="Reportar un problema de basura"
           onClick= {() => alert('Próximamente: formulario de reporte para Basura')}>
        <div className="cat-icon" aria-hidden="true">🗑️</div>
        <span className="cat-name">Basura</span>
        <span className="cat-desc">Acumulación de desechos en vías públicas, parques o zonas verdes</span>
        <span className="cat-link" aria-hidden="true">
          Reportar
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
               strokeLinecap="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </span>
      </div>

     
      <div className="cat-card reveal reveal-d2"
           tabIndex="0"
           role="button"
           aria-label="Reportar un problema de aceras"
           onClick={() => alert('Próximamente: formulario de reporte para Aceras')}>
        <div className="cat-icon" aria-hidden="true">🚶</div>
        <span className="cat-name">Aceras</span>
        <span className="cat-desc">Aceras rotas, bloqueadas o en mal estado para peatones</span>
        <span className="cat-link" aria-hidden="true">
          Reportar
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
               strokeLinecap="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </span>
      </div>

   
      <div className="cat-card reveal reveal-d3"
           tabIndex="0"
           role="button"
           aria-label="Reportar un problema de calles"
           onClick= {() => alert('Próximamente: formulario de reporte para Calles')}>
        <div className="cat-icon" aria-hidden="true">🛣️</div>
        <span className="cat-name">Calles</span>
        <span className="cat-desc">Huecos, hundimientos y deterioro del asfalto en vías públicas</span>
        <span className="cat-link" aria-hidden="true">
          Reportar
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </span>
      </div>

    </div>

  </section>
  </>
)
}
export default Hero
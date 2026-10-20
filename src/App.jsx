import React from 'react';
import './App.css';

export default function App() {
  const whatsappNumber = "5511999999999"; // Coloque seu número aqui com DDD
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Olá,%20Dra.%20Lúcia!%20Gostaria%20de%20agendar%20uma%20consulta.`;

  return (
    <div className="landing-page">
      {/* HEADER / NAVEGAÇÃO */}
      <header className="site-header">
        <div className="container nav-container">
          <a href="#" className="brand-logo">
            Dra. Lúcia Rodrigues
            <span>Psicóloga Clínica • CRP 00/00000</span>
          </a>
          <nav className="nav-links">
            <a href="#sobre">Sobre Mim</a>
            <a href="#especialidades">Especialidades</a>
            <a href="#depoimentos">Depoimentos</a>
          </nav>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-cta header-btn">
            Agendar Sessão
          </a>
        </div>
      </header>

      {/* HERO SECTION COM FOTO DE BACKGROUND */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badges-wrapper">
              <span className="badge-tag">Atendimento Presencial & Online</span>
              <span className="hero-badge-pill">Espaço acolhedor e sigiloso</span>
            </div>

            <h1 className="hero-title">
              Ajudamos você a lidar com suas <em>emoções e desafios</em> em um espaço seguro.
            </h1>
            <p className="hero-subtitle">
              Cuidar da sua saúde emocional é investir em um futuro com mais leveza, equilíbrio e autoconfiança.
            </p>
            <div className="hero-actions">
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-cta">
                Agende sua Sessão
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAIXA DE BENEFÍCIOS */}
      <section className="benefits-bar">
        <div className="container benefits-grid">
          <div className="benefit-item">
            <h4>Sigilo Ético Absoluto</h4>
            <p>Conformidade total com o código de ética do CFP.</p>
          </div>
          <div className="benefit-item">
            <h4>Online ou Presencial</h4>
            <p>Sessões de onde você estiver com total conforto.</p>
          </div>
          <div className="benefit-item">
            <h4>Abordagem Baseada em Evidências</h4>
            <p>Metodologias práticas e validadas cientificamente.</p>
          </div>
        </div>
      </section>

      {/* SEÇÃO SOBRE MIM */}
      <section className="about-section" id="sobre">
        <div className="container about-grid">
          <div className="about-image-wrap">
            <img 
              src="/foto-sobre.png" 
              alt="Acolhimento da Dra. Lúcia Rodrigues"
              className="about-img"
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80'; }}
            />
          </div>
          <div className="about-text">
            <span className="section-tag">Sobre Mim</span>
            <h2 className="section-title">Dra. Lúcia Rodrigues</h2>
            <p className="about-desc">
              Sou psicóloga clínica com vasta experiência no auxílio de pessoas que buscam clareza, superação da ansiedade e resgate de sua autoestima.
            </p>
            <p className="about-desc">
              Minha abordagem é humanizada e personalizada. Entendo que cada história de vida é única, e meu objetivo é oferecer uma escuta sem julgamentos para que você encontre ferramentas práticas para o seu dia a dia.
            </p>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-secondary" style={{ marginTop: '20px' }}>
              Tirar Dúvidas pelo WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* SEÇÃO ESPECIALIDADES */}
    {/* SEÇÃO ESPECIALIDADES */}
      <section className="services-section" id="especialidades">
        <div className="container">
          <div className="section-header-center">
            <span className="badge-tag">Nossos Serviços</span>
            <h2 className="services-title">Áreas de Atuação</h2>
          </div>

          <div className="services-layout">
            {/* CARDS DISPOSTOS DE 2 EM 2 (ESQUERDA) */}
            <div className="services-cards-grid">
              <div className="service-card">
                <h3>Ansiedade & Estresse</h3>
                <p>Manejo de pensamentos acelerados, crises de ansiedade e sobrecarga mental da rotina.</p>
              </div>

              <div className="service-card">
                <h3>Autoestima & Relações</h3>
                <p>Desenvolvimento da autoconfiança, imposição de limites saudáveis e superação de dependência emocional.</p>
              </div>

              <div className="service-card">
                <h3>Depressão & Vazio</h3>
                <p>Acolhimento especializado para momentos de desânimo prolongado e resgate do sentido da vida.</p>
              </div>

              <div className="service-card">
                <h3>Transições & Carreira</h3>
                <p>Suporte em momentos de mudança profissional, perdas, luto e decisões cruciais.</p>
              </div>
            </div>

            {/* FOTO DO LADO DIREITO */}
            <div className="services-image-container">
              <img 
                src="/foto-sessao.jpg" 
                alt="Psicoterapia e acolhimento"
                className="services-img"
                onError={(e) => { 
                  e.target.src = 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=900&q=80'; 
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO DEPOIMENTOS */}
      <section className="testimonials-section" id="depoimentos">
        <div className="container">
          <div className="section-header-center">
            <span className="section-tag">Depoimentos</span>
            <h2 className="section-title">O que dizem os pacientes</h2>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p>"As sessões com a Dra. Lúcia foram um divisor de águas. Consegui controlar minha ansiedade e retomar a tranquilidade no trabalho."</p>
              <span>— Mariana S., Paciente Online</span>
            </div>
            <div className="testimonial-card">
              <p>"O acolhimento é impecável. Desde o primeiro encontro me senti ouvida e compreendida de verdade."</p>
              <span>— Carlos E., Paciente Presencial</span>
            </div>
            <div className="testimonial-card">
              <p>"Profissional extremamente humana e pontual. Me ajudou em um momento muito delicado de transição de vida."</p>
              <span>— Juliana R., Paciente Online</span>
            </div>
          </div>
        </div>
      </section>

      {/* BANNER FINAL COM CTA */}
      <section className="cta-banner">
        <div className="container cta-container">
          <h2 className="cta-title">Seu próximo passo é simples.</h2>
          <p className="cta-desc">
            Agende uma primeira conversa para alinharmos seus objetivos e encontrarmos o melhor horário para você.
          </p>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-cta">
            Agendar Consulta pelo WhatsApp
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Dra. Lúcia Rodrigues • CRP 00/00000. Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* WHATSAPP FLUTUANTE */}
      <a href={whatsappUrl} target="_blank" rel="noreferrer" className="whatsapp-floating" aria-label="WhatsApp">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.073.377-.044c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.086s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"/>
        </svg>
      </a>
    </div>
  );
}
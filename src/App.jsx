import { useEffect, useState } from 'react';
import './App.css';

const WHATSAPP = '5511999999999'; // número com DDD, só dígitos
const waLink = (msg = 'Olá, Dra. Lúcia! Gostaria de agendar uma primeira conversa.') =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

const AREAS = [
  { title: 'Ansiedade e estresse', text: 'Pensamentos acelerados, crises de ansiedade e a sobrecarga mental da rotina.' },
  { title: 'Autoestima e relações', text: 'Autoconfiança, limites saudáveis e saída de relações de dependência emocional.' },
  { title: 'Depressão e desânimo', text: 'Acolhimento para períodos longos de tristeza, vazio e falta de sentido.' },
  { title: 'Transições e carreira', text: 'Mudanças de trabalho, perdas, luto e decisões difíceis.' },
];

const STEPS = [
  { title: 'Você me chama no WhatsApp', text: 'Conte em poucas palavras o que te traz. Respondo em até um dia útil.' },
  { title: 'Combinamos formato e horário', text: 'Online, por vídeo, ou presencial no consultório. Você escolhe.' },
  { title: 'Primeira conversa', text: 'Cinquenta minutos para entender sua história e decidirmos juntos os próximos passos.' },
];

const QUOTES = [
  { text: 'As sessões foram um divisor de águas. Consegui lidar melhor com a ansiedade e voltei a ter tranquilidade no trabalho.', who: 'Mariana S.', how: 'atendimento online' },
  { text: 'Desde o primeiro encontro me senti ouvida e compreendida de verdade.', who: 'Carlos E.', how: 'atendimento presencial' },
  { text: 'Profissional humana e pontual. Me ajudou num momento muito delicado de mudança.', who: 'Juliana R.', how: 'atendimento online' },
];

const WaIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M16 3.5C9.1 3.5 3.5 9 3.5 15.8c0 2.4.7 4.6 1.9 6.5L3.6 28.5l6.4-1.7a12.6 12.6 0 0 0 6 1.5c6.9 0 12.5-5.5 12.5-12.3S22.9 3.5 16 3.5Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M12.2 9.8c-.3-.6-.6-.6-.9-.6h-.8c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.4 3.6 1.5 3.9c.2.3 2.6 4.1 6.4 5.6 3.2 1.2 3.8 1 4.5.9.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.4-.3-.7-.4l-2.6-1.3c-.3-.1-.6-.2-.9.2l-1.2 1.5c-.2.3-.4.3-.8.1-.4-.2-1.5-.6-2.9-1.8-1.1-1-1.8-2.1-2-2.5-.2-.4 0-.6.2-.7l.6-.7c.2-.2.3-.4.4-.6.1-.3.1-.5 0-.7l-1.2-2.9Z" fill="currentColor" />
  </svg>
);

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const close = () => setMenu(false);

  return (
    <>
      <header className={`top ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="wrap top-row">
          <a href="#inicio" className="brand" onClick={close}>
            <span className="brand-name">Lúcia Rodrigues</span>
            <span className="brand-sub">Psicóloga clínica, CRP 00/00000</span>
          </a>
          <nav className={`nav ${menu ? 'is-open' : ''}`} aria-label="Menu principal">
            <a href="#sobre" onClick={close}>Sobre</a>
            <a href="#atuacao" onClick={close}>Áreas de atuação</a>
            <a href="#como-funciona" onClick={close}>Como funciona</a>
            <a href="#relatos" onClick={close}>Relatos</a>
            <a href={waLink()} className="btn btn-dark nav-cta" target="_blank" rel="noreferrer" onClick={close}>Agendar conversa</a>
          </nav>
          <button className="menu-btn" type="button" aria-expanded={menu} aria-label={menu ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenu((m) => !m)}>
            <span /><span />
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <p className="hero-kicker">Psicoterapia para jovens e adultos, online e presencial</p>
              <h1>Um lugar seguro para entender o que você sente.</h1>
              <p className="lead">
                Cuidar da saúde emocional é abrir espaço para viver com mais leveza, equilíbrio e confiança.
                A gente começa por uma conversa, no seu tempo.
              </p>
              <div className="hero-actions">
                <a href={waLink()} className="btn btn-dark" target="_blank" rel="noreferrer">
                  <WaIcon /> Agendar primeira conversa
                </a>
                <a href="#como-funciona" className="link-arrow">Como funciona</a>
              </div>
            </div>
            <figure className="hero-photo">
              <img src="/img/lucia-sessao-retrato.webp" alt="Dra. Lúcia Rodrigues ouvindo uma paciente durante a sessão" width="1000" height="1500" fetchPriority="high" />
            </figure>
          </div>

          <div className="wrap facts">
            <div>
              <h2>Sigilo</h2>
              <p>Atendimento conforme o Código de Ética do Conselho Federal de Psicologia.</p>
            </div>
            <div>
              <h2>Online ou presencial</h2>
              <p>Sessões por vídeo de onde você estiver, ou no consultório.</p>
            </div>
            <div>
              <h2>Base em evidências</h2>
              <p>Métodos estudados e validados, explicados de forma simples.</p>
            </div>
          </div>
        </section>

        <section className="about" id="sobre">
          <div className="wrap about-grid">
            <figure className="about-photo">
              <img src="/img/lucia-consultorio.webp" alt="Sofá e mesa de centro no consultório" width="1400" height="745" loading="lazy" />
              <figcaption>O consultório, para quem prefere o atendimento presencial.</figcaption>
            </figure>
            <div className="about-text">
              <h2 className="h2">Sou a Lúcia.</h2>
              <p>
                Sou psicóloga clínica e acompanho pessoas que buscam clareza, querem lidar melhor com a ansiedade
                ou recuperar a autoestima.
              </p>
              <p>
                Minha escuta é sem julgamentos. Cada história é única, então o trabalho também é: juntos, encontramos
                ferramentas práticas para o seu dia a dia.
              </p>
              <a href={waLink('Olá, Dra. Lúcia! Tenho algumas dúvidas antes de agendar.')} className="link-arrow" target="_blank" rel="noreferrer">
                Tirar dúvidas pelo WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="areas" id="atuacao">
          <div className="wrap areas-grid">
            <div className="areas-head">
              <h2 className="h2">Áreas de atuação</h2>
              <img src="/img/lucia-anotacoes.webp" alt="Psicóloga fazendo anotações durante a sessão" width="1400" height="934" loading="lazy" />
            </div>
            <dl className="areas-list">
              {AREAS.map((a) => (
                <div key={a.title}>
                  <dt>{a.title}</dt>
                  <dd>{a.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="steps" id="como-funciona">
          <div className="wrap">
            <h2 className="h2">Como funciona</h2>
            <ol className="steps-list">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <span className="step-n" aria-hidden="true">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="quotes" id="relatos">
          <div className="wrap">
            <h2 className="h2">O que dizem os pacientes</h2>
            <div className="quotes-grid">
              {QUOTES.map((q) => (
                <figure key={q.who}>
                  <blockquote>{q.text}</blockquote>
                  <figcaption><strong>{q.who}</strong>, {q.how}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="closing">
          <div className="wrap closing-inner">
            <h2>O próximo passo é uma conversa.</h2>
            <p>Me chame no WhatsApp e encontramos o melhor horário para você.</p>
            <a href={waLink()} className="btn btn-light" target="_blank" rel="noreferrer">
              <WaIcon /> Agendar pelo WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-row">
          <span>© {new Date().getFullYear()} Lúcia Rodrigues, psicóloga clínica. CRP 00/00000.</span>
          <a href="https://site.cfp.org.br/" target="_blank" rel="noreferrer">Conselho Federal de Psicologia</a>
        </div>
      </footer>

      <a href={waLink()} className="wa-float" target="_blank" rel="noreferrer" aria-label="Conversar no WhatsApp">
        <WaIcon size={28} />
      </a>
    </>
  );
}

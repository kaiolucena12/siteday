
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Sparkles,
  CalendarDays,
  MessageCircle,
  Instagram,
  Plus,
  Minus,
  Heart,
  Check
} from 'lucide-react';

import { config } from './config';
import './style.css';

// IMAGEM PRINCIPAL DO SITE
const heroImage = '/imagens/day-hero.png';

// LINK DO SISTEMA DE AGENDAMENTO
const bookingUrl = 'https://daydesign.vercel.app/cliente';

// WHATSAPP
const wa = (
  text = 'Olá, Day! Gostaria de agendar um horário e conhecer os serviços.'
) =>
  `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(text)}`;

// FOTOS DOS SERVIÇOS E GALERIA
const photos = [
  '1610992015762-45dca7fa3a85',
  '1746607242420-12fc2604775d',
  '1519014816548-bf5fe059798b',
  '1680540441735-2cdc020037c8',
  '1632345031435-8727f6897d53',
  '1754799670380-17640d939e32',
  '1754799670410-b282791342c3',
  '1699669646912-1593955f4424'
];

function Photo({ n, alt }: { n: number; alt: string }) {
  const [fallback, setFallback] = useState(false);

  return (
    <img
      className="photo"
      src={
        fallback
          ? `/imagens/day${(n % 4) + 1}.jpg`
          : `https://images.unsplash.com/photo-${photos[n]}?auto=format&fit=crop&w=${n === 5 ? 1400 : 900}&q=85`
      }
      alt={alt}
      loading="lazy"
      onError={() => setFallback(true)}
    />
  );
}

// SERVIÇOS
const services = [
  {
    n: 1,
    title: 'Alongamento em gel',
    desc: 'Comprimento, formato e acabamento que valorizam suas mãos.'
  },
  {
    n: 5,
    title: 'Gel na tips',
    desc: 'Um visual alongado, delicado e leve, com acabamento natural.'
  },
  {
    n: 0,
    title: 'Esmaltação',
    desc: 'Cores que traduzem seu estilo, do clássico ao sofisticado.'
  },
  {
    n: 6,
    title: 'Designs exclusivos',
    desc: 'Detalhes criativos e personalizados para unhas com personalidade.'
  }
];

// GALERIA
const gallery = [
  { n: 0, title: 'Nude sofisticado', cat: 'Naturais' },
  { n: 1, title: 'Degradê delicado', cat: 'Naturais' },
  { n: 2, title: 'Rosa marcante', cat: 'Clássicas' },
  { n: 3, title: 'Rosa & branco', cat: 'Clássicas' },
  { n: 5, title: 'Rosé elegante', cat: 'Naturais' },
  { n: 6, title: 'Detalhes criativos', cat: 'Decoradas' },
  { n: 7, title: 'Toque de cor', cat: 'Clássicas' }
];

// PERGUNTAS FREQUENTES
const faqs = [
  [
    'Como faço para agendar?',
    'Clique em Agende seu horário para acessar nosso sistema de agendamento online. Se tiver dúvidas, entre em contato pelo WhatsApp.'
  ],
  [
    'Quanto custa cada serviço?',
    'Os valores dependem do procedimento e do design escolhido. Solicite seu orçamento pelo WhatsApp.'
  ],
  [
    'Posso enviar uma inspiração?',
    'Sim! Envie uma foto da unha que deseja e converse sobre as possibilidades de reproduzir o estilo.'
  ],
  [
    'Como funciona a manutenção?',
    'O intervalo depende da técnica, do crescimento das unhas e dos cuidados. Converse com a Day para receber orientações.'
  ]
];

// LOGOTIPO
function Brand() {
  return (
    <a
      className="brand"
      href="#inicio"
      aria-label="Day Design início"
    >
      <span>
        DAY<i> design</i>
      </span>

      <small>N A I L &nbsp; S T U D I O</small>
    </a>
  );
}

// APLICAÇÃO PRINCIPAL
function App() {
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState('Todos');
  const [open, setOpen] = useState<number | null>(0);
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <>
      {/* BARRA SUPERIOR */}
      <div className="announcement">
        <Sparkles size={12} />

        BELEZA EM CADA DETALHE

        <span>Atendimento com hora marcada</span>
      </div>

      {/* CABEÇALHO */}
      <header>
        <Brand />

        <nav className={menu ? 'mobile-open' : ''}>
          {[
            ['Serviços', 'servicos'],
            ['Inspirações', 'galeria'],
            ['Experiência', 'experiencia'],
            ['Contato', 'contato']
          ].map(([t, id]) => (
            <a
              key={id}
              href={'#' + id}
              onClick={() => setMenu(false)}
            >
              {t}
            </a>
          ))}
        </nav>

        {/* AGENDAMENTO ONLINE */}
        <a
          className="header-cta"
          href={bookingUrl}
          target="_blank"
          rel="noreferrer"
        >
          Agende seu horário
          <ArrowUpRight size={17} />
        </a>

        <button
          className="menu-toggle"
          aria-label="Menu"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>

      <main id="inicio">

        {/* HERO - PRIMEIRA SEÇÃO */}
        <section className="hero">
          <div className="hero-copy">

            <div className="eyebrow">
              <span />
              DAY DESIGN • NAIL STUDIO
            </div>

            <h1>
              Elegância
              <br />
              até a ponta
              <br />
              <em>dos dedos.</em>
            </h1>

            <p>
              Unhas que revelam sua personalidade. Um acabamento
              delicado, um toque de luxo e um momento inteiramente seu.
            </p>

            <div className="hero-actions">

              {/* AGENDAMENTO ONLINE */}
              <a
                className="button primary"
                href={bookingUrl}
                target="_blank"
                rel="noreferrer"
              >
                Quero minhas unhas
                <ArrowUpRight size={19} />
              </a>

              <a className="text-link" href="#galeria">
                Ver inspirações
                <ArrowRight size={15} />
              </a>
            </div>

            <div className="hero-note">
              <Heart size={19} />
              Seu estilo, nossa arte.
            </div>
          </div>

          <div className="hero-visual">

            {/* FOTO PRINCIPAL DA DAY */}
            <div className="hero-image">
              <img
                className="photo"
                src={heroImage}
                alt="Day Design em seu estúdio de unhas"
                loading="eager"
                fetchPriority="high"
              />
            </div>

            <div className="hero-badge">
              <Sparkles size={19} />
              <span>NOVIDADE</span>
              <strong>Gel na tips</strong>
              <small>Leveza & beleza</small>
            </div>

            <div className="hero-caption">
              <span>THE BEAUTY EDIT</span>
              <em>Detalhes que encantam.</em>
            </div>

          </div>

          <span className="hero-index">
            01 / A BELEZA É PESSOAL
          </span>
        </section>

        {/* FAIXA DE SERVIÇOS */}
        <div className="ribbon">
          {[
            'ALONGAMENTO EM GEL',
            'GEL NA TIPS',
            'ESMALTERIA',
            'NAIL ART'
          ].map(t => (
            <React.Fragment key={t}>
              <span>{t}</span>
              <Sparkles size={15} />
            </React.Fragment>
          ))}
        </div>

        {/* SERVIÇOS */}
        <section id="servicos" className="section">

          <div className="section-heading">
            <div>
              <div className="eyebrow">
                01 — O MENU DE BELEZA
              </div>

              <h2>
                Seu próximo
                <br />
                <em>momento de cuidado.</em>
              </h2>
            </div>

            <p>
              Escolha o procedimento que combina com você.
              Cada detalhe pensado para valorizar sua beleza.
            </p>
          </div>

          <div className="services">
            {services.map((s, i) => (
              <article className="service" key={s.title}>

                {/* CONSULTA DO SERVIÇO PELO WHATSAPP */}
                <a
                  className="service-image"
                  href={wa(
                    `Olá, Day! Gostaria de informações e valores sobre ${s.title}.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Photo
                    n={s.n}
                    alt={`Inspiração para ${s.title}`}
                  />

                  <span className="number">
                    0{i + 1}
                  </span>

                  <span className="round-arrow">
                    <ArrowUpRight />
                  </span>
                </a>

                <h3>{s.title}</h3>

                <p>{s.desc}</p>

                {/* ATENDIMENTO PERSONALIZADO PELO WHATSAPP */}
                <a
                  className="text-link"
                  href={wa(
                    `Olá, Day! Gostaria de consultar valores e horários para ${s.title}.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  Consultar e agendar
                  <ArrowRight size={14} />
                </a>

              </article>
            ))}
          </div>

        </section>

        {/* EXPERIÊNCIA DAY */}
        <section id="experiencia" className="story">

          <div className="story-image">
            <Photo
              n={4}
              alt="Referência de atendimento de manicure"
            />

            <div className="story-label">
              Um tempo
              <br />
              <em>só seu.</em>
            </div>
          </div>

          <div className="story-copy">

            <div className="eyebrow">
              02 — A EXPERIÊNCIA DAY
            </div>

            <h2>
              Mais que unhas.
              <br />
              <em>
                Uma forma de
                <br />
                se sentir bem.
              </em>
            </h2>

            <p>
              Existe beleza em reservar um momento para você.
              Na Day Design, a proposta é unir estilo, delicadeza
              e atenção aos detalhes em cada atendimento.
            </p>

            <div className="benefits">
              {[
                'Atendimento com hora marcada',
                'Design escolhido com você',
                'Atenção ao acabamento'
              ].map(t => (
                <div key={t}>
                  <Check size={17} />
                  {t}
                </div>
              ))}
            </div>

            {/* AGENDAMENTO ONLINE */}
            <a
              className="button primary"
              href={bookingUrl}
              target="_blank"
              rel="noreferrer"
            >
              Reserve seu momento
              <ArrowUpRight size={18} />
            </a>

          </div>
        </section>

        {/* GALERIA DE INSPIRAÇÕES */}
        <section id="galeria" className="section gallery">

          <div className="section-heading">
            <div>
              <div className="eyebrow">
                03 — THE NAIL EDIT
              </div>

              <h2>
                Encontre a sua
                <br />
                <em>próxima inspiração.</em>
              </h2>
            </div>

            <p>
              Da beleza minimalista aos detalhes que roubam
              a cena. Escolha seu favorito.
            </p>
          </div>

          <div
            className="tabs"
            role="group"
            aria-label="Filtrar inspirações"
          >
            {[
              'Todos',
              'Naturais',
              'Clássicas',
              'Decoradas'
            ].map(t => (
              <button
                key={t}
                className={filter === t ? 'active' : ''}
                aria-pressed={filter === t}
                onClick={() => setFilter(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="gallery-grid">

            {gallery
              .filter(g => filter === 'Todos' || g.cat === filter)
              .map(g => (
                <button
                  className="gallery-card"
                  key={g.n}
                  onClick={() => setSelected(g.n)}
                >
                  <Photo n={g.n} alt={g.title} />

                  <span>
                    {g.title}
                    <ArrowUpRight size={18} />
                  </span>
                </button>
              ))}

          </div>

          <div className="gallery-foot">
            <small>
              Imagens de inspiração ilustrativas, não representam
              necessariamente trabalhos da Day Design.
            </small>

            <a
              className="text-link"
              href={config.instagram}
              target="_blank"
              rel="noreferrer"
            >
              <Instagram size={17} />
              Conheça nosso Instagram
              <ArrowUpRight size={15} />
            </a>
          </div>

        </section>

        {/* CHAMADA PARA DESIGN PERSONALIZADO */}
        <section className="manifesto">

          <Sparkles size={24} />

          <h2>
            Seu estilo é único.
            <br />
            <em>Suas unhas também podem ser.</em>
          </h2>

          {/* WHATSAPP */}
          <a
            className="button outline"
            href={wa(
              'Olá, Day! Gostaria de conversar sobre um design personalizado para minhas unhas.'
            )}
            target="_blank"
            rel="noreferrer"
          >
            Vamos criar o seu design
            <ArrowUpRight size={18} />
          </a>

        </section>

        {/* PERGUNTAS FREQUENTES */}
        <section className="section faq">

          <div>
            <div className="eyebrow">
              04 — TUDO O QUE VOCÊ PRECISA SABER
            </div>

            <h2>
              Antes do seu
              <br />
              <em>primeiro horário.</em>
            </h2>
          </div>

          <div>
            {faqs.map(([q, a], i) => (
              <div className="question" key={q}>

                <button
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  {q}

                  {open === i
                    ? <Minus size={18} />
                    : <Plus size={18} />
                  }
                </button>

                {open === i && <p>{a}</p>}

              </div>
            ))}
          </div>

        </section>

        {/* CONTATO E AGENDAMENTO */}
        <section className="contact" id="contato">

          <div className="eyebrow">
            05 — É A SUA VEZ
          </div>

          <h2>
            O seu próximo
            <br />
            <em>momento de beleza.</em>
          </h2>

          <p>
            Escolha seu estilo, encontre o melhor horário
            e reserve seu momento de beleza.
          </p>

          {/* BOTÕES DE AGENDAMENTO E WHATSAPP */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '15px'
            }}
          >

            {/* AGENDAMENTO ONLINE */}
            <a
              className="button light"
              href={bookingUrl}
              target="_blank"
              rel="noreferrer"
            >
              <CalendarDays size={20} />
              Agendar meu horário
              <ArrowUpRight size={18} />
            </a>

            {/* ATENDIMENTO PELO WHATSAPP */}
            <a
              className="button outline"
              href={wa(
                'Olá, Day! Gostaria de tirar algumas dúvidas sobre os serviços.'
              )}
              target="_blank"
              rel="noreferrer"
              style={{
                color: '#fff4e7',
                borderColor: '#e7b9b6'
              }}
            >
              <MessageCircle size={20} />
              Fale pelo WhatsApp
              <ArrowUpRight size={18} />
            </a>

          </div>

          <span className="phone">
            {config.telefone}
          </span>

          <div className="contact-note">
            <CalendarDays size={16} />
            Atendimento com hora marcada
          </div>

        </section>

      </main>

      {/* RODAPÉ */}
      <footer>

        <Brand />

        <p>Seu estilo, nossa arte.</p>

        <a
          href={config.instagram}
          target="_blank"
          rel="noreferrer"
        >
          <Instagram size={20} />
          @d4ynaildesigner
        </a>

        <small>
          © {new Date().getFullYear()} Day Design.
          Todos os direitos reservados.
        </small>

      </footer>

      {/* WHATSAPP FLUTUANTE */}
      <a
        className="floating"
        href={wa(
          'Olá, Day! Gostaria de conhecer melhor os seus serviços.'
        )}
        target="_blank"
        rel="noreferrer"
        aria-label="Fale com a Day pelo WhatsApp"
      >
        <MessageCircle size={26} />
      </a>

      {/* MODAL DA GALERIA */}
      {selected !== null && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-label="Inspiração de unhas"
          onClick={() => setSelected(null)}
        >

          <div
            className="modal-inner"
            onClick={e => e.stopPropagation()}
          >

            <button
              className="close"
              aria-label="Fechar"
              onClick={() => setSelected(null)}
            >
              <X />
            </button>

            <Photo
              n={selected}
              alt="Inspiração selecionada"
            />

            <h3>
              {gallery.find(g => g.n === selected)?.title}
            </h3>

            {/* ENVIAR INSPIRAÇÃO PELO WHATSAPP */}
            <a
              className="button primary"
              href={wa(
                `Olá, Day! Gostei da inspiração ${gallery.find(g => g.n === selected)?.title} e gostaria de saber mais sobre esse design.`
              )}
              target="_blank"
              rel="noreferrer"
            >
              Quero esse estilo
              <ArrowUpRight size={18} />
            </a>

          </div>
        </div>
      )}

    </>
  );
}

createRoot(
  document.getElementById('root')!
).render(<App />);

import { useRef, useState } from 'react';
import Icon from './Icon.jsx';

const BASE = import.meta.env.BASE_URL;

const TEAM = [
  { role: 'Director Ejecutivo General', name: 'Alexi Flores', badge: 'Al mando de todo' },
  { role: 'Director Ejecutivo General', name: 'Cristian Navarrete', badge: 'Al mando de todo' },
  { role: 'Área técnica, diseño y comunicaciones', name: 'José Alonso' },
  { role: 'Encargada de área audiovisual y redes sociales', name: 'Valentina Navarrete' },
  { role: 'Iluminación y goma', name: 'Luis Mellado' },
  { role: 'Entrevistas y farándula', name: 'Benjamín Pérez' },
  { role: 'Alumno en práctica', name: 'David Flores' },
  { role: 'Junior de los gerentes', name: 'Javier Flores' },
];

const PHOTOS = [
  {
    src: `${BASE}ayc1.jpeg`,
    alt: 'Alexi y Cristian con lentes de sol y los brazos cruzados, posando frente a una pared de madera',
    position: '50% 22%',
  },
  {
    src: `${BASE}ayc2.jpeg`,
    alt: 'Alexi y Cristian con lentes de sol, uno con la mano en el mentón y el otro cubriéndose la boca',
    position: '50% 26%',
  },
  {
    src: `${BASE}ayc3.jpeg`,
    alt: 'Alexi y Cristian sentados en un sofá, con lentes de sol, mirando el celular y hablando por teléfono',
    position: '56% 50%',
  },
];

export default function Producer() {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);
  const total = PHOTOS.length;

  const goTo = (next) => setIndex((next + total) % total);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 40) return;
    goTo(deltaX < 0 ? index + 1 : index - 1);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(index + 1);
    }
  };

  return (
    <section id="productora" className="section producer">
      <div className="container section__inner">
        <div className="section__head">
          <div className="section__head-copy">
            <span className="eyebrow">Productora Oficial</span>
            <h2 className="section__title">AyC · Alexi y Cristian</h2>
          </div>
          <p className="section__lead">
            La productora independiente detrás de los Bomberitos Awards.
          </p>
        </div>

        <div className="producer__grid">
          <div className="producer__copy">
            <div className="producer__identity">
              <img
                src={`${BASE}ayclogo.png`}
                alt="Logo de la productora AyC"
                className="producer__logo"
                width="88"
                height="88"
                loading="lazy"
                decoding="async"
              />
              <div className="producer__identity-copy">
                <p className="producer__name">Productora AyC</p>
                <p className="producer__byline">Alexi y Cristian · Productora oficial</p>
              </div>
            </div>

            <p className="producer__text">
              Productora independiente especializada en eventos de alto impacto, presupuestos
              cuestionables y experiencias inolvidables. Transformamos reuniones familiares en
              acontecimientos de categoría internacional, combinando profesionalismo, creatividad y
              una admirable fe en que todo saldrá bien.
            </p>

            <p className="producer__text">
              Tras una breve pausa institucional —posterior a ciertos desacuerdos durante nuestras
              celebraciones de Fiestas Patrias—, regresamos con más entusiasmo, nuevas energías y la
              misma improvisación de siempre.
            </p>

            <div className="producer__team">
              <span className="eyebrow">Equipo de trabajo</span>
              <dl className="producer__team-list">
                {TEAM.map((member) => (
                  <div key={member.name} className="producer__team-row">
                    <dt className="producer__team-role">
                      {member.role}
                      {member.badge && <span className="producer__team-badge">{member.badge}</span>}
                    </dt>
                    <dd className="producer__team-name">{member.name}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="producer__motto">
              La excelencia es nuestra meta; la improvisación, nuestra metodología.
            </p>
          </div>

          <div
            className="carousel"
            role="group"
            aria-roledescription="carrusel"
            aria-label="Fotos de la productora AyC"
            onKeyDown={handleKeyDown}
          >
            <div
              className="carousel__viewport"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="carousel__track"
                style={{ transform: `translateX(-${index * 100}%)` }}
              >
                {PHOTOS.map((photo, photoIndex) => (
                  <figure
                    key={photo.src}
                    className="carousel__slide"
                    aria-hidden={photoIndex !== index}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="carousel__img"
                      style={{ objectPosition: photo.position }}
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                    />
                  </figure>
                ))}
              </div>

              <span className="carousel__counter" aria-hidden="true">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>

              <button
                type="button"
                className="carousel__nav carousel__nav--prev"
                aria-label="Foto anterior"
                onClick={() => goTo(index - 1)}
              >
                <Icon name="chevron_left" />
              </button>
              <button
                type="button"
                className="carousel__nav carousel__nav--next"
                aria-label="Foto siguiente"
                onClick={() => goTo(index + 1)}
              >
                <Icon name="chevron_right" />
              </button>
            </div>

            <div className="carousel__dots">
              {PHOTOS.map((photo, photoIndex) => (
                <button
                  key={photo.src}
                  type="button"
                  className={`carousel__dot${photoIndex === index ? ' carousel__dot--active' : ''}`}
                  aria-label={`Ver foto ${photoIndex + 1} de ${total}`}
                  aria-current={photoIndex === index ? 'true' : undefined}
                  onClick={() => goTo(photoIndex)}
                />
              ))}
            </div>

            <p className="sr-only" aria-live="polite">
              Foto {index + 1} de {total}: {PHOTOS[index].alt}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import crest from '../assets/crest.png';
import Countdown from './Countdown.jsx';
import Icon from './Icon.jsx';

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container">
        <Countdown />

        <div className="hero__inner">
          <div className="hero__content">
            <span className="hero__badge" role="status">
              <span className="hero__badge-dot" aria-hidden="true" />
              Año Nuevo · The Flores Family
            </span>

            <h1 className="hero__title">La Gala Más Seria para los Premios Más Absurdos</h1>

            <p className="hero__text">
              Despedimos el año con nuestro paseo familiar y cerramos la jornada en{' '}
              <strong>Miami Rulo</strong> con alfombra dorada, etiqueta sobria y los esperados
              Bomberitos Awards.
            </p>

            <div className="hero__actions">
              <a href="#premios" className="btn btn--primary">
                <Icon name="emoji_events" className="btn__icon" />
                Ver Categorías y Votar
              </a>
              <a href="#paseo-gala" className="btn btn--ghost">
                Itinerario del Día
              </a>
            </div>
          </div>

          <div className="hero__crest">
            <div className="hero__crest-inner">
              <div className="hero__crest-frame">
                <img
                  src={crest}
                  alt="Emblema oficial de Bomberitos Awards - The Flores Family"
                  className="hero__crest-img"
                />
              </div>

              <dl className="hero__meta">
                <div className="hero__meta-item">
                  <dt>Fecha</dt>
                  <dd>31 de Diciembre</dd>
                </div>
                <div className="hero__meta-item hero__meta-item--end">
                  <dt>Sede Oficial</dt>
                  <dd>Miami Rulo</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

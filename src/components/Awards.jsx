import { awards } from '../data/awards.js';
import Icon from './Icon.jsx';

export default function Awards({ votes, votedCount, onVote }) {
  return (
    <section id="premios" className="section">
      <div className="container section__inner">
        <div className="section__head">
          <div className="section__head-copy">
            <div className="awards__eyebrow-row">
              <span className="eyebrow">Categorías Oficiales</span>
              <span className="awards__counter" role="status" aria-live="polite">
                {votedCount} / {awards.length} votos
              </span>
            </div>
            <h2 className="section__title">Lista de Premios Meme</h2>
          </div>
          <p className="section__lead">
            Selecciona a tu favorito en cada categoría. Los ganadores recibirán su trofeo en la gala
            de Miami Rulo.
          </p>
        </div>

        <div className="awards__grid">
          {awards.map((award) => (
            <article key={award.id} className="award-card" data-category-id={award.id}>
              <div className="award-card__body">
                <header className="award-card__header">
                  <span className="award-card__category">
                    {award.number} · {award.category}
                  </span>
                  <Icon name={award.icon} className="award-card__icon" />
                </header>
                <h3 className="award-card__title">{award.title}</h3>
                <p className="award-card__text">{award.description}</p>
              </div>

              <div
                className="award-card__options"
                role="group"
                aria-label={`Votar por ${award.title}`}
              >
                {award.nominees.map((nominee) => {
                  const isSelected = votes[award.id] === nominee;
                  return (
                    <button
                      key={nominee}
                      type="button"
                      className={`vote-btn${isSelected ? ' vote-btn--selected' : ''}`}
                      aria-pressed={isSelected}
                      onClick={() => onVote(award.id, nominee)}
                    >
                      {nominee}
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

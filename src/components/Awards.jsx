import { awards } from '../data/awards.js';
import Icon from './Icon.jsx';

export default function Awards() {
  return (
    <section id="premios" className="section">
      <div className="container section__inner">
        <div className="section__head">
          <div className="section__head-copy">
            <div className="awards__eyebrow-row">
              <span className="eyebrow">Categorías Oficiales</span>
              <span className="awards__counter">{awards.length} categorías</span>
            </div>
            <h2 className="section__title">Lista de Premios Meme</h2>
          </div>
          <p className="section__lead">
            Estas son las categorías oficiales de esta edición. Los ganadores recibirán su trofeo
            en la gala de Miami Rulo.
          </p>
        </div>

        <div className="awards__grid">
          {awards.map((award) => (
            <article key={award.id} className="award-card" data-category-id={award.id}>
              <header className="award-card__header">
                <span className="award-card__category">Categoría {award.number}</span>
                <Icon name={award.icon} className="award-card__icon" />
              </header>
              <h3 className="award-card__title">{award.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

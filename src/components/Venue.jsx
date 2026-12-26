import Icon from './Icon.jsx';

export default function Venue() {
  return (
    <section id="sede" className="venue">
      <div className="container venue__inner">
        <div className="venue__copy">
          <span className="eyebrow">Sede de la Ceremonia</span>
          <h2 className="section__title">Miami Rulo</h2>
          <p className="venue__text">
            Al finalizar el paseo, toda la familia se reúne en nuestra sede oficial para la gala de
            clausura. Recuerda llegar con tu mejor atuendo negro y dorado (o al menos sin tierra del
            paseo).
          </p>
        </div>

        <div className="venue__card">
          <div className="venue__card-header">
            <span className="eyebrow">Ficha de Acceso</span>
            <Icon name="verified" className="venue__verified" />
          </div>

          <dl className="venue__list">
            <div className="venue__row">
              <dt>Locación</dt>
              <dd>Miami Rulo</dd>
            </div>
            <div className="venue__row">
              <dt>Apertura de puertas</dt>
              <dd className="venue__time">20:30 hrs</dd>
            </div>
            <div className="venue__row">
              <dt>Etiqueta</dt>
              <dd className="venue__dress-code">Negro &amp; Dorado</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

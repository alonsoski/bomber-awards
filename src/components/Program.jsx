import Icon from './Icon.jsx';

const moments = [
  {
    icon: 'explore',
    title: '1. El Paseo Familiar',
    time: '10:00 — 17:00',
    text: 'Salida grupal de The Flores Family. Aquí es donde suelen nacer las anécdotas, las caídas épicas y las frases memorables que luego terminan nominadas esa misma noche.',
    tags: ['Punto de encuentro puntual', 'Material para memes'],
  },
  {
    icon: 'trophy',
    title: '2. Gala Bomberitos Awards',
    time: '20:30 — 00:00',
    text: 'Recepción en Miami Rulo, cena de Año Nuevo, lectura oficial de ternas, entrega de estatuillas meme y brindis de medianoche para recibir el año nuevo.',
    tags: ['Discursos de 30 segundos', 'Brindis 00:00'],
  },
];

export default function Program() {
  return (
    <section id="paseo-gala" className="section">
      <div className="container section__inner">
        <div className="section__head">
          <div className="section__head-copy">
            <span className="eyebrow">Programa Oficial</span>
            <h2 className="section__title">Del Paseo de Año Nuevo a la Alfombra Dorada</h2>
          </div>
          <p className="section__lead">
            Dos actos para cerrar el año como se merece: primero la aventura en grupo y luego la
            ceremonia donde nadie se salva de su premio.
          </p>
        </div>

        <div className="program__grid">
          {moments.map((moment) => (
            <article key={moment.title} className="program-card">
              <header className="program-card__header">
                <div className="program-card__title-group">
                  <Icon name={moment.icon} className="program-card__icon" />
                  <h3 className="program-card__title">{moment.title}</h3>
                </div>
                <span className="program-card__time">{moment.time}</span>
              </header>

              <p className="program-card__text">{moment.text}</p>

              <div className="program-card__tags">
                {moment.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

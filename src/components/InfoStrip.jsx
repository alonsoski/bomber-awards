import Icon from './Icon.jsx';

const items = [
  { icon: 'directions_car', label: 'Parte I · Mañana', value: 'El Paseo Familiar' },
  { icon: 'stars', label: 'Parte II · Noche', value: 'Gala y Premiación' },
  { icon: 'location_on', label: 'Lugar', value: 'Miami Rulo' },
  { icon: 'checkroom', label: 'Código de Vestimenta', value: 'Gala Negra y Dorada' },
];

export default function InfoStrip() {
  return (
    <section aria-label="Resumen del evento" className="info-strip">
      <div className="container info-strip__grid">
        {items.map((item) => (
          <div key={item.label} className="info-strip__item">
            <Icon name={item.icon} className="info-strip__icon" />
            <div className="info-strip__copy">
              <span className="info-strip__label">{item.label}</span>
              <span className="info-strip__value">{item.value}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

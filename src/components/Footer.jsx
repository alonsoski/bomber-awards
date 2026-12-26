import Icon from './Icon.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Icon name="star" className="footer__icon" />
          <span>Bomberitos Awards · The Flores Family</span>
        </div>
        <span className="footer__note">Gala de Año Nuevo · Miami Rulo</span>
      </div>
    </footer>
  );
}

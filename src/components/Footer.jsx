export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img
            src={`${import.meta.env.BASE_URL}favicon.png`}
            alt=""
            className="footer__logo"
            width="28"
            height="28"
          />
          <span>Bomberitos Awards · The Flores Family</span>
        </div>
        <div className="footer__credits">
          <span className="footer__note">Producción: AyC · Alexi y Cristian</span>
          <span className="footer__note">© {year} AyC · Todos los derechos reservados</span>
        </div>
      </div>
    </footer>
  );
}

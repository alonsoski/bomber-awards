import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import InfoStrip from './components/InfoStrip.jsx';
import Program from './components/Program.jsx';
import Venue from './components/Venue.jsx';
import Producer from './components/Producer.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="page">
      <Header />

      <main className="page__main">
        <Hero />
        <InfoStrip />
        <Program />
        <Venue />
        <Producer />
      </main>

      <Footer />
    </div>
  );
}

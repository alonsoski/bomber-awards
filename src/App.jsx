import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import InfoStrip from './components/InfoStrip.jsx';
import Program from './components/Program.jsx';
import Venue from './components/Venue.jsx';
import Awards from './components/Awards.jsx';
import Footer from './components/Footer.jsx';
import { awards } from './data/awards.js';

const STORAGE_KEY = 'bomberitos_modern_votes_v1';

function loadVotes() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved && typeof saved === 'object' ? saved : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [votes, setVotes] = useState(loadVotes);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(votes));
    } catch {
      // Sin almacenamiento disponible: los votos viven solo en memoria.
    }
  }, [votes]);

  const handleVote = (categoryId, nominee) => {
    setVotes((previous) => {
      const next = { ...previous };
      if (next[categoryId] === nominee) {
        delete next[categoryId];
      } else {
        next[categoryId] = nominee;
      }
      return next;
    });
  };

  const votedCount = awards.filter((award) => Boolean(votes[award.id])).length;

  return (
    <div className="page">
      <Header />

      <main className="page__main">
        <Hero />
        <InfoStrip />
        <Program />
        <Venue />
        <Awards votes={votes} votedCount={votedCount} onVote={handleVote} />
      </main>

      <Footer />
    </div>
  );
}

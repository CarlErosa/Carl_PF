import BackHome from '../components/BackHome';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Puzzles from '../components/Puzzles';

export const metadata = { title: 'Puzzles' };

export default function PuzzlesPage() {
  return (
    <>
      <Sidebar />
      <Header />
      <main>
        <BackHome />
        <Puzzles />
      </main>
      <Footer />
    </>
  );
}

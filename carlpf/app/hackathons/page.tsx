import Achievements from '../components/Achievements';
import BackHome from '../components/BackHome';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

export const metadata = { title: 'Hackathons' };

export default function HackathonsPage() {
  return (
    <>
      <Sidebar />
      <Header />
      <main>
        <BackHome />
        <Achievements />
      </main>
      <Footer />
    </>
  );
}

import BackHome from '../components/BackHome';
import Experience from '../components/Experience';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

export const metadata = { title: 'Experience' };

export default function ExperiencePage() {
  return (
    <>
      <Sidebar />
      <Header />
      <main>
        <BackHome />
        <Experience showAll />
      </main>
      <Footer />
    </>
  );
}

import Achievements from './components/Achievements';
import Blog from './components/Blog';
import Certifications from './components/Certifications';
import Experience from './components/Experience';
import Footer from './components/Footer';
import GitHubActivity from './components/GitHubActivity';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Sidebar from './components/Sidebar';
import { publishedPosts } from './lib/posts';

export default function Home() {
  return (
    <>
      <Sidebar />
      <Header />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Achievements />
        <GitHubActivity />
        <Certifications />
        {publishedPosts.length > 0 && <Blog />}
      </main>
      <Footer />
    </>
  );
}

import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* TODO 2 (done) */}
        <Route path="/about" element={<About />} />
        {/* TODO 3 (done) */}
        <Route path="/projects" element={<Projects />} />
        {/* TODO 4 (done) — :id is a URL parameter read via useParams() */}
        <Route path="/projects/:id" element={<ProjectDetail />} />
        {/* TODO 5 (done) */}
        <Route path="/contact" element={<Contact />} />
        {/* TODO 6 (done) — the catch-all MUST be last. Routes matches
            top-to-bottom and stops at the first match, so if "*" were
            placed above the other routes it would swallow every URL,
            including valid ones like /about, before they ever got a
            chance to match. */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
}

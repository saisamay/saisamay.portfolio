import { Routes, Route } from 'react-router-dom';
import { PortfolioScroll } from '../PortfolioProjects';
import Navbar from '../desktop/components/Navbar';
import Footer from '../desktop/components/Footer';
import Home from '../desktop/pages/Home';
import Projects from '../desktop/pages/Projects';
import About from '../desktop/pages/About';
import Contact from '../desktop/pages/Contact';

const DesktopApp = () => {
  return (
    <div className="desktop-app-container">
      <Navbar />
      <PortfolioScroll />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:sectionSlug" element={<Projects />} />
        <Route path="/projects/:sectionSlug/:itemSlug" element={<Projects />} />
        <Route path="/publications" element={<Projects publications />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default DesktopApp;

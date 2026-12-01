import { Routes, Route } from 'react-router-dom';
import Home from './pages/public/Home';
import About from './pages/public/About';
import Projects from './pages/public/Projects';
import Contact from './pages/public/Contact';
import NotFound from './pages/public/NotFound';
import { PublicLayout } from './components/public/Layout';
import { AppLoader } from './components/public/AppLoader';

export default function App() {
  return (
    <AppLoader>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AppLoader>
  );
}

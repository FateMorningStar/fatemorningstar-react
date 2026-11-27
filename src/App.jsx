import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Work from './pages/Work.jsx';
import Contact from './pages/Contact.jsx';
import BudgetTracker from './pages/BudgetTracker.jsx';
import './style.css';

export default function App() {
  return <HashRouter>
    <Header />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/work" element={<Work />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/budget-tracker" element={<BudgetTracker />} />
      <Route path="*" element={<Home />} />
    </Routes>
    <Footer />
  </HashRouter>;
}

import Home from './components/Home';
import Navbar from './components/Navbar';
import Contact from './components/Contact';
import Shop from './components/Shop';
import About from './components/About';
import Sales from './components/Sales';
import Footer from './components/Footer';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/sales" element={<Sales/>} />    
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;

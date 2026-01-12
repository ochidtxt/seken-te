import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ShopProvider } from './store/ShopContext';
import Background from './components/layout/Background';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import AddProduct from './pages/AddProduct';
import Cart from './pages/Cart';
import Tracking from './pages/Tracking';
import Footer from './components/layout/Footer';
import { AnimatePresence, motion } from 'framer-motion';

// Wrapper for Page Transitions
const PageWrapper = ({ children }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="w-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

// Inner component to useLocation inside Router
const AppContent = () => {
  return (
    <>
      <Navbar />
      <div className="flex-grow">
        <PageWrapper>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/add" element={<AddProduct />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/tracking" element={<Tracking />} />
          </Routes>
        </PageWrapper>
      </div>
      <Footer />
    </>
  );
};

function App() {
  return (
    <div className="antialiased text-white min-h-screen flex flex-col">
      <ShopProvider>
        <Background>
          <Router>
            <AppContent />
          </Router>
        </Background>
      </ShopProvider>
    </div>
  );
}

export default App;

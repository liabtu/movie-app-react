import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Details from './pages/Details';
import Favorites from './pages/Favorites';
import { translations } from './translations';
import { useAuth } from './AuthContext'; // შემოგვაქვს ავტორიზაციის ჰუკი
import './App.css';

// დამცავი კომპონენტი: თუ მომხმარებელი შესული არაა, ფავორიტების გვერდიდან აგდებს მთავარზე
function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/" />;
}

function App() {
  // --- სთეითები (States) ---
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'ka');
  const [searchTerm, setSearchTerm] = useState('');

  // --- ეფექტები (Side Effects) ---
  useEffect(() => {
    localStorage.setItem('theme', theme);
    localStorage.setItem('lang', lang);
    document.body.className = theme; 
  }, [theme, lang]);

  // --- დამხმარე ფუნქციები ---
  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  const toggleLang = () => setLang(prev => (prev === 'ka' ? 'en' : 'ka'));
  const t = translations[lang];

  return (
    <Router>
      <div className={`App ${theme}`}>
        <Navbar 
          toggleTheme={toggleTheme} 
          theme={theme} 
          toggleLang={toggleLang} 
          lang={lang} 
          t={t} 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
        <main>
          <Routes>
            <Route path="/" element={<Home t={t} lang={lang} searchTerm={searchTerm} />} />
            <Route path="/movie/:id" element={<Details t={t} lang={lang} />} />
            {/* ფავორიტების გვერდი შემოვახვიეთ დამცავი კომპონენტით */}
            <Route 
              path="/favorites" 
              element={
                <ProtectedRoute>
                  <Favorites t={t} lang={lang} />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
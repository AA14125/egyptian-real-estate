import { useState, useEffect } from 'react'
import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'  // Import ScrollToTop
import Home from './pages/Home'
import Properties from './pages/Properties'
import PropertyDetail from './pages/PropertyDetail'
import Favorites from './pages/Favorites'

function App() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  const toggleFavorite = (propertyId) => {
    setFavorites(prev => 
      prev.includes(propertyId)
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    )
  }

  return (
    <LanguageProvider>
      <Router>
        <ScrollToTop />  {/* Add this line */}
        <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 flex flex-col">
          <Navbar favoritesCount={favorites.length} />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route 
                path="/properties" 
                element={
                  <Properties 
                    favorites={favorites} 
                    toggleFavorite={toggleFavorite} 
                  />
                } 
              />
              <Route 
                path="/property/:id" 
                element={
                  <PropertyDetail 
                    favorites={favorites} 
                    toggleFavorite={toggleFavorite} 
                  />
                } 
              />
              <Route 
                path="/favorites" 
                element={
                  <Favorites 
                    favorites={favorites} 
                    toggleFavorite={toggleFavorite} 
                  />
                } 
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  )
}

export default App
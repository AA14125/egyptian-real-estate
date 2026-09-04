import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { FaHome, FaBuilding, FaHeart, FaSearch, FaBars, FaTimes, FaLanguage, FaTag, FaKey } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../data/translations'

function Navbar({ favoritesCount }) {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { language, toggleLanguage } = useLanguage()
  const t = translations[language]

  // Check if we're on the home page
  const isHomePage = location.pathname === '/'

  return (
    <nav className="bg-gradient-to-r from-amber-700 to-orange-700 shadow-lg sticky top-0 z-50" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <FaBuilding className="text-3xl text-amber-200" />
            <div>
              <h1 className="text-white font-bold text-xl leading-tight">
                {language === 'ar' ? 'مصر هومز' : 'EgyptHomes'}
              </h1>
              <p className="text-amber-200 text-xs">
                {language === 'ar' ? 'سوق العقارات' : 'Real Estate Marketplace'}
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Only show Home link if NOT on home page */}
            {!isHomePage && (
              <Link to="/" className="text-white hover:text-amber-200 transition-colors flex items-center">
                <FaHome className="mr-2" /> {t.home}
              </Link>
            )}
            
            {/* For Sale Link */}
            <Link 
              to="/properties?listingType=sale" 
              className="text-white hover:text-amber-200 transition-colors flex items-center"
            >
              <FaTag className="mr-2" /> {language === 'ar' ? 'للبيع' : 'For Sale'}
            </Link>

            {/* For Rent Link */}
            <Link 
              to="/properties?listingType=rent" 
              className="text-white hover:text-amber-200 transition-colors flex items-center"
            >
              <FaKey className="mr-2" /> {language === 'ar' ? 'للإيجار' : 'For Rent'}
            </Link>

            {/* Favorites with Text */}
            <Link to="/favorites" className="text-white hover:text-amber-200 transition-colors relative flex items-center">
              <FaHeart className="text-xl mr-1" />
              <span className="hidden lg:inline">{t.favorites}</span>
              {favoritesCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </Link>

            {/* Language Toggle Button */}
            <button
              onClick={toggleLanguage}
              className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
              title={language === 'en' ? 'Switch to Arabic' : 'Switch to English'}
            >
              <FaLanguage className="text-xl" />
              <span>{language === 'en' ? 'عربي' : 'English'}</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white focus:outlineline-none"
          >
            {isOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              {/* Only show Home link if NOT on home page */}
              {!isHomePage && (
                <Link to="/" className="text-white hover:text-amber-200 transition-colors flex items-center">
                  <FaHome className="mr-2" /> {t.home}
                </Link>
              )}
              
              <Link to="/properties?listingType=sale" className="text-white hover:text-amber-200 transition-colors flex items-center">
                <FaTag className="mr-2" /> {language === 'ar' ? 'للبيع' : 'For Sale'}
              </Link>
              
              <Link to="/properties?listingType=rent" className="text-white hover:text-amber-200 transition-colors flex items-center">
                <FaKey className="mr-2" /> {language === 'ar' ? 'للإيجار' : 'For Rent'}
              </Link>
              
              <Link to="/favorites" className="text-white hover:text-amber-200 transition-colors flex items-center">
                <FaHeart className="mr-2" /> {t.favorites} ({favoritesCount})
              </Link>
              
              <button
                onClick={toggleLanguage}
                className="bg-white/20 text-white px-4 py-2 rounded-lg transition-colors flex items-center"
              >
                <FaLanguage className="mr-2" /> {language === 'en' ? 'العربية' : 'English'}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaHome, FaBuilding, FaHeart, FaBars, FaTimes, FaLanguage, FaTag, FaKey } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../data/translations'

function Navbar({ favoritesCount }) {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const { language, toggleLanguage } = useLanguage()
  const t = translations[language]

  const isHomePage = location.pathname === '/'

  return (
    <nav className="bg-gradient-to-r from-amber-700 to-orange-700 shadow-lg sticky top-0 z-50" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <FaBuilding className="text-3xl text-amber-200 flex-shrink-0" />
            <div>
              <h1 className="text-white font-bold text-xl leading-tight">
                {language === 'ar' ? 'بيوت مصر' : 'EgyptHomes'}
              </h1>
              <p className="text-amber-200 text-xs">
                {language === 'ar' ? 'سوق العقارات' : 'Real Estate Marketplace'}
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {!isHomePage && (
              <Link to="/" className="text-white hover:text-amber-200 transition-colors flex items-center gap-2">
                <FaHome className="flex-shrink-0" /> {t.home}
              </Link>
            )}
            
            <Link to="/properties?listingType=sale" className="text-white hover:text-amber-200 transition-colors flex items-center gap-2">
              <FaTag className="flex-shrink-0" /> {language === 'ar' ? 'للبيع' : 'For Sale'}
            </Link>

            <Link to="/properties?listingType=rent" className="text-white hover:text-amber-200 transition-colors flex items-center gap-2">
              <FaKey className="flex-shrink-0" /> {language === 'ar' ? 'للإيجار' : 'For Rent'}
            </Link>

            <Link to="/favorites" className="text-white hover:text-amber-200 transition-colors relative flex items-center gap-2">
              <FaHeart className="text-xl flex-shrink-0" />
              <span className="hidden lg:inline">{t.favorites}</span>
              {favoritesCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </Link>

            <button
              onClick={toggleLanguage}
              className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
            >
              <FaLanguage className="text-xl flex-shrink-0" />
              <span>{language === 'en' ? 'عربي' : 'English'}</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white focus:outline-none"
          >
            {isOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col gap-3">
              {!isHomePage && (
                <Link to="/" className="text-white hover:text-amber-200 transition-colors flex items-center gap-2">
                  <FaHome className="flex-shrink-0" /> {t.home}
                </Link>
              )}
              
              <Link to="/properties?listingType=sale" className="text-white hover:text-amber-200 transition-colors flex items-center gap-2">
                <FaTag className="flex-shrink-0" /> {language === 'ar' ? 'للبيع' : 'For Sale'}
              </Link>
              
              <Link to="/properties?listingType=rent" className="text-white hover:text-amber-200 transition-colors flex items-center gap-2">
                <FaKey className="flex-shrink-0" /> {language === 'ar' ? 'للإيجار' : 'For Rent'}
              </Link>
              
              <Link to="/favorites" className="text-white hover:text-amber-200 transition-colors flex items-center gap-2">
                <FaHeart className="flex-shrink-0" /> {t.favorites} ({favoritesCount})
              </Link>
              
              <button
                onClick={toggleLanguage}
                className="bg-white/20 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
              >
                <FaLanguage className="flex-shrink-0" /> {language === 'en' ? 'العربية' : 'English'}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
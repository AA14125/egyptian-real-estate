import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaHome, FaBuilding, FaHeart, FaSearch, FaBars, FaTimes, FaLanguage } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../data/translations'

function Navbar({ favoritesCount }) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()
  const { language, toggleLanguage } = useLanguage()
  const t = translations[language]

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      navigate(`/properties?search=${searchTerm}`)
      setSearchTerm('')
    }
  }

  return (
    <nav className="bg-gradient-to-r from-amber-700 to-orange-700 shadow-lg sticky top-0 z-50" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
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

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-white hover:text-amber-200 transition-colors flex items-center">
              <FaHome className="mr-2" /> {t.home}
            </Link>
            <Link to="/properties" className="text-white hover:text-amber-200 transition-colors flex items-center">
              <FaBuilding className="mr-2" /> {t.properties}
            </Link>
            <Link to="/about" className="text-white hover:text-amber-200 transition-colors">
              {t.about}
            </Link>
            <Link to="/contact" className="text-white hover:text-amber-200 transition-colors">
              {t.contact}
            </Link>
            
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-white/20 text-white placeholder-white/70 rounded-lg px-4 py-2 pr-10 focus:outline-none focus:bg-white/30 transition-colors w-48"
              />
              <button type="submit" className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white">
                <FaSearch />
              </button>
            </form>

            <Link to="/favorites" className="text-white hover:text-amber-200 transition-colors relative">
              <FaHeart className="text-xl" />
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

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white focus:outline-none"
          >
            {isOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              <Link to="/" className="text-white hover:text-amber-200 transition-colors">{t.home}</Link>
              <Link to="/properties" className="text-white hover:text-amber-200 transition-colors">{t.properties}</Link>
              <Link to="/about" className="text-white hover:text-amber-200 transition-colors">{t.about}</Link>
              <Link to="/contact" className="text-white hover:text-amber-200 transition-colors">{t.contact}</Link>
              <Link to="/favorites" className="text-white hover:text-amber-200 transition-colors">
                {t.favorites} ({favoritesCount})
              </Link>
              <button
                onClick={toggleLanguage}
                className="bg-white/20 text-white px-4 py-2 rounded-lg transition-colors"
              >
                {language === 'en' ? 'العربية' : 'English'}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
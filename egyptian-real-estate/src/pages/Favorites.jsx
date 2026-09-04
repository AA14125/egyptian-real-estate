import { Link } from 'react-router-dom'
import { FaHeart, FaArrowLeft } from 'react-icons/fa'
import { properties } from '../data/properties'
import PropertyCard from '../components/PropertyCard'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../data/translations'

function Favorites({ favorites, toggleFavorite }) {
  const { language } = useLanguage()
  const t = translations[language]
  const favoriteProperties = properties.filter(p => favorites.includes(p.id))

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">{t.myFavorites}</h1>
        <p className="text-gray-600">
          {favoriteProperties.length} {t.savedProperties}
        </p>
      </div>

      {favoriteProperties.length === 0 ? (
        <div className="text-center py-16">
          <FaHeart className="text-6xl text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            {t.noFavoritesYet}
          </h2>
          <p className="text-gray-500 mb-8">
            {t.startBrowsing}
          </p>
          <Link to="/properties" className="btn-primary">
            <FaArrowLeft className="inline mr-2" />
            {t.browseProperties}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {favoriteProperties.map(property => (
            <PropertyCard
              key={property.id}
              property={property}
              isFavorite={true}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorites
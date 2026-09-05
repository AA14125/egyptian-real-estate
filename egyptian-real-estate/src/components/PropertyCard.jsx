import { Link } from 'react-router-dom'
import { FaHeart, FaRegHeart, FaBed, FaBath, FaRuler, FaTag, FaKey } from 'react-icons/fa'
import { MdLocationOn } from 'react-icons/md'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../data/translations'

function PropertyCard({ property, isFavorite, onToggleFavorite }) {
  const { language } = useLanguage()
  const t = translations[language]

  const getTitle = () => {
    if (typeof property.title === 'object') {
      return property.title[language] || property.title.en
    }
    return property.title
  }

  const getCityName = (city) => {
    const cityMap = {
      'Cairo': t.cairo,
      'Alexandria': t.alexandria,
      'Giza': t.giza,
      'Luxor': t.luxor,
      'Aswan': t.aswan,
      'Sharm El Sheikh': t.sharmElSheikh
    }
    return cityMap[city] || city
  }

  const getTypeName = (type) => {
    const typeMap = {
      'Apartment': t.apartment,
      'Villa': t.villa,
      'Penthouse': t.penthouse,
      'Duplex': t.duplex,
      'Studio': t.studio
    }
    return typeMap[type] || type
  }

  const getPriceDisplay = () => {
    if (property.listingType === 'rent') {
      return `${property.price.toLocaleString()} EGP / ${language === 'ar' ? 'شهرياً' : 'month'}`
    }
    return `${property.price.toLocaleString()} EGP`
  }

  return (
    <div className="card group relative flex flex-col">
      <button
        onClick={() => onToggleFavorite(property.id)}
        className="absolute top-4 right-4 z-10 bg-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform"
      >
        {isFavorite ? (
          <FaHeart className="text-red-500 text-xl" />
        ) : (
          <FaRegHeart className="text-gray-500 text-xl" />
        )}
      </button>
      
      <div className="relative overflow-hidden">
        <img 
          src={property.image} 
          alt={getTitle()}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/600x400?text=No+Image'
          }}
        />
        
        <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-semibold text-white flex items-center gap-1 ${
          property.listingType === 'sale' 
            ? 'bg-green-600' 
            : 'bg-blue-600'
        }`}>
          {property.listingType === 'sale' ? (
            <>
              <FaTag className="text-xs" />
              {language === 'ar' ? 'للبيع' : 'For Sale'}
            </>
          ) : (
            <>
              <FaKey className="text-xs" />
              {language === 'ar' ? 'للإيجار' : 'For Rent'}
            </>
          )}
        </span>
        
        <div className="absolute bottom-4 left-4 bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {getTypeName(property.type)}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-3 min-h-[2.5rem]">
          <span className="text-2xl font-bold text-amber-600">
            {getPriceDisplay()}
          </span>
        </div>
        
        <h3 className="text-xl font-semibold text-gray-800 mb-2 line-clamp-2 min-h-[3.5rem]">
          {getTitle()}
        </h3>
        
        <p className="text-gray-600 mb-4 flex items-center text-sm min-h-[1.5rem]">
          <MdLocationOn className="mr-1 text-red-500 flex-shrink-0" />
          {getCityName(property.location)}
        </p>
        
        <div className="flex justify-between items-center text-sm text-gray-500 mb-4 pb-4 border-b border-gray-100">
          <span className="flex items-center">
            <FaBed className="mr-1 text-amber-600" /> {property.bedrooms} {t.bedrooms}
          </span>
          <span className="flex items-center">
            <FaBath className="mr-1 text-amber-600" /> {property.bathrooms} {t.bathrooms}
          </span>
          <span className="flex items-center">
            <FaRuler className="mr-1 text-amber-600" /> {property.area} m²
          </span>
        </div>
        
        <Link 
          to={`/property/${property.id}`} 
          className="btn-secondary w-full block text-center mt-auto"
        >
          {t.viewDetails}
        </Link>
      </div>
    </div>
  )
}

export default PropertyCard
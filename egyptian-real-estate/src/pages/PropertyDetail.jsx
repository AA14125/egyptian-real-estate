import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { FaHeart, FaRegHeart, FaBed, FaBath, FaRuler, FaPhone, FaEnvelope, FaMapMarkerAlt, FaTag, FaKey } from 'react-icons/fa'
import { properties } from '../data/properties'
import ImageGallery from '../components/ImageGallery'
import AmenitiesList from '../components/AmenitiesList'
import PropertyMap from '../components/PropertyMap'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../data/translations'

function PropertyDetail({ favorites, toggleFavorite }) {
  const { id } = useParams()
  const property = properties.find(p => p.id === Number(id))
  const { language } = useLanguage()
  const t = translations[language]

  if (!property) {
    return (
      <div className="text-center py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">{t.propertyNotFound}</h2>
        <Link to="/properties" className="btn-primary">{t.backToProperties}</Link>
      </div>
    )
  }

  const images = property.images && property.images.length > 0 
    ? property.images 
    : [property.image]

  const getTitle = () => {
    if (typeof property.title === 'object') {
      return property.title[language] || property.title.en
    }
    return property.title
  }

  const getDescription = () => {
    if (typeof property.description === 'object') {
      return property.description[language] || property.description.en
    }
    return property.description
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

  const getPriceDisplay = () => {
    if (property.listingType === 'rent') {
      return `${property.price.toLocaleString()} EGP / ${language === 'ar' ? 'شهرياً' : 'month'}`
    }
    return `${property.price.toLocaleString()} EGP`
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Breadcrumb */}
      <div className="mb-6">
        <Link to="/" className="text-amber-600 hover:text-amber-700">{t.home}</Link>
        <span className="mx-2 text-gray-400">/</span>
        <Link to="/properties" className="text-amber-600 hover:text-amber-700">{t.properties}</Link>
        <span className="mx-2 text-gray-400">/</span>
        <span className="text-gray-600">{getTitle()}</span>
      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Image Gallery */}
        <ImageGallery images={images} title={getTitle()} />

        <div className="p-6 md:p-8">
          {/* Title and Price Section */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              {/* Listing Type Badge */}
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-2 ${
                property.listingType === 'sale' 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-blue-100 text-blue-700'
              }`}>
                {property.listingType === 'sale' 
                  ? (language === 'ar' ? 'للبيع' : 'For Sale')
                  : (language === 'ar' ? 'للإيجار' : 'For Rent')
                }
              </span>
              
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{getTitle()}</h1>
              <p className="text-gray-600 flex items-center text-lg">
                <FaMapMarkerAlt className="mr-2 text-red-500" />
                {getCityName(property.location)}
              </p>
            </div>
            <div className="text-left md:text-right mt-4 md:mt-0">
              <p className="text-3xl md:text-4xl font-bold text-amber-600 mb-2">
                {getPriceDisplay()}
              </p>
              <button
                onClick={() => toggleFavorite(property.id)}
                className="text-gray-500 hover:text-red-500 transition-colors"
              >
                {favorites.includes(property.id) ? (
                  <span className="flex items-center"><FaHeart className="mr-2 text-red-500" /> {t.savedToFavorites}</span>
                ) : (
                  <span className="flex items-center"><FaRegHeart className="mr-2" /> {t.saveToFavorites}</span>
                )}
              </button>
            </div>
          </div>

          {/* Key Details */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-amber-50 p-4 rounded-lg text-center">
              <FaBed className="text-2xl md:text-3xl text-amber-600 mx-auto mb-2" />
              <p className="font-semibold text-gray-800">{property.bedrooms}</p>
              <p className="text-sm text-gray-600">{t.bedrooms}</p>
            </div>
            <div className="bg-amber-50 p-4 rounded-lg text-center">
              <FaBath className="text-2xl md:text-3xl text-amber-600 mx-auto mb-2" />
              <p className="font-semibold text-gray-800">{property.bathrooms}</p>
              <p className="text-sm text-gray-600">{t.bathrooms}</p>
            </div>
            <div className="bg-amber-50 p-4 rounded-lg text-center">
              <FaRuler className="text-2xl md:text-3xl text-amber-600 mx-auto mb-2" />
              <p className="font-semibold text-gray-800">{property.area} m²</p>
              <p className="text-sm text-gray-600">{t.area}</p>
            </div>
            <div className="bg-amber-50 p-4 rounded-lg text-center">
              <FaPhone className="text-2xl md:text-3xl text-amber-600 mx-auto mb-2" />
              <p className="font-semibold text-gray-800">{language === 'ar' ? 'تواصل' : 'Contact'}</p>
              <p className="text-sm text-gray-600">{language === 'ar' ? 'الوكيل' : 'Agent'}</p>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">{t.description}</h2>
            <p className="text-gray-600 leading-relaxed">{getDescription()}</p>
          </div>

          {/* Map Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              {language === 'ar' ? 'موقع العقار' : 'Property Location'}
            </h2>
            <div className="rounded-lg overflow-hidden border border-gray-200">
              <PropertyMap 
                coordinates={property.coordinates}
                location={getCityName(property.location)}
                title={getTitle()}
              />
            </div>
            <p className="text-sm text-gray-500 mt-2">
              <FaMapMarkerAlt className="inline mr-1 text-red-500" />
              {getCityName(property.location)}
            </p>
          </div>

          {/* Amenities */}
          {property.amenities && property.amenities.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">{t.amenities}</h2>
              <AmenitiesList amenities={property.amenities} />
            </div>
          )}

          {/* Contact Agent */}
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">{t.contactAgent}</h2>
            <div className="flex flex-col md:flex-row gap-4">
              <button className="btn-primary flex items-center justify-center">
                <FaPhone className="mr-2" /> {t.callAgent}
              </button>
              <button className="btn-secondary flex items-center justify-center">
                <FaEnvelope className="mr-2" /> {t.sendEmail}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PropertyDetail
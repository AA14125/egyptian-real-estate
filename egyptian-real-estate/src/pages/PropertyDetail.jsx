import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { FaHeart, FaRegHeart, FaBed, FaBath, FaRuler, FaPhone, FaEnvelope, FaMapMarkerAlt, FaLayerGroup, FaWhatsapp, FaTimes, FaPaintRoller, FaCouch } from 'react-icons/fa'
import { properties } from '../data/properties'
import ImageGallery from '../components/ImageGallery'
import AmenitiesList from '../components/AmenitiesList'
import PropertyMap from '../components/PropertyMap'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../data/translations'

function PropertyDetail({ favorites, toggleFavorite }) {
  const { id } = useParams()
  const property = properties.find(p => p.id === Number(id))
  const [showPhone, setShowPhone] = useState(false)
  const [showEmail, setShowEmail] = useState(false)
  const { language } = useLanguage()
  const t = translations[language]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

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

  // Translate finishingType
  const getFinishing = () => {
    if (!property.finishingType) return null
    
    const finishingTranslations = {
      'finished': { en: 'Finished', ar: 'مشطبة' },
      'semi-finished': { en: 'Semi-Finished', ar: 'نصف تشطيب' },
      'unfinished': { en: 'Unfinished', ar: 'على الطوب' }
    }
    
    const translation = finishingTranslations[property.finishingType]
    return translation ? translation[language] : property.finishingType
  }

  // Translate furnishingStatus
  const getFurnishing = () => {
    if (!property.furnishingStatus) return null
    
    const furnishingTranslations = {
      'furnished': { en: 'Furnished', ar: 'مفروشة' },
      'semi-furnished': { en: 'Semi-Furnished', ar: 'نصف مفروشة' },
      'unfurnished': { en: 'Unfurnished', ar: 'غير مفروشة' }
    }
    
    const translation = furnishingTranslations[property.furnishingStatus]
    return translation ? translation[language] : property.furnishingStatus
  }

  const ownerPhone = property.ownerPhone || '+20 100 123 4567'
  const ownerEmail = property.ownerEmail || 'owner@egypthomes.com'
  const hasWhatsApp = property.hasWhatsApp !== undefined ? property.hasWhatsApp : true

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
        <ImageGallery images={images} title={getTitle()} />

        <div className="p-6 md:p-8">
          {/* Title and Price Section */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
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
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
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
              <FaLayerGroup className="text-2xl md:text-3xl text-amber-600 mx-auto mb-2" />
              <p className="font-semibold text-gray-800">
                {property.floorNumber || 'N/A'}
              </p>
              <p className="text-sm text-gray-600">
                {language === 'ar' ? 'الطابق' : 'Floor'}
              </p>
            </div>
            {getFinishing() && (
              <div className="bg-amber-50 p-4 rounded-lg text-center">
                <FaPaintRoller className="text-2xl md:text-3xl text-amber-600 mx-auto mb-2" />
                <p className="font-semibold text-gray-800 text-sm">
                  {getFinishing()}
                </p>
                <p className="text-sm text-gray-600">
                  {language === 'ar' ? 'التشطيب' : 'Finishing'}
                </p>
              </div>
            )}
            {getFurnishing() && (
              <div className="bg-amber-50 p-4 rounded-lg text-center">
                <FaCouch className="text-2xl md:text-3xl text-amber-600 mx-auto mb-2" />
                <p className="font-semibold text-gray-800 text-sm">
                  {getFurnishing()}
                </p>
                <p className="text-sm text-gray-600">
                  {language === 'ar' ? 'الفرش' : 'Furnishing'}
                </p>
              </div>
            )}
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

          {/* Contact Owner Section */}
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              {language === 'ar' ? 'تواصل مع المالك' : 'Contact Owner'}
            </h2>
            
            <div className="flex flex-col md:flex-row gap-4">
              <button 
                onClick={() => setShowPhone(!showPhone)}
                className="btn-primary flex items-center justify-center"
              >
                <FaPhone className="mr-2" /> 
                {showPhone ? (
                  <span dir="ltr">{ownerPhone}</span>
                ) : (
                  <span>{language === 'ar' ? 'اتصل بالمالك' : 'Call Owner'}</span>
                )}
              </button>
              
              <button 
                onClick={() => setShowEmail(!showEmail)}
                className="btn-secondary flex items-center justify-center"
              >
                <FaEnvelope className="mr-2" /> 
                {showEmail ? (
                  <span dir="ltr">{ownerEmail}</span>
                ) : (
                  <span>{language === 'ar' ? 'عرض البريد الإلكتروني' : 'Show Email'}</span>
                )}
              </button>
            </div>

            {(showPhone || showEmail) && (
              <div className="mt-4 pt-4 border-t border-amber-200 space-y-3">
                {showPhone && (
                  <div className="flex flex-col gap-2">
                    <p className="text-sm text-gray-600 flex items-center">
                      <FaPhone className="mr-2 text-amber-600" />
                      <span dir="ltr">{ownerPhone}</span>
                    </p>
                    
                    <p className="text-sm flex items-center">
                      {hasWhatsApp ? (
                        <>
                          <FaWhatsapp className="mr-2 text-green-600 text-lg" />
                          <span className="text-green-700 font-medium">
                            {language === 'ar' ? 'متاح على واتساب' : 'Available on WhatsApp'}
                          </span>
                        </>
                      ) : (
                        <>
                          <FaTimes className="mr-2 text-red-500 text-lg" />
                          <span className="text-red-600 font-medium">
                            {language === 'ar' ? 'غير متاح على واتساب' : 'Not available on WhatsApp'}
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                )}
                
                {showEmail && (
                  <p className="text-sm text-gray-600 flex items-center">
                    <FaEnvelope className="mr-2 text-amber-600" />
                    <span dir="ltr">{ownerEmail}</span>
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PropertyDetail
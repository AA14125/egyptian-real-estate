import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaSearch, FaBuilding, FaHome, FaCity, FaLandmark, FaArrowRight, FaTag, FaKey } from 'react-icons/fa'
import { MdLocationOn } from 'react-icons/md'
import { properties } from '../data/properties'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../data/translations'

function Home() {
  const [searchParams, setSearchParams] = useState({
    location: '',
    propertyType: '',
    minPrice: '',
    maxPrice: ''
  })
  const { language } = useLanguage()
  const t = translations[language]

  const featuredProperties = properties.slice(0, 6)

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (searchParams.location) params.append('location', searchParams.location)
    if (searchParams.propertyType) params.append('type', searchParams.propertyType)
    if (searchParams.minPrice) params.append('minPrice', searchParams.minPrice)
    if (searchParams.maxPrice) params.append('maxPrice', searchParams.maxPrice)
    window.location.href = `/properties?${params.toString()}`
  }

  const getTitle = (property) => {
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

  const getPriceDisplay = (property) => {
    if (property.listingType === 'rent') {
      return `${property.price.toLocaleString()} EGP / ${language === 'ar' ? 'شهرياً' : 'month'}`
    }
    return `${property.price.toLocaleString()} EGP`
  }

  return (
    <div dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-amber-900 to-orange-800 text-white">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <FaLandmark className="text-6xl mx-auto mb-6 text-amber-300" />
            <h1 className="text-5xl font-bold mb-4">{t.heroTitle}</h1>
            <p className="text-xl mb-8 text-amber-100">{t.heroSubtitle}</p>
            
            <form onSubmit={handleSearch} className="max-w-4xl mx-auto bg-white rounded-lg shadow-2xl p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">{t.location}</label>
                  <select 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    value={searchParams.location}
                    onChange={(e) => setSearchParams({...searchParams, location: e.target.value})}
                  >
                    <option value="">{t.allLocations}</option>
                    <option value="Cairo">{t.cairo}</option>
                    <option value="Alexandria">{t.alexandria}</option>
                    <option value="Giza">{t.giza}</option>
                    <option value="Luxor">{t.luxor}</option>
                    <option value="Aswan">{t.aswan}</option>
                    <option value="Sharm El Sheikh">{t.sharmElSheikh}</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">{t.propertyType}</label>
                  <select 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    value={searchParams.propertyType}
                    onChange={(e) => setSearchParams({...searchParams, propertyType: e.target.value})}
                  >
                    <option value="">{t.allTypes}</option>
                    <option value="Apartment">{t.apartment}</option>
                    <option value="Villa">{t.villa}</option>
                    <option value="Penthouse">{t.penthouse}</option>
                    <option value="Duplex">{t.duplex}</option>
                    <option value="Studio">{t.studio}</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">{t.minPrice}</label>
                  <input 
                    type="number" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder={t.minPrice}
                    value={searchParams.minPrice}
                    onChange={(e) => setSearchParams({...searchParams, minPrice: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">{t.maxPrice}</label>
                  <input 
                    type="number" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder={t.maxPrice}
                    value={searchParams.maxPrice}
                    onChange={(e) => setSearchParams({...searchParams, maxPrice: e.target.value})}
                  />
                </div>
              </div>
              
              <button type="submit" className="btn-primary mt-4 w-full md:w-auto px-8">
                <FaSearch className="inline mr-2" /> {t.search}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16 bg-gradient-to-b from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">{t.featuredProperties}</h2>
            <p className="text-gray-600">{t.featuredSubtitle}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map(property => (
              <div key={property.id} className="card">
                {/* Image with Badges */}
                <div className="relative">
                  <img 
                    src={property.image} 
                    alt={getTitle(property)}
                    className="w-full h-56 object-cover"
                  />
                  
                  {/* Listing Type Badge (Sale/Rent) */}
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
                  
                  {/* Property Type Badge */}
                  <span className="absolute bottom-4 left-4 bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {getTypeName(property.type)}
                  </span>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-bold text-amber-600">
                      {getPriceDisplay(property)}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{getTitle(property)}</h3>
                  <p className="text-gray-600 mb-4 flex items-center">
                    <MdLocationOn className="mr-1 text-red-500" />
                    {getCityName(property.location)}
                  </p>
                  <div className="flex justify-between text-sm text-gray-500 mb-4">
                    <span>{property.bedrooms} {t.bedrooms}</span>
                    <span>{property.bathrooms} {t.bathrooms}</span>
                    <span>{property.area} m²</span>
                  </div>
                  <Link to={`/property/${property.id}`} className="btn-secondary w-full block text-center">
                    {t.viewDetails} <FaArrowRight className="inline ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/properties" className="btn-primary">
              {t.viewAllProperties}
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">{t.whyChooseUs}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <FaBuilding className="text-5xl text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-800">{t.wideSelection}</h3>
              <p className="text-gray-600">{t.wideSelectionDesc}</p>
            </div>
            <div className="text-center p-6">
              <FaCity className="text-5xl text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-800">{t.primeLocations}</h3>
              <p className="text-gray-600">{t.primeLocationsDesc}</p>
            </div>
            <div className="text-center p-6">
              <FaHome className="text-5xl text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-800">{t.trustedService}</h3>
              <p className="text-gray-600">{t.trustedServiceDesc}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
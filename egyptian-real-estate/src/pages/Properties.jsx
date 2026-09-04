import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FaHeart, FaRegHeart, FaFilter, FaTag, FaKey } from 'react-icons/fa'
import { MdLocationOn } from 'react-icons/md'
import { properties } from '../data/properties'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../data/translations'

function Properties({ favorites, toggleFavorite }) {
  const [filteredProperties, setFilteredProperties] = useState(properties)
  const [filters, setFilters] = useState({
    location: '',
    type: '',
    minPrice: '',
    maxPrice: '',
    sortBy: 'newest',
    listingType: 'all'
  })
  const [showFilters, setShowFilters] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { language } = useLanguage()
  const t = translations[language]

  // Sync filters with URL parameters
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search)
    const listingType = searchParams.get('listingType') || 'all'
    const locationFilter = searchParams.get('location') || ''
    const search = searchParams.get('search') || ''
    const type = searchParams.get('type') || ''
    
    const newFilters = {
      ...filters,
      listingType,
      location: locationFilter,
      search,
      type
    }
    
    setFilters(newFilters)
    applyFilters(newFilters)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search])

  const applyFilters = (filterValues) => {
    let result = [...properties]

    // Filter by listing type
    if (filterValues.listingType && filterValues.listingType !== 'all') {
      result = result.filter(p => p.listingType === filterValues.listingType)
    }

    // Search filter
    if (filterValues.search) {
      result = result.filter(p => {
        const title = typeof p.title === 'object' ? p.title.en : p.title
        const titleAr = typeof p.title === 'object' ? p.title.ar : p.title
        return title.toLowerCase().includes(filterValues.search.toLowerCase()) ||
          titleAr.toLowerCase().includes(filterValues.search.toLowerCase()) ||
          p.location.toLowerCase().includes(filterValues.search.toLowerCase())
      })
    }

    // Location filter
    if (filterValues.location) {
      result = result.filter(p => p.location === filterValues.location)
    }

    // Type filter
    if (filterValues.type) {
      result = result.filter(p => p.type === filterValues.type)
    }

    // Price filters
    if (filterValues.minPrice) {
      result = result.filter(p => p.price >= Number(filterValues.minPrice))
    }
    if (filterValues.maxPrice) {
      result = result.filter(p => p.price <= Number(filterValues.maxPrice))
    }

    // Sorting
    switch (filterValues.sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        result.sort((a, b) => b.price - a.price)
        break
      case 'area':
        result.sort((a, b) => b.area - a.area)
        break
      default:
        result.sort((a, b) => b.id - a.id)
    }

    setFilteredProperties(result)
  }

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    applyFilters(newFilters)
  }

  const handleListingTypeChange = (type) => {
    const newFilters = { ...filters, listingType: type }
    setFilters(newFilters)
    applyFilters(newFilters)
    
    // Update URL
    const searchParams = new URLSearchParams(location.search)
    
    if (type === 'all') {
      searchParams.delete('listingType')
    } else {
      searchParams.set('listingType', type)
    }
    
    const queryString = searchParams.toString()
    const newUrl = queryString ? `/properties?${queryString}` : '/properties'
    
    // Update URL without reloading
    navigate(newUrl, { replace: true })
  }

  const resetFilters = () => {
    const defaultFilters = {
      location: '',
      type: '',
      minPrice: '',
      maxPrice: '',
      sortBy: 'newest',
      listingType: 'all'
    }
    setFilters(defaultFilters)
    setFilteredProperties(properties)
    
    // Clear URL
    navigate('/properties', { replace: true })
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">{t.browseProperties}</h1>
        <p className="text-gray-600">{t.findPerfectHome}</p>
      </div>

      {/* Listing Type Toggle Buttons */}
      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => handleListingTypeChange('all')}
          className={`px-8 py-3 rounded-lg font-semibold transition-all ${
            filters.listingType === 'all'
              ? 'bg-amber-600 text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
          }`}
        >
          {language === 'ar' ? 'الكل' : 'All Properties'}
        </button>
        <button
          onClick={() => handleListingTypeChange('sale')}
          className={`px-8 py-3 rounded-lg font-semibold transition-all flex items-center ${
            filters.listingType === 'sale'
              ? 'bg-green-600 text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
          }`}
        >
          <FaTag className="mr-2" />
          {language === 'ar' ? 'للبيع' : 'For Sale'}
        </button>
        <button
          onClick={() => handleListingTypeChange('rent')}
          className={`px-8 py-3 rounded-lg font-semibold transition-all flex items-center ${
            filters.listingType === 'rent'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
          }`}
        >
          <FaKey className="mr-2" />
          {language === 'ar' ? 'للإيجار' : 'For Rent'}
        </button>
      </div>

      {/* Filters Panel */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <button 
          onClick={() => setShowFilters(!showFilters)}
          className="btn-secondary mb-4"
        >
          <FaFilter className="inline mr-2" /> {showFilters ? t.hideFilters : t.showFilters}
        </button>

        {showFilters && (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm mb-2 text-gray-700">{t.location}</label>
              <select 
                className="input-field"
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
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
              <label className="block text-sm mb-2 text-gray-700">{t.propertyType}</label>
              <select 
                className="input-field"
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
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
              <label className="block text-sm mb-2 text-gray-700">{t.minPrice}</label>
              <input 
                type="number" 
                className="input-field"
                placeholder={t.minPrice}
                value={filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">{t.maxPrice}</label>
              <input 
                type="number" 
                className="input-field"
                placeholder={t.maxPrice}
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">{language === 'ar' ? 'ترتيب حسب' : 'Sort By'}</label>
              <select 
                className="input-field"
                value={filters.sortBy}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              >
                <option value="newest">{language === 'ar' ? 'الأحدث' : 'Newest'}</option>
                <option value="price-low">{language === 'ar' ? 'السعر: من الأقل للأعلى' : 'Price: Low to High'}</option>
                <option value="price-high">{language === 'ar' ? 'السعر: من الأعلى للأقل' : 'Price: High to Low'}</option>
                <option value="area">{language === 'ar' ? 'أكبر مساحة' : 'Largest Area'}</option>
              </select>
            </div>
            <div className="md:col-span-5">
              <button onClick={resetFilters} className="btn-secondary">
                {t.resetFilters}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-600">
          {filteredProperties.length} {t.propertiesFound}
        </p>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProperties.map(property => (
          <div key={property.id} className="card relative">
            <button
              onClick={() => toggleFavorite(property.id)}
              className="absolute top-4 right-4 z-10 bg-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform"
            >
              {favorites.includes(property.id) ? (
                <FaHeart className="text-red-500 text-xl" />
              ) : (
                <FaRegHeart className="text-gray-500 text-xl" />
              )}
            </button>
            <div className="relative">
              <img 
                src={property.image} 
                alt={getTitle(property)}
                className="w-full h-56 object-cover"
              />
              <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-semibold ${
                property.listingType === 'sale' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-blue-600 text-white'
              }`}>
                {property.listingType === 'sale' 
                  ? (language === 'ar' ? 'للبيع' : 'For Sale')
                  : (language === 'ar' ? 'للإيجار' : 'For Rent')
                }
              </span>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-semibold">
                  {getTypeName(property.type)}
                </span>
                <span className="text-xl font-bold text-amber-600">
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
              <Link to={`/property/${property.id}`} className="btn-primary w-full block text-center">
                {t.viewDetails}
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredProperties.length === 0 && (
        <div className="text-center py-16">
          <h3 className="text-2xl font-semibold text-gray-700 mb-4">{t.noPropertiesFound}</h3>
          <p className="text-gray-500">{t.tryAdjustingFilters}</p>
        </div>
      )}
    </div>
  )
}

export default Properties
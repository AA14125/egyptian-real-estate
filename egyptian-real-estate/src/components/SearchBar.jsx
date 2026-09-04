import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaSearch, FaMapMarkerAlt } from 'react-icons/fa'

function SearchBar({ initialValue = '', onSearch }) {
  const [searchTerm, setSearchTerm] = useState(initialValue)
  const [location, setLocation] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (searchTerm) params.append('search', searchTerm)
    if (location) params.append('location', location)
    
    if (onSearch) {
      onSearch(searchTerm, location)
    } else {
      navigate(`/properties?${params.toString()}`)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto">
      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex-1 relative">
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
        
        <div className="relative">
          <FaMapMarkerAlt className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full md:w-48 pl-12 pr-4 py-3 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500 appearance-none"
          >
            <option value="">All Locations</option>
            <option value="Cairo">Cairo</option>
            <option value="Alexandria">Alexandria</option>
            <option value="Giza">Giza</option>
            <option value="Luxor">Luxor</option>
            <option value="Aswan">Aswan</option>
            <option value="Sharm El Sheikh">Sharm El Sheikh</option>
          </select>
        </div>
        
        <button type="submit" className="btn-primary whitespace-nowrap">
          Search
        </button>
      </div>
    </form>
  )
}

export default SearchBar
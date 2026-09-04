import { FaCheckCircle } from 'react-icons/fa'

function AmenitiesList({ amenities }) {
  if (!amenities || amenities.length === 0) {
    return null
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {amenities.map((amenity, index) => (
        <div 
          key={index}
          className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-amber-50 transition-colors"
        >
          <FaCheckCircle className="text-amber-600 mr-3 text-xl flex-shrink-0" />
          <span className="text-gray-700 text-sm">{amenity}</span>
        </div>
      ))}
    </div>
  )
}

export default AmenitiesList
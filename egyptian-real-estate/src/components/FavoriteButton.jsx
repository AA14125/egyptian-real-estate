import { FaHeart, FaRegHeart } from 'react-icons/fa'

function FavoriteButton({ propertyId, isFavorite, onToggle, size = 'normal' }) {
  const sizeClasses = {
    small: 'p-2 text-lg',
    normal: 'p-3 text-xl',
    large: 'p-4 text-2xl'
  }

  return (
    <button
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onToggle(propertyId)
      }}
      className={`bg-white rounded-full shadow-lg hover:scale-110 transition-transform ${sizeClasses[size]}`}
      aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      {isFavorite ? (
        <FaHeart className="text-red-500" />
      ) : (
        <FaRegHeart className="text-gray-500 hover:text-red-500" />
      )}
    </button>
  )
}

export default FavoriteButton
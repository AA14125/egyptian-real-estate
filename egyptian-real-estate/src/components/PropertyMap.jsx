import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { FaMapMarkerAlt } from 'react-icons/fa'

function PropertyMap({ coordinates, location, title }) {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)

  useEffect(() => {
    if (!coordinates || !mapRef.current) return

    // Initialize map only once
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current).setView(
        [coordinates.lat, coordinates.lng],
        15
      )

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(mapInstanceRef.current)
    } else {
      mapInstanceRef.current.setView([coordinates.lat, coordinates.lng], 15)
    }

    // Remove existing markers
    mapInstanceRef.current.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        mapInstanceRef.current.removeLayer(layer)
      }
    })

    // Custom marker icon
    const customIcon = L.divIcon({
      className: 'custom-marker',
      html: `<div style="background-color: #d97706; width: 40px; height: 40px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); display: flex; align-items: center; justify-content: center; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">
              <div style="transform: rotate(45deg); color: white; font-size: 18px;">📍</div>
            </div>`,
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      popupAnchor: [0, -40]
    })

    // Add marker
    L.marker([coordinates.lat, coordinates.lng], { icon: customIcon })
      .addTo(mapInstanceRef.current)
      .bindPopup(`<b>${title}</b><br>${location}`)
      .openPopup()

    // Cleanup on unmount
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [coordinates, location, title])

  if (!coordinates) {
    return (
      <div className="bg-gray-100 p-8 text-center text-gray-500 rounded-lg">
        <FaMapMarkerAlt className="text-4xl mx-auto mb-2" />
        Location coordinates not available
      </div>
    )
  }

  return (
    <div 
      ref={mapRef} 
      style={{ height: '400px', width: '100%', borderRadius: '8px' }}
      className="z-0"
    />
  )
}

export default PropertyMap
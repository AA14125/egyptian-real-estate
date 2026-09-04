import { FaBuilding, FaUsers, FaAward, FaHandshake, FaHome, FaCity } from 'react-icons/fa'

function StatsSection() {
  const stats = [
    { icon: FaBuilding, value: '500+', label: 'Properties Listed' },
    { icon: FaUsers, value: '1000+', label: 'Happy Clients' },
    { icon: FaCity, value: '25+', label: 'Cities Covered' },
    { icon: FaAward, value: '15+', label: 'Years Experience' },
    { icon: FaHome, value: '300+', label: 'Properties Sold' },
    { icon: FaHandshake, value: '98%', label: 'Client Satisfaction' }
  ]

  return (
    <section className="py-16 bg-gradient-to-r from-amber-700 to-orange-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center text-white">
              <stat.icon className="text-4xl mx-auto mb-4 text-amber-200" />
              <h3 className="text-3xl font-bold mb-2">{stat.value}</h3>
              <p className="text-amber-100 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsSection
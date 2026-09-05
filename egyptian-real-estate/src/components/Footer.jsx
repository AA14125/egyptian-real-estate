import { Link } from 'react-router-dom'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaBuilding, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../data/translations'

function Footer() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <footer className="bg-gray-900 text-white mt-auto" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <FaBuilding className="text-3xl text-amber-500" />
              <div>
                <h3 className="font-bold text-xl">
                  {language === 'ar' ? 'مصر هومز' : 'EgyptHomes'}
                </h3>
                <p className="text-gray-400 text-xs">
                  {language === 'ar' ? 'سوق العقارات' : 'Real Estate Marketplace'}
                </p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              {language === 'ar' 
                ? 'شريكك الموثوق في العثور على العقار المثالي في مصر.'
                : 'Your trusted partner in finding the perfect property in Egypt.'}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">{t.quickLinks}</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-amber-500 transition-colors">{t.home}</Link></li>
              <li><Link to="/properties" className="text-gray-400 hover:text-amber-500 transition-colors">{t.properties}</Link></li>
              <li><Link to="/favorites" className="text-gray-400 hover:text-amber-500 transition-colors">{t.favorites}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">{t.contactUs}</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center">
                <FaPhone className="mr-2 text-amber-500 flex-shrink-0" />
                {/* Wrap phone number in span with dir="ltr" */}
                <span dir="ltr" className="inline-block">+20 100 123 4567</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="mr-2 text-amber-500 flex-shrink-0" />
                {/* Email should also be LTR */}
                <span dir="ltr" className="inline-block">info@egypthomes.com</span>
              </li>
              <li className="flex items-center">
                <FaMapMarkerAlt className="mr-2 text-amber-500 flex-shrink-0" />
                {language === 'ar' ? 'القاهرة، مصر' : 'Cairo, Egypt'}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">{t.followUs}</h4>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-amber-600 transition-colors">
                <FaFacebook className="text-xl" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-amber-600 transition-colors">
                <FaTwitter className="text-xl" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-amber-600 transition-colors">
                <FaInstagram className="text-xl" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-amber-600 transition-colors">
                <FaLinkedin className="text-xl" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 EgyptHomes. {t.allRightsReserved}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa'
import ContactForm from '../components/ContactForm'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../data/translations'

function Contact() {
  const { language } = useLanguage()
  const t = translations[language]

  const handleFormSubmit = (formData) => {
    alert(language === 'ar' 
      ? 'شكراً لرسالتك! سنعاود الاتصال بك قريباً.'
      : 'Thank you for your message! We will get back to you soon.')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">{t.contactUs}</h1>
        <p className="text-xl text-gray-600">
          {t.contactSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <FaPhone className="text-3xl text-amber-600 mb-3" />
            <h3 className="font-semibold text-gray-800 mb-2">{t.phone}</h3>
            <p className="text-gray-600">+20 100 123 4567</p>
            <p className="text-gray-600">+20 2 1234 5678</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <FaEnvelope className="text-3xl text-amber-600 mb-3" />
            <h3 className="font-semibold text-gray-800 mb-2">{t.email}</h3>
            <p className="text-gray-600">info@egypthomes.com</p>
            <p className="text-gray-600">support@egypthomes.com</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <FaMapMarkerAlt className="text-3xl text-amber-600 mb-3" />
            <h3 className="font-semibold text-gray-800 mb-2">{t.address}</h3>
            <p className="text-gray-600">
              {language === 'ar' ? '١٢٣ شارع النيل' : '123 Nile Street'}<br />
              {language === 'ar' ? 'الزمالك، القاهرة' : 'Zamalek, Cairo'}<br />
              {language === 'ar' ? 'مصر' : 'Egypt'}
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <FaClock className="text-3xl text-amber-600 mb-3" />
            <h3 className="font-semibold text-gray-800 mb-2">{t.workingHours}</h3>
            <p className="text-gray-600">
              {language === 'ar' ? 'الاثنين - الجمعة: ٩ صباحاً - ٦ مساءً' : 'Monday - Friday: 9:00 AM - 6:00 PM'}
            </p>
            <p className="text-gray-600">
              {language === 'ar' ? 'السبت: ١٠ صباحاً - ٤ مساءً' : 'Saturday: 10:00 AM - 4:00 PM'}
            </p>
            <p className="text-gray-600">
              {language === 'ar' ? 'الأحد: مغلق' : 'Sunday: Closed'}
            </p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">{t.sendMessage}</h2>
            <ContactForm onSubmit={handleFormSubmit} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
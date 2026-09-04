import { FaBuilding, FaUsers, FaAward, FaHandshake } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../data/translations'

function About() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">{t.aboutEgyptHomes}</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          {t.aboutSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">{t.ourStory}</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {language === 'ar' 
              ? 'تأسست EgyptHomes برؤية لإحداث ثورة في سوق العقارات في مصر. ما بدأ كوكالة صغيرة في القاهرة نما ليصبح واحداً من أكثر منصات العقارات موثوقية في البلاد.'
              : 'EgyptHomes was founded with a vision to revolutionize the real estate market in Egypt. What started as a small agency in Cairo has grown into one of the most trusted real estate platforms in the country.'}
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {language === 'ar'
              ? 'على مدى السنوات الخمس عشرة الماضية، ساعدنا آلاف العائلات في العثور على منازل أحلامهم، والمستثمرين في اكتشاف فرص مربحة، وأصحاب العقارات في التواصل مع المشترين المناسبين.'
              : 'Over the past 15 years, we have helped thousands of families find their dream homes, investors discover lucrative opportunities, and property owners connect with the right buyers.'}
          </p>
          <p className="text-gray-600 leading-relaxed">
            {language === 'ar'
              ? 'التزامنا بالشفافية والنزاهة ورضا العملاء جعلنا الخيار الأول لخدمات العقارات في مصر.'
              : 'Our commitment to transparency, integrity, and customer satisfaction has made us the go-to choice for real estate services in Egypt.'}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-amber-50 p-6 rounded-lg text-center">
            <FaBuilding className="text-4xl text-amber-600 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-gray-800">500+</h3>
            <p className="text-gray-600">{t.propertiesListed}</p>
          </div>
          <div className="bg-amber-50 p-6 rounded-lg text-center">
            <FaUsers className="text-4xl text-amber-600 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-gray-800">1000+</h3>
            <p className="text-gray-600">{t.happyClients}</p>
          </div>
          <div className="bg-amber-50 p-6 rounded-lg text-center">
            <FaAward className="text-4xl text-amber-600 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-gray-800">25+</h3>
            <p className="text-gray-600">{language === 'ar' ? 'جائزة' : 'Awards Won'}</p>
          </div>
          <div className="bg-amber-50 p-6 rounded-lg text-center">
            <FaHandshake className="text-4xl text-amber-600 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-gray-800">15+</h3>
            <p className="text-gray-600">{t.yearsExperience}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">{t.ourMission}</h3>
          <p className="text-gray-600 leading-relaxed">
            {language === 'ar'
              ? 'توفير منصة سلسة وشفافة وفعالة لشراء وبيع وتأجير العقارات في مصر، مما يجعل العقارات في متناول الجميع.'
              : 'To provide a seamless, transparent, and efficient platform for buying, selling, and renting properties in Egypt, making real estate accessible to everyone.'}
          </p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">{t.ourVision}</h3>
          <p className="text-gray-600 leading-relaxed">
            {language === 'ar'
              ? 'أن نصبح المنصة الرائدة للعقارات في الشرق الأوسط، ونضع المعيار للابتكار والثقة ورضا العملاء.'
              : 'To become the leading real estate marketplace in the Middle East, setting the standard for innovation, trust, and customer satisfaction.'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default About
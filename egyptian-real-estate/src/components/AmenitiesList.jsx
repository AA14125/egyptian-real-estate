import { 
  FaWifi, 
  FaParking, 
  FaSwimmingPool, 
  FaDumbbell, 
  FaShieldAlt, 
  FaFireExtinguisher, 
  FaSolarPanel, 
  FaCamera, 
  FaTree,
  FaTv, 
  FaSnowflake, 
  FaKey, 
  FaBell, 
  FaCar, 
  FaChild,
  FaBuilding,
  FaHome,
  FaCheckCircle,
  FaGlobe,
  FaWater
} from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'

// Amenity translations
const amenityTranslations = {
  'WiFi': { en: 'WiFi', ar: 'واي فاي' },
  'Internet': { en: 'Internet', ar: 'إنترنت' },
  'Parking': { en: 'Parking', ar: 'موقف سيارات' },
  'Swimming Pool': { en: 'Swimming Pool', ar: 'حمام سباحة' },
  'Gym': { en: 'Gym', ar: 'صالة رياضية' },
  'Security': { en: 'Security', ar: 'أمن' },
  'Elevator': { en: 'Elevator', ar: 'مصعد' },
  'Fire Safety': { en: 'Fire Safety', ar: 'السلامة من الحرائق' },
  'Solar Panels': { en: 'Solar Panels', ar: 'ألواح شمسية' },
  'CCTV': { en: 'CCTV', ar: 'كاميرات مراقبة' },
  'Garden': { en: 'Garden', ar: 'حديقة' },
  'Cable TV': { en: 'Cable TV', ar: 'تلفزيون كابل' },
  'Air Conditioning': { en: 'Air Conditioning', ar: 'تكييف هواء' },
  'Smart Home': { en: 'Smart Home', ar: 'منزل ذكي' },
  'Smart Lock': { en: 'Smart Lock', ar: 'قفل ذكي' },
  'Alarm System': { en: 'Alarm System', ar: 'نظام إنذار' },
  'Garage': { en: 'Garage', ar: 'مرآب' },
  'Playground': { en: 'Playground', ar: 'ملعب أطفال' },
  'Balcony': { en: 'Balcony', ar: 'شرفة' },
  'Sea View': { en: 'Sea View', ar: 'إطلالة بحرية' },
  'Nile View': { en: 'Nile View', ar: 'إطلالة نيلية' },
  'City View': { en: 'City View', ar: 'إطلالة على المدينة' },
  'Central Heating': { en: 'Central Heating', ar: 'تدفئة مركزية' },
  'Water Heater': { en: 'Water Heater', ar: 'سخان مياه' },
  'Washing Machine': { en: 'Washing Machine', ar: 'غسالة ملابس' },
  'Dishwasher': { en: 'Dishwasher', ar: 'غسالة أطباق' },
  'Refrigerator': { en: 'Refrigerator', ar: 'ثلاجة' },
  'Oven': { en: 'Oven', ar: 'فرن' },
  'Microwave': { en: 'Microwave', ar: 'ميكروويف' },
  'Furnished': { en: 'Furnished', ar: 'مفروش' },
  'Unfurnished': { en: 'Unfurnished', ar: 'غير مفروش' },
  'Pets Allowed': { en: 'Pets Allowed', ar: 'الحيوانات الأليفة مسموحة' },
  'Smoking Allowed': { en: 'Smoking Allowed', ar: 'التدخين مسموح' },
  'Concierge': { en: 'Concierge', ar: 'كونسيرج' },
  'Maintenance': { en: 'Maintenance', ar: 'صيانة' },
  'Cleaning Service': { en: 'Cleaning Service', ar: 'خدمة تنظيف' },
  'Room Service': { en: 'Room Service', ar: 'خدمة غرف' },
  'Reception': { en: 'Reception', ar: 'استقبال' },
  'Spa': { en: 'Spa', ar: 'منتجع صحي' },
  'Sauna': { en: 'Sauna', ar: 'ساونا' },
  'Jacuzzi': { en: 'Jacuzzi', ar: 'جاكوزي' },
  'Tennis Court': { en: 'Tennis Court', ar: 'ملعب تنس' },
  'Basketball Court': { en: 'Basketball Court', ar: 'ملعب كرة سلة' },
  'Football Field': { en: 'Football Field', ar: 'ملعب كرة قدم' },
  'Clubhouse': { en: 'Clubhouse', ar: 'نادي' },
  'Restaurant': { en: 'Restaurant', ar: 'مطعم' },
  'Cafe': { en: 'Cafe', ar: 'مقهى' },
  'Supermarket': { en: 'Supermarket', ar: 'سوبر ماركت' },
  'Pharmacy': { en: 'Pharmacy', ar: 'صيدلية' },
  'School': { en: 'School', ar: 'مدرسة' },
  'Hospital': { en: 'Hospital', ar: 'مستشفى' },
  'Mosque': { en: 'Mosque', ar: 'مسجد' },
  'Church': { en: 'Church', ar: 'كنيسة' },
  'Public Transport': { en: 'Public Transport', ar: 'مواصلات عامة' },
  'Metro': { en: 'Metro', ar: 'مترو' },
  'Bus Stop': { en: 'Bus Stop', ar: 'موقف حافلات' },
}

const amenityIcons = {
  'WiFi': FaWifi,
  'Internet': FaGlobe,
  'Parking': FaParking,
  'Swimming Pool': FaSwimmingPool,
  'Gym': FaDumbbell,
  'Security': FaShieldAlt,
  'Elevator': FaBuilding,
  'Fire Safety': FaFireExtinguisher,
  'Solar Panels': FaSolarPanel,
  'CCTV': FaCamera,
  'Garden': FaTree,
  'Cable TV': FaTv,
  'Air Conditioning': FaSnowflake,
  'Smart Home': FaHome,
  'Smart Lock': FaKey,
  'Alarm System': FaBell,
  'Garage': FaCar,
  'Playground': FaChild,
}

function AmenitiesList({ amenities }) {
  const { language } = useLanguage()

  if (!amenities || amenities.length === 0) {
    return null
  }

  const getAmenityLabel = (amenity) => {
    const translation = amenityTranslations[amenity]
    if (translation) {
      return translation[language] || translation.en || amenity
    }
    return amenity
  }

  const getAmenityIcon = (amenity) => {
    return amenityIcons[amenity] || FaCheckCircle
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {amenities.map((amenity, index) => {
        const Icon = getAmenityIcon(amenity)
        const label = getAmenityLabel(amenity)
        
        return (
          <div 
            key={index}
            className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-amber-50 transition-colors"
          >
            <Icon className="text-amber-600 mr-3 text-xl flex-shrink-0" />
            <span className="text-gray-700 text-sm">{label}</span>
          </div>
        )
      })}
    </div>
  )
}

export default AmenitiesList
const placeholderImage =
  "https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?auto=format&fit=crop&w=800&q=80";

const products = {
  gear: [
    {
      id: "gear-1",
      brand: "gear",
      name: {
        en: "Karakoram 35L Alpine Summit Pack",
        ar: "حقيبة قرة قرم ٣٥ لتر للقمم الجبلية",
      },
      description: {
        en: "Seam-taped ripstop nylon expedition rucksack with aircraft-grade aluminum frame stays.",
        ar: "حقيبة رحلات من النايلون المقاوم للتمزق مع دعامات داخلية من الألومنيوم الخفيف المخصص للطيران.",
      },
      price: 185.0,
      currency: "USD",
      category: { en: "Backpacks", ar: "حقائب الظهر" },
      image: placeholderImage,
      imageSrcSet: {
        avif: `${placeholderImage}&fm=avif 400w, ${placeholderImage}&fm=avif&w=800 800w, ${placeholderImage}&fm=avif&w=1200 1200w`,
        webp: `${placeholderImage}&fm=webp 400w, ${placeholderImage}&fm=webp&w=800 800w, ${placeholderImage}&fm=webp&w=1200 1200w`,
      },
      rating: 4.8,
      stock: 3,
      isFeatured: true,
      isFavorite: false,
    },
    {
      id: "gear-2",
      brand: "gear",
      name: {
        en: "Deosai 3-Layer Hardshell Jacket",
        ar: "سترة ديوساي ثلاثية الطبقات المقاومة للعواصف",
      },
      description: {
        en: "Breathable microporous storm membrane engineered for sub-zero winds and sleet.",
        ar: "غشاء خارجي مسامي يسمح بالتهوية ومصمم لمقاومة الرياح الجليدية والأمطار الغزيرة.",
      },
      price: 240.0,
      currency: "USD",
      category: { en: "Jackets", ar: "السترات" },
      image: placeholderImage,
      imageSrcSet: {
        avif: `${placeholderImage}&fm=avif 400w, ${placeholderImage}&fm=avif&w=800 800w, ${placeholderImage}&fm=avif&w=1200 1200w`,
        webp: `${placeholderImage}&fm=webp 400w, ${placeholderImage}&fm=webp&w=800 800w, ${placeholderImage}&fm=webp&w=1200 1200w`,
      },
      rating: 4.9,
      stock: 11,
      isFeatured: true,
      isFavorite: false,
    },
    {
      id: "gear-3",
      brand: "gear",
      name: {
        en: "Ravi Liquid-Damped Sighting Compass",
        ar: "بوصلة رافي المصنوعة من التيتانيوم",
      },
      description: {
        en: "Machined titanium housing with luminous bezel, clinometer, and global needle balance.",
        ar: "هيكل متين من التيتانيوم مع إطار مضيء ومقياس ميلان وإبرة متوازنة عالميًا.",
      },
      price: 68.0,
      currency: "USD",
      category: { en: "Hardware", ar: "الأجهزة الميدانية" },
      image: placeholderImage,
      imageSrcSet: {
        avif: `${placeholderImage}&fm=avif 400w, ${placeholderImage}&fm=avif&w=800 800w, ${placeholderImage}&fm=avif&w=1200 1200w`,
        webp: `${placeholderImage}&fm=webp 400w, ${placeholderImage}&fm=webp&w=800 800w, ${placeholderImage}&fm=webp&w=1200 1200w`,
      },
      rating: 4.7,
      stock: 0,
      isFeatured: true,
      isFavorite: false,
    },
    {
      id: "gear-4",
      brand: "gear",
      name: {
        en: "Karakoram 25L Daypack",
        ar: "حقيبة يومية قرة قرم ٢٥ لتر",
      },
      description: {
        en: "Lightweight daypack for high-altitude day hikes and fast ascents.",
        ar: "حقيبة يومية خفيفة الوزن للمشي في المرتفعات والصعود السريع.",
      },
      price: 120.0,
      currency: "USD",
      category: { en: "Backpacks", ar: "حقائب الظهر" },
      image: placeholderImage,
      imageSrcSet: {
        avif: `${placeholderImage}&fm=avif 400w, ${placeholderImage}&fm=avif&w=800 800w, ${placeholderImage}&fm=avif&w=1200 1200w`,
        webp: `${placeholderImage}&fm=webp 400w, ${placeholderImage}&fm=webp&w=800 800w, ${placeholderImage}&fm=webp&w=1200 1200w`,
      },
      rating: 4.6,
      stock: 20,
      isFeatured: false,
      isFavorite: false,
    },
  ],

  nawab: [
    {
      id: "nawab-1",
      brand: "nawab",
      name: {
        en: "Imperial Saffron & Cardamom Reserve",
        ar: "احتياطي الزعفران والهيل الإمبراطوري",
      },
      description: {
        en: "First-flush Assam orthodox leaves infused with Kashmiri saffron threads and crushed green cardamom.",
        ar: "أوراق أسام أورثوذكسية من أول قطفة ممزوجة بخيوط الزعفران الكشميري والهيل الأخضر المجروش.",
      },
      price: 3450,
      currency: "PKR",
      category: { en: "Black Tea", ar: "الشاي الأسود" },
      image: placeholderImage,
      imageSrcSet: {
        avif: `${placeholderImage}&fm=avif 400w, ${placeholderImage}&fm=avif&w=800 800w, ${placeholderImage}&fm=avif&w=1200 1200w`,
        webp: `${placeholderImage}&fm=webp 400w, ${placeholderImage}&fm=webp&w=800 800w, ${placeholderImage}&fm=webp&w=1200 1200w`,
      },
      rating: 4.9,
      stock: 2,
      isFeatured: true,
      isFavorite: true,
    },
    {
      id: "nawab-2",
      brand: "nawab",
      name: {
        en: "Shalimar Rose & Pistachio Pink Chai",
        ar: "شاي ورد شاليمار والفستق الوردي",
      },
      description: {
        en: "Traditional slow-roasted green tea leaves blended with dried Damask rose petals and star anise.",
        ar: "أوراق شاي أخضر محمصة ببطء ممزوجة ببتلات الورد الدمشقي المجففة واليانسون النجمي.",
      },
      price: 2200,
      currency: "PKR",
      category: { en: "Specialty Tea", ar: "الشاي المميز" },
      image: placeholderImage,
      imageSrcSet: {
        avif: `${placeholderImage}&fm=avif 400w, ${placeholderImage}&fm=avif&w=800 800w, ${placeholderImage}&fm=avif&w=1200 1200w`,
        webp: `${placeholderImage}&fm=webp 400w, ${placeholderImage}&fm=webp&w=800 800w, ${placeholderImage}&fm=webp&w=1200 1200w`,
      },
      rating: 4.8,
      stock: 14,
      isFeatured: true,
      isFavorite: false,
    },
    {
      id: "nawab-3",
      brand: "nawab",
      name: {
        en: "Emerald Valley Mint & Lemongrass",
        ar: "نعناع وادي الزمرد وعشبة الليمون",
      },
      description: {
        en: "Crisp high-altitude green tea leaves paired with sun-dried Swat Valley spearmint and citrus zest.",
        ar: "أوراق شاي أخضر منعشة من المرتفعات ممزوجة بنعناع وادي سوات المجفف وقشر الحمضيات.",
      },
      price: 1850,
      currency: "PKR",
      category: { en: "Green Tea", ar: "الشاي الأخضر" },
      image: placeholderImage,
      imageSrcSet: {
        avif: `${placeholderImage}&fm=avif 400w, ${placeholderImage}&fm=avif&w=800 800w, ${placeholderImage}&fm=avif&w=1200 1200w`,
        webp: `${placeholderImage}&fm=webp 400w, ${placeholderImage}&fm=webp&w=800 800w, ${placeholderImage}&fm=webp&w=1200 1200w`,
      },
      rating: 4.7,
      stock: 1,
      isFeatured: true,
      isFavorite: false,
    },
    {
      id: "nawab-4",
      brand: "nawab",
      name: {
        en: "Lahore Morning Masala Chai",
        ar: "شاي ماسالا صباح لاهور",
      },
      description: {
        en: "Robust CTC blend with black pepper, cinnamon, and ginger.",
        ar: "خلطة شاي قوية مع الفلفل الأسود والقرفة والزنجبيل.",
      },
      price: 1250,
      currency: "PKR",
      category: { en: "Specialty Tea", ar: "الشاي المميز" },
      image: placeholderImage,
      imageSrcSet: {
        avif: `${placeholderImage}&fm=avif 400w, ${placeholderImage}&fm=avif&w=800 800w, ${placeholderImage}&fm=avif&w=1200 1200w`,
        webp: `${placeholderImage}&fm=webp 400w, ${placeholderImage}&fm=webp&w=800 800w, ${placeholderImage}&fm=webp&w=1200 1200w`,
      },
      rating: 4.6,
      stock: 30,
      isFeatured: false,
      isFavorite: false,
    },
  ],
};

export default products;

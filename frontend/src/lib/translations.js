import clothes from "../assets/products/clothes.png";
import food from "../assets/products/food.png";
import headphones from "../assets/products/headphones.png";
import iphone from "../assets/products/iphone.png";
import sofa from "../assets/products/sofa.jpg";
import vacuum from "../assets/products/VacuumCleaner.jpg";

export const translations = {
  uz: {
    nav: {
      howItWorks: "Qanday ishlaydi",
      features: "Imkoniyatlar",
      pricing: "Narxlar",
      faq: "Savol-javob",
      contact: "Aloqa",
      register: "Ro'yxatdan o'tish",
    },
    hero: {
      title: "Online do'koningizni bir necha daqiqada oching",
      subtitle:
        "Texnik bilim talab qilinmaydi. Mahsulotlaringizni qo'shing, veb-saytingiz havolasini ulashing va buyurtmalarni qabul qiling.",
      cta: "Do'kon ochish",
      secondaryCta: "Narxlarni ko'rish",
    },
    stats: {
      businesses: "1000+ biznes",
      products: "50,000+ mahsulotlar",
      orders: "100,000+ buyurtmalar",
    },
    howItWorks: {
      title: "Qanday ishlaydi?",
      subtitle: "5 oddiy qadam bilan online savdoni boshlang",
      steps: [
        {
          title: "Ro'yxatdan o'ting",
          description: "Biznes hisobingizni yarating",
        },
        {
          title: "Do'kon oching",
          description: "Do'koningiz ma'lumotlarini kiriting",
        },
        {
          title: "Mahsulot qo'shing",
          description: "Mahsulotlaringizni suratlar bilan qo'shing",
        },
        {
          title: "Linkni ulashing",
          description: "Do'koningiz linkini mijozlarga yuboring",
        },
        {
          title: "Buyurtma qabul qiling",
          description: "Online to'lov va buyurtmalarni boshqaring",
        },
      ],
    },
    features: {
      title: "Imkoniyatlar",
      subtitle: "Biznesingizni rivojlantirish uchun barcha kerakli vositalar",
      list: [
        {
          title: "Tez sozlash",
          description: "Bir necha daqiqada online do'kon oching",
        },
        {
          title: "Xavfsiz to'lovlar",
          description: "Barcha to'lov usullari qo'llab-quvvatlanadi",
        },
        {
          title: "Analitika",
          description: "Savdo va mijozlar statistikasini kuzating",
        },
        {
          title: "Telegram bildirishnomalar",
          description: "Yangi buyurtmalar haqida tezda xabar oling",
        },
        {
          title: "Buyurtma boshqaruvi",
          description: "Buyurtmalarni osongina kuzatib boring",
        },
      ],
      ctaTitle: "Sinab ko'rishga tayyormisiz?",
      ctaSubtitle: "20 kunlik bepul sinov muddatini boshlang.",
      ctaButton: "Do'kon yaratish",
    },
    useCases: {
      title: "Qaysi bizneslar uchun?",
      subtitle: "Turli soha egalari uchun ideal yechim",
      cases: [
        {
          title: "Kiyim-kechak do'konlari",
          description:
            "Kolleksiyalaringizni onlayn namoyish qiling va buyurtamalarni qabul qiling",
        },
        {
          title: "Oziq-ovqat do'konlari",
          description:
            "Mahsulotlaringizni katalogga qo'shing va yetkazib berishni tashkil qiling",
        },
        {
          title: "Avto qismlar do'konlari",
          description:
            "Mahsulotlaringizni Telegram orqali emas, shaxsiy veb-saytingiz orqali ko'rsating",
        },
        {
          title: "Mahsulot savdosi bilan shug'ullanuvchilar uchun",
          description:
            "Mahsulotlaringizni onlayn tarzda mijozlar bilan ulashing",
        },
      ],
    },
    pricing: {
      title: "Narxlar",
      subtitle: "Sizning biznesingiz uchun eng mos reja",
      free: {
        name: "Sinov tarifi",
        description: "Hech qanday majburiyatsiz boshlang",
        price: "20 kun",
        period: "bepul sinov",
        note: "Platformani sinab ko'rish uchun",
        features: [
          { id: "basic", text: "Barcha asosiy funksiyalar" },
          { id: "users", text: "1 ta foydalanuvchi" },
          { id: "website", text: "Veb-sayt" },
          { id: "support", text: "Qo'llab-quvvatlash" },
        ],
        cta: "Sinov boshlash",
      },
      premium: {
        name: "Premium tarif",
        description: "O'sib borayotgan bizneslar uchun",
        price: "1.5$",
        yearlyPrice: "1.2$",
        period: "so'm/oy",
        yearlyPeriod: "so'm/oy (yillik)",
        features: [
          { id: "users", text: "Cheksiz foydalanuvchilar" },
          { id: "transactions", text: "Cheksiz tranzaksiyalar" },
          { id: "website", text: "Veb-sayt" },
          { id: "analytics", text: "Kengaytirilgan analitika" },
          { id: "telegram", text: "Telegram bildirishnomalar" },
          { id: "support", text: "Qo'llab-quvvatlash" },
          { id: "ads", text: "Reklamasiz foydalanish" },
          { id: "integrations", text: "Integratsiya imkoniyatlari" },
        ],
        cta: "Premium olish",
        popular: "Professional",
      },
      monthly: "Oylik",
      yearly: "Yillik",
    },
    trust: {
      title: "Ishonch va xavfsizlik",
      subtitle: "Sizning ma'lumotlaringiz xavfsiz qo'lda",
      items: [
        {
          title: "Xavfsiz to'lovlar",
          description: "Barcha tranzaksiyalar shifrlangan va himoyalangan",
        },
        {
          title: "Ma'lumotlar maxfiyligi",
          description:
            "Sizning ma'lumotlaringiz uchinchi tomonlarga berilmaydi",
        },
        {
          title: "Ishonchli infratuzilma",
          description: "99.9% doimiy ishlash kafolati bilan",
        },
      ],
      tagline: "Sizning do'koningiz, sizning ma'lumotlaringiz.",
    },
    faq: {
      title: "Ko'p so'raladigan savollar",
      questions: [
        {
          q: "Texnik bilim kerakmi?",
          a: "Yo'q! Bozor Pro maxsus texnik bilimga ega bo'lmasdan ham ishlatish uchun yaratilgan. Har bir qadam sodda va tushunarli.",
        },
        {
          q: "Qanday to'lov qabul qaman?",
          a: "Payme, Click va boshqa mashhur to'lov tizimlarini osongina ulang. To'lovlar bevosita hisobingizga tushadi.",
        },
        {
          q: "Mijozlar ro'yxatdan o'tishi kerakmi?",
          a: "Yo'q, mijozlar ro'yxatdan o'tmasdan buyurtma berishlari mumkin. Bu sotish jarayonini osonlashtiradi.",
        },
        {
          q: "Istalgan vaqtda bekor qila olamanmi?",
          a: "Ha! Hech qanday majburiyat yo'q. Premium obunani istalgan vaqtda bekor qilishingiz mumkin.",
        },
        {
          q: "Qancha vaqtda do'kon ochish mumkin?",
          a: "5 daqiqadan kamroq vaqtda! Ro'yxatdan o'ting, do'kon ma'lumotlarini kiriting va mahsulotlarni qo'shishni boshlang.",
        },
      ],
    },
    contact: {
      title: "Aloqa",
      subtitle: "Savollaringiz bormi? Biz yordam berishga tayyormiz",
      form: {
        name: "Ismingiz",
        phone: "Telefon raqamingiz",
        message: "Xabar",
        submit: "Yuborish",
        success: "Xabaringiz yuborildi!",
      },
      info: {
        telegram: "Telegram",
        whatsapp: "Telefon raqam",
        email: "Email",
      },
    },
    footer: {
      description: "Biznesingiz uchun eng oddiy online do'kon platformasi",
      links: {
        product: "Mahsulot",
        company: "Kompaniya",
        support: "Qo'llab-quvvatlash",
      },
      copyright: "© 2025 Bozor Pro. Barcha huquqlar himoyalangan.",
    },
    analytics: {
      title: "Biznes o'sish analitikasi",
      subtitle:
        "Savdo, mijozlar va mahsulot samaradorligi bo'yicha real vaqtdagi ma'lumotlar asosida qarorlar qabul qiling.",
      badge: "Jonli dashboard ko'rinishi",
      currencySuffixM: "M",
      currencySuffixK: "K",
      currencyName: "so'm",
      summary: {
        revenue: "Umumiy daromad",
        revenueCompare: "O'tgan yilga nisbatan +20.1%",
        orders: "Jami buyurtmalar",
        ordersCompare: "O'tgan oyga nisbatan +15%",
        customers: "Mijozlar",
        customersCompare: "O'tgan haftaga nisbatan +12%",
        avgOrder: "O'rtacha buyurtma",
        avgOrderCompare: "O'tgan yilga nisbatan +4%",
      },
      charts: {
        revenueTitle: "Daromad o'sishi",
        revenueDesc: "So'nggi 12 oydagi oylik daromad ko'rsatkichi",
        revenueLabel: "Daromad",
        productsTitle: "Top kategoriyalar",
        productsDesc: "Kategoriyalar bo'yicha savdo taqsimoti",
        ordersTitle: "Vaqt bo'yicha buyurtmalar",
        ordersDesc: "Oylik buyurtmalar hajmi",
        ordersLabel: "Buyurtmalar",
        customersTitle: "Mijozlar faolligi",
        customersDesc: "Yangi va doimiy mijozlar nisbati",
        newCustomers: "Yangi mijozlar",
        returningCustomers: "Doimiy mijozlar",
      },
      months: [
        "Yan",
        "Fev",
        "Mar",
        "Apr",
        "May",
        "Iyun",
        "Iyul",
        "Avg",
        "Sen",
        "Okt",
        "Noy",
        "Dek",
      ],
      categories: [
        "Elektronika",
        "Kiyim-kechak",
        "Maishiy texnika",
        "Aksessuarlar",
      ],
    },
    storefront: {
      title: "Onlayn biznesingizni boshlang",
      subtitle: "Barcha mahsulotlaringiz uchun yagona savdo platformasi.",
      features: [
        "Har qanday qurilmada mukammal ishlaydi",
        "Tezkor sahifa yuklash vaqti",
        "Mahsulotlaringizni ajoyib ko'rsatadigan sahifalar",
        "To‘lovlar ham vebsayt ichida amalga oshiriladi",
      ],
      button: "Shablon namunalarini ko'rish",
      buy: "Xarid qilish",
      recommended: "Tavsiya etilgan",
      viewAll: "Barchasi",
      total: "Jami (2 ta mahsulot)",
      checkout: "Buyurtma berish",
      products: [
        {
          id: 1,
          name: "Erkaklar kiyimi",
          price: "450,000 UZS",
          image: clothes,
        },
        { id: 2, name: "Turk taomlari", price: "85,000 UZS", image: food },
        { id: 3, name: "Quloqchinlar", price: "55,000 UZS", image: headphones },
        { id: 4, name: "iPhone", price: "6,500,000 UZS", image: iphone },
        { id: 5, name: "Divan", price: "7,200,000 UZS", image: sofa },
        { id: 6, name: "Changyutgich", price: "4,600,000 UZS", image: vacuum },
      ],
      mockup: {
        badge: "Yangi Imkoniyatlar",
        storeName: "Do'kon nomi",
        collection: "Yangi Mahsulotlar",
        season: "Siz Uchun Maxsus",
        popular: "Ommabop Tovarlar",
      },
    },
  },
  ru: {
    nav: {
      howItWorks: "Как это работает",
      features: "Возможности",
      pricing: "Цены",
      faq: "Вопросы",
      contact: "Контакты",
      register: "Регистрация",
    },
    hero: {
      title: "Откройте свой интернет-магазин за несколько минут",
      subtitle:
        "Технические навыки не требуются. Добавьте товары, поделитесь ссылкой и принимайте заказы.",
      cta: "Открыть магазин",
      secondaryCta: "Посмотреть цены",
    },
    stats: {
      businesses: "1000+ бизнесов",
      products: "50,000+ товаров",
      orders: "100,000+ заказов",
    },
    howItWorks: {
      title: "Как это работает?",
      subtitle: "Начните онлайн-продажи за 5 простых шагов",
      steps: [
        {
          title: "Зарегистрируйтесь",
          description: "Создайте бизнес-аккаунт",
        },
        {
          title: "Откройте магазин",
          description: "Введите данные магазина",
        },
        {
          title: "Добавьте товары",
          description: "Загрузите товары с фото",
        },
        {
          title: "Поделитесь ссылкой",
          description: "Отправьте ссылку клиентам",
        },
        {
          title: "Получайте заказы",
          description: "Управляйте оплатой и заказами",
        },
      ],
    },
    features: {
      title: "Возможности",
      subtitle: "Все инструменты для развития вашего бизнеса",
      list: [
        {
          title: "Быстрая настройка",
          description: "Откройте магазин за несколько минут",
        },
        {
          title: "Безопасные платежи",
          description: "Поддержка всех способов оплаты",
        },
        {
          title: "Аналитика",
          description: "Отслеживайте продажи и клиентов",
        },
        {
          title: "Telegram уведомления",
          description: "Мгновенные уведомления о заказах",
        },
        {
          title: "Управление заказами",
          description: "Легко отслеживайте заказы",
        },
      ],
      ctaTitle: "Готовы попробовать?",
      ctaSubtitle: "Начните 20-дневный бесплатный пробный период.",
      ctaButton: "Создать магазин",
    },
    useCases: {
      title: "Для какого бизнеса?",
      subtitle: "Идеальное решение для разных сфер",
      cases: [
        {
          title: "Магазины одежды",
          description: "Покажите коллекции онлайн и принимайте заказы",
        },
        {
          title: "Продуктовые магазины",
          description: "Добавьте товары в каталог и организуйте доставку",
        },
        {
          title: "Автозапчасти",
          description:
            "Показывайте свои товары не через Telegram, а через собственный веб-сайт",
        },
        {
          title: "Для тех, кто занимается продажей товаров",
          description: "Делитесь своими товарами с клиентами онлайн",
        },
      ],
    },
    pricing: {
      title: "Цены",
      subtitle: "Выберите подходящий план для вашего бизнеса",
      free: {
        name: "Пробный тариф",
        description: "Начните без каких-либо обязательств",
        price: "20 дней",
        period: "бесплатно",
        note: "Попробуйте платформу перед покупкой",
        features: [
          { id: "basic", text: "Все основные функции" },
          { id: "users", text: "1 пользователь" },
          { id: "website", text: "Веб-сайт" },
          { id: "support", text: "Поддержка" },
        ],
        cta: "Начать пробный период",
      },
      premium: {
        name: "Премиум тариф",
        description: "Для растущего бизнеса",
        price: "1.5$",
        yearlyPrice: "1.2$",
        period: "сум/месяц",
        yearlyPeriod: "сум/месяц (годовой)",
        features: [
          { id: "users", text: "Неограниченные пользователи" },
          { id: "transactions", text: "Неограниченные транзакции" },
          { id: "website", text: "Веб-сайт" },
          { id: "analytics", text: "Расширенная аналитика" },
          { id: "telegram", text: "Telegram уведомления" },
          { id: "support", text: "Поддержка" },
          { id: "ads", text: "Без рекламы" },
          { id: "integrations", text: "Интеграции" },
        ],
        cta: "Получить Премиум",
        popular: "Популярный",
      },
      monthly: "Ежемесячно",
      yearly: "Ежегодно",
    },
    trust: {
      title: "Доверие и безопасность",
      subtitle: "Ваши данные в надежных руках",
      items: [
        {
          title: "Безопасные платежи",
          description: "Все транзакции зашифрованы и защищены",
        },
        {
          title: "Конфиденциальность",
          description: "Ваши данные не передаются третьим лицам",
        },
        {
          title: "Надежная инфраструктура",
          description: "Гарантия работы 99.9% времени",
        },
      ],
      tagline: "Ваш магазин, ваши данные.",
    },
    faq: {
      title: "Частые вопросы",
      questions: [
        {
          q: "Нужны ли технические навыки?",
          a: "Нет! Bozor Pro создан для использования без специальных технических знаний. Каждый шаг простой и понятный.",
        },
        {
          q: "Как принимать оплату?",
          a: "Легко подключите Payme, Click и другие популярные платежные системы. Оплата поступает прямо на ваш счет.",
        },
        {
          q: "Нужна ли регистрация клиентам?",
          a: "Нет, клиенты могут заказывать без регистрации. Это упрощает процесс покупки.",
        },
        {
          q: "Можно ли отменить в любое время?",
          a: "Да! Никаких обязательств. Вы можете отменить Premium подписку в любой момент.",
        },
        {
          q: "Как быстро можно открыть магазин?",
          a: "Менее 5 минут! Зарегистрируйтесь, введите данные магазина и начните добавлять товары.",
        },
      ],
    },
    contact: {
      title: "Контакты",
      subtitle: "Есть вопросы? Мы готовы помочь",
      form: {
        name: "Ваше имя",
        phone: "Номер телефона",
        message: "Сообщение",
        submit: "Отправить",
        success: "Сообщение отправлено!",
      },
      info: {
        telegram: "Telegram",
        whatsapp: "Номер телефона",
        email: "Email",
      },
    },
    footer: {
      description:
        "Самая простая платформа интернет-магазинов для вашего бизнеса",
      links: {
        product: "Продукт",
        company: "Компания",
        support: "Поддержка",
      },
      copyright: "© 2025 Bozor Pro. Все права защищены.",
    },
    analytics: {
      title: "Аналитика роста бизнеса",
      subtitle:
        "Принимайте решения на основе данных о продажах, клиентах и эффективности продуктов в реальном времени.",
      badge: "Живой дашборд",
      currencySuffixM: "М",
      currencySuffixK: "К",
      currencyName: "сум",
      summary: {
        revenue: "Общий доход",
        revenueCompare: "По сравнению с прошлым годом +20.1%",
        orders: "Всего заказов",
        ordersCompare: "По сравнению с прошлым месяцем +15%",
        customers: "Клиенты",
        customersCompare: "По сравнению с прошлой неделей +12%",
        avgOrder: "Средний чек",
        avgOrderCompare: "По сравнению с прошлым годом +4%",
      },
      charts: {
        revenueTitle: "Рост дохода",
        revenueDesc: "Показатель ежемесячного дохода за последние 12 месяцев",
        revenueLabel: "Доход",
        productsTitle: "Топ категории",
        productsDesc: "Распределение продаж по категориям",
        ordersTitle: "Заказы по времени",
        ordersDesc: "Объем ежемесячных заказов",
        ordersLabel: "Заказы",
        customersTitle: "Активность клиентов",
        customersDesc: "Соотношение новых и постоянных клиентов",
        newCustomers: "Новые клиенты",
        returningCustomers: "Постоянные клиенты",
      },
      months: [
        "Янв",
        "Фев",
        "Мар",
        "Апр",
        "Май",
        "Июн",
        "Июл",
        "Авг",
        "Сен",
        "Окт",
        "Ноя",
        "Дек",
      ],
      categories: ["Электроника", "Одежда", "Бытовая техника", "Аксессуары"],
    },
    storefront: {
      title: "Начните свой онлайн-бизнес",
      subtitle: "Единая торговая платформа для всех ваших товаров.",
      features: [
        "Идеально работает на любом устройстве",
        "Быстрая загрузка страниц",
        "Страницы, которые эффектно показывают ваши товары",
        "Оплата производится прямо на сайте",
      ],
      button: "Посмотреть шаблоны",
      buy: "Купить",
      recommended: "Рекомендуемые",
      viewAll: "Все",
      total: "Итого (2 товара)",
      checkout: "Оформить заказ",
      products: [
        { id: 1, name: "Мужская одежда", price: "450,000 UZS", image: clothes },
        { id: 2, name: "Турецкая еда", price: "85,000 UZS", image: food },
        { id: 3, name: "Наушники", price: "55,000 UZS", image: headphones },
        { id: 4, name: "iPhone", price: "6,500,000 UZS", image: iphone },
        { id: 5, name: "Диван", price: "7,200,000 UZS", image: sofa },
        { id: 6, name: "Пылесос", price: "4,600,000 UZS", image: vacuum },
      ],
      mockup: {
        badge: "Новые возможности",
        storeName: "Ваш магазин",
        collection: "Новые товары",
        season: "Специально для вас",
        popular: "Популярные товары",
      },
    },
  },
};

export const t = (translations, language, key) => {
  const keys = key.split(".");
  let value = translations[language];
  for (const k of keys) {
    value = value?.[k];
  }
  return value || key;
};

const IMG = (id, w = 600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const CATEGORIES = [
  { id: "all", label: "همه", icon: "🍽️" },
  { id: "burger", label: "برگر", icon: "🍔" },
  { id: "pizza", label: "پیتزا", icon: "🍕" },
  { id: "fried", label: "سوخاری", icon: "🍗" },
  { id: "side", label: "پیش‌غذا", icon: "🍟" },
  { id: "drink", label: "نوشیدنی و دسر", icon: "🥤" }
];

const MENU = [
  { id: 1, name: "برگر کلاسیک شعله", category: "burger", price: 289000, rating: 4.9, tag: "پرفروش", emoji: "🍔",
    desc: "۱۸۰ گرم گوشت گریل‌شده، پنیر چدار، کاهو، گوجه و سس مخصوص شعله", img: IMG("1568901346375-23c9450c58cd") },
  { id: 2, name: "دبل چیزبرگر", category: "burger", price: 379000, rating: 4.8, tag: "جدید", emoji: "🍔",
    desc: "دو لایه گوشت، دو برابر پنیر، پیاز کاراملی و نان بریوش", img: IMG("1553979459-d2229ba7433b") },
  { id: 3, name: "برگر قارچ و پنیر", category: "burger", price: 319000, rating: 4.7, emoji: "🍔",
    desc: "گوشت آبدار، قارچ تفت‌داده، پنیر سوئیسی و سس ترافل", img: IMG("1550547660-d9450f859349") },
  { id: 4, name: "برگر اسموکی", category: "burger", price: 345000, rating: 4.8, emoji: "🍔",
    desc: "گوشت دودی، بیکن بوقلمون، سس باربیکیو و پیاز سوخاری", img: IMG("1586190848861-99aa4a171e90") },
  { id: 5, name: "پیتزا پپرونی", category: "pizza", price: 398000, rating: 4.9, tag: "پرفروش", emoji: "🍕",
    desc: "خمیر تنوری نازک، سس گوجه ایتالیایی، موزارلا و پپرونی تند", img: IMG("1513104890138-7c749659a591") },
  { id: 6, name: "پیتزا مارگاریتا", category: "pizza", price: 329000, rating: 4.6, emoji: "🍕",
    desc: "موزارلای تازه، ریحان، گوجه و روغن زیتون", img: IMG("1565299624946-b28f40a0ae38") },
  { id: 7, name: "سوخاری ترد ۳ تکه", category: "fried", price: 299000, rating: 4.8, tag: "تند", emoji: "🍗",
    desc: "مرغ مرینیت‌شده با ادویه مخصوص، ترد و طلایی همراه سس", img: IMG("1626082927389-6cd097cdc6ec") },
  { id: 8, name: "باکت سوخاری خانواده", category: "fried", price: 689000, rating: 4.7, emoji: "🍗",
    desc: "۸ تکه مرغ سوخاری، سیب‌زمینی بزرگ و دو نوع سس", img: IMG("1562967914-608f82629710") },
  { id: 9, name: "سیب‌زمینی سرخ‌کرده", category: "side", price: 119000, rating: 4.6, emoji: "🍟",
    desc: "سیب‌زمینی ترد با نمک دریایی و سس کچاپ", img: IMG("1573080496219-bb080dd4f877") },
  { id: 10, name: "هات‌داگ ویژه", category: "side", price: 189000, rating: 4.5, emoji: "🌭",
    desc: "سوسیس آلمانی گریل‌شده، خیارشور و سس خردل عسلی", img: IMG("1612392062631-94dd858cba88") },
  { id: 11, name: "میلک‌شیک شکلاتی", category: "drink", price: 149000, rating: 4.8, emoji: "🥤",
    desc: "بستنی وانیلی، شکلات بلژیکی و خامه", img: IMG("1572490122747-3968b75cc699") },
  { id: 12, name: "دونات رنگارنگ", category: "drink", price: 89000, rating: 4.6, emoji: "🍩",
    desc: "دونات تازه با روکش شکلات و اسپرینکل", img: IMG("1551024601-bec78aea704b") }
];

const COMBOS = [
  { id: "c1", name: "کمبو تک‌نفره", desc: "برگر کلاسیک + سیب‌زمینی + نوشابه", price: 349000, oldPrice: 438000, emoji: "🍔",
    img: IMG("1571091718767-18b5b1457add", 900) },
  { id: "c2", name: "کمبو دونفره", desc: "پیتزا پپرونی + ۴ تکه سوخاری + ۲ نوشابه", price: 649000, oldPrice: 820000, emoji: "🍕",
    img: IMG("1513104890138-7c749659a591", 900) },
  { id: "c3", name: "کمبو شیرین", desc: "میلک‌شیک + ۲ دونات", price: 279000, oldPrice: 327000, emoji: "🍩",
    img: IMG("1551024601-bec78aea704b", 900) }
];

const REVIEWS = [
  { name: "سارا محمدی", city: "تهران، سعادت‌آباد", text: "بهترین برگری که توی تهران خوردم! ۲۰ دقیقه‌ای رسید و هنوز داغ بود.", color: "#ff5a1f" },
  { name: "علی رضایی", city: "تهران، ونک", text: "سوخاری‌هاش واقعاً تردن و سس مخصوصش عالیه. کمبو دونفره هم خیلی به‌صرفه است.", color: "#ffb703" },
  { name: "مریم کریمی", city: "تهران، پونک", text: "سایت خیلی راحته و سفارش دادن یک دقیقه هم طول نکشید. پیتزا پپرونی پیشنهاد من!", color: "#16a34a" }
];

const SETTINGS = { deliveryFee: 45000, freeDeliveryFrom: 600000, openHour: 11, closeHour: 1 };

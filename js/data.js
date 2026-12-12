// All photos are stored in the repo (assets/images) so they load without any external service.
const IMG = (name) => `assets/images/${name}.jpg`;

const CATEGORIES = [
  { id: "all", label: "همه" },
  { id: "burger", label: "برگر" },
  { id: "pizza", label: "پیتزا" },
  { id: "fried", label: "سوخاری" },
  { id: "side", label: "پیشغذا" },
  { id: "drink", label: "نوشیدنی و دسر" }
];

const MENU = [
  { id: 1, name: "برگر کلاسیک شعله", category: "burger", price: 289000, rating: 4.9, tag: "پرفروش",
    desc: "۱۸۰ گرم گوشت گریلشده، پنیر چدار، کاهو، گوجه و سس مخصوص شعله", img: IMG("hero-burger") },
  { id: 2, name: "دبل چیزبرگر", category: "burger", price: 379000, rating: 4.8, tag: "جدید",
    desc: "دو لایه گوشت، دو برابر پنیر، پیاز کاراملی و نان بریوش", img: IMG("double-cheese") },
  { id: 3, name: "برگر قارچ و پنیر", category: "burger", price: 319000, rating: 4.7,
    desc: "گوشت آبدار، قارچ تفتداده، پنیر سوئیسی و سس ترافل", img: IMG("mushroom-burger") },
  { id: 4, name: "برگر اسموکی", category: "burger", price: 345000, rating: 4.8,
    desc: "گوشت دودی، بیکن بوقلمون، سس باربیکیو و پیاز سوخاری", img: IMG("smoky-burger") },
  { id: 5, name: "پیتزا پپرونی", category: "pizza", price: 398000, rating: 4.9, tag: "پرفروش",
    desc: "خمیر تنوری نازک، سس گوجه ایتالیایی، موزارلا و پپرونی تند", img: IMG("pepperoni-pizza") },
  { id: 6, name: "پیتزا مارگاریتا", category: "pizza", price: 329000, rating: 4.6,
    desc: "موزارلای تازه، ریحان، گوجه و روغن زیتون", img: IMG("margherita-pizza") },
  { id: 7, name: "سوخاری ترد ۳ تکه", category: "fried", price: 299000, rating: 4.8, tag: "تند",
    desc: "مرغ مرینیتشده با ادویه مخصوص، ترد و طلایی همراه سس", img: IMG("fried-chicken") },
  { id: 8, name: "باکت سوخاری خانواده", category: "fried", price: 689000, rating: 4.7,
    desc: "۸ تکه مرغ سوخاری، سیبزمینی بزرگ و دو نوع سس", img: IMG("chicken-bucket") },
  { id: 9, name: "سیبزمینی سرخکرده", category: "side", price: 119000, rating: 4.6,
    desc: "سیبزمینی ترد با نمک دریایی و سس کچاپ", img: IMG("fries") },
  { id: 10, name: "هاتداگ ویژه", category: "side", price: 189000, rating: 4.5,
    desc: "سوسیس آلمانی گریلشده، خیارشور و سس خردل عسلی", img: IMG("hotdog") },
  { id: 11, name: "میلکشیک شکلاتی", category: "drink", price: 149000, rating: 4.8,
    desc: "بستنی وانیلی، شکلات بلژیکی و خامه", img: IMG("milkshake") },
  { id: 12, name: "دونات رنگارنگ", category: "drink", price: 89000, rating: 4.6,
    desc: "دونات تازه با روکش شکلات و اسپرینکل", img: IMG("donut") }
];

const COMBOS = [
  { id: "c1", name: "کمبو تکنفره", desc: "برگر کلاسیک + سیبزمینی + نوشابه", price: 349000, oldPrice: 438000, img: IMG("combo-burger") },
  { id: "c2", name: "کمبو دونفره", desc: "پیتزا پپرونی + ۴ تکه سوخاری + ۲ نوشابه", price: 649000, oldPrice: 820000, img: IMG("pepperoni-pizza") },
  { id: "c3", name: "کمبو شیرین", desc: "میلکشیک + ۲ دونات", price: 279000, oldPrice: 327000, img: IMG("donut") }
];

const REVIEWS = [
  { name: "سارا محمدی", city: "تهران، سعادتآباد", text: "بهترین برگری که توی تهران خوردم! ۲۰ دقیقهای رسید و هنوز داغ بود.", color: "#ff5a1f" },
  { name: "علی رضایی", city: "تهران، ونک", text: "سوخاریهاش واقعاً تردن و سس مخصوصش عالیه. کمبو دونفره هم خیلی بهصرفه است.", color: "#ffb703" },
  { name: "مریم کریمی", city: "تهران، پونک", text: "سایت خیلی راحته و سفارش دادن یک دقیقه هم طول نکشید. پیتزا پپرونی پیشنهاد من!", color: "#16a34a" }
];

const SETTINGS = { deliveryFee: 45000, freeDeliveryFrom: 600000, openHour: 11, closeHour: 1 };

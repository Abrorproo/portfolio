// Saytdagi asosiy matnlar shu faylda. O‘zgartirish uchun shu yerni tahrirlang.

export const profile = {
  name: 'Abror',
  surname: 'Abdullayev',
  fullName: 'Abror Abdullayev',
  initials: 'AA',
  brand: 'abrorpro',
  headline: ['Full-Stack', 'Dasturchi'],
  roles: ['Full-Stack dasturchi', 'React dasturchi', 'Python dasturchi'],
  status: 'Takliflarga ochiq',
  intro: 'G‘oyadan tayyor mahsulotgacha: tez, sodda va hamma uchun qulay veb-ilovalar yarataman.',
  github: 'https://github.com/abrorpro',
  repo: 'https://github.com/abrorpro/portfolio',

  // ——— BO‘SH JOYLAR: to‘ldirilsa saytda o‘zi paydo bo‘ladi, bo‘sh bo‘lsa ko‘rinmaydi ———
  email: '', // masalan: 'ism@pochta.uz'
  telegram: '', // foydalanuvchi nomi, masalan: 'username' (@ bilan yoki @ siz)
  photo: '', // public/photo.png faylini joylang va '/photo.png' deb yozing
}

export const nav = [
  ['#about', 'Men haqimda'],
  ['#skills', 'Ko‘nikmalar'],
  ['#projects', 'Loyihalar'],
  ['#contact', 'Aloqa'],
]

export const marquee = ['Full-Stack', 'React', 'Python', 'Tailwind CSS', 'REST APIs', 'SQL']

export const about = {
  label: 'Men haqimda',
  title: ['Murakkabdan —', 'soddaga.'],
  paragraphs: [
    'Men murakkab muammolarni sodda interfeyslarga aylantirishni yoqtiradigan dasturchiman. Maqsadim odamlar haqiqatan foydalanadigan mahsulotlar yaratish.',
    'Yondashuvim: muammoni tushunaman, kichik versiyasini chiqaraman, sinab ko‘raman va yaxshilayman.',
  ],
  steps: ['Muammoni tushunaman', 'Kichik versiyasini chiqaraman', 'Sinab ko‘raman va yaxshilayman'],
  facts: [
    ['Ism', 'Abror Abdullayev'],
    ['Kasb', 'Dasturchi'],
    ['Yo‘nalish', 'Veb-ilovalar'],
    ['Holat', 'Takliflarga ochiq'],
  ],
}

export const skills = [
  { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Python', 'REST APIs', 'SQL'] },
  { group: 'Vositalar', items: ['Git', 'GitHub', 'VS Code'] },
]

const tags = ['React', 'Tailwind', 'JavaScript']

export const projects = [
  {
    id: 'tasks',
    title: 'Vazifalar boshqaruvi',
    text: 'Ishlarni doskalar va muddatlar bilan rejalashtiradigan namunaviy ilova.',
    tags,
    task: 'Ishlarni doskalarga ajratish, har biriga muddat qo‘yish va kechikayotganlarini darhol ko‘rish.',
    solution:
      'Har bir doskada uchta ustun bor: Rejada, Jarayonda, Bajarildi. Vazifa tugmalar bilan ustundan ustunga ko‘chiriladi. Muddati o‘tgan va hali bajarilmagan vazifa “Muddati o‘tgan” deb belgilanadi. Ma’lumotlar brauzeringizning localStorage xotirasida saqlanadi, server yo‘q.',
    features: [
      'Doska qo‘shish va o‘chirish',
      'Muddatli vazifa qo‘shish, ko‘chirish va o‘chirish',
      'Sahifa yangilansa ham o‘zgarishlar saqlanadi (brauzer ruxsat bersa)',
      'Namunaviy holatga qaytarish',
    ],
  },
  {
    id: 'store',
    title: 'Onlayn do‘kon',
    text: 'Mahsulotlar katalogi, savat va buyurtma berish bo‘limi bor namunaviy do‘kon.',
    tags,
    task: 'Xaridor mahsulotni topishi, savatga yig‘ishi va buyurtma shaklini xatosiz to‘ldirishi.',
    solution:
      'Mahsulotlar va narxlar — namunaviy ro‘yxat. Qidiruv va kategoriya ro‘yxatni darhol saralaydi, savat summasi React state’da qayta hisoblanadi. Buyurtma shakli maydonlarni tekshiradi. Bu namoyish: buyurtma hech qayerga yuborilmaydi, to‘lov yo‘q.',
    features: [
      'Nom bo‘yicha qidiruv va kategoriya filtri',
      'Savatda sonini o‘zgartirish va o‘chirish',
      'Ism, telefon va manzil tekshiriladigan buyurtma shakli',
    ],
  },
  {
    id: 'analytics',
    title: 'Tahlil paneli',
    text: 'Xom ma’lumotlarni tushunarli grafiklarga aylantiradigan namunaviy panel.',
    tags,
    task: 'Matn ko‘rinishidagi xom ma’lumotni tez o‘qiladigan grafik va yakuniy sonlarga aylantirish.',
    solution:
      'Qatorlar “nom, son” ko‘rinishida yoziladi yoki CSV’dan nusxa qilib qo‘yiladi. JavaScript har bir qatorni tekshiradi: xato qatorlar sababi bilan ko‘rsatiladi, qolganlaridan SVG grafik chiziladi. Boshlang‘ich sonlar — namunaviy.',
    features: [
      'Ajratuvchi: vergul, nuqtali vergul yoki tab',
      'Ustunli va chiziqli grafik, sichqoncha yoki strelkalar bilan qiymatni ko‘rish',
      'Jami, o‘rtacha, eng katta va eng kichik qiymat hamda jadval',
    ],
  },
]

export const sections = {
  skills: { label: 'Ko‘nikmalar', title: ['Ishlatadigan', 'texnologiyalarim.'] },
  projects: {
    statement: ['Kichik versiya', 'chiqaraman, sinayman va', 'yaxshilayman.'],
    label: 'Loyihalar',
    title: ['Namunaviy', 'loyihalarim.'],
    note: 'Har bir kartada qisqa tahlil va shu sahifaning o‘zida ishlaydigan demo bor.',
    open: 'Demo va tafsilotlar',
    cta: 'Kodlarim va yangi ishlarim — GitHubda',
    ctaButton: 'GitHub profilim',
  },
  contact: { title: ['Loyiha yoki ish', 'taklifingiz bormi?'] },
}

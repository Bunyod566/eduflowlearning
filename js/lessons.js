// EduFlow: Video-darslar (kurs sahifasidagi dars pleyeri)

// ===== VIDEO-DARSLAR (animatsiyali dars-videolar: so'zlar, qoidalar, mashqlar) =====
const EN_VOCAB = [
    ["Salomlashish", [["hello", "salom", "Hello, how are you?"], ["goodbye", "xayr", "Goodbye, see you tomorrow!"], ["please", "iltimos", "Please, sit down."], ["thank you", "rahmat", "Thank you very much."], ["sorry", "kechirasiz", "Sorry, I am late."], ["welcome", "xush kelibsiz", "Welcome to our school."]]],
    ["Oila", [["mother", "ona", "My mother is a doctor."], ["father", "ota", "My father works in an office."], ["brother", "aka / uka", "I have one brother."], ["sister", "opa / singil", "My sister likes music."], ["grandmother", "buvi", "My grandmother lives in a village."], ["child", "bola", "The child is playing."]]],
    ["Ovqat", [["bread", "non", "I eat bread every morning."], ["water", "suv", "Can I have some water?"], ["apple", "olma", "This apple is sweet."], ["rice", "guruch", "We cook rice for dinner."], ["meat", "go'sht", "He does not eat meat."], ["tea", "choy", "I drink tea with lemon."]]],
    ["Sayohat", [["ticket", "chipta", "I need a train ticket."], ["airport", "aeroport", "The airport is far from here."], ["hotel", "mehmonxona", "We stay in a small hotel."], ["passport", "pasport", "Do not forget your passport."], ["map", "xarita", "Look at the map."], ["luggage", "yuk", "My luggage is heavy."]]],
    ["Ish", [["job", "ish, kasb", "She has a good job."], ["office", "ofis", "I go to the office by bus."], ["meeting", "yig'ilish", "The meeting starts at nine."], ["salary", "maosh", "His salary is high."], ["colleague", "hamkasb", "My colleague helps me."], ["deadline", "topshirish muddati", "The deadline is Friday."]]],
    ["Vaqt", [["morning", "ertalab", "Good morning!"], ["evening", "kechqurun", "We walk in the evening."], ["week", "hafta", "There are seven days in a week."], ["month", "oy", "This month is busy."], ["yesterday", "kecha", "Yesterday was Monday."], ["tomorrow", "ertaga", "See you tomorrow."]]],
    ["Uy", [["kitchen", "oshxona", "Mom is in the kitchen."], ["bedroom", "yotoqxona", "My bedroom is small."], ["window", "deraza", "Open the window, please."], ["door", "eshik", "Close the door."], ["table", "stol", "The book is on the table."], ["chair", "stul", "Take a chair."]]],
    ["Sifatlar", [["big", "katta", "It is a big city."], ["small", "kichik", "I have a small dog."], ["beautiful", "chiroyli", "The garden is beautiful."], ["difficult", "qiyin", "This test is difficult."], ["easy", "oson", "The question is easy."], ["important", "muhim", "Health is important."]]]
];
const EN_GRAM = [
    { t: "To be: am / is / are", rule: "“Bo'lmoq” fe'li shaxsga qarab o'zgaradi: I — am, he / she / it — is, we / you / they — are.", f: "I am · He/She/It is · We/You/They are", ex: [["I am a student.", "Men talabaman."], ["She is a teacher.", "U o'qituvchi."], ["They are friends.", "Ular do'stlar."]], q: ["We ___ happy. (am / is / are)", "We are happy."] },
    { t: "Present Simple", rule: "Odatiy, doimiy harakatlar uchun. He / she / it bilan fe'lga -s qo'shiladi. Savol va inkorda do / does ishlatiladi.", f: "V / V+s  ·  Do/Does + subject + V?", ex: [["I work every day.", "Men har kuni ishlayman."], ["She works in a bank.", "U bankda ishlaydi."], ["Does he work here?", "U shu yerda ishlaydimi?"]], q: ["She ___ (read) books every night.", "She reads books every night."] },
    { t: "Artikllar: a / an / the", rule: "A — undosh tovushdan oldin, an — unli tovushdan oldin (bitta, noaniq narsa). The — aniq, ma'lum narsa uchun.", f: "a + undosh · an + unli · the + aniq narsa", ex: [["a book", "bitta kitob"], ["an apple", "bitta olma"], ["The sun is hot.", "Quyosh issiq."]], q: ["I have ___ umbrella. (a / an)", "I have an umbrella."] },
    { t: "Ko'plik shakli", rule: "Ko'plik odatda -s bilan yasaladi. s, x, ch, sh dan keyin -es; undoshdan keyingi y — ies. Ba'zilari qoidasiz: man — men, child — children.", f: "+s · +es · y → ies · irregular", ex: [["one cat → two cats", "mushuk → mushuklar"], ["one box → two boxes", "quti → qutilar"], ["one child → two children", "bola → bolalar"]], q: ["One city → two ___", "Two cities."] },
    { t: "Past Simple", rule: "O'tgan zamonda tugagan harakat. Muntazam fe'llarga -ed qo'shiladi, noto'g'rilari o'zgaradi (go — went). Savol va inkorda did + asosiy fe'l.", f: "V+ed / V2  ·  Did + subject + V?", ex: [["I visited Samarkand last year.", "Men o'tgan yili Samarqandga bordim."], ["She went home early.", "U uyga erta ketdi."], ["Did you see him?", "Siz uni ko'rdingizmi?"]], q: ["Yesterday I ___ (go) to school.", "Yesterday I went to school."] },
    { t: "Present Continuous", rule: "Hozir sodir bo'layotgan harakat uchun: am / is / are + fe'l-ing.", f: "am / is / are + V-ing", ex: [["I am reading a book.", "Men kitob o'qiyapman."], ["He is sleeping.", "U uxlayapti."], ["They are playing football.", "Ular futbol o'ynayapti."]], q: ["She ___ (cook) now.", "She is cooking now."] },
    { t: "Kelasi zamon: will", rule: "Kelajakdagi qaror yoki va'da uchun will + asosiy fe'l ishlatiladi.", f: "will + V", ex: [["I will call you tomorrow.", "Ertaga sizga qo'ng'iroq qilaman."], ["It will rain today.", "Bugun yomg'ir yog'adi."], ["We will win.", "Biz g'alaba qozonamiz."]], q: ["Tomorrow I ___ (visit) my aunt.", "Tomorrow I will visit my aunt."] },
    { t: "Qiyoslash darajasi", rule: "Qisqa sifatlarga -er + than qo'shiladi, uzun sifatlar oldidan more qo'yiladi. Istisno: good — better, bad — worse.", f: "adj+er than · more + adj than", ex: [["He is taller than me.", "U mendan balandroq."], ["This book is more interesting.", "Bu kitob qiziqarliroq."], ["Today is better than yesterday.", "Bugun kechagidan yaxshiroq."]], q: ["My bag is ___ (heavy) than yours.", "My bag is heavier than yours."] }
];
const ES_VOCAB = [
    ["Salomlashish", [["hola", "salom", "¡Hola! ¿Cómo estás?"], ["adiós", "xayr", "Adiós, hasta mañana."], ["gracias", "rahmat", "Muchas gracias."], ["por favor", "iltimos", "Un café, por favor."], ["buenos días", "xayrli tong", "Buenos días, señora."], ["lo siento", "kechirasiz", "Lo siento, llego tarde."]]],
    ["Ovqat", [["pan", "non", "Quiero pan."], ["agua", "suv", "Un vaso de agua."], ["manzana", "olma", "La manzana es dulce."], ["arroz", "guruch", "Comemos arroz."], ["carne", "go'sht", "No como carne."], ["té", "choy", "Bebo té caliente."]]],
    ["Sayohat", [["billete", "chipta", "Necesito un billete."], ["aeropuerto", "aeroport", "El aeropuerto está lejos."], ["hotel", "mehmonxona", "El hotel es bonito."], ["pasaporte", "pasport", "Tengo mi pasaporte."], ["mapa", "xarita", "Mira el mapa."], ["maleta", "chamadon", "Mi maleta es grande."]]]
];
const ES_GRAM = [
    { t: "Artikllar: el / la", rule: "Ispan tilida har bir ot jinsga ega: erkak — el, ayol — la. Ko'plikda los / las.", f: "el + erkak · la + ayol · los / las", ex: [["el libro", "kitob"], ["la casa", "uy"], ["los niños", "bolalar"]], q: ["___ mesa (stol, ayol jinsi)", "la mesa"] },
    { t: "Ser — bo'lmoq", rule: "Ser — doimiy xususiyat va kim ekanlikni bildiradi: yo soy, tú eres, él / ella es, nosotros somos, ellos son.", f: "soy · eres · es · somos · son", ex: [["Yo soy estudiante.", "Men talabaman."], ["Ella es profesora.", "U o'qituvchi."], ["Nosotros somos amigos.", "Biz do'stlarmiz."]], q: ["Tú ___ de Uzbekistán. (ser)", "Tú eres de Uzbekistán."] }
];
const OUTLINES = {
    html: [["HTML nima?", ["HTML — veb-sahifaning tuzilishini yozadigan til", "Sahifa teglardan iborat: <h1>, <p>, <a>", "Har bir sahifa <html>, <head> va <body> qismlaridan tuziladi"]], ["Matn, ro'yxat va havolalar", ["<h1>–<h6> sarlavhalar, <p> paragraf", "<ul> va <ol> ro'yxat, ichida <li>", "<a href=\"...\"> boshqa sahifaga olib boradi"]], ["Rasm, jadval va forma", ["<img src alt> rasm qo'shadi", "<table>, <tr>, <th>, <td> jadval tuzadi", "<form> ichida <input> va <button> bo'ladi"]], ["Semantik teglar", ["<header>, <nav>, <main>, <footer>", "Ular sahifa qismlarining ma'nosini bildiradi", "Qidiruv tizimlari va ekran o'quvchilari uchun foydali"]]],
    css: [["CSS bilan tanishuv", ["CSS sahifaning ko'rinishini bezaydi", "Qoida: selektor { xususiyat: qiymat; }", "Teg, .klass va #id selektorlari"]], ["Rang va shrift", ["color — matn rangi, background-color — fon", "font-size, font-weight, font-family", "text-align matnni tekislaydi"]], ["Box model", ["Har bir element — quti", "padding — ichki, margin — tashqi chekinish", "border va border-radius chegara chizadi"]], ["Flexbox va Grid", ["display: flex elementlarni qatorga joylaydi", "justify-content va align-items tekislaydi", "display: grid ustun va qatorlardan to'r yaratadi"]]],
    javascript: [["O'zgaruvchilar va turlar", ["let va const bilan o'zgaruvchi e'lon qilinadi", "Turlar: number, string, boolean, array, object", "console.log() natijani chiqaradi"]], ["Shartlar", ["if / else if / else", "Taqqoslash: ===, !==, >, <", "Mantiqiy amallar: &&, ||, !"]], ["Sikllar va massivlar", ["for va while kodni takrorlaydi", "Massiv: [1, 2, 3], uzunligi .length", "forEach, map, filter metodlari"]], ["Funksiyalar", ["function nom(param) { return ... }", "Strelkali funksiya: (a, b) => a + b", "Funksiya kodni qayta ishlatishga yordam beradi"]]],
    programming: [["O'zgaruvchilar va turlar", ["O'zgaruvchi qiymat saqlaydi: name = 'Ali'", "Asosiy turlar: int, float, str, bool", "type() funksiyasi turni ko'rsatadi"]], ["Shartlar: if / else", ["if shart bajarilsa kod ishlaydi", "else — aks holda, elif — qo'shimcha shart", "Taqqoslash belgilari: ==, !=, >, <"]], ["Sikllar", ["for — ro'yxat elementlari bo'ylab yuradi", "while — shart to'g'ri bo'lguncha takrorlaydi", "break siklni to'xtatadi"]], ["Funksiyalar", ["def bilan funksiya e'lon qilinadi", "Parametr qabul qilib, return bilan qiymat qaytaradi", "Funksiya kodni qayta ishlatishga yordam beradi"]]],
    mobile: [["Flutter va widgetlar", ["Flutter — Dart tilidagi interfeys kutubxonasi", "Hamma narsa widget: Text, Row, Column", "Widgetlar daraxt shaklida joylashadi"]], ["Stateless va Stateful", ["StatelessWidget o'zgarmaydi", "StatefulWidget setState() bilan yangilanadi", "Holat o'zgarsa ekran qayta chiziladi"]], ["Navigatsiya", ["Navigator.push yangi ekranni ochadi", "Navigator.pop orqaga qaytaradi", "Ekranlar orasida ma'lumot uzatish mumkin"]], ["API bilan ishlash", ["http paketi orqali so'rov yuboriladi", "JSON ma'lumot Dart obyektiga aylantiriladi", "FutureBuilder kutish holatini ko'rsatadi"]]],
    data: [["Ma'lumot bilan tanishuv", ["Data Science — ma'lumotdan xulosa chiqarish", "pandas jadvallar (DataFrame) bilan ishlaydi", "Avval ma'lumotni tozalash kerak"]], ["Vizualizatsiya", ["matplotlib grafik chizadi", "Chiziqli, ustunli va doira diagrammalar bor", "Grafikka tushunarli sarlavha qo'ying"]], ["Machine Learning asoslari", ["Model ma'lumotdan o'rganadi", "Ma'lumot train va test qismlarga bo'linadi", "Aniqlik test ma'lumotida tekshiriladi"]], ["Birinchi model", ["scikit-learn tayyor modellar beradi", "fit() o'rgatadi, predict() bashorat qiladi", "Natija accuracy bilan baholanadi"]]],
    uiux: [["UX nima?", ["UX — foydalanuvchi tajribasi", "Avval foydalanuvchi muammosini tushuning", "Oddiy va tushunarli interfeys — yaxshi UX"]], ["Figma bilan tanishuv", ["Frame — dizayn maydoni", "Rectangle, Text, Auto layout asosiy vositalar", "Komponentlar takroriy elementlarni tejaydi"]], ["Rang va shrift", ["Asosiy rang + 1-2 qo'shimcha rang", "Matn va fon kontrasti yetarli bo'lsin", "Ko'pi bilan 2 xil shrift ishlating"]], ["Prototip", ["Ekranlarni bir-biriga bog'lang", "Foydalanuvchi yo'lini sinab ko'ring", "Fikr-mulohazaga qarab yaxshilang"]]],
    graphic: [["Kompozitsiya", ["Muvozanat va diqqat markazi", "Uchdan bir qoidasi", "Bo'sh joy ham dizaynning qismi"]], ["Photoshop qatlamlari", ["Har element alohida qatlamda bo'ladi", "Maska rasmni buzmasdan yashiradi", "Qatlamlarni nomlab boring"]], ["Illustrator va vektor", ["Vektor kattalashganda sifati buzilmaydi", "Pen tool bilan shakl chiziladi", "Logotip uchun vektor ishlatiladi"]], ["Eksport", ["Veb uchun PNG/JPG, bosma uchun PDF", "Bosma ishlarda CMYK rang rejimi", "Fayl o'lchamini tekshiring"]]],
    smm: [["Maqsadli auditoriya", ["Auditoriya yoshi, qiziqishi va muammosini aniqlang", "Har platforma uchun alohida yondashuv kerak", "Auditoriya portretini tuzing"]], ["Kontent reja", ["Haftalik reja tuzing", "Foydali, qiziqarli va sotuvchi kontentni aralashtiring", "Doimiy vaqtda joylashing"]], ["Reklama", ["Maqsad: xabardorlik yoki sotuv", "Byudjet va auditoriya tanlanadi", "Bir nechta reklama variantini sinang"]], ["Tahlil", ["Qamrov, layk, kommentariya — asosiy ko'rsatkichlar", "Eng yaxshi kontentni takrorlang", "Natijaga qarab rejani yangilang"]]],
    business: [["Biznes g'oya", ["G'oya real muammoni hal qilsin", "Mijozlardan so'rab tekshiring", "G'oyani bitta jumlada tushuntiring"]], ["Biznes model", ["Kimga, nima va qanday sotasiz", "Daromad manbalarini yozing", "Asosiy xarajatlarni hisoblang"]], ["Marketing", ["Mijozni qanday topishni belgilang", "Narx qiymatga mos bo'lsin", "Birinchi 10 mijozga e'tibor bering"]], ["Birinchi qadamlar", ["Kichik sinov (MVP) bilan boshlang", "Natijani o'lchang", "Xatolardan o'rganing"]]],
    finance: [["Pul oqimi", ["Daromad va xarajatni yozib boring", "Pul oqimi musbat bo'lishi kerak", "Zaxira jamg'armasi tuzing"]], ["Buxgalteriya asoslari", ["Aktiv, majburiyat, kapital", "Har operatsiya hujjat bilan tasdiqlanadi", "Debet va kredit"]], ["Byudjet", ["50/30/20 qoidasi", "Majburiy va ixtiyoriy xarajatlarni ajrating", "Oy oxirida tahlil qiling"]], ["Soliqlar", ["Soliq turlari bilan tanishing", "Muddatlarni o'tkazib yubormang", "Hisobotlarni vaqtida topshiring"]]]
};
const TOPIC_GRAD = { html: 'from-orange-500 to-rose-800', css: 'from-blue-600 to-violet-900', javascript: 'from-amber-500 to-orange-800', english: 'from-amber-500 to-orange-800', spanish: 'from-rose-600 to-red-900', programming: 'from-blue-700 to-indigo-900', mobile: 'from-cyan-600 to-blue-900', data: 'from-teal-600 to-cyan-900', uiux: 'from-pink-600 to-purple-800', graphic: 'from-fuchsia-600 to-purple-900', smm: 'from-fuchsia-600 to-rose-800', business: 'from-emerald-600 to-teal-900', finance: 'from-green-600 to-emerald-900' };
const LP_UI = {
    uz: { head: "Video-darslar", free: "Bepul", lockT: "Bu dars kursni sotib olgan yoki PRO foydalanuvchilar uchun ochiq", add: "Savatchaga qo'shish", voice: "Ovoz", scene: "Sahna" },
    en: { head: "Video lessons", free: "Free", lockT: "This lesson is available to course buyers and PRO users", add: "Add to cart", voice: "Voice", scene: "Scene" },
    ru: { head: "Видеоуроки", free: "Бесплатно", lockT: "Этот урок доступен тем, кто купил курс, и PRO-пользователям", add: "В корзину", voice: "Голос", scene: "Сцена" }
};
// ===== TO'LIQ EKRAN (barcha videolar uchun) =====
function toggleFS(id) {
    const el = document.getElementById(id); if (!el) return;
    const cur = document.fullscreenElement || document.webkitFullscreenElement;
    if (cur) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req) req.call(el);
}
function fsIconSync() {
    const on = !!(document.fullscreenElement || document.webkitFullscreenElement);
    const i = document.querySelector('#lp-fs i');
    if (i) i.className = 'fa-solid ' + (on ? 'fa-compress' : 'fa-expand');
}
document.addEventListener('fullscreenchange', fsIconSync);
document.addEventListener('webkitfullscreenchange', fsIconSync);

const LP_SCENE_MS = 5000;
const lpMs = sc => (sc && sc.ms) || LP_SCENE_MS;
let lp = { course: null, lessons: [], lens: [], i: 0, s: 0, el: 0, scenes: null, playing: false, timer: null, voice: true };
const lpLab = a => a[{ uz: 0, en: 1, ru: 2 }[currentLang] ?? 0];

function buildLessons(course) {
    const tp = lessonTopic(course);
    if (WEB_LESSONS[tp]) return WEB_LESSONS[tp].map(d => ({ type: 'code', title: d.t, data: d, topic: tp }));
    if (tp === 'english' || tp === 'spanish') {
        const L = tp === 'english' ? { v: EN_VOCAB, g: EN_GRAM, lang: 'en-US' } : { v: ES_VOCAB, g: ES_GRAM, lang: 'es-ES' };
        const out = [], n = Math.max(L.v.length, L.g.length);
        for (let i = 0; i < n; i++) {
            if (L.v[i]) out.push({ type: 'vocab', title: "Yangi so'zlar: " + L.v[i][0], data: L.v[i][1], lang: L.lang });
            if (L.g[i]) out.push({ type: 'rule', title: "Qoida: " + L.g[i].t, data: L.g[i], lang: L.lang });
        }
        return out;
    }
    return (OUTLINES[tp] || OUTLINES.business).map(o => ({ type: 'outline', title: o[0], data: o[1] }));
}

// ===== HTML / CSS / JavaScript kurslari uchun to'liq video-darslar =====
// Har bir dars: nima uchun kerak -> 3 tushuncha -> kod (satrma-satr) -> natija -> ko'p uchraydigan xato -> savol/javob -> takrorlash
const WEB_LESSONS = {
    html: [
        { t: "HTML nima va sahifa qanday tuziladi", goal: "Birinchi HTML sahifangizni tuzasiz",
          why: "Internetdagi har bir sayt HTML'dan boshlanadi. Brauzer HTML faylni o'qib, uni ko'rinadigan sahifaga aylantiradi.",
          pts: [["HTML teglardan iborat: ochuvchi va yopuvchi teg orasida mazmun turadi.", "<p>Salom</p>"], ["<head> ichida sahifa haqidagi ma'lumot yoziladi: nomi, kodlash. Bu qism ekranda ko'rinmaydi.", "<title>Mening saytim</title>"], ["<body> ichida ekranda ko'rinadigan hamma narsa yoziladi.", "<body> ... </body>"]],
          file: "index.html", code: "<!DOCTYPE html>\n<html lang=\"uz\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Mening saytim</title>\n</head>\n<body>\n  <h1>Salom, dunyo!</h1>\n  <p>Bu mening birinchi sahifam.</p>\n</body>\n</html>",
          bad: "<p>Salom\n<p>Xayr", good: "<p>Salom</p>\n<p>Xayr</p>", fix: "Har bir ochilgan tegni yoping: yopuvchi teg nomi oldida / belgisi bo'ladi.",
          q: "Ekranda ko'rinadigan mazmun qaysi teg ichida yoziladi?", a: "<body> ichida. <head> esa sahifa haqidagi ma'lumot uchun.",
          sum: ["HTML — sahifaning tuzilishini yozadigan til", "<head> — ma'lumot, <body> — ko'rinadigan qism", "Ochilgan teg yopilishi kerak"] },
        { t: "Sarlavha va matn", goal: "Matnni sarlavha va paragraflarga bo'lishni o'rganasiz",
          why: "Matn tartibli bo'lsa, uni o'quvchi ham, Google ham oson tushunadi. Sarlavhalar sahifaning mundarijasi kabi ishlaydi.",
          pts: [["<h1> dan <h6> gacha sarlavhalar bor. <h1> eng muhimi va sahifada bitta bo'ladi.", "<h1>Bosh sarlavha</h1>"], ["<p> — paragraf. Har bir fikr alohida paragrafda yoziladi.", "<p>Matn...</p>"], ["<strong> muhim so'zni qalin, <em> esa urg'uli (qiya) qiladi.", "<strong>Diqqat!</strong>"]],
          file: "index.html", code: "<h1>EduFlow blogi</h1>\n<h2>HTML nima?</h2>\n<p>HTML — sahifaning <strong>tuzilishi</strong>.</p>\n<h2>CSS nima?</h2>\n<p>CSS sahifani <em>chiroyli</em> qiladi.</p>",
          bad: "<h1>Narxi: 100 000 so'm</h1>", good: "<p><strong>Narxi: 100 000 so'm</strong></p>", fix: "Sarlavha matnni kattalashtirish uchun emas, tuzilma uchun. O'lchamni keyin CSS bilan beramiz.",
          q: "Bitta sahifada nechta <h1> bo'lishi tavsiya etiladi?", a: "Bitta: u sahifaning asosiy mavzusini bildiradi.",
          sum: ["<h1>–<h6> — sarlavhalar darajasi", "<p> — paragraf", "<strong> qalin, <em> qiya"] },
        { t: "Ro'yxatlar", goal: "Nuqtali va raqamli ro'yxat tuzasiz",
          why: "Menyular, xarid ro'yxatlari, retsept qadamlari — saytlardagi juda ko'p narsa aslida ro'yxat.",
          pts: [["<ul> — nuqtali ro'yxat: tartib muhim bo'lmaganda ishlatiladi.", "<ul> ... </ul>"], ["<ol> — raqamli ro'yxat: qadamlar va reytinglar uchun.", "<ol> ... </ol>"], ["Ro'yxatning har bir elementi <li> ichida yoziladi.", "<li>Non</li>"]],
          file: "index.html", code: "<h3>Xarid ro'yxati</h3>\n<ul>\n  <li>Non</li>\n  <li>Sut</li>\n</ul>\n<h3>Choy damlash</h3>\n<ol>\n  <li>Suv qaynating</li>\n  <li>Choy soling</li>\n</ol>",
          bad: "<ul>\n  Non\n  Sut\n</ul>", good: "<ul>\n  <li>Non</li>\n  <li>Sut</li>\n</ul>", fix: "<ul> va <ol> ichiga to'g'ridan-to'g'ri faqat <li> yoziladi.",
          q: "Retsept qadamlari uchun qaysi ro'yxat mos?", a: "<ol>, chunki qadamlarning tartibi muhim.",
          sum: ["<ul> — nuqtali ro'yxat", "<ol> — raqamli ro'yxat", "Har bir element — <li>"] },
        { t: "Havolalar va rasmlar", goal: "Sahifalarni bog'laysiz va rasm qo'yasiz",
          why: "Havolalar saytlarni bir-biriga bog'laydi — internet shu tufayli \"to'r\" deb ataladi. Rasmlar esa sahifani jonli qiladi.",
          pts: [["<a> — havola. href atributida u olib boradigan manzil yoziladi.", "<a href=\"https://eduflow.uz\">EduFlow</a>"], ["target=\"_blank\" havolani yangi oynada ochadi.", "<a href=\"...\" target=\"_blank\">"], ["<img> rasm qo'yadi: src — fayl manzili, alt — rasm tavsifi. <img> yopilmaydi.", "<img src=\"mushuk.jpg\" alt=\"Mushuk\">"]],
          file: "index.html", code: "<p>Kurslarni <a href=\"https://eduflow.uz\">EduFlow</a>'da ko'ring.</p>\n<img src=\"logo.png\" alt=\"EduFlow logotipi\"\n     width=\"160\">",
          bad: "<img src=\"toshkent.jpg\">", good: "<img src=\"toshkent.jpg\" alt=\"Toshkent manzarasi\">", fix: "alt bo'lmasa, rasm yuklanmaganda yoki ko'zi ojiz foydalanuvchi uchun rasm nima ekanligi noma'lum qoladi.",
          q: "Rasm yuklanmasa, uning o'rnida nima ko'rinadi?", a: "alt atributidagi matn.",
          sum: ["<a href> — havola", "<img src alt> — rasm", "alt matnini doim yozing"] },
        { t: "Jadvallar", goal: "Dars jadvalini HTML'da tuzasiz",
          why: "Narxlar, baholar, dars jadvali kabi qator va ustunli ma'lumot jadvalda tushunarli ko'rinadi.",
          pts: [["<table> — jadval. U qatorlardan (<tr>) tuziladi.", "<table> <tr>...</tr> </table>"], ["<th> — sarlavha katak (qalin va o'rtada), <td> — oddiy katak.", "<th>Ism</th> <td>Ali</td>"], ["Jadval faqat jadvalli ma'lumot uchun. Sahifani joylashtirish uchun CSS ishlatiladi.", null]],
          file: "index.html", code: "<table border=\"1\">\n  <tr><th>Kun</th><th>Fan</th></tr>\n  <tr><td>Dushanba</td><td>HTML</td></tr>\n  <tr><td>Chorshanba</td><td>CSS</td></tr>\n  <tr><td>Juma</td><td>JavaScript</td></tr>\n</table>",
          bad: "<table>\n  <td>Ali</td>\n</table>", good: "<table>\n  <tr><td>Ali</td></tr>\n</table>", fix: "Kataklar doim <tr> qatori ichida bo'ladi.",
          q: "Jadvalning sarlavha katagi qaysi teg bilan yoziladi?", a: "<th> (table header).",
          sum: ["<table> — jadval", "<tr> — qator", "<th> sarlavha, <td> oddiy katak"] },
        { t: "Formalar", goal: "Ro'yxatdan o'tish formasini yasaysiz",
          why: "Kirish, ro'yxatdan o'tish, qidiruv, buyurtma — foydalanuvchidan ma'lumot olishning hammasi formalar orqali bo'ladi.",
          pts: [["<form> — ma'lumot yig'adigan blok. Ichida maydonlar va tugma bo'ladi.", "<form> ... </form>"], ["<input> turi type bilan beriladi: text, email, password, number, checkbox.", "<input type=\"email\">"], ["<label> maydon nomini yozadi, placeholder esa maydon ichidagi maslahat matn.", "<label for=\"ism\">Ism</label>"]],
          file: "index.html", code: "<form>\n  <label for=\"ism\">Ismingiz</label>\n  <input id=\"ism\" type=\"text\" placeholder=\"Ali\">\n  <label for=\"pochta\">Email</label>\n  <input id=\"pochta\" type=\"email\" placeholder=\"ali@mail.uz\">\n  <button>Yuborish</button>\n</form>",
          demoCss: "label,input{display:block;margin:3px 0}input{padding:4px;width:200px}button{margin-top:6px}",
          bad: "<input type=\"text\" placeholder=\"Parol\">", good: "<input type=\"password\" placeholder=\"Parol\">", fix: "Parol uchun type=\"password\" yozing: kiritilgan belgilar nuqta bo'lib ko'rinadi.",
          q: "Email kiritiladigan maydonga qaysi type mos?", a: "type=\"email\": brauzer @ belgisi bor-yo'qligini o'zi tekshiradi.",
          sum: ["<form> — forma", "<input type> — maydon turi", "<label> va placeholder — tushuntirish"] },
        { t: "Semantik teglar", goal: "Sahifani ma'noli qismlarga bo'lasiz",
          why: "Hammasini <div> bilan ham yozsa bo'ladi. Lekin semantik teglar qaysi qism nima ekanini brauzerga, Google'ga va ekran o'quvchi dasturlarga aytadi.",
          pts: [["<header> — sahifa boshi: logo va menyu turadi.", "<header>...</header>"], ["<nav> — havolalar menyusi, <main> — asosiy mazmun (sahifada bitta).", "<main>...</main>"], ["<footer> — sahifa oxiri: aloqa va mualliflik ma'lumoti.", "<footer>© 2026</footer>"]],
          file: "index.html", code: "<header>\n  <b>EduFlow</b>\n  <nav><a href=\"#\">Kurslar</a> | <a href=\"#\">Aloqa</a></nav>\n</header>\n<main>\n  <h1>HTML kursi</h1>\n  <p>Noldan veb-sahifa yaratamiz.</p>\n</main>\n<footer>© 2026 EduFlow</footer>",
          bad: "<div class=\"menyu\">\n  <a href=\"#\">Kurslar</a>\n</div>", good: "<nav>\n  <a href=\"#\">Kurslar</a>\n</nav>", fix: "Menyu uchun <nav> yozing: uning vazifasi teg nomidan ko'rinib turadi.",
          q: "Sahifaning asosiy mazmuni qaysi tegga yoziladi?", a: "<main> — u sahifada faqat bitta bo'ladi.",
          sum: ["<header> va <nav> — boshi va menyu", "<main> — asosiy mazmun", "<footer> — sahifa oxiri"] },
        { t: "Loyiha: shaxsiy sahifa", goal: "O'rganganlaringizni birlashtirib, o'zingiz haqingizda sahifa yasaysiz",
          why: "Birinchi portfolio sahifasi — dasturchining tashrif qog'ozi. Uni yasash uchun barcha kerakli teglarni allaqachon bilasiz.",
          pts: [["Tuzilma: <header>, <main>, <footer>.", null], ["<main> ichida: o'zingiz haqingizda paragraf va qiziqishlar ro'yxati.", "<ul><li>Dasturlash</li></ul>"], ["Oxirida aloqa havolasi: mailto: pochta dasturini ochadi.", "<a href=\"mailto:ali@mail.uz\">Yozing</a>"]],
          file: "index.html", code: "<header><h1>Ali Valiyev</h1></header>\n<main>\n  <p>Men <strong>veb-dasturchi</strong> bo'lishni o'rganyapman.</p>\n  <h2>Qiziqishlarim</h2>\n  <ul><li>Dasturlash</li><li>Futbol</li><li>Kitob</li></ul>\n</main>\n<footer><a href=\"mailto:ali@mail.uz\">Menga yozing</a></footer>",
          bad: "<h1>Ali Valiyev</h1>\n<h1>Qiziqishlarim</h1>", good: "<h1>Ali Valiyev</h1>\n<h2>Qiziqishlarim</h2>", fix: "Bo'lim sarlavhalari uchun <h2> ishlating: <h1> sahifada bitta bo'ladi.",
          q: "mailto: bilan boshlanadigan havola nima qiladi?", a: "Pochta dasturini ochib, shu manzilga xat yozishni boshlaydi.",
          sum: ["Sahifa: header, main, footer", "Matn, ro'yxat va havola birgalikda", "Keyingi qadam: CSS bilan bezash"] },
    ],
    css: [
        { t: "CSS nima va qanday ulanadi", goal: "Sahifaga birinchi uslubni berasiz",
          why: "HTML sahifaning skeleti bo'lsa, CSS uning kiyimi: ranglar, shriftlar, o'lchamlar va joylashuv.",
          pts: [["CSS qoidasi: selektor { xususiyat: qiymat; }", "h1 { color: blue; }"], ["CSS faylni HTML'ga <head> ichida <link> bilan ulaymiz.", "<link rel=\"stylesheet\" href=\"style.css\">"], ["Bitta qoida sahifadagi barcha mos elementlarga birdan ta'sir qiladi.", null]],
          file: "style.css", code: "h1 {\n  color: #2563eb;\n  font-size: 32px;\n}\np {\n  color: #6b7280;\n}",
          demo: "<h1>Salom, CSS!</h1>\n<p>Bu matn kulrang.</p>",
          bad: "h1 { color blue }", good: "h1 { color: blue; }", fix: "Xususiyatdan keyin ikki nuqta (:), qiymatdan keyin nuqtali vergul (;) qo'yiladi.",
          q: "CSS faylni HTML'ga qaysi teg ulaydi?", a: "<head> ichidagi <link rel=\"stylesheet\" href=\"style.css\">.",
          sum: ["CSS — sahifaning ko'rinishi", "selektor { xususiyat: qiymat; }", "<link> bilan ulanadi"] },
        { t: "Selektorlar: teg, klass, id", goal: "Kerakli elementni aniq tanlashni o'rganasiz",
          why: "Selektor CSS'ga qaysi elementni bezash kerakligini aytadi. To'g'ri selektor — toza va tushunarli kod.",
          pts: [["Teg selektori p { } — sahifadagi barcha <p> larga ta'sir qiladi.", "p { color: gray; }"], ["Klass .nom { } — class=\"nom\" bo'lgan istalgan elementga. Bir nechta elementda ishlatsa bo'ladi.", ".muhim { color: red; }"], ["id #nom { } — faqat bitta elementga. Bitta id sahifada bir marta ishlatiladi.", "#sarlavha { font-size: 40px; }"]],
          file: "style.css", code: "p {\n  color: #6b7280;\n}\n.muhim {\n  color: #dc2626;\n  font-weight: bold;\n}\n#sarlavha {\n  color: #7c3aed;\n}",
          demo: "<h1 id=\"sarlavha\">Yangiliklar</h1>\n<p>Oddiy paragraf.</p>\n<p class=\"muhim\">Muhim xabar!</p>",
          bad: "muhim { color: red; }", good: ".muhim { color: red; }", fix: "Klass nomi oldidan nuqta (.), id oldidan panjara (#) qo'yiladi.",
          q: "class=\"karta\" bo'lgan elementni qaysi selektor tanlaydi?", a: ".karta",
          sum: ["p — teg", ".nom — klass (ko'p marta)", "#nom — id (bir marta)"] },
        { t: "Ranglar va fon", goal: "Matn va fonni bo'yashni o'rganasiz",
          why: "Rang saytning kayfiyatini belgilaydi va muhim narsalarga e'tibor qaratadi.",
          pts: [["color — matn rangi, background-color — fon rangi.", "background-color: #f1f5f9;"], ["Rangni nomi (red), HEX (#ff0000) yoki rgb(255, 0, 0) bilan yozish mumkin.", "color: rgb(37, 99, 235);"], ["Gradient — bir rangdan boshqasiga silliq o'tish.", "background: linear-gradient(#60a5fa, #a78bfa);"]],
          file: "style.css", code: "body {\n  background-color: #f1f5f9;\n}\n.banner {\n  background: linear-gradient(90deg, #2563eb, #9333ea);\n  color: white;\n  padding: 16px;\n}",
          demo: "<div class=\"banner\">Yangi kurs: CSS!</div>\n<p>Fon och kulrang.</p>",
          bad: ".banner {\n  color: white;\n}", good: ".banner {\n  color: white;\n  background: #2563eb;\n}", fix: "Oq matn oq fonda ko'rinmaydi: matn va fon rangi bir-biridan aniq farq qilsin.",
          q: "#000000 qaysi rang?", a: "Qora. #ffffff esa oq.",
          sum: ["color va background-color", "nom, HEX, rgb()", "linear-gradient — o'tishli fon"] },
        { t: "Shriftlar va matn", goal: "Matnni o'qishga qulay qilasiz",
          why: "Saytdagi ma'lumotning ko'p qismi matn. Shrift, o'lcham va qator oralig'i to'g'ri tanlansa, matn oson o'qiladi.",
          pts: [["font-family — shrift turi, font-size — o'lcham (px yoki rem).", "font-size: 18px;"], ["font-weight: bold — qalin, font-style: italic — qiya.", "font-weight: bold;"], ["text-align — tekislash, line-height — qatorlar orasidagi masofa.", "line-height: 1.6;"]],
          file: "style.css", code: "body {\n  font-family: Arial, sans-serif;\n  line-height: 1.6;\n}\nh1 {\n  font-size: 28px;\n  text-align: center;\n  text-transform: uppercase;\n}",
          demo: "<h1>Blog</h1>\n<p>Qatorlar orasi kengroq bo'lsa, matnni o'qish osonlashadi.</p>",
          bad: "p { font-size: 18; }", good: "p { font-size: 18px; }", fix: "O'lcham birliksiz yozilsa, brauzer qoidani e'tiborsiz qoldiradi. px, rem yoki % qo'shing.",
          q: "Matnni markazga qaysi xususiyat tekislaydi?", a: "text-align: center;",
          sum: ["font-family va font-size", "font-weight va font-style", "text-align va line-height"] },
        { t: "Box model: padding, border, margin", goal: "Elementlar orasidagi masofani boshqarasiz",
          why: "Sahifadagi har bir element — to'rtburchak quti. Uning o'lchami mazmun, ichki chekinish, chegara va tashqi chekinishdan tashkil topadi.",
          pts: [["padding — mazmun bilan chegara orasidagi ichki bo'sh joy.", "padding: 16px;"], ["border — chegara: qalinligi, turi va rangi.", "border: 2px solid #2563eb;"], ["margin — elementdan tashqaridagi bo'sh joy: uni qo'shnilaridan uzoqlashtiradi.", "margin: 12px;"]],
          file: "style.css", code: ".karta {\n  padding: 16px;\n  border: 2px solid #2563eb;\n  border-radius: 12px;\n  margin: 12px;\n  background: #eff6ff;\n}",
          demo: "<div class=\"karta\">Karta 1</div>\n<div class=\"karta\">Karta 2</div>",
          bad: ".karta {\n  width: 200px;\n  padding: 20px;\n}", good: ".karta {\n  width: 200px;\n  padding: 20px;\n  box-sizing: border-box;\n}", fix: "Odatda padding kenglikka qo'shiladi va quti 240px bo'lib qoladi. box-sizing: border-box bilan u aynan 200px bo'ladi.",
          q: "Element ichidagi bo'sh joy qaysi xususiyat bilan beriladi?", a: "padding. margin esa tashqaridagi bo'sh joy.",
          sum: ["padding — ichki joy", "border — chegara", "margin — tashqi joy"] },
        { t: "Flexbox", goal: "Elementlarni qatorga chiroyli joylaysiz",
          why: "Menyular, kartalar qatori, tugmalar guruhi — Flexbox bilan bularni bir necha qatorda joylash mumkin.",
          pts: [["display: flex — ichidagi elementlarni bir qatorga qo'yadi.", "display: flex;"], ["justify-content — gorizontal bo'yicha tekislaydi: center, space-between.", "justify-content: space-between;"], ["align-items: center — vertikal markazlaydi, gap — elementlar orasidagi masofa.", "gap: 12px;"]],
          file: "style.css", code: ".menyu {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px;\n  background: #1e293b;\n}\n.menyu a {\n  color: white;\n}",
          demo: "<nav class=\"menyu\">\n  <b style=\"color:#facc15\">EduFlow</b>\n  <a href=\"#\">Kurslar</a>\n  <a href=\"#\">Aloqa</a>\n</nav>",
          bad: ".menyu a {\n  display: flex;\n}", good: ".menyu {\n  display: flex;\n}", fix: "display: flex ota elementga yoziladi: u o'zining ichidagi elementlarni joylashtiradi.",
          q: "Flex elementlarni vertikal markazlash uchun nima yoziladi?", a: "align-items: center;",
          sum: ["display: flex — qator", "justify-content — gorizontal", "align-items — vertikal"] },
        { t: "Grid", goal: "Rasmlar galereyasini to'r ko'rinishida yasaysiz",
          why: "Grid sahifani ustun va qatorlardan iborat to'rga bo'ladi: galereya, mahsulotlar va kartalar uchun juda qulay.",
          pts: [["display: grid — elementlarni to'rga joylaydi.", "display: grid;"], ["grid-template-columns: repeat(3, 1fr) — 3 ta teng ustun. fr — bo'sh joyning ulushi.", "grid-template-columns: 1fr 2fr;"], ["gap — kataklar orasidagi masofa.", "gap: 10px;"]],
          file: "style.css", code: ".galereya {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n}\n.galereya div {\n  background: #c7d2fe;\n  padding: 14px;\n  text-align: center;\n}",
          demo: "<div class=\"galereya\">\n  <div>1</div><div>2</div><div>3</div>\n  <div>4</div><div>5</div><div>6</div>\n</div>",
          bad: "grid-template-columns: 3;", good: "grid-template-columns: repeat(3, 1fr);", fix: "Bu yerda ustunlar soni emas, har bir ustunning o'lchami yoziladi.",
          q: "\"1fr 2fr\" bo'lsa, ikkinchi ustun birinchisidan necha marta keng?", a: "2 marta.",
          sum: ["display: grid — to'r", "repeat(3, 1fr) — 3 teng ustun", "gap — oraliq"] },
        { t: "Hover va moslashuvchan dizayn", goal: "Tugmani jonlantirasiz va telefonga moslaysiz",
          why: "Zamonaviy sayt sichqonchaga javob beradi va telefonda ham, kompyuterda ham chiroyli ko'rinadi.",
          pts: [[":hover — sichqoncha ustiga kelganda uslub o'zgaradi.", ".tugma:hover { background: #7c3aed; }"], ["transition — o'zgarishni silliq qiladi.", "transition: 0.3s;"], ["@media — ekran o'lchamiga qarab boshqa uslub beradi.", "@media (max-width: 600px) { ... }"]],
          file: "style.css", code: ".tugma {\n  background: #2563eb;\n  color: white;\n  padding: 10px 20px;\n  border: none;\n  border-radius: 8px;\n  transition: 0.3s;\n}\n.tugma:hover {\n  background: #7c3aed;\n}",
          demo: "<button class=\"tugma\">Kursga yozilish</button>\n<p>Sichqonchani tugma ustiga olib boring.</p>",
          bad: ".tugma :hover { ... }", good: ".tugma:hover { ... }", fix: "Klass nomi bilan :hover orasida bo'sh joy bo'lmasligi kerak.",
          q: "Telefon ekrani uchun alohida uslub qaysi qoida bilan yoziladi?", a: "@media (max-width: ...) qoidasi bilan.",
          sum: [":hover — sichqoncha ustida", "transition — silliq o'zgarish", "@media — ekranga moslash"] },
    ],
    javascript: [
        { t: "JavaScript nima va console.log", goal: "Birinchi JavaScript kodingizni ishga tushirasiz",
          why: "HTML — tuzilma, CSS — ko'rinish, JavaScript esa sahifani jonlantiradi: tugma bosilganda nimadir sodir bo'ladi, hisob-kitob qilinadi.",
          pts: [["JavaScript brauzerda ishlaydi va sahifaga <script> tegi orqali ulanadi.", "<script src=\"main.js\"><\/script>"], ["console.log() natijani konsolga chiqaradi: kodni tekshirishning eng oddiy usuli.", "console.log(\"Salom!\");"], ["// bilan boshlangan qator — izoh. U bajarilmaydi, kodni tushuntirish uchun yoziladi.", "// bu izoh"]],
          file: "main.js", code: "console.log(\"Salom, dunyo!\");\nconsole.log(2 + 3);\nconsole.log(\"Yosh:\", 15);\n// bu izoh, u bajarilmaydi",
          out: "Salom, dunyo!\n5\nYosh: 15",
          bad: "Console.log(\"Salom\");", good: "console.log(\"Salom\");", fix: "JavaScript katta va kichik harfni farqlaydi: console kichik harf bilan yoziladi.",
          q: "console.log(10 - 4) nimani chiqaradi?", a: "6",
          sum: ["JavaScript — sahifaning \"miyasi\"", "console.log() — natijani ko'rish", "// — izoh"] },
        { t: "O'zgaruvchilar va turlar", goal: "Ma'lumotni o'zgaruvchilarda saqlaysiz",
          why: "Dastur ma'lumot bilan ishlaydi: ism, narx, ball. O'zgaruvchi — shu ma'lumotni saqlaydigan nomli quti.",
          pts: [["let — keyin o'zgarishi mumkin bo'lgan qiymat, const — o'zgarmaydigan qiymat.", "let yosh = 15;"], ["Asosiy turlar: son (number), matn (string), true/false (boolean).", "const ism = \"Ali\";"], ["typeof qiymatning turini aytadi.", "typeof 42  // \"number\""]],
          file: "main.js", code: "const ism = \"Malika\";\nlet yosh = 16;\nyosh = yosh + 1;\nconst talaba = true;\nconsole.log(ism, yosh);\nconsole.log(typeof ism);\nconsole.log(typeof talaba);",
          out: "Malika 17\nstring\nboolean",
          bad: "const narx = 100;\nnarx = 120;", good: "let narx = 100;\nnarx = 120;", fix: "const qiymatini qayta berib bo'lmaydi, xato chiqadi. O'zgaradigan qiymat uchun let ishlating.",
          q: "let son = \"5\"; bo'lsa, son qaysi turda?", a: "string (matn), chunki u qo'shtirnoq ichida.",
          sum: ["let — o'zgaradi, const — o'zgarmaydi", "number, string, boolean", "typeof — turni bilish"] },
        { t: "Amallar va matnlar", goal: "Hisob-kitob qilasiz va matn yig'asiz",
          why: "Savatchadagi jami narx, chegirma, salomlashish matni — bularning hammasi amallar bilan hisoblanadi.",
          pts: [["Arifmetik amallar: + - * / va % (bo'linmaning qoldig'i).", "10 % 3  // 1"], ["Matnlarni + bilan qo'shish mumkin.", "\"Salom, \" + ism"], ["Shablon matn `...${...}...` qiymatni matn ichiga qo'yadi.", "`Salom, ${ism}!`"]],
          file: "main.js", code: "const narx = 25000;\nconst soni = 3;\nconst jami = narx * soni;\nconsole.log(jami);\nconsole.log(10 % 3);\nconst ism = \"Ali\";\nconsole.log(`Salom, ${ism}! Jami: ${jami} so'm`);",
          out: "75000\n1\nSalom, Ali! Jami: 75000 so'm",
          bad: "console.log(\"5\" + 3);  // \"53\"", good: "console.log(Number(\"5\") + 3);  // 8", fix: "Matn va son qo'shilsa, natija matn bo'ladi. Avval Number() bilan songa aylantiring.",
          q: "7 % 2 nimaga teng?", a: "1: 7 ni 2 ga bo'lganda qoldiq 1 bo'ladi.",
          sum: ["+ - * / %", "Matnlarni + bilan qo'shish", "`${}` — shablon matn"] },
        { t: "Shartlar: if / else", goal: "Dasturga qaror qabul qilishni o'rgatasiz",
          why: "Dastur vaziyatga qarab har xil ishlashi kerak: parol to'g'ri bo'lsa kiritadi, ball yetarli bo'lsa testdan o'tkazadi.",
          pts: [["if (shart) { ... } — shart to'g'ri bo'lsa, ichidagi kod bajariladi.", "if (yosh >= 18) { ... }"], ["else if va else — boshqa holatlar uchun.", "else { ... }"], ["Taqqoslash: === teng, !== teng emas, > < >= <=. && — \"va\", || — \"yoki\".", "ball >= 60 && ball < 80"]],
          file: "main.js", code: "const ball = 78;\nif (ball >= 90) {\n  console.log(\"A'lo\");\n} else if (ball >= 60) {\n  console.log(\"Yaxshi\");\n} else {\n  console.log(\"Qayta topshiring\");\n}",
          out: "Yaxshi",
          bad: "if (ball = 100) { ... }", good: "if (ball === 100) { ... }", fix: "Bitta = qiymat beradi, === esa taqqoslaydi.",
          q: "5 === \"5\" natijasi nima?", a: "false: biri son, biri matn. === turni ham tekshiradi.",
          sum: ["if / else if / else", "===, !==, >, <", "&& va ||"] },
        { t: "Sikllar", goal: "Ishni takrorlashni dasturga topshirasiz",
          why: "1 dan 100 gacha sonlarni chiqarish uchun 100 qator yozmaymiz: sikl bitta kodni kerakli marta takrorlaydi.",
          pts: [["for — necha marta takrorlanishi oldindan ma'lum bo'lganda ishlatiladi.", "for (let i = 1; i <= 5; i++)"], ["while — shart to'g'ri ekan, takrorlashda davom etadi.", "while (son > 0) { ... }"], ["break siklni to'xtatadi, continue esa keyingi qadamga o'tkazadi.", "if (i === 3) break;"]],
          file: "main.js", code: "for (let i = 1; i <= 3; i++) {\n  console.log(i + \" x 2 = \" + i * 2);\n}\nlet qolgan = 3;\nwhile (qolgan > 0) {\n  console.log(\"Qoldi:\", qolgan);\n  qolgan--;\n}",
          out: "1 x 2 = 2\n2 x 2 = 4\n3 x 2 = 6\nQoldi: 3\nQoldi: 2\nQoldi: 1",
          bad: "while (son > 0) {\n  console.log(son);\n}", good: "while (son > 0) {\n  console.log(son);\n  son--;\n}", fix: "Sikl ichida shart o'zgarmasa, sikl hech qachon tugamaydi va sahifa qotib qoladi.",
          q: "for (let i = 0; i < 3; i++) necha marta aylanadi?", a: "3 marta: i = 0, 1, 2.",
          sum: ["for — sanab takrorlash", "while — shart bilan", "break va continue"] },
        { t: "Funksiyalar", goal: "Kodni qayta ishlatiladigan bo'laklarga ajratasiz",
          why: "Bir xil kodni ko'p joyda yozish o'rniga, uni funksiyaga solib, kerakli joyda chaqiramiz.",
          pts: [["Funksiya — nomlangan kod bo'lagi: bir marta yoziladi, ko'p marta chaqiriladi.", "function salom() { ... }"], ["Parametr — funksiyaga beriladigan qiymat, return — natijani qaytaradi.", "return a + b;"], ["Strelkali funksiya — qisqa yozuv.", "const kvadrat = n => n * n;"]],
          file: "main.js", code: "function salom(ism) {\n  return `Salom, ${ism}!`;\n}\nconst kvadrat = n => n * n;\n\nconsole.log(salom(\"Bunyod\"));\nconsole.log(kvadrat(7));",
          out: "Salom, Bunyod!\n49",
          bad: "function yigindi(a, b) {\n  console.log(a + b);\n}", good: "function yigindi(a, b) {\n  return a + b;\n}", fix: "console.log faqat ekranga chiqaradi. Natijani keyin ishlatish uchun return kerak.",
          q: "return'i yo'q funksiya nimani qaytaradi?", a: "undefined.",
          sum: ["function nom(param) { }", "return — natija", "=> — qisqa yozuv"] },
        { t: "Massivlar va obyektlar", goal: "Ko'p ma'lumotni tartibli saqlaysiz",
          why: "Kurslar ro'yxati, savatcha, foydalanuvchi ma'lumotlari — bularning hammasi massiv va obyektlarda saqlanadi.",
          pts: [["Massiv — tartiblangan ro'yxat [ ]. Indeks 0 dan boshlanadi.", "mevalar[0]  // \"olma\""], ["push element qo'shadi, length uzunlikni beradi, for...of aylanib chiqadi.", "mevalar.push(\"nok\");"], ["Obyekt — kalit: qiymat juftliklari { }.", "talaba.ism"]],
          file: "main.js", code: "const mevalar = [\"olma\", \"anor\"];\nmevalar.push(\"uzum\");\nconsole.log(mevalar.length);\nfor (const m of mevalar) console.log(m);\n\nconst talaba = { ism: \"Aziza\", ball: 95 };\nconsole.log(talaba.ism, talaba.ball);",
          out: "3\nolma\nanor\nuzum\nAziza 95",
          bad: "mevalar[3]  // uzum?", good: "mevalar[2]  // \"uzum\"", fix: "3 ta elementli massivda oxirgi indeks 2, chunki sanash 0 dan boshlanadi.",
          q: "[10, 20, 30][1] nimaga teng?", a: "20.",
          sum: ["[ ] — massiv, indeks 0 dan", "push, length, for...of", "{ } — obyekt"] },
        { t: "DOM: sahifani jonlantirish", goal: "Tugma bosilganda sahifani o'zgartirasiz",
          why: "JavaScript HTML elementlarini topib, ularni o'zgartira oladi va bosishlarga javob beradi. Saytlardagi barcha interaktivlik shu yerdan boshlanadi.",
          pts: [["document.querySelector — elementni CSS selektori bilan topadi.", "document.querySelector(\"#natija\")"], ["textContent — element matnini o'zgartiradi.", "el.textContent = \"Yangi matn\";"], ["addEventListener(\"click\", ...) — bosilganda funksiyani ishga tushiradi.", "tugma.addEventListener(\"click\", f);"]],
          file: "main.js", code: "const tugma = document.querySelector(\"#tugma\");\nconst son = document.querySelector(\"#son\");\nlet hisob = 0;\n\ntugma.addEventListener(\"click\", () => {\n  hisob++;\n  son.textContent = hisob;\n});",
          web: "<p>Bosildi: <b id=\"son\">0</b> marta</p>\n<button id=\"tugma\">Meni bosing</button>",
          bad: "document.querySelector(\"tugma\")", good: "document.querySelector(\"#tugma\")", fix: "id bo'yicha qidirganda # belgisini unutmang, xuddi CSS'dagidek.",
          q: "Element matnini qaysi xususiyat bilan o'zgartiramiz?", a: "textContent bilan.",
          sum: ["querySelector — elementni topish", "textContent — matnni o'zgartirish", "addEventListener — bosishga javob"] },
    ],
};

// Oddiy sintaksis ranglash (VS Code Dark+ ranglari)
const LP_HL = {
    html: [/(<!--.*?-->)|(<\/?[a-zA-Z][a-zA-Z0-9]*|<!DOCTYPE)|(\s[a-zA-Z-]+)(?==)|("[^"]*")|(\/?>)/g, ['#6a9955', '#569cd6', '#9cdcfe', '#ce9178', '#808080']],
    css: [/(\/\*.*?\*\/)|(@[a-z-]+)|([^{}\n;:][^{}\n;]*?)(?=\s*\{)|([a-z-]+)(?=\s*:\s)|(#[0-9a-fA-F]{3,8}\b|-?\d*\.?\d+(?:px|rem|em|%|fr|s|deg)?)|("[^"]*")/g, ['#6a9955', '#c586c0', '#d7ba7d', '#9cdcfe', '#b5cea8', '#ce9178']],
    js: [/(\/\/.*)|(`(?:[^`\\]|\\.)*`|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(const|let|var|function|return|if|else|for|while|of|in|new|true|false|null|undefined|typeof|break|continue)\b|\b(\d+(?:\.\d+)?)\b|([A-Za-z_$][\w$]*)(?=\s*\()/g, ['#6a9955', '#ce9178', '#569cd6', '#b5cea8', '#dcdcaa']],
};
function lpHlLine(line, lang) {
    const rule = LP_HL[lang === 'javascript' ? 'js' : lang] || LP_HL.html, re = new RegExp(rule[0].source, 'g'), colors = rule[1];
    let out = '', last = 0, m;
    while ((m = re.exec(line))) {
        if (!m[0]) { re.lastIndex++; continue; }
        out += escapeHtml(line.slice(last, m.index));
        let g = 1; while (g < m.length && m[g] === undefined) g++;
        const c = colors[g - 1];
        out += c ? `<span style="color:${c}">${escapeHtml(m[0])}</span>` : escapeHtml(m[0]);
        last = m.index + m[0].length;
    }
    return out + escapeHtml(line.slice(last));
}
function lpCodeBox(code, lang, opts = {}) {
    const lines = code.split('\n');
    return `<div translate="no" class="rounded-xl overflow-hidden text-left shadow-2xl w-max min-w-full ${opts.cls || ''}" style="background:#1e1e1e;${opts.border ? 'border:2px solid ' + opts.border : ''}">
        ${opts.file ? `<div class="flex items-center gap-1.5 px-3 h-6 text-[10px]" style="background:#2d2d2d;color:#ccc"><span class="w-2 h-2 rounded-full" style="background:#ff5f57"></span><span class="w-2 h-2 rounded-full" style="background:#febc2e"></span><span class="w-2 h-2 rounded-full" style="background:#28c840"></span><span class="ml-2">${escapeHtml(opts.file)}</span></div>` : ''}
        <div class="px-3 py-2 text-xs sm:text-[13px] leading-relaxed" style="font-family:Consolas,'Courier New',monospace;color:#d4d4d4">${lines.map((l, k) =>
            `<div class="${opts.anim ? 'lp-ln' : ''} whitespace-pre" style="${opts.anim ? `animation-delay:${(k * 0.9).toFixed(1)}s` : ''}">${opts.nums ? `<span class="inline-block w-5 mr-2 text-right select-none" style="color:#858585">${k + 1}</span>` : ''}${lpHlLine(l, lang) || ' '}</div>`).join('')}</div></div>`;
}
const LP_PREVIEW_BASE = '<meta charset="UTF-8"><style>body{font:14px/1.5 Arial,Helvetica,sans-serif;margin:10px;color:#111;background:#fff}</style>';
function lpPreviewDoc(l, tp) {
    if (tp === 'css') return LP_PREVIEW_BASE + '<style>' + l.code + '</style>' + l.demo;
    if (tp === 'javascript') return LP_PREVIEW_BASE + l.web + '<script>' + l.code + '<\/script>';
    return LP_PREVIEW_BASE + (l.demoCss ? '<style>' + l.demoCss + '</style>' : '') + l.code.replace(/<!DOCTYPE html>\n?/i, '').replace('src="logo.png"', 'src="' + topicImages.html + '"');
}
function lpCodeScenes(l, idx) {
    const E = escapeHtml, S = [], d = l.data, tp = l.topic, lang = tp === 'javascript' ? 'js' : tp;
    const cap = (txt, ic) => `<div class="text-[10px] sm:text-xs uppercase tracking-widest text-white/75 mb-2 sm:mb-3 font-bold">${ic ? `<i class="fa-solid ${ic} mr-1.5"></i>` : ''}${txt}</div>`;
    S.push({ ms: 6000, h: cap(`${lpLab(['Dars', 'Lesson', 'Урок'])} ${idx + 1}`) + `<h4 class="text-2xl sm:text-4xl font-black leading-tight">${E(d.t)}</h4>
        <p class="mt-3 sm:mt-4 text-sm sm:text-lg text-white/90"><i class="fa-solid fa-bullseye mr-2 text-yellow-200"></i>${E(d.goal)}</p>` });
    S.push({ ms: 9000, h: cap(lpLab(['Nima uchun kerak?', 'Why does it matter?', 'Зачем это нужно?']), 'fa-lightbulb') + `<p class="text-base sm:text-2xl font-semibold leading-snug max-w-2xl">${E(d.why)}</p>` });
    d.pts.forEach((p, k) => S.push({ ms: 9000, h: cap(`${lpLab(['Tushuncha', 'Concept', 'Понятие'])} ${k + 1}/${d.pts.length}`, 'fa-book-open') +
        `<p class="text-base sm:text-2xl font-bold leading-snug max-w-2xl">${E(p[0])}</p>` + (p[1] ? `<div class="mt-3 sm:mt-5 inline-block">${lpCodeBox(p[1], /^\s*</.test(p[1]) ? 'html' : lang)}</div>` : '') }));
    const n = d.code.split('\n').length;
    S.push({ ms: 5000 + n * 1100, h: `<div class="inline-flex flex-col min-w-[22rem]">` + cap(lpLab(['Kodni yozamiz', "Let's write the code", 'Пишем код']), 'fa-code') + lpCodeBox(d.code, lang, { file: d.file, nums: true, anim: true }) + `</div>` });
    const res = d.out !== undefined
        ? `<div translate="no" class="rounded-xl overflow-hidden text-left shadow-2xl min-w-[22rem]" style="background:#0c0c0c"><div class="px-3 h-6 flex items-center text-[10px] font-bold tracking-wide" style="background:#1f1f1f;color:#ccc">${lpLab(['KONSOL', 'CONSOLE', 'КОНСОЛЬ'])}</div>
            <div class="px-3 py-2 text-[11px] sm:text-sm leading-relaxed" style="font-family:Consolas,'Courier New',monospace;color:#e5e5e5">${d.out.split('\n').map(x => `<div><span style="color:#4fc1ff">›</span> ${E(x)}</div>`).join('')}</div></div>`
        : `<div class="rounded-xl overflow-hidden shadow-2xl bg-white w-[28rem]"><div class="flex items-center gap-1.5 px-3 h-6" style="background:#e5e7eb"><span class="w-2 h-2 rounded-full bg-red-400"></span><span class="w-2 h-2 rounded-full bg-yellow-400"></span><span class="w-2 h-2 rounded-full bg-green-400"></span>
            <span class="ml-2 flex-1 h-3.5 rounded bg-white text-[9px] text-gray-500 text-left px-2 leading-[14px]">${tp === 'css' ? 'index.html + style.css' : 'index.html'}</span></div>
            <iframe title="Natija" sandbox="${d.web ? 'allow-scripts' : ''}" srcdoc="${E(lpPreviewDoc(d, tp))}" class="block w-full h-44 bg-white" style="border:0"></iframe></div>`;
    S.push({ ms: d.web ? 14000 : 9000, h: `<div class="inline-flex flex-col items-center">` + cap(lpLab(['Natija', 'Result', 'Результат']), d.out !== undefined ? 'fa-terminal' : 'fa-display') + res +
        (d.web ? `<p class="mt-2 text-xs sm:text-sm text-white/90">${lpLab(['Tugmani bosib ko\'ring!', 'Try clicking the button!', 'Нажмите на кнопку!'])}</p>` : '') + `</div>` });
    S.push({ ms: 12000, h: `<div class="inline-flex flex-col items-center max-w-2xl">` + cap(lpLab(["Ko'p uchraydigan xato", 'Common mistake', 'Частая ошибка']), 'fa-triangle-exclamation') +
        `<div class="flex gap-3 justify-center text-left">
            <div class="shrink-0"><div class="text-[10px] sm:text-xs font-bold mb-1 text-red-200"><i class="fa-solid fa-xmark mr-1"></i>${lpLab(["Noto'g'ri", 'Wrong', 'Неправильно'])}</div>${lpCodeBox(d.bad, lang, { border: '#f87171' })}</div>
            <div class="shrink-0"><div class="text-[10px] sm:text-xs font-bold mb-1 text-green-200"><i class="fa-solid fa-check mr-1"></i>${lpLab(["To'g'ri", 'Right', 'Правильно'])}</div>${lpCodeBox(d.good, lang, { border: '#4ade80' })}</div></div>
        <p class="mt-3 text-xs sm:text-base font-semibold leading-snug">${E(d.fix)}</p></div>` });
    S.push({ ms: 7000, h: cap(lpLab(["O'zingizni sinang", 'Check yourself', 'Проверьте себя']), 'fa-circle-question') + `<p class="text-lg sm:text-3xl font-bold leading-snug max-w-2xl">${E(d.q)}</p>
        <p class="mt-4 text-xs sm:text-sm text-white/80"><i class="fa-regular fa-clock mr-1"></i>${lpLab(["Javobni o'ylab ko'ring...", 'Think about the answer...', 'Подумайте над ответом...'])}</p>` });
    S.push({ ms: 7000, h: cap(lpLab(['Javob', 'Answer', 'Ответ']), 'fa-circle-check') + `<p class="text-lg sm:text-3xl font-black text-green-200 leading-snug max-w-2xl">${E(d.a)}</p>` });
    S.push({ ms: 9000, h: cap(lpLab(['Takrorlash', 'Review', 'Повторение']), 'fa-list-check') + `<ul class="space-y-2 sm:space-y-3 text-left text-sm sm:text-xl font-semibold">${d.sum.map(p => `<li class="flex gap-3"><i class="fa-solid fa-circle-check text-green-300 mt-1"></i><span>${E(p)}</span></li>`).join('')}</ul>` });
    return S;
}
function lessonScenes(l, idx) {
    if (l.type === 'code') return lpCodeScenes(l, idx);
    const E = escapeHtml, S = [];
    const cap = (txt) => `<div class="text-xs uppercase tracking-widest text-white/70 mb-3">${txt}</div>`;
    S.push({ h: cap(`${lpLab(['Dars', 'Lesson', 'Урок'])} ${idx + 1}`) + `<h4 class="text-2xl sm:text-4xl font-black leading-tight">${E(l.title)}</h4>` });
    if (l.type === 'vocab') {
        l.data.forEach((w, k) => S.push({
            say: [w[0], w[2]],
            h: cap(`${lpLab(["Yangi so'z", 'New word', 'Новое слово'])} ${k + 1}/${l.data.length}`) +
                `<div class="text-4xl sm:text-6xl font-black mb-2">${E(w[0])} <button data-say="${E(w[0])}" onclick="lpSay(this.dataset.say)" class="ml-2 text-xl align-middle opacity-80 hover:opacity-100"><i class="fa-solid fa-volume-high"></i></button></div>
                         <div class="text-xl sm:text-3xl font-bold text-yellow-200 mb-4">${E(w[1])}</div>
                         <div class="text-sm sm:text-lg italic text-white/90">“${E(w[2])}”</div>`
        }));
        S.push({ say: [l.data.map(w => w[0]).join('. ')], h: cap(lpLab(['Takrorlash', 'Review', 'Повторение'])) + `<div class="grid grid-cols-2 gap-x-8 gap-y-2 text-left text-sm sm:text-xl">${l.data.map(w => `<div><b>${E(w[0])}</b> <span class="text-white/70">— ${E(w[1])}</span></div>`).join('')}</div>` });
    } else if (l.type === 'rule') {
        const d = l.data;
        S.push({ h: cap(lpLab(['Qoida', 'Rule', 'Правило'])) + `<p class="text-base sm:text-2xl font-semibold leading-relaxed max-w-2xl">${E(d.rule)}</p>` });
        S.push({ h: cap(lpLab(['Formula', 'Formula', 'Формула'])) + `<div class="text-xl sm:text-4xl font-black font-mono bg-white/15 rounded-2xl px-5 py-4">${E(d.f)}</div>` });
        S.push({ say: [d.ex.map(e => e[0]).join('. ')], h: cap(lpLab(['Misollar', 'Examples', 'Примеры'])) + `<div class="space-y-3 text-left">${d.ex.map(e => `<div><div class="text-base sm:text-2xl font-bold">${E(e[0])}</div><div class="text-xs sm:text-base text-yellow-200">${E(e[1])}</div></div>`).join('')}</div>` });
        S.push({ h: cap(lpLab(['Mashq', 'Practice', 'Упражнение'])) + `<div class="text-lg sm:text-3xl font-bold">${E(d.q[0])}</div>` });
        S.push({ say: [d.q[1]], h: cap(lpLab(['Javob', 'Answer', 'Ответ'])) + `<div class="text-lg sm:text-3xl font-black text-green-300"><i class="fa-solid fa-circle-check mr-2"></i>${E(d.q[1])}</div>` });
    } else {
        l.data.forEach((p, k) => S.push({ h: cap(`${k + 1}/${l.data.length}`) + `<p class="text-lg sm:text-3xl font-bold leading-snug max-w-2xl">${E(p)}</p>` }));
        S.push({ h: cap(lpLab(['Takrorlash', 'Review', 'Повторение'])) + `<ul class="space-y-2 text-left text-sm sm:text-xl font-semibold">${l.data.map(p => `<li class="flex gap-3"><i class="fa-solid fa-circle-check mt-1 text-green-300"></i><span>${E(p)}</span></li>`).join('')}</ul>` });
    }
    return S;
}

function lpStop() {
    if (lp.timer) clearInterval(lp.timer);
    lp.timer = null; lp.playing = false;
    try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) { }
}
function lpLocked(i) { return i > 0 && !(lp.course && (isPurchased(lp.course.id) || isProActive(currentUser))); }
function lpSpeak(text) {
    const l = lp.lessons[lp.i];
    if (!l || !l.lang || !window.speechSynthesis || !text) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = l.lang; u.rate = 0.85;
    speechSynthesis.speak(u);
}
function lpSay(text) { try { speechSynthesis.cancel(); } catch (e) { } lpSpeak(text); }
function lpSpeakScene() {
    try { speechSynthesis.cancel(); } catch (e) { }
    const sc = lp.scenes && lp.scenes[lp.s];
    if (lp.voice && sc && sc.say) sc.say.forEach(t => lpSpeak(t));
}
function lpInit(course) {
    lpStop();
    if (!document.getElementById('lp-stage')) return;
    lp.course = course; lp.lessons = buildLessons(course); lp.voice = true;
    lp.lens = lp.lessons.map((l, i) => lessonScenes(l, i).reduce((t, s) => t + lpMs(s), 0));
    lpOpen(0, false);
}
function lpOpen(i, play) {
    lpStop();
    lp.i = i; lp.s = 0; lp.el = 0;
    lp.scenes = lpLocked(i) ? null : lessonScenes(lp.lessons[i], i);
    lpRender(); lpRenderList();
    if (play && lp.scenes) lpToggle();
}
function lpBar() {
    const bar = document.getElementById('lp-bar');
    if (!bar || !lp.scenes) return;
    const tot = lp.scenes.reduce((t, s) => t + lpMs(s), 0), done = lp.scenes.slice(0, lp.s).reduce((t, s) => t + lpMs(s), 0) + lp.el;
    bar.style.width = Math.min(100, done / tot * 100) + '%';
}
function lpRender() {
    const st = document.getElementById('lp-scene'); if (!st) return;
    const U = LP_UI[currentLang] || LP_UI.uz;
    document.getElementById('lp-stage').className = 'relative aspect-video w-full rounded-3xl overflow-hidden shadow-lg text-white select-none bg-gradient-to-br ' + TOPIC_GRAD[lessonTopic(lp.course)] + (lp.playing ? ' lp-play' : '');
    const ctl = document.getElementById('lp-ctl');
    if (!lp.scenes) {
        ctl.classList.add('hidden');
        st.innerHTML = `<i class="fa-solid fa-lock text-4xl mb-3"></i><p class="text-sm sm:text-lg font-semibold max-w-md mb-4">${U.lockT}</p>
                    <div class="flex flex-wrap gap-2 justify-center"><button onclick="addToCart(${lp.course.id})" class="px-5 py-2 bg-white text-blue-700 font-bold rounded-xl text-sm">${U.add}</button><button onclick="navigateTo('pricing')" class="px-5 py-2 bg-amber-400 text-gray-900 font-bold rounded-xl text-sm"><i class="fa-solid fa-crown"></i> PRO</button></div>`;
        return;
    }
    ctl.classList.remove('hidden');
    st.innerHTML = `<div id="lp-fit" class="flex flex-col items-center justify-center shrink-0">${lp.scenes[lp.s].h}</div>`;
    lpFit();
    const L = lp.lessons[lp.i];
    document.getElementById('lp-voice').classList.toggle('hidden', !L.lang);
    document.getElementById('lp-voice').style.opacity = lp.voice ? 1 : 0.4;
    document.getElementById('lp-count').textContent = `${U.scene} ${lp.s + 1}/${lp.scenes.length}`;
    lpIcon(); lpBar();
}
// Sahna mazmunini video oynasiga moslash: sig'masa kichraytiriladi, to'liq ekranda kattalashtiriladi
function lpFit() {
    const st = document.getElementById('lp-scene'), f = document.getElementById('lp-fit'); if (!st || !f) return;
    const cs = getComputedStyle(st), fs = !!(document.fullscreenElement || document.webkitFullscreenElement);
    const aw = st.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), ah = st.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const max = fs ? 1.7 : 1;
    f.style.transform = 'none'; f.style.width = Math.floor(aw / max) + 'px';
    const k = Math.min(max, aw / Math.max(1, f.scrollWidth), ah / Math.max(1, f.scrollHeight));
    f.style.transform = `scale(${k.toFixed(3)})`;
}
window.addEventListener('resize', () => lpFit());
document.addEventListener('fullscreenchange', () => setTimeout(lpFit, 60));
document.addEventListener('webkitfullscreenchange', () => setTimeout(lpFit, 60));
function lpIcon() {
    const ic = document.querySelector('#lp-toggle i');
    const end = lp.scenes && lp.s >= lp.scenes.length - 1 && lp.el >= lpMs(lp.scenes[lp.s]);
    if (ic) ic.className = 'fa-solid ' + (lp.playing ? 'fa-pause' : (end ? 'fa-rotate-right' : 'fa-play'));
}
function lpRenderList() {
    const box = document.getElementById('lp-list'); if (!box) return;
    const U = LP_UI[currentLang] || LP_UI.uz;
    box.innerHTML = lp.lessons.map((l, i) => {
        const locked = lpLocked(i), sec = Math.round(lp.lens[i] / 1000);
        const tm = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
        const act = i === lp.i;
        return `<button onclick="lpOpen(${i}, true)" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm transition ${act ? 'bg-blue-600 text-white' : 'bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200'}">
                    <span class="w-6 text-xs font-bold opacity-70">${i + 1}</span>
                    <span class="flex-1 min-w-0 truncate font-semibold">${escapeHtml(l.title)}</span>
                    ${i === 0 && locked === false && !isPurchased(lp.course.id) && !isProActive(currentUser) ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-green-100 text-green-700">${U.free}</span>` : ''}
                    <span class="text-xs opacity-70">${tm}</span>
                    <i class="fa-solid ${locked ? 'fa-lock opacity-60' : 'fa-circle-play'} text-xs"></i></button>`;
    }).join('');
}
function lpTick() {
    if (!document.getElementById('lp-stage') || !lp.scenes) { lpStop(); return; }
    lp.el += 100;
    const cur = lpMs(lp.scenes[lp.s]);
    if (lp.el >= cur) {
        if (lp.s >= lp.scenes.length - 1) { lp.el = cur; lpStop(); lpIcon(); lpBar(); return; }
        lp.s++; lp.el = 0; lpRender(); lpSpeakScene(); return;
    }
    lpBar();
}
function lpToggle() {
    if (!lp.scenes) return;
    if (lp.playing) { lpStop(); lpIcon(); return; }
    if (lp.s >= lp.scenes.length - 1 && lp.el >= lpMs(lp.scenes[lp.s])) { lp.s = 0; lp.el = 0; lpRender(); }
    lp.playing = true; lpIcon(); lpSpeakScene();
    lp.timer = setInterval(lpTick, 100);
}
function lpStep(d) {
    if (!lp.scenes) return;
    lp.s = Math.max(0, Math.min(lp.scenes.length - 1, lp.s + d)); lp.el = 0;
    lpRender(); if (lp.playing) lpSpeakScene();
}
function lpVoice() { lp.voice = !lp.voice; if (!lp.voice) { try { speechSynthesis.cancel(); } catch (e) { } } else if (lp.playing) lpSpeakScene(); lpRender(); }

// EduFlow: Uyga vazifalar: test savollari va vazifalar banki

// ===== UYGA VAZIFALAR: testlar va vazifalar banki =====
// Har kursning mavzusi nomidan aniqlanadi. Test: 8 savol, o'tish uchun kamida 6 to'g'ri javob.
// Savol: [matn, [variantlar], to'g'ri variant raqami]
const HW_PASS = 6;
const HW_QUIZ = {
    python: [
        ["Python'da ekranga matn chiqaruvchi funksiya qaysi?", ["print()", "echo()", "console.log()", "write()"], 0],
        ["len(\"salom\") natijasi nechaga teng?", ["5", "4", "6", "Xato beradi"], 0],
        ["Ro'yxat (list) qaysi qavslar bilan yoziladi?", ["[ ]", "( )", "{ }", "< >"], 0],
        ["3 // 2 ifodasining natijasi?", ["1", "1.5", "2", "0"], 0],
        ["Funksiya qaysi kalit so'z bilan e'lon qilinadi?", ["def", "function", "func", "fn"], 0],
        ["for i in range(3): tsiklida i qaysi qiymatlarni oladi?", ["0, 1, 2", "1, 2, 3", "0, 1, 2, 3", "Faqat 3"], 0],
        ["Python'da izoh (komment) qaysi belgi bilan boshlanadi?", ["#", "//", "/*", "--"], 0],
        ["\"5\" + \"3\" ifodasining natijasi?", ["\"53\"", "8", "\"8\"", "Xato beradi"], 0]
    ],
    javascript: [
        ["Qayta tayinlab bo'lmaydigan o'zgaruvchi qaysi so'z bilan e'lon qilinadi?", ["const", "let", "var", "static"], 0],
        ["typeof 42 nimani qaytaradi?", ["\"number\"", "\"int\"", "\"integer\"", "\"num\""], 0],
        ["Konsolga matn chiqarish:", ["console.log()", "print()", "echo()", "System.out()"], 0],
        ["\"5\" + 3 ifodasining natijasi?", ["\"53\"", "8", "\"8\"", "NaN"], 0],
        ["Qat'iy tenglik (tur ham tekshiriladigan) operatori:", ["===", "==", "=", "!="], 0],
        ["Massiv oxiriga element qo'shadigan metod:", ["push()", "pop()", "shift()", "add()"], 0],
        ["[1, 2, 3].length nimaga teng?", ["3", "2", "4", "undefined"], 0],
        ["Strelkali (arrow) funksiyaning to'g'ri yozilishi:", ["(a) => a * 2", "a -> a * 2", "function => a * 2", "(a) =< a * 2"], 0]
    ],
    flutter: [
        ["Flutter ilovalari qaysi tilda yoziladi?", ["Dart", "Kotlin", "Swift", "Java"], 0],
        ["Flutter'da interfeysning asosiy qurilish bloki nima deyiladi?", ["Widget", "Activity", "Fragment", "Storyboard"], 0],
        ["Holati o'zgarmaydigan widget qaysi?", ["StatelessWidget", "StatefulWidget", "InheritedWidget", "AnimatedWidget"], 0],
        ["Holatni o'zgartirib, ekranni qayta chizish uchun qaysi metod chaqiriladi?", ["setState()", "update()", "refresh()", "render()"], 0],
        ["Dart dasturi qaysi funksiyadan boshlanadi?", ["main()", "start()", "run()", "init()"], 0],
        ["Elementlarni ustma-ust (vertikal) joylash uchun widget:", ["Column", "Row", "Stack", "Center"], 0],
        ["Hot reload nima beradi?", ["Kod o'zgarishini ilovani qayta ishga tushirmay ko'rsatadi", "Ilovani o'chiradi", "Telefonni qayta yuklaydi", "Kodni GitHub'ga yuklaydi"], 0],
        ["Kompilyatsiya vaqtida ma'lum o'zgarmas qiymat qaysi so'z bilan yoziladi?", ["const", "var", "dynamic", "late"], 0]
    ],
    uiux: [
        ["UX qisqartmasi nimani anglatadi?", ["User Experience", "User Extension", "Universal Exchange", "Unique Example"], 0],
        ["Figma'da qayta-qayta ishlatiladigan element nima deyiladi?", ["Component", "Layer", "Slice", "Mask"], 0],
        ["Wireframe nima?", ["Ekranning sodda chizma-sxemasi", "Tayyor dastur kodi", "Logotip", "Rang palitrasi"], 0],
        ["Matn va fon o'rtasidagi kontrast nima uchun muhim?", ["Matnni oson o'qish uchun", "Fayl hajmini kamaytirish uchun", "Sayt tezligi uchun", "Animatsiya uchun"], 0],
        ["Figma'da elementlarni avtomatik joylashtiruvchi funksiya:", ["Auto Layout", "Smart Animate", "Boolean groups", "Export"], 0],
        ["Mahsulotni haqiqiy foydalanuvchilar bilan sinash qanday ataladi?", ["Usability testing", "Unit testing", "Load testing", "Debugging"], 0],
        ["Mobil ekranda tugmaning bosiladigan maydoni taxminan kamida qancha bo'lishi tavsiya etiladi?", ["44×44 px", "10×10 px", "20×20 px", "200×200 px"], 0],
        ["Prototip nima?", ["Bosiladigan, ishlashini ko'rsatadigan maket", "Yakuniy dastur kodi", "Server", "Shrift turi"], 0]
    ],
    graphic: [
        ["Vektor grafika uchun asosiy dastur qaysi?", ["Illustrator", "Photoshop", "Lightroom", "Premiere"], 0],
        ["Bosma (print) uchun ishlatiladigan rang modeli:", ["CMYK", "RGB", "HEX", "HSL"], 0],
        ["Ekranlar uchun rang modeli:", ["RGB", "CMYK", "Pantone", "RAL"], 0],
        ["Shaffof fonni saqlaydigan rasm formati:", ["PNG", "JPG", "BMP", "TXT"], 0],
        ["Photoshop'da qatlamlar paneli qanday ataladi?", ["Layers", "Brushes", "History", "Actions"], 0],
        ["Bosma uchun tavsiya etilgan aniqlik:", ["300 dpi", "72 dpi", "30 dpi", "3000 dpi"], 0],
        ["Vektor rasm kattalashtirilsa nima bo'ladi?", ["Sifati yo'qolmaydi", "Xiralashadi", "Rangi o'chadi", "Fayl buziladi"], 0],
        ["Logotip uchun eng mos format:", ["SVG", "JPG", "GIF", "BMP"], 0]
    ],
    smm: [
        ["SMM qisqartmasi nimani anglatadi?", ["Social Media Marketing", "Search Media Management", "Simple Market Model", "Sales Money Method"], 0],
        ["Engagement rate nimani ko'rsatadi?", ["Auditoriya faolligini (like, izoh, ulashish)", "Obunachilar sonini", "Reklama narxini", "Sayt tezligini"], 0],
        ["Maqsadli auditoriya bu:", ["Mahsulot mo'ljallangan odamlar guruhi", "Barcha internet foydalanuvchilari", "Faqat do'stlar", "Raqobatchilar"], 0],
        ["Kontent reja nima?", ["Postlar mavzusi va vaqti yozilgan jadval", "Reklama byudjeti", "Logotip", "Sayt dizayni"], 0],
        ["CTA nima?", ["Harakatga chaqiruv (masalan, \"Hoziroq yoziling\")", "Rasm formati", "Hashtag turi", "Statistika bo'limi"], 0],
        ["Reels va Shorts qanday kontent?", ["Qisqa vertikal video", "Uzun maqola", "Podkast", "Elektron xat"], 0],
        ["CTR nimani bildiradi?", ["Reklamani ko'rganlarning necha foizi bosgani", "Obunachilar o'sishi", "Post uzunligi", "Izohlar soni"], 0],
        ["Hashtag nima uchun ishlatiladi?", ["Postni mavzu bo'yicha topishni osonlashtirish uchun", "Rasmni chiroyli qilish uchun", "Profilni yopish uchun", "Reklamani o'chirish uchun"], 0]
    ],
    finance: [
        ["Daromaddan xarajat ayirilsa nima chiqadi?", ["Foyda", "Aylanma", "Kapital", "Qarz"], 0],
        ["Buxgalteriya balansi tenglamasi: Aktivlar = ?", ["Majburiyatlar + Kapital", "Daromad − Xarajat", "Pul + Qarz", "Kapital − Majburiyatlar"], 0],
        ["Debitorlik qarzi bu:", ["Boshqalarning bizga qarzi", "Bizning boshqalarga qarzimiz", "Soliq", "Ish haqi"], 0],
        ["Kreditorlik qarzi bu:", ["Bizning boshqalarga qarzimiz", "Boshqalarning bizga qarzi", "Foyda", "Aksiya"], 0],
        ["Inflyatsiya nima?", ["Narxlarning umumiy o'sishi", "Narxlarning tushishi", "Bank krediti", "Soliq turi"], 0],
        ["Byudjet nima?", ["Kelgusi daromad va xarajatlar rejasi", "O'tgan yil hisoboti", "Bank hisobi", "Kredit karta"], 0],
        ["Pul oqimi (cash flow) nima?", ["Pul kirimi va chiqimi harakati", "Naqd pul miqdori", "Valyuta kursi", "Soliq stavkasi"], 0],
        ["1 000 000 so'mga yiliga 10% oddiy foiz qo'shilsa, 1 yildan keyin qancha bo'ladi?", ["1 100 000", "1 010 000", "1 000 100", "2 000 000"], 0]
    ],
    business: [
        ["Startap nima?", ["Tez o'sishga mo'ljallangan yangi kompaniya", "Faqat katta korporatsiya", "Davlat tashkiloti", "Bank"], 0],
        ["MVP nima?", ["Mahsulotning eng sodda ishlaydigan versiyasi", "Eng qimmat mahsulot", "Marketing rejasi", "Investor turi"], 0],
        ["Bozor va mijozlarni o'rganish nima deyiladi?", ["Bozor tadqiqoti", "Buxgalteriya", "Dasturlash", "Logistika"], 0],
        ["Raqobatchi kim?", ["Xuddi shu mijozlarga o'xshash mahsulot taklif qiluvchi", "Sizning mijozingiz", "Sizning xodimingiz", "Davlat"], 0],
        ["Biznes model nimani tushuntiradi?", ["Kompaniya qanday pul topishini", "Ofis qayerdaligini", "Logotip rangini", "Xodimlar sonini"], 0],
        ["Pitch nima?", ["Investorlar uchun qisqa taqdimot", "Shartnoma", "Soliq hisoboti", "Reklama posteri"], 0],
        ["Zararsizlik nuqtasi (break-even) bu:", ["Daromad xarajatga teng bo'lgan nuqta", "Eng katta foyda", "Kompaniya yopilishi", "Narx tushishi"], 0],
        ["SWOT tahlilidagi \"S\" harfi nimani bildiradi?", ["Strengths (kuchli tomonlar)", "Sales (sotuvlar)", "Strategy (strategiya)", "Stock (zaxira)"], 0]
    ],
    english: [
        ["I ___ a student.", ["am", "is", "are", "be"], 0],
        ["\"go\" fe'lining o'tgan zamon shakli:", ["went", "goed", "gone", "going"], 0],
        ["She ___ to school every day.", ["goes", "go", "going", "gone"], 0],
        ["\"child\" so'zining ko'plik shakli:", ["children", "childs", "childes", "child"], 0],
        ["There ___ two apples on the table.", ["are", "is", "am", "be"], 0],
        ["\"big\" so'zining zid ma'nolisi:", ["small", "tall", "long", "fast"], 0],
        ["I have lived here ___ 2020.", ["since", "for", "from", "at"], 0],
        ["How ___ money do you have?", ["much", "many", "more", "lot"], 0]
    ],
    spanish: [
        ["\"Salom\" ispanchada qanday?", ["Hola", "Adiós", "Gracias", "Por favor"], 0],
        ["\"Rahmat\" ispanchada qanday?", ["Gracias", "Hola", "Perdón", "Sí"], 0],
        ["Yo ___ estudiante.", ["soy", "eres", "es", "son"], 0],
        ["Uno, dos, ___", ["tres", "cuatro", "cinco", "seis"], 0],
        ["\"Casa\" so'zining ma'nosi:", ["Uy", "Mashina", "Kitob", "Do'kon"], 0],
        ["\"¿Cómo te llamas?\" ning ma'nosi:", ["Isming nima?", "Qayerdansan?", "Necha yoshdasan?", "Qalaysan?"], 0],
        ["\"Agua\" so'zining ma'nosi:", ["Suv", "Non", "Choy", "Olma"], 0],
        ["\"Adiós\" so'zining ma'nosi:", ["Xayr", "Salom", "Rahmat", "Ha"], 0]
    ]
};

// Kod vazifalari: fn — funksiya nomi; tests — [[argumentlar], kutilgan natija]
const HW_CODE = {
    python: [
        { title: "Salomlashish", fn: "salom", desc: "salom(ism) funksiyasini yozing. U \"Salom, <ism>!\" matnini qaytarsin.", example: "salom(\"Ali\")  →  \"Salom, Ali!\"",
          starter: "def salom(ism):\n    # kodingizni shu yerga yozing\n    pass\n\n\nprint(salom(\"Ali\"))\n",
          tests: [[["Ali"], "Salom, Ali!"], [["Malika"], "Salom, Malika!"], [["Bunyod"], "Salom, Bunyod!"]] },
        { title: "Juft sonmi?", fn: "juft_mi", desc: "juft_mi(n) funksiyasi n juft bo'lsa True, toq bo'lsa False qaytarsin.", example: "juft_mi(4)  →  True\njuft_mi(7)  →  False",
          starter: "def juft_mi(n):\n    pass\n\n\nprint(juft_mi(4))\n",
          tests: [[[4], true], [[7], false], [[0], true], [[-3], false]] },
        { title: "Ro'yxat yig'indisi", fn: "yigindi", desc: "yigindi(sonlar) funksiyasi ro'yxatdagi barcha sonlar yig'indisini qaytarsin. Ro'yxat bo'sh bo'lsa, 0 qaytarsin.", example: "yigindi([1, 2, 3])  →  6",
          starter: "def yigindi(sonlar):\n    jami = 0\n    # tsikl yozing\n    return jami\n\n\nprint(yigindi([1, 2, 3]))\n",
          tests: [[[[1, 2, 3]], 6], [[[10, -5, 5]], 10], [[[]], 0], [[[7]], 7]] },
        { title: "Eng katta son", fn: "eng_katta", desc: "eng_katta(sonlar) funksiyasi ro'yxatdagi eng katta sonni qaytarsin (max() ishlatmasdan urinib ko'ring).", example: "eng_katta([3, 9, 2])  →  9",
          starter: "def eng_katta(sonlar):\n    pass\n\n\nprint(eng_katta([3, 9, 2]))\n",
          tests: [[[[3, 9, 2]], 9], [[[-4, -1, -7]], -1], [[[5]], 5], [[[2, 8, 8, 1]], 8]] },
        { title: "Unli harflar", fn: "unlilar_soni", desc: "unlilar_soni(matn) funksiyasi matndagi unli harflar (a, e, i, o, u) sonini qaytarsin. Katta-kichik harf farq qilmaydi.", example: "unlilar_soni(\"Salom Dunyo\")  →  4",
          starter: "def unlilar_soni(matn):\n    pass\n\n\nprint(unlilar_soni(\"Salom Dunyo\"))\n",
          tests: [[["Salom Dunyo"], 4], [["PYTHON"], 1], [["xyz"], 0], [["EduFlow"], 3]] },
        { title: "FizzBuzz", fn: "fizzbuzz", desc: "fizzbuzz(n): n 3 ga ham, 5 ga ham bo'linsa \"FizzBuzz\", faqat 3 ga bo'linsa \"Fizz\", faqat 5 ga bo'linsa \"Buzz\", aks holda sonning o'zini matn ko'rinishida qaytarsin.", example: "fizzbuzz(15)  →  \"FizzBuzz\"\nfizzbuzz(7)  →  \"7\"",
          starter: "def fizzbuzz(n):\n    pass\n\n\nfor i in range(1, 16):\n    print(fizzbuzz(i))\n",
          tests: [[[15], "FizzBuzz"], [[9], "Fizz"], [[10], "Buzz"], [[7], "7"], [[30], "FizzBuzz"]] }
    ],
    javascript: [
        { title: "Salomlashish", fn: "salom", desc: "salom(ism) funksiyasini yozing. U \"Salom, <ism>!\" matnini qaytarsin.", example: "salom(\"Ali\")  →  \"Salom, Ali!\"",
          starter: "function salom(ism) {\n  // kodingizni shu yerga yozing\n}\n\nconsole.log(salom(\"Ali\"));\n",
          tests: [[["Ali"], "Salom, Ali!"], [["Malika"], "Salom, Malika!"], [["Bunyod"], "Salom, Bunyod!"]] },
        { title: "Juft sonmi?", fn: "juftMi", desc: "juftMi(n) funksiyasi n juft bo'lsa true, toq bo'lsa false qaytarsin.", example: "juftMi(4)  →  true\njuftMi(7)  →  false",
          starter: "function juftMi(n) {\n}\n\nconsole.log(juftMi(4));\n",
          tests: [[[4], true], [[7], false], [[0], true], [[-3], false]] },
        { title: "Massiv yig'indisi", fn: "yigindi", desc: "yigindi(sonlar) funksiyasi massivdagi barcha sonlar yig'indisini qaytarsin. Massiv bo'sh bo'lsa, 0 qaytarsin.", example: "yigindi([1, 2, 3])  →  6",
          starter: "function yigindi(sonlar) {\n  let jami = 0;\n  // tsikl yozing\n  return jami;\n}\n\nconsole.log(yigindi([1, 2, 3]));\n",
          tests: [[[[1, 2, 3]], 6], [[[10, -5, 5]], 10], [[[]], 0], [[[7]], 7]] },
        { title: "Eng katta son", fn: "engKatta", desc: "engKatta(sonlar) funksiyasi massivdagi eng katta sonni qaytarsin (Math.max ishlatmasdan urinib ko'ring).", example: "engKatta([3, 9, 2])  →  9",
          starter: "function engKatta(sonlar) {\n}\n\nconsole.log(engKatta([3, 9, 2]));\n",
          tests: [[[[3, 9, 2]], 9], [[[-4, -1, -7]], -1], [[[5]], 5], [[[2, 8, 8, 1]], 8]] },
        { title: "Unli harflar", fn: "unlilarSoni", desc: "unlilarSoni(matn) funksiyasi matndagi unli harflar (a, e, i, o, u) sonini qaytarsin. Katta-kichik harf farq qilmaydi.", example: "unlilarSoni(\"Salom Dunyo\")  →  4",
          starter: "function unlilarSoni(matn) {\n}\n\nconsole.log(unlilarSoni(\"Salom Dunyo\"));\n",
          tests: [[["Salom Dunyo"], 4], [["PYTHON"], 1], [["xyz"], 0], [["EduFlow"], 3]] },
        { title: "FizzBuzz", fn: "fizzBuzz", desc: "fizzBuzz(n): n 3 ga ham, 5 ga ham bo'linsa \"FizzBuzz\", faqat 3 ga bo'linsa \"Fizz\", faqat 5 ga bo'linsa \"Buzz\", aks holda sonning o'zini matn ko'rinishida qaytarsin.", example: "fizzBuzz(15)  →  \"FizzBuzz\"\nfizzBuzz(7)  →  \"7\"",
          starter: "function fizzBuzz(n) {\n}\n\nfor (let i = 1; i <= 15; i++) console.log(fizzBuzz(i));\n",
          tests: [[[15], "FizzBuzz"], [[9], "Fizz"], [[10], "Buzz"], [[7], "7"], [[30], "FizzBuzz"]] }
    ]
};
const HW_TOPIC_NAME = { python: 'Python', javascript: 'JavaScript', flutter: 'Flutter / Dart', uiux: 'UI/UX dizayn', graphic: 'Grafik dizayn', smm: 'SMM va marketing', finance: 'Moliya va buxgalteriya', business: 'Biznes', english: 'Ingliz tili', spanish: 'Ispan tili' };
const HW_WRITTEN_BANK = { uiux: 'Dizayn', graphic: 'Dizayn', smm: 'SMM & Marketing', finance: 'Biznes', business: 'Biznes', english: 'Chet tillari', spanish: 'Chet tillari' };

// Kurs mavzusi: avval nomidan, topilmasa kategoriyasidan

// ===== HTML va CSS: test savollari va vazifalar =====
HW_QUIZ.html = [
    ["HTML qisqartmasi nimani anglatadi?", ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyper Transfer Main Link"], 0],
    ["Eng katta sarlavha qaysi teg bilan yoziladi?", ["<h1>", "<h6>", "<head>", "<header>"], 0],
    ["Havola (link) qaysi teg bilan yaratiladi?", ["<a>", "<link>", "<href>", "<url>"], 0],
    ["Rasm yuklanmasa ko'rinadigan matn qaysi atribut bilan beriladi?", ["alt", "src", "title", "text"], 0],
    ["Nuqtali (tartiblanmagan) ro'yxat qaysi teg?", ["<ul>", "<ol>", "<li>", "<list>"], 0],
    ["Brauzer yorlig'ida ko'rinadigan sahifa nomi qaysi tegda yoziladi?", ["<title>", "<h1>", "<meta>", "<header>"], 0],
    ["Jadvalda qator qaysi teg bilan yaratiladi?", ["<tr>", "<td>", "<th>", "<row>"], 0],
    ["Qaysi teg semantik (ma'noli) teg hisoblanadi?", ["<nav>", "<div>", "<span>", "<b>"], 0],
];
HW_QUIZ.css = [
    ["CSS nima uchun ishlatiladi?", ["Sahifaning tashqi ko'rinishini bezash uchun", "Ma'lumotlar bazasini yaratish uchun", "Serverni boshqarish uchun", "Sahifa tuzilmasini yozish uchun"], 0],
    ["Klass selektori qanday yoziladi?", [".karta", "#karta", "karta", "*karta"], 0],
    ["id selektori qanday yoziladi?", ["#asosiy", ".asosiy", "@asosiy", "&asosiy"], 0],
    ["Matn rangini qaysi xususiyat o'zgartiradi?", ["color", "background-color", "font-color", "text-color"], 0],
    ["Element ichidagi bo'sh joy (ichki chekinish) qaysi xususiyat?", ["padding", "margin", "border", "outline"], 0],
    ["Elementlarni bir qatorga moslashuvchan joylash uchun nima yoziladi?", ["display: flex", "display: block", "position: static", "float: none"], 0],
    ["Flexbox'da elementlarni gorizontal bo'yicha tekislovchi xususiyat qaysi?", ["justify-content", "align-items", "vertical-align", "line-height"], 0],
    ["Grid'da 3 ta teng ustun qanday yaratiladi?", ["grid-template-columns: repeat(3, 1fr)", "grid-columns: 3", "columns: 3 equal", "display: 3-grid"], 0],
];
// Chegara qalinligi ekran masshtabida (Windows 125% va h.k.) jismoniy pikselga yaxlitlanadi: 2px -> "1.6px"
const _hwPx = v => Math.round(parseFloat(v) || 0);
const _hwTxt = el =>(el && el.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
const HW_HTML_START = note => `<!DOCTYPE html>\n<html lang="uz">\n<head>\n  <meta charset="UTF-8">\n  <title>Mening sahifam</title>\n</head>\n<body>\n  <!-- ${note} -->\n\n</body>\n</html>\n`;
// checks: [tekshiruv nomi, (document, style) => true/false]; style(sel) — elementning hisoblangan CSS uslubi
HW_CODE.html = [
    { title: "Sarlavha va paragraf", desc: "Sahifaga \"Mening sahifam\" matnli <h1> sarlavha va o'zingiz haqingizda kamida bitta <p> paragraf qo'shing.",
      example: "<h1>Mening sahifam</h1>\n<p>Men EduFlow'da o'qiyman.</p>", starter: HW_HTML_START("sarlavha va paragrafni shu yerga yozing"),
      checks: [["<h1> sarlavha bor", d => !!d.querySelector('h1')], ["<h1> matni: Mening sahifam", d => _hwTxt(d.querySelector('h1')) === 'mening sahifam'], ["Bo'sh bo'lmagan <p> paragraf bor", d => [...d.querySelectorAll('p')].some(p => _hwTxt(p))]] },
    { title: "Ro'yxat", desc: "Sevimli 3 ta mevangizni <ul> ro'yxatida yozing. Har bir meva alohida <li> ichida bo'lsin.",
      example: "<ul>\n  <li>Olma</li>\n  ...\n</ul>", starter: HW_HTML_START("ro'yxatni shu yerga yozing"),
      checks: [["<ul> ro'yxat bor", d => !!d.querySelector('ul')], ["Ro'yxatda kamida 3 ta <li>", d => d.querySelectorAll('ul > li').length >= 3], ["Hech bir <li> bo'sh emas", d => { const l = [...d.querySelectorAll('ul > li')]; return l.length > 0 && l.every(x => _hwTxt(x)); }]] },
    { title: "Havola va rasm", desc: "\"EduFlow\" matnli havola qo'shing: u https://eduflow.uz manziliga olib borsin. Keyin <img> rasm qo'shing: unda src manzil va alt matn bo'lsin.",
      example: "<a href=\"https://eduflow.uz\">EduFlow</a>\n<img src=\"rasm.png\" alt=\"Rasm tavsifi\">", starter: HW_HTML_START("havola va rasmni shu yerga yozing"),
      checks: [["https://eduflow.uz manzilli havola bor", d => [...d.querySelectorAll('a')].some(a => /^https?:\/\/(www\.)?eduflow\.uz\/?$/i.test((a.getAttribute('href') || '').trim()))], ["Havola matni: EduFlow", d => [...d.querySelectorAll('a')].some(a => _hwTxt(a) === 'eduflow')], ["<img> da src bor", d => [...d.querySelectorAll('img')].some(i => (i.getAttribute('src') || '').trim())], ["<img> da alt matn bor", d => [...d.querySelectorAll('img')].some(i => (i.getAttribute('alt') || '').trim())]] },
    { title: "Jadval", desc: "Dars jadvali uchun <table> yarating. Birinchi qatorda <th> bilan \"Kun\" va \"Fan\" sarlavhalari, keyin kamida 2 ta qatorda <td> kataklar bo'lsin.",
      example: "<table>\n  <tr><th>Kun</th><th>Fan</th></tr>\n  <tr><td>Dushanba</td><td>HTML</td></tr>\n  ...\n</table>", starter: HW_HTML_START("jadvalni shu yerga yozing"),
      checks: [["<table> jadval bor", d => !!d.querySelector('table')], ["\"Kun\" va \"Fan\" sarlavhalari (<th>)", d => { const t = [...d.querySelectorAll('th')].map(_hwTxt); return t.includes('kun') && t.includes('fan'); }], ["Kamida 2 ta qatorda <td> kataklar", d => [...d.querySelectorAll('tr')].filter(r => r.querySelector('td')).length >= 2]] },
    { title: "Ro'yxatdan o'tish formasi", desc: "<form> ichida email uchun <input type=\"email\">, parol uchun <input type=\"password\"> va \"Yuborish\" tugmasi (<button>) bo'lsin. Har ikkala maydonga placeholder yozing.",
      example: "<form>\n  <input type=\"email\" placeholder=\"Email\">\n  ...\n</form>", starter: HW_HTML_START("formani shu yerga yozing"),
      checks: [["<form> bor", d => !!d.querySelector('form')], ["Formada email maydoni", d => !!d.querySelector('form input[type="email" i]')], ["Formada parol maydoni", d => !!d.querySelector('form input[type="password" i]')], ["Ikkala maydonda placeholder", d => { const f = [...d.querySelectorAll('form input[type="email" i], form input[type="password" i]')]; return f.length >= 2 && f.every(i => (i.getAttribute('placeholder') || '').trim()); }], ["\"Yuborish\" tugmasi", d => [...d.querySelectorAll('form button')].some(b => _hwTxt(b) === 'yuborish')]] },
    { title: "Semantik tuzilma", desc: "Sahifani semantik teglar bilan tuzing: <header> ichida <nav> (kamida 2 ta havola bilan), undan keyin <main> va <footer>.",
      example: "<header>\n  <nav>\n    <a href=\"#\">Bosh sahifa</a>\n    <a href=\"#\">Kurslar</a>\n  </nav>\n</header>\n<main>...</main>\n<footer>...</footer>", starter: HW_HTML_START("header, nav, main va footer'ni shu yerga yozing"),
      checks: [["<header> bor", d => !!d.querySelector('header')], ["<header> ichida <nav>", d => !!d.querySelector('header nav')], ["<nav> da kamida 2 ta havola", d => d.querySelectorAll('header nav a').length >= 2], ["<main> bor", d => !!d.querySelector('main')], ["<footer> bor", d => !!d.querySelector('footer')]] },
];
HW_CODE.css = [
    { title: "Ranglar", desc: "body foni #f0f0f0, h1 rangi qizil (red), p rangi #333333 bo'lsin.",
      html: "<h1>Salom, CSS!</h1>\n<p>Bu mening birinchi uslubim.</p>", example: "h1 {\n  color: red;\n}",
      starter: "body {\n  \n}\n\nh1 {\n  \n}\n\np {\n  \n}\n",
      checks: [["body foni #f0f0f0", (d, s) => s('body').backgroundColor === 'rgb(240, 240, 240)'], ["h1 rangi qizil", (d, s) => s('h1').color === 'rgb(255, 0, 0)'], ["p rangi #333333", (d, s) => s('p').color === 'rgb(51, 51, 51)']] },
    { title: "Matn uslubi", desc: ".matn klassli paragraf: shrift o'lchami 18px, qalin (bold) va o'rtaga tekislangan bo'lsin. h2 esa katta harflarda yozilsin (text-transform: uppercase).",
      html: "<h2>Yangiliklar</h2>\n<p class=\"matn\">EduFlow'da yangi kurslar ochildi!</p>", example: ".matn {\n  font-size: 18px;\n}",
      starter: "h2 {\n  \n}\n\n.matn {\n  \n}\n",
      checks: [[".matn shrifti 18px", (d, s) => s('.matn').fontSize === '18px'], [".matn qalin (bold)", (d, s) => parseInt(s('.matn').fontWeight, 10) >= 700], [".matn o'rtada", (d, s) => s('.matn').textAlign === 'center'], ["h2 katta harflarda", (d, s) => s('h2').textTransform === 'uppercase']] },
    { title: "Box model: karta", desc: ".karta: ichki chekinish (padding) 20px, 2px qalinlikdagi chegara (border), burchaklari 12px yumaloq (border-radius), tashqi chekinish (margin) 30px bo'lsin.",
      html: "<div class=\"karta\">\n  <h3>Python kursi</h3>\n  <p>Noldan boshlab o'rganing.</p>\n</div>", example: ".karta {\n  border: 2px solid #2563eb;\n}",
      starter: ".karta {\n  \n}\n",
      checks: [["padding 20px", (d, s) => ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft'].every(k => s('.karta')[k] === '20px')], ["2px chegara", (d, s) => _hwPx(s('.karta').borderTopWidth) === 2 && s('.karta').borderTopStyle !== 'none'], ["Burchaklar 12px", (d, s) => s('.karta').borderTopLeftRadius === '12px'], ["margin 30px", (d, s) => ['marginTop', 'marginLeft'].every(k => s('.karta')[k] === '30px')]] },
    { title: "Tugma", desc: ".tugma: fon rangi ko'k (#2563eb), matni oq (white), chegarasiz (border: none), padding 12px 24px, burchaklari 8px.",
      html: "<button class=\"tugma\">Kursga yozilish</button>", example: ".tugma {\n  padding: 12px 24px;\n}",
      starter: ".tugma {\n  \n}\n",
      checks: [["Fon #2563eb", (d, s) => s('.tugma').backgroundColor === 'rgb(37, 99, 235)'], ["Matn oq", (d, s) => s('.tugma').color === 'rgb(255, 255, 255)'], ["Chegarasiz", (d, s) => s('.tugma').borderTopStyle === 'none' || s('.tugma').borderTopWidth === '0px'], ["padding 12px 24px", (d, s) => s('.tugma').paddingTop === '12px' && s('.tugma').paddingLeft === '24px'], ["Burchaklar 8px", (d, s) => s('.tugma').borderTopLeftRadius === '8px']] },
    { title: "Flexbox menyu", desc: ".menyu: havolalarni flex bilan bir qatorga joylang, oralarida teng joy qolsin (justify-content: space-between), vertikal markazlang (align-items: center), oraliq (gap) 16px bo'lsin.",
      html: "<nav class=\"menyu\">\n  <a href=\"#\">Bosh sahifa</a>\n  <a href=\"#\">Kurslar</a>\n  <a href=\"#\">Aloqa</a>\n</nav>", example: ".menyu {\n  display: flex;\n}",
      starter: ".menyu {\n  \n}\n",
      checks: [["display: flex", (d, s) => s('.menyu').display === 'flex'], ["justify-content: space-between", (d, s) => s('.menyu').justifyContent === 'space-between'], ["align-items: center", (d, s) => s('.menyu').alignItems === 'center'], ["gap 16px", (d, s) => s('.menyu').columnGap === '16px']] },
    { title: "Grid galereya", desc: ".galereya: grid bilan 3 ta teng ustun (grid-template-columns: repeat(3, 1fr)), kataklar orasi (gap) 10px. .galereya div: fon rangi #e0e7ff, padding 20px.",
      html: "<div class=\"galereya\">\n  <div>1</div><div>2</div><div>3</div>\n  <div>4</div><div>5</div><div>6</div>\n</div>", example: ".galereya {\n  display: grid;\n}",
      starter: ".galereya {\n  \n}\n\n.galereya div {\n  \n}\n",
      checks: [["display: grid", (d, s) => s('.galereya').display === 'grid'], ["3 ta teng ustun", (d, s) => { const c = s('.galereya').gridTemplateColumns.trim().split(/\s+/); return c.length === 3 && c.every(x => Math.abs(parseFloat(x) - parseFloat(c[0])) < 1); }], ["gap 10px", (d, s) => s('.galereya').columnGap === '10px' && s('.galereya').rowGap === '10px'], ["Kataklar foni #e0e7ff", (d, s) => s('.galereya div').backgroundColor === 'rgb(224, 231, 255)'], ["Kataklar padding 20px", (d, s) => s('.galereya div').paddingTop === '20px']] },
];
Object.assign(HW_TOPIC_NAME, { html: 'HTML', css: 'CSS' });
const HW_LANG_NAME = { python: 'Python', javascript: 'JavaScript', html: 'HTML', css: 'CSS' };
function hwTopic(course) {
    const t = String(course.title || '').toLowerCase();
    if (/flutter|dart|mobile/.test(t)) return 'flutter';
    if (/\bhtml\b/.test(t)) return 'html';
    if (/\bcss\b/.test(t)) return 'css';
    if (/python|data science|machine|django|pandas/.test(t)) return 'python';
    if (/javascript|\bjs\b|react|node|vue|typescript|frontend/.test(t)) return 'javascript';
    if (/full-?stack|web|dasturlash|programming|backend/.test(t)) return 'python';
    if (/ui\/ux|\bux\b|figma/.test(t)) return 'uiux'; // \b: "buxgalteriya" ichidagi "ux" emas
    if (/grafik|photoshop|illustrator|dizayn|design/.test(t)) return 'graphic';
    if (/smm|marketing|marketing/.test(t)) return 'smm';
    if (/finans|buxgalter|moliya|finance/.test(t)) return 'finance';
    if (/ingliz|english|ielts/.test(t)) return 'english';
    if (/ispan|spanish/.test(t)) return 'spanish';
    if (/biznes|startap|business|startup/.test(t)) return 'business';
    return ({ 'Dasturlash': 'python', 'Dizayn': 'uiux', 'Biznes': 'business', 'Chet tillari': 'english', 'SMM & Marketing': 'smm' })[course.category] || 'business';
}
// Dasturlash kurslarida kod vazifalari tili (Flutter: Dart brauzerda ishlamaydi, shuning uchun JavaScript)
function hwLang(topic) { return topic === 'python' ? 'python' : (topic === 'javascript' || topic === 'flutter') ? 'javascript' : (topic === 'html' || topic === 'css') ? topic : null; }
function hwIsWeb(lang) { return lang === 'html' || lang === 'css'; }
function hwTasks(course) {
    const topic = hwTopic(course), lang = hwLang(topic);
    if (lang) return HW_CODE[lang].map(t => Object.assign({ kind: 'code', lang }, t));
    const bank = TASK_BANK[HW_WRITTEN_BANK[topic] || 'Biznes'] || TASK_BANK['Biznes'];
    const li = { uz: 0, en: 1, ru: 2 }[currentLang] ?? 0;
    return bank.map(t => ({ kind: 'written', title: t[li][0], desc: t[li][1] }));
}

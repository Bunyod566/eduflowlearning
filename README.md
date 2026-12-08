# EduFlow

Asosiy saytning har bir bo'limi alohida sahifa (HTML fayl). Ustozlar sayti alohida bitta fayl: **teacher.html**.

| Sahifa | Bo'lim | Kodi |
|---|---|---|
| `index.html` | Bosh sahifa | `js/home.js`, `js/comments.js` |
| `catalog.html` | Kurslar katalogi (`catalog.html?c=Dizayn` kategoriya bilan) | `js/catalog.js` |
| `course.html?id=5` | Kurs sahifasi | `js/course.js`, `js/lessons.js` |
| `pricing.html` | PRO tariflar | `js/pricing.js` |
| `tasks.html`, `homework.html?id=5[&task=2]` | Uyga vazifalar | `js/tasks.js`, `js/homework-data.js` |
| `profile.html` | Profil | `js/profile.js` |
| `shop.html` | Edu-Shop | `js/shop.js` |
| `contact.html` | Aloqa | `js/contact.js` |
| `payment.html?order=...` | To'lovdan qaytgandan keyingi natija | `js/payment.js` |

Har bir sahifa faqat `<body data-page="...">` bilan farq qiladi; qolgan hammasi umumiy fayllarda:
- `css/style.css`: barcha sahifalar uchun uslublar.
- `js/head.js`: Tailwind sozlamasi va qorong'i rejim (`<head>` ichida).
- `js/layout.js`: sarlavha, menyu, footer va modal oynalar. Menyuni o'zgartirish uchun faqat shu faylni tahrirlang.
- `js/core.js`: sahifalar ro'yxati (`PAGE_FILES`), ilova holati, ballar. `js/app.js`: ishga tushirish, til, sahifani chizish (`renderView`) va bo'limlararo o'tish (`navigateTo`).
- `js/users.js`: Firestore, foydalanuvchilar va PRO holati. `js/auth.js`: kirish va email kodi. `js/cart.js`: savatcha.
- `js/translations.js`, `js/i18n.js`: uz / en / ru tarjimalar. `js/courses.js`: kurslar ro'yxati. `js/purchases.js`: sotib olingan kurslar. `js/teacher-courses.js`: ustoz kurslari.
- Skriptlar har bir sahifada bir xil tartibda ulanadi; tartibni o'zgartirmang (keyingi fayllar oldingilaridagi funksiyalardan foydalanadi).
- Yangi sahifa qo'shish: mavjud sahifadan nusxa oling, `data-page` ni o'zgartiring, `PAGE_FILES` ga va `renderView` ga qo'shing.

Eski `index.html#/catalog` kabi havolalar ham ishlaydi: bosh sahifa ularni yangi sahifaga yo'naltiradi.

Alohida qolgan fayllar:
- `404.html`: noto'g'ri manzil yozilganda chiqadigan sahifa (Netlify uni o'zi ko'rsatadi). Yo'q kurs yoki noto'g'ri eski `#/` havola uchun sayt ichida ham shunday sahifa chiqadi.
- `manager.html`: menejer paneli (o'quvchilar, ustozlar, adminlar).
- `teacher.html`: ustozlar sayti (`teacher.html#/teacher-courses`, `#/teacher-edit/ID`, `#/teacher-profile`). Ustozlar uni to'g'ridan-to'g'ri manzil orqali ochadi (asosiy saytda havola yo'q).
- `admin.html`: admin panel (alohida sayt).
- `netlify.toml`, `netlify/functions/`: to'lov serveri (Payme, Click, Uzum Bank). Sozlash: `PAYMENTS-SETUP.md`, kalitlar namunasi: `.env.example`.

GitHub'ga yuklaganda `css/`, `js/` va `images/` papkalarini ham yuklang: ularsiz sahifalar ishlamaydi.

## VS Code da ishga tushirish
1. `File > Open Folder` orqali shu papkani oching.
2. "Live Server" (Ritwick Dey) ni o'rnating.
3. `index.html` ustida o'ng tugma > "Open with Live Server".
(Live Server'da server funksiyalari ishlamaydi, to'lov demo rejimida bo'ladi.)

## Netlify
Server funksiyalari uchun GitHub yoki Netlify CLI orqali yuklang (qarang: `PAYMENTS-SETUP.md`).

## Ustozlar sayti: guruhlar, ballar, davomat
`teacher.html#/teacher-groups` sahifasida ustoz guruh yaratadi va unga saytda ro'yxatdan o'tgan o'quvchilarni qo'shadi. Guruh ichida:
- **O'quvchilar va ballar**: har bir o'quvchiga ball qo'shish yoki ayirish (miqdor va sabab bilan), "Hammasiga qo'shish". Ball 0 dan pastga tushmaydi.
- **Davomat**: sana tanlab Keldi / Kechikdi / Sababli / Kelmadi belgilanadi va saqlanadi; pastda har bir o'quvchi bo'yicha hisobot va foiz.
- **Tarix**: guruhdagi ball o'zgarishlari.

O'quvchi o'z ballarini asosiy saytda ko'radi: sarlavhadagi tanga belgisi va Profil sahifasidagi "Mening ballarim" (tarixi bilan).

Firestore kolleksiyalari: `groups`, `points` (kaliti o'quvchi emaili), `pointLog`, `attendance`.

## Uyga vazifalar (`tasks.html`, `homework.html?id=<kurs id>`)
- O'quvchi sotib olgan har bir kurs uchun avval test chiqadi: 8 savol, kamida 6 ta to'g'ri javob kerak. Savollar kurs mavzusiga qarab tanlanadi, variantlar har safar aralashtiriladi.
- Testdan o'tgach vazifalar ochiladi. Dasturlash kurslarida (Python, Data Science, Full-stack, Flutter) vazifalar VS Code uslubidagi muharrirda yoziladi: "Ishga tushirish" kodni bajaradi, "Tekshirish" sinovlardan o'tkazadi. Barcha sinovlardan o'tsa, vazifa bajarilgan hisoblanadi.
- Muharrir (Monaco) va Python (Pyodide) internetdan, jsdelivr CDN orqali yuklanadi. Muharrir yuklanmasa, oddiy kod maydoni chiqadi. Kod brauzerning o'zida, alohida Web Worker ichida ishlaydi, shuning uchun cheksiz tsikl sahifani qotirmaydi.
- Flutter kursida kod vazifalari JavaScript tilida, chunki Dart brauzerda ishlamaydi.
- HTML, CSS va JavaScript kurslari (id 101, 102, 103) katalog boshida turadi. Kurslar ro'yxati avval saqlangan brauzerlarga ham avtomatik qo'shiladi.
- HTML va CSS vazifalarida muharrir yonida "Ko'rinish" oynasi bor: sahifa yozilgan sari yangilanadi. "Tekshirish" sahifaning o'zini o'qiydi (teglar bormi, CSS uslublari to'g'rimi). Ko'rinish oynasida skriptlar ishlamaydi.
- Boshqa kurslarda testdan keyin yozma vazifalar chiqadi; o'quvchi ularni "Bajarildi" deb belgilaydi.
- Natijalar shu brauzerning localStorage xotirasida saqlanadi (`eduflow_hw_<email>`), ustozga yuborilmaydi.

## Video-darslar (HTML, CSS, JavaScript kurslari)
- Har bir kursda 8 ta dars, har biri taxminan 1,5–2 daqiqa. Dars tartibi: nima uchun kerak, 3 ta tushuncha, kod (satrma-satr chiqadi, ranglangan), natija (HTML/CSS'da tayyor sahifa, JavaScript'da konsol yoki bosiladigan tugma), ko'p uchraydigan xato (noto'g'ri va to'g'ri variant), savol-javob, takrorlash.
- Sahna mazmuni video oynasiga avtomatik moslanadi; to'liq ekranda kattalashadi. Video oynasi endi ustunning to'liq kengligida, darslar ro'yxati uning ostida.

## Menejer paneli (manager.html)
**Menejer bitta**: `bunedniyazov2014@gmail.com` (o'chirib bo'lmaydi). Adminlar Firestore'dagi `staff` kolleksiyasida (hujjat nomi = email kichik harflarda).
- **Menejer**: o'quvchilarga ball qo'shadi/ayiradi (izoh bilan, ball tarixida "Menejer" bo'lib ko'rinadi), o'quvchi akkauntini o'chiradi va tiklaydi, ustozni **ishdan haydaydi** va ishga qaytaradi, adminlarni qo'shadi va o'chiradi. Admin panelidagi hamma narsani ham qila oladi.
- **Admin**: `admin.html` da ishlaydi (ustozlar, kurslar, sharhlar, Edu-Shop). Menejer panelini ocholmaydi.
- Yangi admin: menejer "Adminlar" bo'limida **ism, email va parol** kiritadi. Admin akkaunti shu email va parol bilan darhol yaratiladi (menejer tizimdan chiqib ketmaydi). Admin `admin.html` dagi Firebase kirishida shu email va parol bilan kiradi. Email bilan akkaunt oldindan bo'lsa, parol o'zgarmaydi.
- O'quvchini o'chirish: saytga kira olmaydi (ballari saqlanadi). Ustozni ishdan haydash: ustozlar saytida hech narsa qila olmaydi (kurslari saqlanadi). Ikkalasini ham tiklash mumkin. Firebase'dagi kirish akkauntining o'zi server talab qilgani uchun o'chirilmaydi, faqat huquqlari yopiladi.

## Edu-Shop
Asosiy saytning sarlavhasida **Edu-Shop** (`shop.html`): o'quvchi ustozlardan olgan ballarini texnika, kitob va sovg'alarga almashtiradi. Buyurtma "kutilmoqda" holatida tushadi va shu ball "band qilingan" bo'ladi. Admin `admin.html` dagi **Edu-Shop buyurtmalari** bo'limida sovg'ani topshirganda **Topshirish** ni bosadi va ball shunda yechiladi (ball tarixida "Edu-Shop: ..." bo'lib ko'rinadi). Rad etilsa, ball qaytadi.
Mahsulotlar ro'yxati kod ichida (`SHOP_ITEMS`): uni `js/shop.js` va `admin.html` da bir xil o'zgartirish kerak. Firestore kolleksiyasi: `shopOrders`.

## Ustoz akkauntlarini tasdiqlash
Yangi ustoz ro'yxatdan o'tganda akkaunti "kutmoqda" holatida bo'ladi: u faqat profilini to'ldira oladi. Admin `admin.html` dagi **Ustozlar** bo'limida tasdiqlaydi, rad etadi yoki bloklaydi (sabab bilan). Tasdiqlangunga qadar ustoz kurs yarata olmaydi, ball bera olmaydi va davomat qila olmaydi; buni Firestore qoidalari ham tekshiradi. Avval ro'yxatdan o'tgan ustozlar ham bir marta tasdiqlanishi kerak.

## Ustoz kurslarini sotish
Admin tasdiqlagan ustoz kurslari asosiy saytning katalogida (qidiruv va kategoriya filtri bilan) va kurs sahifasida chiqadi (manzil `course.html?id=<raqam>`). Birinchi dars bepul, qolganlari sotib olingandan keyin ochiladi. PRO obunaga kirmaydi.
To'lov hozircha demo karta oynasi orqali: sayt Vercel'da, Netlify server funksiyalari ishlamaydi. Haqiqiy to'lov ulanganda server ustoz kurslarining narxini ham Firestore'dan tekshiradigan qilib yangilanishi kerak; shu vaqtgacha haqiqiy to'lov rejimida ustoz kurslari savatdan olib tashlanishi so'raladi.

## Ustozlar sayti: sozlash
1. Firebase Console > Authentication > Sign-in method > **Email/Password** yoqilgan bo'lsin.
2. Firebase Console > Firestore Database > **Rules** dagi hamma matnni quyidagi bilan almashtiring va **Publish** ni bosing. `admin()` ichidagi email admin panelga kiradigan Firebase akkaunti bo'lishi kerak.
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Email/parol bilan kirgan foydalanuvchi (ustoz yoki admin)
    function pw() {
      return request.auth != null
        && request.auth.token.firebase.sign_in_provider == 'password';
    }
    // Menejer: bitta, o'chirib bo'lmaydi
    function manager() {
      return pw() && request.auth.token.email == 'bunedniyazov2014@gmail.com';
    }
    // Admin: menejer yoki menejer qo'shgan admin (staff/{email}, role 'admin')
    function admin() {
      return manager()
        || (pw()
          && exists(/databases/$(database)/documents/staff/$(request.auth.token.email))
          && get(/databases/$(database)/documents/staff/$(request.auth.token.email)).data.role == 'admin');
    }
    // Admin tasdiqlagan ustoz
    function teacher() {
      return pw()
        && get(/databases/$(database)/documents/teachers/$(request.auth.uid)).data.get('approval', '') == 'approved';
    }

    // Foydalanuvchilar ro'yxati (asosiy sayt va admin panel)
    match /users/{id} {
      allow read, create, update: if true;
      allow delete: if admin();
    }

    // Sharhlar: hamma o'qiydi, kirgan odam yozadi, o'zinikini yoki admin o'chiradi
    match /comments/{id} {
      allow read: if true;
      allow create: if request.auth != null
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.text is string
        && request.resource.data.text.size() <= 500;
      allow delete: if request.auth != null
        && (resource.data.uid == request.auth.uid || admin());
    }

    // Ustoz profili: yangi ustoz 'pending' bo'lib yaratiladi, tasdiqni faqat admin o'zgartiradi
    match /teachers/{uid} {
      allow read: if pw() && (request.auth.uid == uid || admin());
      allow create: if pw() && request.auth.uid == uid
        && request.resource.data.approval == 'pending';
      allow update: if admin()
        || (pw() && request.auth.uid == uid
          && request.resource.data.approval == resource.data.get('approval', 'pending')
          && request.resource.data.get('approvalReason', '') == resource.data.get('approvalReason', ''));
      allow delete: if admin();
    }

    // Ustoz kurslari
    match /teacherCourses/{id} {
      allow read: if resource.data.status == 'approved'
        || (pw() && (resource.data.ownerUid == request.auth.uid || admin()));
      allow create: if teacher()
        && request.resource.data.ownerUid == request.auth.uid
        && request.resource.data.status in ['draft', 'pending'];
      allow update: if admin()
        || (teacher()
          && resource.data.ownerUid == request.auth.uid
          && request.resource.data.ownerUid == request.auth.uid
          && request.resource.data.status in ['draft', 'pending']);
      allow delete: if pw() && (resource.data.ownerUid == request.auth.uid || admin());
    }

    // Ustoz guruhlari: faqat guruh egasi (tasdiqlangan ustoz)
    match /groups/{id} {
      allow read: if pw() && (resource.data.ownerUid == request.auth.uid || admin());
      allow create: if teacher()
        && request.resource.data.ownerUid == request.auth.uid
        && request.resource.data.students.size() <= 100;
      allow update: if teacher()
        && resource.data.ownerUid == request.auth.uid
        && request.resource.data.ownerUid == request.auth.uid
        && request.resource.data.students.size() <= 100;
      allow delete: if pw() && (resource.data.ownerUid == request.auth.uid || admin());
    }

    // O'quvchi ballari: hamma ko'radi, tasdiqlangan ustozlar va admin (Edu-Shop) o'zgartiradi, 0 dan kam bo'lmaydi
    match /points/{key} {
      allow read: if true;
      allow create, update: if (teacher() || admin())
        && request.resource.data.balance is int
        && request.resource.data.balance >= 0;
      allow delete: if admin();
    }

    // Ball tarixi: faqat qo'shiladi, keyin o'zgartirib bo'lmaydi
    match /pointLog/{id} {
      allow read: if true;
      allow create: if (teacher() || admin())
        && request.resource.data.teacherUid == request.auth.uid
        && request.resource.data.delta is int;
      allow delete: if admin();
    }

    // Davomat: faqat guruh egasi
    match /attendance/{id} {
      allow read: if pw() && (resource.data.ownerUid == request.auth.uid || admin());
      allow create: if teacher() && request.resource.data.ownerUid == request.auth.uid;
      allow update: if teacher()
        && resource.data.ownerUid == request.auth.uid
        && request.resource.data.ownerUid == request.auth.uid;
      allow delete: if pw() && (resource.data.ownerUid == request.auth.uid || admin());
    }

    // Adminlar ro'yxati: faqat menejer qo'shadi va o'chiradi
    match /staff/{email} {
      allow read: if pw() && (request.auth.token.email == email || admin());
      allow create, update: if manager()
        && request.resource.data.email == email
        && request.resource.data.role == 'admin';
      allow delete: if manager();
    }

    // orders va txnIndex: faqat to'lov serveri kiradi, saytdan yopiq.
    // Qolgan hamma narsa ham yopiq.

    // Edu-Shop buyurtmalari: o'quvchi 'pending' buyurtma yuboradi, faqat admin topshiradi yoki rad etadi
    match /shopOrders/{id} {
      allow read: if true;
      allow create: if request.resource.data.status == 'pending'
        && request.resource.data.key is string
        && request.resource.data.itemId is string
        && request.resource.data.price is int
        && request.resource.data.price > 0
        && request.resource.data.get('note', '').size() <= 120;
      allow update, delete: if admin();
    }
  }
}
```
3. Ustoz kursi holatlari: `draft`, `pending`, `approved`, `rejected`. Admin panelidagi "Ustoz kurslari: tekshiruv" bo'limida tekshiruvdagi kurslar tasdiqlanadi yoki rad etiladi.

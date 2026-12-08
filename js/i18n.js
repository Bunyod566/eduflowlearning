/* ===== EduFlow: to'liq til qatlami (uz / en / ru) =====
           Mavjud i18n lug'atiga tegmaydi; qolgan barcha matnlarni (modal, admin, profil,
           kurs nomlari, alert/confirm, placeholder) avtomatik tarjima qiladi. */
(function () {
    const D = [
        ["Ko'rinish yozganingiz sari yangilanadi. Tayyor bo'lsa, \"Tekshirish\" tugmasini bosing.", "The preview updates as you type. When it's ready, press \"Check\".", "Просмотр обновляется по мере ввода. Когда будет готово, нажмите «Проверить»."],
        ["Python brauzerning o'zida ishlaydi. Birinchi ishga tushirishda u bir necha soniya yuklanadi.", "Python runs right in the browser. On the first run it takes a few seconds to load.", "Python работает прямо в браузере. При первом запуске он загружается несколько секунд."],
        ["Kod brauzerning o'zida ishlaydi.", "The code runs right in the browser.", "Код выполняется прямо в браузере."],
        ["Ko'rinish yangilandi.", "Preview updated.", "Просмотр обновлён."],
        ["Sahifani o'qib bo'lmadi. Qayta urinib ko'ring.", "Could not read the page. Please try again.", "Не удалось прочитать страницу. Попробуйте ещё раз."],
        ["— Sinovlar —", "— Tests —", "— Проверки —"],
        ["Python yuklanmoqda (faqat birinchi marta, internet tezligiga qarab 5-30 soniya)...", "Loading Python (first time only, 5-30 seconds depending on your internet speed)...", "Загрузка Python (только в первый раз, 5-30 секунд в зависимости от скорости интернета)..."],
        ["Vaqt tugadi: kod juda uzoq ishladi (cheksiz tsikl bo'lishi mumkin).", "Time is up: the code ran too long (it may be an infinite loop).", "Время вышло: код работал слишком долго (возможно, бесконечный цикл)."],
        ["Python yuklanmadi. Internet aloqasini tekshirib, qayta urinib ko'ring.", "Python failed to load. Check your internet connection and try again.", "Python не загрузился. Проверьте подключение к интернету и попробуйте снова."],
        ["Tekshiruv o'tmadi: avval xatoni tuzating.", "Check failed: fix the error first.", "Проверка не пройдена: сначала исправьте ошибку."],
        ["(chiqish yo'q)", "(no output)", "(нет вывода)"],
        ["a + undosh · an + unli · the + aniq narsa", "a + consonant · an + vowel · the + specific thing", "a + согласный · an + гласный · the + конкретный предмет"],
        ["___ mesa (stol, ayol jinsi)", "___ mesa (table, feminine)", "___ mesa (стол, женский род)"],
        ["HTML asoslari: birinchi veb-sahifa", "HTML Basics: Your First Web Page", "Основы HTML: первая веб-страница"],
        ["CSS: zamonaviy dizayn, Flexbox va Grid", "CSS: Modern Styling, Flexbox and Grid", "CSS: современный дизайн, Flexbox и Grid"],
        ["JavaScript: noldan dasturlash", "JavaScript: Programming from Scratch", "JavaScript: программирование с нуля"],
        ["Veb-sahifalar qanday tuzilishini noldan o'rganish kursi: HTML teglari, sarlavha va matn, ro'yxatlar, havola va rasmlar, jadvallar, formalar hamda semantik teglar. Kurs oxirida o'zingizning birinchi veb-sahifangizni yaratasiz.", "A from-scratch course on how web pages are built: HTML tags, headings and text, lists, links and images, tables, forms and semantic tags. By the end you will build your own first web page.", "Курс с нуля о том, как устроены веб-страницы: теги HTML, заголовки и текст, списки, ссылки и изображения, таблицы, формы и семантические теги. В конце вы создадите свою первую веб-страницу."],
        ["Veb-sahifalarni chiroyli va zamonaviy qilib bezash kursi: selektorlar, ranglar va shriftlar, box model (padding, margin, border), Flexbox va Grid bilan joylashtirish. HTML asoslarini bilganlar uchun keyingi qadam.", "A course on styling web pages beautifully and in a modern way: selectors, colors and fonts, the box model (padding, margin, border), layout with Flexbox and Grid. The next step for those who know HTML basics.", "Курс о красивом и современном оформлении веб-страниц: селекторы, цвета и шрифты, блочная модель (padding, margin, border), раскладка с Flexbox и Grid. Следующий шаг для тех, кто знает основы HTML."],
        ["JavaScript dasturlash tilini noldan o'rganish kursi: o'zgaruvchilar, shartlar, sikllar, funksiyalar va massivlar. Har bir mavzu brauzerda kod yozib, natijani darhol ko'rish orqali mustahkamlanadi.", "A course on learning the JavaScript programming language from scratch: variables, conditions, loops, functions and arrays. Each topic is reinforced by writing code in the browser and seeing the result right away.", "Курс изучения языка программирования JavaScript с нуля: переменные, условия, циклы, функции и массивы. Каждая тема закрепляется написанием кода в браузере с мгновенным результатом."],
        ["MISOL", "EXAMPLE", "ПРИМЕР"],
        ["Sening vazifang", "Your task", "Твоё задание"],
        ["NIMA QILISH KERAK", "WHAT TO DO", "ЧТО НУЖНО СДЕЛАТЬ"],
        ["QANDAY BAJARILADI", "HOW TO DO IT", "КАК ВЫПОЛНИТЬ"],
        ["Vazifani boshlash", "Start the task", "Начать задание"],
        ["Vazifani ko'rish", "View task", "Показать задание"],
        ["Vazifa", "Task", "Задание"],
        ["Kodni muharrirda yozing: o'ng tomondagi \"Ko'rinish\" oynasida natija darhol chiqadi.", "Write the code in the editor: the result shows right away in the \"Preview\" panel on the right.", "Пишите код в редакторе: результат сразу появится в окне «Просмотр» справа."],
        ["Kodni muharrirda yozing va \"Ishga tushirish\" tugmasi bilan sinab ko'ring.", "Write the code in the editor and try it with the \"Run\" button.", "Пишите код в редакторе и проверяйте его кнопкой «Запустить»."],
        ["Tayyor bo'lsa, \"Tekshirish\" tugmasini bosing.", "When it's ready, press \"Check\".", "Когда будет готово, нажмите «Проверить»."],
        ["Kod barcha sinovlardan o'tsa, vazifa bajarilgan hisoblanadi.", "If the code passes all tests, the task is done.", "Если код проходит все проверки, задание выполнено."],
        ["KO'RINISH", "PREVIEW", "ПРОСМОТР"],
        ["SAHIFA KODI (O'ZGARMAYDI)", "PAGE CODE (READ-ONLY)", "КОД СТРАНИЦЫ (НЕ МЕНЯЕТСЯ)"],
        ["Ko'rinish", "Preview", "Просмотр"],
        ["Uyga vazifalar", "Homework", "Домашние задания"],
        ["Uyga vazifalarni ko'rish uchun tizimga kiring", "Log in to see your homework", "Войдите, чтобы увидеть домашние задания"],
        ["Har bir kurs bo'yicha avval test, keyin vazifalar. Dasturlash kurslarida vazifalar kod muharririda bajariladi.", "For each course: first a test, then tasks. In programming courses, tasks are done in a code editor.", "Для каждого курса: сначала тест, затем задания. В курсах программирования задания выполняются в редакторе кода."],
        ["Hozircha uyga vazifa yo'q", "No homework yet", "Домашних заданий пока нет"],
        ["Kursni sotib olganingizdan keyin uning testi va vazifalari shu yerda chiqadi.", "After you buy a course, its test and tasks will appear here.", "После покупки курса здесь появятся его тест и задания."],
        ["Qorong'i rejim", "Dark mode", "Тёмная тема"],
        ["kod muharriri", "code editor", "редактор кода"],
        ["vazifa", "tasks", "заданий"],
        ["Test", "Test", "Тест"],
        ["Vazifalar", "Tasks", "Задания"],
        ["o'tildi", "passed", "пройден"],
        ["eng yaxshi natija:", "best score:", "лучший результат:"],
        ["8 ta savol", "8 questions", "8 вопросов"],
        ["bajarildi", "done", "выполнено"],
        ["test topshirilgach ochiladi", "opens after the test", "откроется после теста"],
        ["Testni boshlash", "Start the test", "Начать тест"],
        ["Vazifalarni davom ettirish", "Continue tasks", "Продолжить задания"],
        ["Ko'rib chiqish", "Review", "Просмотреть"],
        ["Bu kursning uyga vazifalari yopiq", "This course's homework is locked", "Домашние задания этого курса закрыты"],
        ["Uyga vazifalar kursni sotib olgandan keyin ochiladi.", "Homework opens after you buy the course.", "Домашние задания откроются после покупки курса."],
        ["Kursni ko'rish", "View course", "Открыть курс"],
        ["1-qadam: test", "Step 1: test", "Шаг 1: тест"],
        ["8 ta savol. Vazifalar ochilishi uchun kamida", "8 questions. To unlock the tasks you need at least", "8 вопросов. Чтобы открыть задания, нужно минимум"],
        ["ta to'g'ri javob kerak.", "correct answers.", "правильных ответов."],
        ["Tabriklaymiz, testdan o'tdingiz! Endi vazifalar ochildi.", "Congratulations, you passed! The tasks are now unlocked.", "Поздравляем, тест пройден! Задания открыты."],
        ["Vazifalarga o'tish", "Go to tasks", "Перейти к заданиям"],
        ["Qayta urinish", "Try again", "Попробовать снова"],
        ["Testni yakunlash", "Finish the test", "Завершить тест"],
        ["Javob berildi:", "Answered:", "Отвечено:"],
        ["2-qadam: vazifalar", "Step 2: tasks", "Шаг 2: задания"],
        ["Test natijasi:", "Test score:", "Результат теста:"],
        ["Testni qayta yechish", "Retake the test", "Пройти тест заново"],
        ["Har bir vazifani kod muharririda yozing va \"Tekshirish\" tugmasini bosing: kod barcha sinovlardan o'tsa, vazifa bajarilgan hisoblanadi.", "Write each task in the code editor and press \"Check\": when the code passes all tests, the task counts as done.", "Напишите каждое задание в редакторе кода и нажмите «Проверить»: если код проходит все тесты, задание засчитано."],
        ["Dart brauzerda ishlamaydi, shuning uchun bu kursda kod vazifalari unga yaqin JavaScript tilida.", "Dart doesn't run in the browser, so this course's coding tasks use the similar JavaScript language.", "Dart не работает в браузере, поэтому задания этого курса на похожем языке JavaScript."],
        ["Kodni ko'rish", "View code", "Посмотреть код"],
        ["Kod yozish", "Write code", "Писать код"],
        ["Bajarildi deb belgilash", "Mark as done", "Отметить выполненным"],
        ["Barcha vazifalar bajarildi. Zo'r!", "All tasks done. Great job!", "Все задания выполнены. Отлично!"],
        ["Oldingi vazifa", "Previous task", "Предыдущее задание"],
        ["Keyingi vazifa", "Next task", "Следующее задание"],
        ["VAZIFA", "TASK", "ЗАДАНИЕ"],
        ["Bajarildi", "Done", "Выполнено"],
        ["Ishga tushirish", "Run", "Запустить"],
        ["Tekshirish", "Check", "Проверить"],
        ["Tozalash", "Clear", "Очистить"],
        ["Muharrir yuklanmoqda...", "Loading the editor...", "Загрузка редактора..."],
        ["Bu xato.", "That's an error.", "Это ошибка."],
        ["So'ralgan", "The requested URL", "Запрошенный адрес"],
        ["manzili EduFlow'da topilmadi.", "was not found on EduFlow.", "не найден на EduFlow."],
        ["Bor-yo'g'i shu.", "That's all we know.", "Больше нам ничего не известно."],
        ["Havolani tekshirib ko'ring yoki bosh sahifaga qayting.", "Check the link or go back to the home page.", "Проверьте ссылку или вернитесь на главную."],
        ["Bosh sahifa", "Home page", "Главная"],
        ["Kurslar katalogi", "Course catalog", "Каталог курсов"],
        ["Qorong'i / yorug' rejim", "Dark / light mode", "Тёмная / светлая тема"],
        ["Saqlangan kurslar", "Saved courses", "Сохранённые курсы"],
        ["Menyu", "Menu", "Меню"],
        ["Ballarni ko'rish uchun kiring", "Log in to see your points", "Войдите, чтобы увидеть баллы"],
        ["ishlatish mumkin", "available", "доступно"],
        ["band qilingan", "reserved", "зарезервировано"],
        ["Hammasi", "All", "Все"],
        ["Texnika", "Tech", "Техника"],
        ["Kitoblar", "Books", "Книги"],
        ["Sovg'alar", "Gifts", "Подарки"],
        ["Almashtirish", "Redeem", "Обменять"],
        ["Yana", "Need", "Нужно ещё"],
        ["ball kerak", "more points", "баллов"],
        ["ball", "points", "баллов"],
        ["ta sovg'a", "gifts", "подарков"],
        ["Mening buyurtmalarim", "My orders", "Мои заказы"],
        ["Topshirildi", "Delivered", "Выдано"],
        ["Rad etildi", "Rejected", "Отклонено"],
        ["Sabab:", "Reason:", "Причина:"],
        ["Hali buyurtma yo'q. Ballaringizni yig'ib, yoqqan sovg'ani tanlang.", "No orders yet. Collect points and pick a gift you like.", "Заказов пока нет. Копите баллы и выбирайте подарок."],
        ["Buyurtma admin tomonidan topshirilganda ball hisobingizdan yechiladi. Rad etilsa, ball qaytadi.", "Points are deducted when the admin delivers your order. If it's rejected, the points come back.", "Баллы списываются, когда администратор выдаёт заказ. Если заказ отклонён, баллы возвращаются."],
        ["Darsdagi faolligingiz uchun olgan ballaringizni sovg'alarga almashtiring.", "Exchange the points you earn for being active in class for gifts.", "Обменивайте баллы за активность на уроках на подарки."],
        ["Narxi", "Price", "Цена"],
        ["Sizda", "You have", "У вас"],
        ["Qoladi", "Left after", "Останется"],
        ["Izoh (ixtiyoriy)", "Comment (optional)", "Комментарий (необязательно)"],
        ["Masalan: o'lcham M, qora rang", "For example: size M, black", "Например: размер M, чёрный"],
        ["Bekor qilish", "Cancel", "Отмена"],
        ["Ball yetarli emas.", "Not enough points.", "Недостаточно баллов."],
        ["Internet aloqasi yo'q.", "No internet connection.", "Нет подключения к интернету."],
        ["Buyurtma yuborildi. Admin topshirganda ball yechiladi.", "Order sent. Points are deducted when the admin delivers it.", "Заказ отправлен. Баллы спишутся, когда администратор выдаст его."],
        ["Ruxsat yo'q: Firestore Rules'ni yangilang.", "Access denied: update Firestore Rules.", "Нет доступа: обновите Firestore Rules."],
        ["Buyurtma yuborilmadi. Qayta urinib ko'ring.", "Order wasn't sent. Please try again.", "Заказ не отправлен. Попробуйте ещё раз."],
        ["Ustoz kursi", "Teacher course", "Курс преподавателя"],
        ["Bepul", "Free", "Бесплатно"],
        ["Sotib olingan", "Purchased", "Куплено"],
        ["Bu dars kursni sotib olgandan keyin ochiladi.", "This lesson unlocks after you buy the course.", "Этот урок откроется после покупки курса."],
        ["Bu dars uchun video havolasi noto'g'ri.", "The video link for this lesson is invalid.", "Ссылка на видео для этого урока неверна."],
        ["Birinchi dars bepul. Qolganlari kursni sotib olgandan keyin ochiladi. PRO obunaga kirmaydi.", "The first lesson is free. The rest unlock after purchase. Not included in PRO.", "Первый урок бесплатный. Остальные откроются после покупки. Не входит в PRO."],
        ["Kurs topilmadi yoki hozir sotuvda emas.", "Course not found or not on sale right now.", "Курс не найден или сейчас не продаётся."],
        ["Katalogga qaytish", "Back to catalog", "Вернуться в каталог"],
        ["Ustoz kurslari uchun Payme / Click / Uzum orqali to'lov hali ulanmagan. Ustoz kurslarini savatdan olib tashlab, alohida urinib ko'ring.", "Payme / Click / Uzum payment isn't connected for teacher courses yet. Remove teacher courses from the cart and try again.", "Оплата через Payme / Click / Uzum для курсов преподавателей ещё не подключена. Уберите их из корзины и попробуйте снова."],
        ["Mening ballarim", "My points", "Мои баллы"],
        ["Joriy ball", "Current points", "Текущие баллы"],
        ["Ball tarixi", "Points history", "История баллов"],
        ["Hali ball yo'q. Ustozingiz darsdagi faolligingiz uchun ball beradi.", "No points yet. Your teacher gives points for being active in class.", "Баллов пока нет. Преподаватель начисляет баллы за активность на уроках."],
        ["Ballarni yuklab bo'lmadi.", "Couldn't load points.", "Не удалось загрузить баллы."],
        ["Ballarni ko'rish uchun internet aloqasi kerak.", "An internet connection is needed to see points.", "Чтобы увидеть баллы, нужно подключение к интернету."],
        ["Ballar", "Points", "Баллы"],
        ["EduFlow saytiga qaytish", "Back to EduFlow", "Вернуться на EduFlow"],
        ["Ustozlar", "Teachers", "Преподаватели"],
        ["Ruxsat yo'q: Firestore Rules'ga ustozlar qoidalarini qo'shing (README.md, \"Ustozlar sayti: sozlash\").", "Access denied: add the teacher rules to Firestore Rules (README.md, \"Ustozlar sayti: sozlash\").", "Нет доступа: добавьте правила для преподавателей в Firestore Rules (README.md, «Ustozlar sayti: sozlash»)."],
        ["Yuklanmoqda...", "Loading...", "Загрузка..."],
        ["Ustozlar uchun", "For teachers", "Преподавателям"],
        ["Bilimingizni kursga aylantiring", "Turn your knowledge into a course", "Превратите знания в курс"],
        ["Kursingizni shu yerda tayyorlang va tekshiruvga yuboring.", "Prepare your course here and send it for review.", "Подготовьте курс здесь и отправьте на проверку."],
        ["Ro'yxatdan o'tish", "Sign up", "Регистрация"],
        ["Ism va familiya", "Full name", "Имя и фамилия"],
        ["Emailga kelgan kod", "Code sent to your email", "Код из письма"],
        ["Kod yuborish", "Send code", "Отправить код"],
        ["Parolni unutdim", "Forgot password", "Забыли пароль"],
        ["Boshqaruv", "Dashboard", "Панель"],
        ["Kurslarim", "My courses", "Мои курсы"],
        ["Yangi kurs", "New course", "Новый курс"],
        ["Kurs yaratish", "Create a course", "Создать курс"],
        ["Hali kurs yo'q.", "No courses yet.", "Пока нет курсов."],
        ["Birinchi kursingizni yarating: nom, tavsif va darslarni qo'shing.", "Create your first course: add a title, description and lessons.", "Создайте первый курс: добавьте название, описание и уроки."],
        ["Jami kurslar", "Total courses", "Всего курсов"],
        ["Tekshiruvda", "Under review", "На проверке"],
        ["Tasdiqlangan", "Approved", "Одобрен"],
        ["Qoralama", "Draft", "Черновик"],
        ["Rad etilgan", "Rejected", "Отклонён"],
        ["Boshlash", "Getting started", "Начало"],
        ["Profilni to'ldiring: yo'nalish va o'zingiz haqingizda", "Complete your profile: field and about you", "Заполните профиль: направление и о себе"],
        ["Birinchi kursni yarating", "Create your first course", "Создайте первый курс"],
        ["Kursga kamida 3 ta dars qo'shing", "Add at least 3 lessons to a course", "Добавьте в курс минимум 3 урока"],
        ["Kursni tekshiruvga yuboring", "Send a course for review", "Отправьте курс на проверку"],
        ["Tahrirlash", "Edit", "Изменить"],
        ["Yuborish", "Submit", "Отправить"],
        ["Kursni tahrirlash", "Edit course", "Редактирование курса"],
        ["Kurs nomi", "Course title", "Название курса"],
        ["Yo'nalish", "Field", "Направление"],
        ["Daraja", "Level", "Уровень"],
        ["Narx (so'm)", "Price (UZS)", "Цена (сум)"],
        ["Tavsif", "Description", "Описание"],
        ["Muqova rasmi (havola)", "Cover image (link)", "Обложка (ссылка)"],
        ["Darslar", "Lessons", "Уроки"],
        ["Dars qo'shish", "Add lesson", "Добавить урок"],
        ["Dars nomi", "Lesson title", "Название урока"],
        ["Video havolasi (YouTube...)", "Video link (YouTube...)", "Ссылка на видео (YouTube...)"],
        ["Qoralama sifatida saqlash", "Save as draft", "Сохранить как черновик"],
        ["Tekshiruvga yuborish", "Send for review", "Отправить на проверку"],
        ["Talabalar ko'radigan ko'rinish", "How students will see it", "Как увидят студенты"],
        ["Boshlang'ich", "Beginner", "Начальный"],
        ["O'rta", "Intermediate", "Средний"],
        ["Yuqori", "Advanced", "Продвинутый"],
        ["Saqlash", "Save", "Сохранить"],
        ["Tajriba (yil)", "Experience (years)", "Опыт (лет)"],
        ["O'zingiz haqingizda", "About you", "О себе"],
        ["Rasm (havola)", "Photo (link)", "Фото (ссылка)"],
        ["Parolni almashtirish", "Change password", "Сменить пароль"],
        ["Hozirgi parol", "Current password", "Текущий пароль"],
        ["Yangi parol", "New password", "Новый пароль"],
        ["Qoralama saqlandi.", "Draft saved.", "Черновик сохранён."],
        ["Tekshiruvga yuborildi.", "Sent for review.", "Отправлено на проверку."],
        ["Profil saqlandi.", "Profile saved.", "Профиль сохранён."],
        ["Parol almashtirildi.", "Password changed.", "Пароль изменён."],
        ["Email yoki parol noto'g'ri.", "Incorrect email or password.", "Неверный email или пароль."],
        ["Emailga kelgan kodni to'g'ri kiriting.", "Enter the code from your email correctly.", "Введите правильный код из письма."],
        ["Ustoz kurslari", "Teacher courses", "Курсы преподавателей"],
        ["Tasdiqlash", "Approve", "Одобрить"],
        ["Rad etish", "Reject", "Отклонить"],
        ["Tekshiruvda kurs yo'q.", "No courses under review.", "Нет курсов на проверке."],
        // [uz (kalit), en, ru, (ixtiyoriy) uz o'rniga]
        ["Bunday akkount yo'q!", "No such account!", "Такого аккаунта нет!"],
        ["Chiqish", "Log out", "Выйти"],
        ["Dasturlash", "Programming", "Программирование"],
        ["Dizayn", "Design", "Дизайн"],
        ["Biznes", "Business", "Бизнес"],
        ["Chet tillari", "Foreign languages", "Иностранные языки"],
        ["SMM & Marketing", "SMM & Marketing", "SMM и маркетинг"],
        ["© 2026 EduFlow Platformasi. Barcha huquqlar himoyalangan.", "© 2026 EduFlow Platform. All rights reserved.", "© 2026 Платформа EduFlow. Все права защищены."],
        ["Tizimga Kirish", "Log In", "Вход"],
        ["ISM-FAMILIYA", "FULL NAME", "ИМЯ И ФАМИЛИЯ"],
        ["EMAIL / LOGIN", "EMAIL / LOGIN", "EMAIL / ЛОГИН"],
        ["PAROL", "PASSWORD", "ПАРОЛЬ"],
        ["Kirish", "Sign in", "Войти"],
        ["Kod yuborish", "Send code", "Отправить код"],
        ["Qayta yuborish", "Resend", "Отправить снова"],
        ["POCHTANGIZGA KELGAN KOD", "CODE SENT TO YOUR EMAIL", "КОД, ПРИШЕДШИЙ НА ПОЧТУ"],
        ["Email manzilini to'g'ri kiriting.", "Enter a valid email address.", "Введите корректный адрес электронной почты."],
        ["Avval emailga kod yuboring.", "Send the code to your email first.", "Сначала отправьте код на почту."],
        ["Kod noto'g'ri. Qaytadan urinib ko'ring.", "Incorrect code. Please try again.", "Неверный код. Попробуйте ещё раз."],
        ["Kod muddati tugadi. Yangi kod so'rang.", "The code has expired. Request a new one.", "Срок действия кода истёк. Запросите новый."],
        ["Urinishlar soni tugadi. Yangi kod so'rang.", "Too many attempts. Request a new code.", "Попытки закончились. Запросите новый код."],
        ["Kod yuborilmadi. Birozdan so'ng qayta urinib ko'ring.", "The code could not be sent. Please try again in a moment.", "Не удалось отправить код. Повторите попытку чуть позже."],
        ["Aloqa", "Contact", "Контакты"],
        ["ta dars", "lessons", "уроков"],
        ["Akkaunt yaratish", "Create Account", "Создать аккаунт"],
        ["Akkauntingiz yo'qmi?", "Don't have an account?", "Нет аккаунта?"],
        ["Akkauntingiz bormi?", "Already have an account?", "Уже есть аккаунт?"],
        ["Bu email bilan akkaunt allaqachon mavjud. Iltimos, tizimga kiring.", "An account with this email already exists. Please log in.", "Аккаунт с этим email уже существует. Пожалуйста, войдите."],
        ["Bunday akkaunt topilmadi. Avval \"Akkaunt yaratish\" tugmasi orqali ro'yxatdan o'ting.", "Account not found. Please register first with the \"Create Account\" button.", "Аккаунт не найден. Сначала зарегистрируйтесь кнопкой «Создать аккаунт»."],
        ["Profilni Tahrirlash", "Edit Profile", "Редактировать профиль"],
        ["EMAIL POCHTA", "EMAIL", "ЭЛЕКТРОННАЯ ПОЧТА"],
        ["PROFIL RASMI (AVATAR LINKI)", "PROFILE PICTURE (AVATAR LINK)", "ФОТО ПРОФИЛЯ (ССЫЛКА)"],
        ["O'ZINGIZ HAQINGIZDA (BIO)", "ABOUT YOU (BIO)", "О СЕБЕ (БИО)"],
        ["O'zgarishlarni Saqlash", "Save Changes", "Сохранить изменения"],
        ["Admin Boshqaruvi", "Admin Access", "Вход администратора"],
        ["Tizimga kirish uchun login va parolni kiriting", "Enter your login and password to sign in", "Введите логин и пароль для входа"],
        ["ADMIN LOGIN", "ADMIN LOGIN", "ЛОГИН АДМИНА"],
        ["Admin Panelga Kirish", "Enter Admin Panel", "Войти в админ-панель"],
        ["Savatcha", "Cart", "Корзина"],
        ["To'lov qilish (Click / Payme)", "Checkout (Click / Payme)", "Оплатить (Click / Payme)"],
        ["Savatcha bo'sh", "Your cart is empty", "Корзина пуста"],
        ["EduFlow PRO A'zolik", "EduFlow PRO Membership", "Членство EduFlow PRO"],
        ["Muddatni tanlang - cheksiz imkoniyatlar", "Choose a period – unlimited possibilities", "Выберите срок — безграничные возможности"],
        ["1 oylik", "1 month", "1 месяц"],
        ["1 yillik", "1 year", "1 год"],
        ["UZS / 1 oy", "UZS / 1 month", "UZS / 1 месяц"],
        ["UZS / 1 yil", "UZS / 1 year", "UZS / 1 год"],
        ["Barcha 100+ kurslarga to'liq va cheksiz kirish", "Full unlimited access to all 100+ courses", "Полный безлимитный доступ ко всем 100+ курсам"],
        ["O'qituvchilarga shaxsiy topshiriq va savollar yo'llash", "Send personal assignments and questions to teachers", "Отправляйте преподавателям личные задания и вопросы"],
        ["Profil va Headerda rasmiy PRO oltin Crown 👑 nishoni", "Official gold PRO Crown 👑 badge in profile and header", "Официальный золотой значок PRO Crown 👑 в профиле и шапке"],
        ["Parolni Almashtirish", "Change Password", "Сменить пароль"],
        ["! yangi parol esdan chiqmasin", "! don't forget your new password", "! не забудьте новый пароль"],
        ["yangi parol esdan chiqmasin", "don't forget your new password", "не забудьте новый пароль"],
        ["HOZIRGI PAROL", "CURRENT PASSWORD", "ТЕКУЩИЙ ПАРОЛЬ"],
        ["YANGI PAROL", "NEW PASSWORD", "НОВЫЙ ПАРОЛЬ"],
        ["YANGI PAROLNI TASDIQLASH", "CONFIRM NEW PASSWORD", "ПОДТВЕРДИТЕ НОВЫЙ ПАРОЛЬ"],
        ["Parolni Saqlash", "Save Password", "Сохранить пароль"],
        ["Hozircha hech kim ro'yxatdan o'tmagan", "No one has registered yet", "Пока никто не зарегистрировался"],
        ["ALL Categories", "All Categories", "Все категории", "Barcha kategoriyalar"],
        ["Hech qanday kurs topilmadi", "No courses found", "Курсы не найдены"],
        ["Siz nimalarni o'rganasiz", "What you will learn", "Чему вы научитесь"],
        ["reyting", "rating", "рейтинг"],
        ["sharh", "reviews", "отзывов"],
        ["Kurs muallifi", "Course author", "Автор курса"],
        ["Hoziroq boshlang", "Start right now", "Начните прямо сейчас"],
        ["EduFlow bilan yangi kasb egallang!", "Gain a new profession with EduFlow!", "Освойте новую профессию с EduFlow!"],
        ["Videoni ochish", "Open video", "Открыть видео"],
        ["Avto-taqdimot", "Auto presentation", "Автопрезентация"],
        ["Haqiqiy video qo'shish: Admin panel → Kurslarni boshqarish → VIDEO LINKI.", "To add a real video: Admin panel → Manage courses → VIDEO LINK.", "Чтобы добавить настоящее видео: Админ-панель → Управление курсами → ССЫЛКА НА ВИДЕО."],
        ["← Katalogga qaytish", "← Back to catalog", "← Назад в каталог"],
        ["Kurs Haqida", "About the Course", "О курсе"],
        ["PRO Bilan Bepul Ko'rish", "Watch Free with PRO", "Смотреть бесплатно с PRO"],
        ["Profilga kirish uchun tizimga kiring", "Log in to access your profile", "Войдите, чтобы открыть профиль"],
        ["EduFlow platformasi faol talabasi", "Active student of the EduFlow platform", "Активный студент платформы EduFlow"],
        ["Hozircha saqlangan kurslar mavjud emas.", "No saved courses yet.", "Сохранённых курсов пока нет."],
        ["Admin Kirish Talab Qilinadi", "Admin Login Required", "Требуется вход администратора"],
        ["EduFlow Control Center", "EduFlow Control Center", "Центр управления EduFlow"],
        ["Admin Boshqaruv Paneli", "Admin Dashboard", "Панель администратора"],
        ["Admin Chiqish", "Admin Logout", "Выход администратора"],
        ["Jonli", "Live", "Онлайн"],
        ["Ro'yxatdan o'tganlar", "Registered", "Зарегистрированные"],
        ["Jami Kurslar", "Total Courses", "Всего курсов"],
        ["Kategoriyalar", "Categories", "Категории"],
        ["PRO Active", "PRO Active", "PRO активные", "PRO faol"],
        ["Tizim Statusi", "System Status", "Статус системы"],
        ["Ro'yxatdan o'tgan foydalanuvchilar", "Registered users", "Зарегистрированные пользователи"],
        ["Bugun:", "Today:", "Сегодня:"],
        ["Yangilandi:", "Updated:", "Обновлено:"],
        ["Eksport", "Export", "Экспорт"],
        ["Import", "Import", "Импорт"],
        ["Ism", "Name", "Имя"],
        ["Sana", "Date", "Дата"],
        ["Yangi Kurs Qo'shish", "Add New Course", "Добавить новый курс"],
        ["KURS NOMI", "COURSE NAME", "НАЗВАНИЕ КУРСА"],
        ["KATEGORIYA", "CATEGORY", "КАТЕГОРИЯ"],
        ["NARXI (UZS)", "PRICE (UZS)", "ЦЕНА (UZS)"],
        ["O'QITUVCHI", "INSTRUCTOR", "ПРЕПОДАВАТЕЛЬ"],
        ["RASM LINKI (URL)", "IMAGE LINK (URL)", "ССЫЛКА НА ИЗОБРАЖЕНИЕ (URL)"],
        ["VIDEO LINKI (YouTube yoki .mp4)", "VIDEO LINK (YouTube or .mp4)", "ССЫЛКА НА ВИДЕО (YouTube или .mp4)"],
        ["+ Qo'shish", "+ Add", "+ Добавить"],
        ["Kurslarni Boshqarish va Narxni Tahrirlash", "Manage Courses & Edit Prices", "Управление курсами и редактирование цен"],
        ["Kategoriyadagi barcha kurslarga video:", "Video for all courses in a category:", "Видео для всех курсов категории:"],
        ["Qo'llash", "Apply", "Применить"],
        ["VIDEO LINKI", "VIDEO LINK", "ССЫЛКА НА ВИДЕО"],
        ["AMALLAR", "ACTIONS", "ДЕЙСТВИЯ"],
        ["Lokal rejim (Firebase ulanmagan)", "Local mode (Firebase not connected)", "Локальный режим (Firebase не подключён)"],
        ["Firebase ulangan", "Firebase connected", "Firebase подключён"],
        ["Firebase xatosi (Console ga qarang)", "Firebase error (see Console)", "Ошибка Firebase (см. Console)"],
        ["Amaliy Topshiriqlar", "Practical Assignments", "Практические задания"],
        ["Python OOP - Amaliy topshiriq #1", "Python OOP - Practical assignment #1", "Python OOP — практическое задание №1"],
        ["Kutilmoqda", "Pending", "В ожидании"],
        ["Biz Bilan Bog'lanish", "Contact Us", "Свяжитесь с нами"],
        ["XABAR NOMI", "MESSAGE SUBJECT", "ТЕМА СООБЩЕНИЯ"],
        ["XABARINGIZ", "YOUR MESSAGE", "ВАШЕ СООБЩЕНИЕ"],
        ["Yuborish", "Send", "Отправить"],
        ["Savatchada", "In Cart", "В корзине"],
        ["Savatchaga Qo'shish", "Add to Cart", "В корзину"],
        // placeholder / title
        ["Foydalanuvchini o'chirish", "Delete user", "Удалить пользователя"],
        ["Search...", "Search...", "Поиск...", "Qidirish..."],
        ["Kurs videosi", "Course video", "Видео курса"],
        ["Ijro etish / to'xtatish", "Play / pause", "Воспроизвести / пауза"],
        ["Masalan: Python Django Noldan", "e.g. Python Django from Scratch", "Например: Python Django с нуля"],
        ["https://youtu.be/... (bo'sh = o'chirish)", "https://youtu.be/... (empty = remove)", "https://youtu.be/... (пусто = удалить)"],
        ["Narx va videoni saqlash", "Save price and video", "Сохранить цену и видео"],
        ["Kursni o'chirish", "Delete course", "Удалить курс"],
        ["Mavzu", "Subject", "Тема"],
        ["Savol yoki taklifingizni yozing...", "Write your question or suggestion...", "Напишите ваш вопрос или предложение..."],
        // kurs nomlari va tavsifi
        ["Full-stack Web Dasturlash (Python & React)", "Full-stack Web Development (Python & React)", "Full-stack веб-разработка (Python и React)"],
        ["UI/UX Dizayn va Figma asoslari", "UI/UX Design and Figma Basics", "Основы UI/UX-дизайна и Figma"],
        ["SMM va Zamonaviy Marketing", "SMM and Modern Marketing", "SMM и современный маркетинг"],
        ["Ingliz tili: Beginner'dan IELTS 7.5'gacha", "English: From Beginner to IELTS 7.5", "Английский: от Beginner до IELTS 7.5"],
        ["Biznes va Startap asoslari", "Business and Startup Basics", "Основы бизнеса и стартапов"],
        ["Mobile App Development: Flutter", "Mobile App Development: Flutter", "Разработка мобильных приложений: Flutter"],
        ["Grafik Dizayn: Photoshop va Illustrator", "Graphic Design: Photoshop and Illustrator", "Графический дизайн: Photoshop и Illustrator"],
        ["Ispan tili: Noldan so'zlashuv", "Spanish: Conversation from Scratch", "Испанский: разговорный с нуля"],
        ["Finans va Buxgalteriya asoslari", "Finance and Accounting Basics", "Основы финансов и бухгалтерии"],
        ["Data Science va Machine Learning Python'da", "Data Science and Machine Learning in Python", "Data Science и машинное обучение на Python"],
        ["Ushbu interaktiv kurs orqali siz noldan boshlab professional ko'nikmalarni egallaysiz va amaliy loyihalar ustida ishlaysiz.", "With this interactive course you will master professional skills from scratch and work on practical projects.", "На этом интерактивном курсе вы с нуля освоите профессиональные навыки и поработаете над практическими проектами."],
        ["Python va React yordamida veb-ilovaning ham server (backend), ham ko'rinadigan (frontend) qismini yaratishga yo'naltirilgan kurs. Darslar dasturlash asoslaridan boshlanadi: o'zgaruvchilar va ma'lumot turlari, if / else shartlari, sikllar va funksiyalar. Dasturlashda tajribangiz bo'lmasa ham boshlashingiz mumkin.", "A course aimed at building both the server (backend) and the visible (frontend) parts of a web app with Python and React. The lessons start with programming basics: variables and data types, if / else conditions, loops and functions. You can start even with no programming experience.", "Курс о создании и серверной (backend), и видимой (frontend) части веб-приложения на Python и React. Уроки начинаются с основ программирования: переменные и типы данных, условия if / else, циклы и функции. Начать можно даже без опыта в программировании."],
        ["Foydalanuvchi tajribasi (UX) va interfeys dizayni asoslari hamda Figma dasturida amaliy ishlash kursi. Darslarda UX nima ekanligi, Figma muhiti, rang va shriftni to'g'ri tanlash va interfeys prototipini yaratish ko'riladi.", "A course on the basics of user experience (UX) and interface design, with hands-on work in Figma. The lessons cover what UX is, the Figma workspace, choosing colors and fonts, and building an interface prototype.", "Курс по основам пользовательского опыта (UX) и дизайна интерфейсов с практической работой в Figma. На уроках разбираются: что такое UX, рабочая среда Figma, выбор цветов и шрифтов и создание прототипа интерфейса."],
        ["Ijtimoiy tarmoqlarda biznesni targ'ib qilishning zamonaviy usullari kursi: maqsadli auditoriyani aniqlash, kontent reja tuzish, reklama yuritish va natijalarni tahlil qilish. SMM mutaxassisi bo'lmoqchi yoki o'z biznesini tarmoqlarda rivojlantirmoqchi bo'lganlarga mos.", "A course on modern ways to promote a business on social media: defining the target audience, planning content, running ads and analyzing the results. Suitable for those who want to become an SMM specialist or grow their own business on social networks.", "Курс о современных способах продвижения бизнеса в социальных сетях: определение целевой аудитории, составление контент-плана, запуск рекламы и анализ результатов. Подходит тем, кто хочет стать SMM-специалистом или развивать свой бизнес в соцсетях."],
        ["Ingliz tilini Beginner darajasidan boshlab o'rganish kursi; IELTS tayyorgarligi uchun zarur lug'at va grammatika poydevorini yaratadi. Darslarda mavzuli so'zlar (salomlashish, oila, ovqat, sayohat, ish, vaqt, uy, sifatlar) talaffuzi bilan, grammatika esa (to be, Present Simple, artikllar, ko'plik, Past Simple, Present Continuous, will, qiyoslash darajasi) misol va mashqlar bilan o'rgatiladi.", "An English course starting from Beginner level that builds the vocabulary and grammar foundation needed for IELTS preparation. Thematic words (greetings, family, food, travel, work, time, home, adjectives) are taught with pronunciation, and grammar (to be, Present Simple, articles, plurals, Past Simple, Present Continuous, will, comparatives) with examples and exercises.", "Курс английского языка с уровня Beginner, который создаёт словарный и грамматический фундамент для подготовки к IELTS. Тематические слова (приветствия, семья, еда, путешествия, работа, время, дом, прилагательные) даются с произношением, а грамматика (to be, Present Simple, артикли, множественное число, Past Simple, Present Continuous, will, степени сравнения) — с примерами и упражнениями."],
        ["Biznes va startap asoslari kursi: g'oyani real muammoga bog'lash va mijozlardan so'rab tekshirish, biznes modelni (kimga, nima va qanday sotish, daromad va xarajatlar) tuzish, marketing va birinchi qadamlar. O'z ishini boshlamoqchi bo'lganlar uchun.", "A course on business and startup basics: tying an idea to a real problem and testing it with customers, building a business model (who you sell to, what and how, revenue and costs), marketing, and the first steps. For those who want to start their own business.", "Курс по основам бизнеса и стартапов: связать идею с реальной проблемой и проверить её на клиентах, построить бизнес-модель (кому, что и как продавать, доходы и расходы), маркетинг и первые шаги. Для тех, кто хочет начать своё дело."],
        ["Dart tilida Flutter yordamida mobil ilovalar yaratish kursi. Darslarda widgetlar, Stateless va Stateful widgetlar, ekranlar orasida navigatsiya hamda API bilan ishlash ko'riladi.", "A course on building mobile apps with Flutter in the Dart language. The lessons cover widgets, Stateless and Stateful widgets, navigation between screens, and working with APIs.", "Курс по созданию мобильных приложений на Flutter (язык Dart). На уроках разбираются виджеты, Stateless и Stateful виджеты, навигация между экранами и работа с API."],
        ["Grafik dizayn asoslari va Photoshop hamda Illustrator dasturlarida ishlash kursi: kompozitsiya qoidalari, Photoshop qatlamlari va maskalar, Illustrator'da vektor grafika va tayyor ishni to'g'ri formatda eksport qilish.", "A course on graphic design basics and working in Photoshop and Illustrator: composition rules, Photoshop layers and masks, vector graphics in Illustrator, and exporting finished work in the right format.", "Курс по основам графического дизайна и работе в Photoshop и Illustrator: правила композиции, слои и маски в Photoshop, векторная графика в Illustrator и экспорт готовой работы в нужном формате."],
        ["Ispan tilini noldan o'rganib, so'zlashuv ko'nikmasini shakllantirish kursi. Salomlashish, ovqat va sayohat mavzularidagi so'zlar hamda artikllar (el / la) va ser fe'li kabi dastlabki grammatika qoidalari misollar va mashqlar bilan o'rgatiladi.", "A course for learning Spanish from scratch and building speaking skills. Words on greetings, food and travel are taught together with basic grammar such as articles (el / la) and the verb ser, using examples and exercises.", "Курс испанского языка с нуля для развития разговорных навыков. Слова на темы приветствий, еды и путешествий изучаются вместе с базовой грамматикой — артикли (el / la) и глагол ser — с примерами и упражнениями."],
        ["Moliya va buxgalteriya asoslari kursi: pul oqimini yuritish, aktiv, majburiyat va kapital, debet va kredit, byudjet tuzish (50/30/20 qoidasi) hamda soliqlar bilan tanishuv.", "A course on finance and accounting basics: managing cash flow, assets, liabilities and equity, debit and credit, budgeting (the 50/30/20 rule), and an introduction to taxes.", "Курс по основам финансов и бухгалтерии: управление денежным потоком, активы, обязательства и капитал, дебет и кредит, составление бюджета (правило 50/30/20) и знакомство с налогами."],
        ["Python'da ma'lumotlarni tahlil qilish va machine learning'ga kirish kursi: pandas bilan jadvallar va ma'lumotni tozalash, matplotlib bilan vizualizatsiya, machine learning asoslari va birinchi modelni yaratish.", "An introduction to data analysis and machine learning in Python: tables and data cleaning with pandas, visualization with matplotlib, machine learning basics, and building your first model.", "Введение в анализ данных и машинное обучение на Python: таблицы и очистка данных в pandas, визуализация в matplotlib, основы машинного обучения и создание первой модели."],
        // kurs videosi sahnalari
        ["Noldan boshlab kod yozishni o'rganasiz", "You will learn to code from scratch", "Вы научитесь программировать с нуля"],
        ["Real loyihalar ustida amaliyot qilasiz", "You will practice on real projects", "Вы будете практиковаться на реальных проектах"],
        ["Portfolio uchun tayyor ishlar yaratasiz", "You will create finished work for your portfolio", "Вы создадите готовые работы для портфолио"],
        ["Zamonaviy dizayn vositalari bilan ishlaysiz", "You will work with modern design tools", "Вы будете работать с современными инструментами дизайна"],
        ["Foydalanuvchi qulayligi (UX) asoslarini bilasiz", "You will know the basics of user experience (UX)", "Вы узнаете основы удобства пользователя (UX)"],
        ["Portfolio uchun loyihalar yaratasiz", "You will create projects for your portfolio", "Вы создадите проекты для портфолио"],
        ["Biznes g'oyangizni tekshirasiz", "You will test your business idea", "Вы проверите свою бизнес-идею"],
        ["Moliya va rejalashtirishni o'rganasiz", "You will learn finance and planning", "Вы изучите финансы и планирование"],
        ["Mijozlarni jalb qilish yo'llarini bilasiz", "You will know how to attract customers", "Вы узнаете, как привлекать клиентов"],
        ["So'zlashuv va tinglab tushunishni mashq qilasiz", "You will practice speaking and listening", "Вы потренируете разговорную речь и аудирование"],
        ["Grammatika va lug'atni mustahkamlaysiz", "You will strengthen grammar and vocabulary", "Вы закрепите грамматику и словарный запас"],
        ["Real hayotiy suhbatlarga tayyorlanasiz", "You will prepare for real-life conversations", "Вы подготовитесь к реальным разговорам"],
        ["Kontent reja va strategiya tuzasiz", "You will build a content plan and strategy", "Вы составите контент-план и стратегию"],
        ["Reklama va auditoriya bilan ishlaysiz", "You will work with ads and audiences", "Вы будете работать с рекламой и аудиторией"],
        ["Natijalarni tahlil qilishni o'rganasiz", "You will learn to analyze results", "Вы научитесь анализировать результаты"],
        ["Yangi ko'nikmalarni egallaysiz", "You will gain new skills", "Вы освоите новые навыки"],
        ["Amaliy topshiriqlarni bajarasiz", "You will complete practical assignments", "Вы выполните практические задания"],
        ["Mentor yordamiga ega bo'lasiz", "You will get mentor support", "Вы получите поддержку наставника"],
        // alert / confirm
        ["Fayl noto'g'ri. Faqat \"Eksport\" tugmasi bilan saqlangan .json faylni yuklang.", "Invalid file. Upload only a .json file saved with the \"Export\" button.", "Неверный файл. Загрузите только .json-файл, сохранённый кнопкой «Экспорт»."],
        ["Xabaringiz yuborildi!", "Your message has been sent!", "Ваше сообщение отправлено!"],
        ["To'lov muvaffaqiyatli amalga oshirildi! Kurslar profilingizga biriktirildi.", "Payment successful! The courses have been added to your profile.", "Оплата прошла успешно! Курсы добавлены в ваш профиль."],
        ["PRO obunangiz muddati tugadi. Yangilash uchun \"PRO Tariflar\" bo'limiga o'ting.", "Your PRO subscription has expired. Go to the \"PRO Plans\" section to renew it.", "Срок вашей PRO-подписки истёк. Для продления перейдите в раздел «PRO-тарифы»."],
        ["Login yoki parol xato!", "Incorrect login or password!", "Неверный логин или пароль!"],
        ["Hozirgi parol noto'g'ri kiritildi!", "The current password is incorrect!", "Текущий пароль введён неверно!"],
        ["Yangi parol va tasdiqlash paroli mos kelmadi!", "The new password and confirmation do not match!", "Новый пароль и подтверждение не совпадают!"],
        ["Admin paroli muvaffaqiyatli o'zgartirildi!", "Admin password changed successfully!", "Пароль администратора успешно изменён!"],
        ["Video havolasi noto'g'ri. https:// bilan boshlanadigan havola kiriting.", "Invalid video link. Enter a link starting with https://.", "Неверная ссылка на видео. Введите ссылку, начинающуюся с https://."]
    ];

    if (Array.isArray(window.I18N_EXTRA)) D.push(...window.I18N_EXTRA); // js/i18n-content.js: dars va vazifa matnlari
    const norm = s => s.replace(/\s+/g, ' ').trim();
    const MAP = new Map();
    D.forEach(([u, e, r, uo]) => MAP.set(norm(u), { uz: uo, en: e, ru: r }));

    const planL = (x, l) => { const e = MAP.get(x); return e ? (l === 'uz' ? x : e[l]) : x; };
    const dayW = { uz: 'kun', en: 'days', ru: 'дн.' };
    const P = [
        { re: /^(\d+) ta dars$/, en: m => `${m[1]} lessons`, ru: m => `${m[1]} уроков` },
        { re: /^(.*) \((\d+) sharhlar\)$/, en: m => `${m[1]} (${m[2]} reviews)`, ru: m => `${m[1]} (${m[2]} отзывов)` },
        { re: /^Saqlangan Kurslar \((\d+)\)$/, en: m => `Saved Courses (${m[1]})`, ru: m => `Сохранённые курсы (${m[1]})` },
        { re: /^(1 oylik|1 yillik) · (.+) gacha$/, en: m => `${planL(m[1], 'en')} · until ${m[2]}`, ru: m => `${planL(m[1], 'ru')} · до ${m[2]}` },
        {
            re: /^PRO (\S+) gacha \((\d+) kun qoldi\)(\. Yangi obuna muddatni uzaytiradi\.)?$/,
            en: m => `PRO until ${m[1]} (${m[2]} days left)` + (m[3] ? '. A new subscription extends the period.' : ''),
            ru: m => `PRO до ${m[1]} (осталось ${m[2]} дн.)` + (m[3] ? '. Новая подписка продлит срок.' : '')
        },
        { re: /^Kod yuborilmadi\. Birozdan so'ng qayta urinib ko'ring\.(?: \(([\s\S]*)\))?$/, en: m => `The code could not be sent. Please try again in a moment.${m[1] ? ` (${m[1]})` : ''}`, ru: m => `Не удалось отправить код. Повторите попытку чуть позже.${m[1] ? ` (${m[1]})` : ''}` },
        { re: /^Qayta yuborish \((\d+) s\)$/, en: m => `Resend (${m[1]} s)`, ru: m => `Отправить снова (${m[1]} с)` },
        { re: /^Kod (.+) manziliga yuborildi\. 10 daqiqa amal qiladi\.$/, en: m => `The code was sent to ${m[1]}. It is valid for 10 minutes.`, ru: m => `Код отправлен на ${m[1]}. Действителен 10 минут.` },
        { re: /^Test rejimi: email xizmati ulanmagan\. Kod: (\d+)$/, en: m => `Test mode: email service is not connected. Code: ${m[1]}`, ru: m => `Тестовый режим: почтовый сервис не подключён. Код: ${m[1]}` },
        { re: /^Obunani tasdiqlash \((.+)\)$/, en: m => `Confirm subscription (${m[1]})`, ru: m => `Подтвердить подписку (${m[1]})` },
        { re: /^Muddati: (\d+) kun qoldi$/, en: m => `Due: ${m[1]} days left`, ru: m => `Срок: осталось ${m[1]} дн.` },
        { re: /^Kurs videosi(.*)$/, en: m => `Course video${m[1]}`, ru: m => `Видео курса${m[1]}` },
        { re: /^(.+) #(\d+)$/, en: m => MAP.has(m[1]) ? `${MAP.get(m[1]).en} #${m[2]}` : null, ru: m => MAP.has(m[1]) ? `${MAP.get(m[1]).ru} #${m[2]}` : null },
        // video-darslardagi so'z tarjimasi: "— salom"
        { re: /^— (.+)$/, en: m => MAP.has(m[1]) ? `— ${MAP.get(m[1]).en}` : null, ru: m => MAP.has(m[1]) ? `— ${MAP.get(m[1]).ru}` : null },
        // uyga vazifa terminali
        { re: /^(\d+)\/(\d+) ta sinovdan o'tdi\. Kodni tuzatib, qayta tekshiring\.$/, en: m => `${m[1]}/${m[2]} tests passed. Fix the code and check again.`, ru: m => `Пройдено проверок: ${m[1]}/${m[2]}. Исправьте код и проверьте снова.` },
        { re: /^Barcha (\d+) ta sinovdan o'tdi! Vazifa bajarildi\.$/, en: m => `All ${m[1]} tests passed! Task completed.`, ru: m => `Все проверки (${m[1]}) пройдены! Задание выполнено.` },
        { re: /^\$ tekshiruv (.+)$/, en: m => `$ check ${m[1]}`, ru: m => `$ проверка ${m[1]}` },
        { re: /^(\$ .+?)\s+# tekshiruv$/, en: m => `${m[1]}   # check`, ru: m => `${m[1]}   # проверка` },
        { re: /^([✓✗] [\s\S]+?) \(kutilgan:([\s\S]*)\)$/, en: m => `${m[1]}   (expected: ${m[2]})`, ru: m => `${m[1]}   (ожидалось: ${m[2]})` },
        { re: /^([✓✗]) (.+)$/, en: m => MAP.has(m[2]) ? `${m[1]} ${MAP.get(m[2]).en}` : null, ru: m => MAP.has(m[2]) ? `${m[1]} ${MAP.get(m[2]).ru}` : null },
        // alert / confirm
        { re: /^"(.*)" foydalanuvchini o'chirmoqchimisiz\?$/, en: m => `Delete user "${m[1]}"?`, ru: m => `Удалить пользователя «${m[1]}»?` },
        { re: /^Import tugadi: (\d+) ta yangi, (\d+) ta yangilandi\.$/, en: m => `Import finished: ${m[1]} new, ${m[2]} updated.`, ru: m => `Импорт завершён: новых — ${m[1]}, обновлено — ${m[2]}.` },
        {
            re: /^Tabriklaymiz! PRO \((.+)\) faollashtirildi\. Amal qilish muddati: (.+) gacha\.$/,
            en: m => `Congratulations! PRO (${planL(m[1], 'en')}) is activated. Valid until: ${m[2]}.`,
            ru: m => `Поздравляем! PRO (${planL(m[1], 'ru')}) активирован. Действует до: ${m[2]}.`
        },
        {
            re: /^Kurs #(\d+) yangilandi: narx (.+) UZS(, video saqlandi)?\.$/,
            en: m => `Course #${m[1]} updated: price ${m[2]} UZS${m[3] ? ', video saved' : ''}.`,
            ru: m => `Курс #${m[1]} обновлён: цена ${m[2]} UZS${m[3] ? ', видео сохранено' : ''}.`
        },
        {
            re: /^"(.*)" kategoriyasidagi (\d+) ta kursga (shu videoni qo'llaymizmi|videoni o'chiramizmi)\?$/,
            en: m => `Do you want to ${m[3].startsWith('shu') ? 'apply this video to' : 'remove the video from'} ${m[2]} courses in the "${MAP.has(m[1]) ? MAP.get(m[1]).en : m[1]}" category?`,
            ru: m => `${m[3].startsWith('shu') ? 'Применить это видео к' : 'Удалить видео у'} ${m[2]} курсам категории «${MAP.has(m[1]) ? MAP.get(m[1]).ru : m[1]}»?`
        }
    ];

    function tr(raw, lang) {
        const key = norm(raw);
        if (!key) return null;
        const e = MAP.get(key);
        if (e) return lang === 'uz' ? (e.uz !== undefined ? e.uz : null) : e[lang];
        if (lang === 'uz') return null;
        for (const p of P) {
            const m = key.match(p.re);
            if (m) { const out = p[lang](m); if (out) return out; }
        }
        return null;
    }
    const L = () => (typeof currentLang !== 'undefined' && currentLang) || 'uz';

    const noTr = n => { const e = n.nodeType === 1 ? n : n.parentElement; return !!(e && e.closest && e.closest('[translate="no"]')); };
    function doText(n) {
        if (noTr(n)) return;
        const cur = n.nodeValue, lang = L();
        const src = (n.__t !== undefined && cur === n.__t) ? n.__o : cur;
        const t = tr(src, lang);
        if (t !== null) {
            const lead = src.match(/^\s*/)[0], trail = src.match(/\s*$/)[0];
            const out = lead + t + trail;
            if (cur !== out) n.nodeValue = out;
            n.__o = src; n.__t = out;
        } else if (src !== cur) {
            n.nodeValue = src; n.__t = undefined; n.__o = undefined;
        }
    }
    const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
    function doEl(el) {
        const lang = L();
        el.__a = el.__a || {};
        for (const a of ATTRS) {
            if (!el.hasAttribute(a)) continue;
            const cur = el.getAttribute(a), rec = el.__a[a];
            const src = (rec && cur === rec.t) ? rec.o : cur;
            const t = tr(src, lang);
            if (t !== null) { if (cur !== t) el.setAttribute(a, t); el.__a[a] = { o: src, t }; }
            else if (src !== cur) { el.setAttribute(a, src); delete el.__a[a]; }
        }
    }
    function walk(root) {
        if (root.nodeType === 3) { doText(root); return; }
        if (root.nodeType !== 1) return;
        const tag = root.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || noTr(root)) return;
        doEl(root);
        const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
            acceptNode: n => (n.nodeType === 1 && (n.tagName === 'SCRIPT' || n.tagName === 'STYLE' || n.getAttribute('translate') === 'no')) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        });
        let n;
        while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else doEl(n); }
    }

    const TITLES = { uz: "EduFlow - Onlayn Ta'lim Platformasi", en: "EduFlow - Online Education Platform", ru: "EduFlow — онлайн-платформа обучения" };
    const OPTS = { childList: true, subtree: true, characterData: true };
    const mo = new MutationObserver(recs => {
        mo.disconnect();
        try {
            for (const r of recs) {
                if (r.type === 'characterData') doText(r.target);
                else r.addedNodes.forEach(walk);
            }
        } finally { mo.observe(document.body, OPTS); }
    });
    function applyAll() {
        mo.disconnect();
        try {
            const l = L();
            document.documentElement.lang = l;
            document.title = (window.pageTitle && window.pageTitle(l)) || TITLES[l] || TITLES.uz;
            walk(document.body);
        } finally { mo.observe(document.body, OPTS); }
    }

    // alert / confirm xabarlarini tarjima qilish
    const _alert = window.alert.bind(window), _confirm = window.confirm.bind(window);
    const msg = m => { const s = String(m); const t = tr(s, L()); return t !== null ? t : s; };
    window.alert = m => _alert(msg(m));
    window.confirm = m => _confirm(msg(m));

    // Til almashganda butun sahifani (modal, footer, admin) qayta tarjima qilish
    const _change = window.changeLanguage;
    window.changeLanguage = function (lang) { _change(lang); applyAll(); };

    window.applyI18nAll = applyAll;
    // Matnni joriy (yoki berilgan) tilga o'girish; tarjimasi bo'lmasa o'zini qaytaradi
    window.i18nTr = (s, lang) => { const t = tr(String(s), lang || L()); return t !== null ? t : String(s); };
    applyAll();
    document.addEventListener('DOMContentLoaded', applyAll);
    window.addEventListener('load', applyAll);
})();

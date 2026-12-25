# Vizzano.uz

Vizzano — O'zbekistondagi premium tikuvchilik ishlab chiqaruvchisi — uchun korporativ veb-sayt.
Namangandagi 3 ta fabrika, 700+ xodim; premium kostyumlar va qishki kiyimlar, B2B hamkorlik.

Sayt — **build step'siz statik sahifa**: toza HTML, CSS va vanilla JavaScript.
Framework, bundler yoki npm bog'liqliklari yo'q.

## Ishga tushirish

Faylni to'g'ridan-to'g'ri ochish mumkin, lekin API chaqiruvlari (CORS) uchun local server tavsiya etiladi:

```bash
python -m http.server 8000
# keyin: http://localhost:8000
```

## Deploy

`main` branchga push qilinsa, GitHub Actions (`.github/workflows/deploy.yml`) fayllarni
serverdagi `/var/www/vizzano-uz` ga avtomatik yuklaydi va `https://vizzano.uz` ni tekshiradi.
Qo'lda ishga tushirish: GitHub → Actions → "Deploy vizzano.uz" → Run workflow.

- Serverdagi papka repo nusxasi: repoda yo'q fayllar o'chiriladi. Serverda qo'lda tahrirlamang.
- `README.md` va nuqta bilan boshlanadigan fayllar yuklanmaydi.
- css/js havolalariga deploy paytida `?v=<commit>` qo'shiladi (brauzer keshi uchun).
- Orqaga qaytarish: `git revert <commit>` → push.
- Secrets: `DEPLOY_HOST`, `DEPLOY_SSH_KEY`, `DEPLOY_KNOWN_HOSTS`.

## Tuzilishi

```
index.html        Inglizcha sahifa (Hero → About → Why Us → Collections → FAQ → Contact → Find Us)
ru.html, uz.html  Ruscha va o'zbekcha sahifalar (tuzilishi bir xil)
css/style.css     Dizayn tokenlari (CSS o'zgaruvchilari), tipografiya, responsive layout
js/i18n.js        EN / RU / UZ tarjimalari va til almashtirish runtime'i
js/api.js         Backend API wrapper
js/main.js        Navigatsiya, scroll-reveal, hero video, kolleksiya gridi, lightbox, forma
assets/img/       Logotip va mahsulot fotosuratlari
```

## Backend

API manzili: `https://vizzano-apparel.uz/api` (`js/api.js` ichida `API_BASE`)

| Endpoint | Metod | Vazifasi |
| --- | --- | --- |
| `/backgrounds` | GET | Hero bo'limidagi fon videosi |
| `/categories` | GET | Kolleksiya filtrlari (chip'lar) |
| `/collections` | GET | Mahsulot ro'yxati |
| `/contact-us` | POST | Aloqa formasi (`full_name`, `company_name`, `email`, `message`) |

Mahsulot fotosuratlari API'dan emas — `assets/img/` ichidan statik olinadi va
kolleksiya yozuvlariga navbat bilan biriktiriladi (`js/api.js` → `PRODUCTS`).

API javob bermasa ham sayt bo'sh ko'rinmaydi: mahsulot kartalari HTML ichida tayyor turadi.

## Tillar

EN, RU va UZ uchun alohida sahifalar bor: `/`, `/ru.html`, `/uz.html`. Qidiruv tizimlari
har birini alohida indekslaydi. Matnlar HTML'da `data-i18n`, `data-i18n-html` va `data-i18n-ph`
atributlari orqali `js/i18n.js` ga bog'langan.

Matn o'zgartirilsa, **ikki joyda** yangilang: `js/i18n.js` dagi uchala til va tegishli HTML fayl.

## SEO

- Yangi sahifa qo'shilsa: `canonical`, uchala tilga `hreflang` va `sitemap.xml` ga yozuv kerak.
- Yangi mahsulot rasmi: `js/api.js` → `PRODUCTS`, `js/i18n.js` da `p.*` nomi (3 tilda) va
  uchala HTML'dagi `#collGrid` ichiga karta. Rasm `alt` matni rasmdagi kiyimni aniq tasvirlasin.
- `assets/img/og-image.jpg` (1200×630) — Telegram, Facebook va boshqalardagi havola rasmi.

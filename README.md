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
index.html        Bir sahifali sayt (Hero → About → Why Us → Process → Collections → Private Label → Contact → Find Us)
css/style.css     Dizayn tokenlari (CSS o'zgaruvchilari), tipografiya, responsive layout
js/i18n.js        EN / RU / UZ tarjimalari va til almashtirish runtime'i
js/api.js         Backend API wrapper
js/main.js        Navigatsiya, scroll-reveal, hero video, kolleksiya gridi, lightbox, forma
js/studio.js      Process (scroll bilan kostyum yig'iladi) va Private label konfiguratori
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
kolleksiya yozuvlariga navbat bilan biriktiriladi (`js/api.js` → `STATIC_IMAGES`).

API javob bermasa, sayt bo'sh ko'rinmaydi: `js/main.js` ichidagi `SHOWCASE`
fallback ro'yxati gridni to'ldiradi.

## Tillar

EN, RU va UZ qo'llab-quvvatlanadi. Tanlangan til brauzerda `vz-lang` kaliti
ostida saqlanadi. Matnlar HTML'da `data-i18n`, `data-i18n-html` va
`data-i18n-ph` atributlari orqali biriktirilgan — yangi matn qo'shganda
`js/i18n.js` ichidagi uchala tilga ham kalit qo'shish kerak.

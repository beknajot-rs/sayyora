# Bemunora

Ikki kishi uchun kichkina 3D sayyora. «Kichik shahzoda» ertagidan ilhomlangan.

- `index.html`: sayt (three.js, Firebase Auth va Realtime Database)
- `games.js`: O‘yinlar klubidagi 12 ta ikki kishilik o‘yin
- `database.rules.json`: Firebase Realtime Database himoya qoidalari (konsolda o‘rnatilgan nusxasi)

Sayyoraga faqat ikki login kiradi: Munisxon va Behruz. Birinchi kirishda parol ikki marta yoziladi va shu login uchun saqlanadi (Firebase ichida `munisxon@bemunora.app` va `behruz@bemunora.app` ko‘rinishida). Boshqa hisoblar sayyora ma’lumotlarini o‘qiy ham, yoza ham olmaydi.

## Ikki telefondan o‘ynash

O‘yinlar klubida «Sherigim bilan (onlayn)» tanlanadi va o‘yin bosiladi. Sherigiga taklif boradi, u «O‘ynash»ni bossa, o‘yin ikkala telefonda boshlanadi.

- `planet/gameMeta`: kim kimni qaysi o‘yinga chaqirdi va umumiy tasodif urug‘i (kartalar va toshlar ikkala telefonda bir xil tarqaladi)
- `planet/gameMoves`: yurishlar ketma-ketligi, ikkala telefon ularni bir xil tartibda bajaradi
- `planet/gameRt/{uid}`: air hockey va ping-pong uchun jonli holat; hisobni taklif qilgan telefon yuritadi

## Yozishma

- `planet/chat`: xabarlar (matn yoki rasm), `planet/chatImgs/{kalit}`: rasmning o‘zi (telefonda 1280 px gacha kichraytirilgan JPEG)
- `planet/chatRead/{uid}`: har kim sherigining qaysi xabarigacha o‘qiganini yozadi. Shundan ✓ (yuborildi) va ✓✓ (o‘qildi) chiqadi
- `planet/typing/{uid}`: «yozmoqda…»
- O‘yinlar klubida tepada «Chat» tugmasi va oxirgi xabar ko‘rinib turadi

## Ilova (PWA)

- `manifest.webmanifest`: nomi, belgisi, to‘liq ekranda ochilishi
- `sw.js`: sahifa qobig‘ini saqlaydi; o‘z fayllarimiz avval internetdan olinadi (yangilanish darhol keladi), three.js, Firebase kutubxonasi va shriftlar saqlangan nusxadan
- `icons/`: ilova belgilari (Android uchun maskable ham bor)
- O‘rnatish: Android’da Chrome → «Ilovani o‘rnatish», iPhone’da Safari → Ulashish → «Uy ekraniga qo‘shish»

## Mehr va o‘tirish

- `planet/love`: qo‘l ushlashish, quchoqlashish, o‘pish so‘rovi. Biri so‘raydi, ikkinchisi «Roziman» desagina boshlanadi; har kim istagan payt to‘xtatadi
- Bino ichidagi o‘rindiqlar (`BSEAT`): uyda kreslo, deraza oldi, oshxona stullari, karavot; kutubxona stullari; kinoteatr o‘rindiqlari; o‘yinlar klubidagi pufik va divan
- Bino ichida ham yozishma tugmasi, yangi xabar tepada qisqa chiqadi; eski xabarlar yuqoriga surilganda yuklanadi
- `database.rules.json`: xabar va rasmlarni faqat qo‘shish mumkin, o‘chirib yoki o‘zgartirib bo‘lmaydi

## Kinoteatr: YouTube’dan birga ko‘rish

- Kinozal ekranini bosing → YouTube havolasini qo‘ying (youtu.be, watch?v=, shorts, live; `t=` vaqti ham tushuniladi)
- `planet/cinema`: { vid, by, st: play/pause, at, ts }. Kim tugma bossa, o‘sha yoziladi; ikkinchi telefon shu joyga o‘tadi, har 4 soniyada farq tekshiriladi
- `planet/cinemaRecent`: oxirgi ko‘rilgan videolar
- O‘ynatgich YouTube’ning rasmiy IFrame Player API’si; egasi boshqa saytlarda ko‘rsatishni taqiqlagan videolar ochilmaydi
- Video kinozalning 3D ekranining o‘zida ko‘rinadi; video boshlanganda ikkalangiz o‘rindiqqa o‘tirasiz (Munisxon chapda, Behruz o‘ngda), kamera orqangizda turadi va ekran o‘rtada bo‘ladi. Katta qilish uchun: telefonni yotqizing yoki YouTube’ning to‘liq ekran tugmasi

## Mening YouTube’im

- Google orqali kirish (faqat ko‘rish huquqi, `youtube.readonly`): layk bosilgan videolar, playlistlar, obunalardagi yangi videolar, qidiruv
- Token faqat shu qurilmada saqlanadi (1 soat), serverga yozilmaydi
- iPhone’dagi o‘rnatilgan ilovada Google sahifasiga o‘tib, qaytib keladi; boshqa joylarda kichik oyna ochiladi
- Ilova Google’da «sinov» holatida: kirishi mumkin bo‘lgan Gmail’lar Google Cloud → Google Auth Platform → Audience → Test users ro‘yxatiga qo‘shiladi

## Yangi yil (har yili 1-dekabrdan 14-yanvargacha o‘zi chiqadi)

- Uy oldida katta archa: rangli chiroqlar yonib-o‘chadi, o‘yinchoqlar, tepasida nur sochuvchi yulduz, ostida sovg‘alar
- Uy tomida qor, muzchalar, chiroqlar shodasi va eshikda archa gulchambari; qorbobolarda qizil qalpoq; uy ichida, deraza yonida kichkina archa
- Chap tepada yangi yilgacha qolgan vaqt (Toshkent vaqti). Oxirgi 10 soniya katta raqamlar bilan sanaladi, yarim tunda «Yangi yilingiz muborak!» va katta salyut
- Archa → «Sovg‘alar»: bir-biringizga tilak yozib, archa ostiga qo‘yasiz (har biringiz 3 tagacha). Sovg‘a faqat 1-yanvar, 00:00 dan keyin ochiladi
- Archa → «Mushak otish»: osmonga salyut (yurakli mushaklar ham bor), sherigingizda ham bir vaqtda ko‘rinadi; «Kuy chalish» — Jingle Bells
- Sozlamalar → «Yangi yil bezaklari» orqali o‘chirib qo‘ysa bo‘ladi

## Erkalab urish (faqat qiz bola uchun)

- «Sherigim bilan» → «Erkalab urish»: yostiq, tapochka yoki o‘yinchoq bolg‘a. So‘ramasdan, kutilmaganda — faqat hazil
- Qiz yugurib keladi, qo‘lini ko‘taradi va urgan payti «PUF!», «SHAP!» yoki «TAQ!» yozuvi chiqadi. Yigit yassilanadi, boshida yulduzchalar aylanadi; yostiqdan patlar uchadi, tapochka bumerangdek qaytib keladi, bolg‘adan keyin yigit aylanib ketadi
- Ovozlar, telefon titrashi va ekranning silkinishi bor; sayyorada ham, binolar ichida ham ishlaydi, ikkala telefonda bir vaqtda ko‘rinadi
- Yigitga «Uzr so‘rash» tugmasi chiqadi: u qo‘llarini oldida yig‘ib, ozgina egilib kechirim so‘raydi, qiz avval arazlaydi, keyin kechirib sakraydi, yuraklar uchadi

## Yozishma: tahrirlash va ovozli xabar

- Xabarni bossangiz (kompyuterda o‘ng tugma yoki xabar yonidagi qalamcha) menyu chiqadi: o‘z xabaringizni «Tahrirlash» (rasm izohini ham), har qanday matnni «Nusxa olish». Tahrirlangan xabarda «tahrirlandi» yozuvi turadi, sherigingizda ham darhol yangilanadi. O‘chirish avvalgidek yo‘q
- Maydon bo‘sh bo‘lsa, yuborish tugmasi o‘rnida mikrofon turadi: bosing, gapiring (2 daqiqagacha), keyin yuboring yoki savatcha bilan bekor qiling. Yozayotganda sherigingiz «yozmoqda…» ni ko‘radi
- Ovozli xabarda to‘lqin chizig‘i, davomiyligi va eshitilmaganlik belgisi bor; to‘lqinning istalgan joyini bossangiz, o‘sha yerdan chaladi
- Firebase qoidalari (`database.rules.json`): xabarni faqat muallifi tahrirlay oladi, vaqti, rasmi va ovozi o‘zgarmaydi; ovozlar `chatAud` ga bir marta yoziladi

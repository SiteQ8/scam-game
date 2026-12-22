<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="Scam Detective">
  </picture>
</p>
<!-- /logo -->

# Scam Detective

A free game in Arabic and English that teaches people to spot scams. It shows texts, calls, emails, chats, web pages and QR codes like the ones people receive. You swipe left for a scam and right for a genuine message, and then the game marks the words that gave it away.

**[Play it in your browser](https://siteq8.github.io/scam-game/play/)** or read about it on [the website](https://siteq8.github.io/scam-game/). The iPhone and Android apps are coming soon. This page is also [in Arabic](#arabic).

<table>
  <tr>
    <td><img src="docs/img/en/card.webp" width="240" alt="A text message waiting to be judged"></td>
    <td><img src="docs/img/en/debrief.webp" width="240" alt="A scam text with each warning sign marked and explained"></td>
    <td><img src="docs/img/en/call.webp" width="240" alt="An incoming call with its transcript"></td>
  </tr>
  <tr>
    <td align="center">Swipe to judge</td>
    <td align="center">Every sign, marked</td>
    <td align="center">Calls you can hear</td>
  </tr>
</table>

## How it plays

The game holds 172 cards of nine kinds: text messages, app notifications, chats, emails, phone calls, web pages, QR codes, social posts and marketplace chats. Of these, 102 are scams and 70 are genuine, with examples from the Arabian Gulf and from around the world. After each swipe the game numbers the signs on the card and ends with a lesson for next time:

* **Red** marks a warning sign that gives a scam away.
* **Green** marks a sign that the message is genuine.
* **Gold** marks a detail that feels reassuring but proves nothing, such as a padlock, a verified badge or a familiar sender name.

Every name, number and link on the cards is made up. The links do not open, and the QR codes only say that they are a training example.

| Mode | What you do |
|---|---|
| Daily case | Judge ten cards, the same for everyone that day, and share a strand of pearls that gives no answers away. |
| Journey | Pass eight chapters, from first steps to expert. Each one needs seven right out of ten, and all eight earn a certificate with your name on it. |
| Card packs | Play six packs of ten cards: bank fraud, deliveries, fake jobs, investment and crypto, fake government services in the Arabian Gulf, and AI fakes such as cloned voices. |
| 60 second rush | Make as many right calls as you can. A wrong one costs three seconds. |
| Flag hunt | Tap every warning sign on a scam before time runs out. |
| Play together | Pass one phone around the room. Each player judges their own cards and the game keeps the score. |
| Message checker | Paste a message you received and see the warning signs in it. |

Right calls earn points, levels and badges, 31 of them. Calls are voiced and come with a written transcript. Family and seniors mode has larger text, calmer motion and no timers.

## The message checker

`app/src/engine/checker.ts` reads a message in English or Arabic and lists the warning signs it finds:

* **In the text**: pressure and threats, requests for a payment, a code or a password, prizes, returns that sound too good, a move to another app, payments that cannot be recovered, app installs, a new number for someone you know, a greeting with no name, and requests to verify your details.
* **In the links**: shortened addresses, addresses made of numbers, letters from another alphabet, `gov` used as a word inside an address, addresses stuffed with words and hyphens, endings common in scams, plain `http`, and trust words such as secure or verify.
* **In the number**: an international number, when Gulf numbers count as local.

Each sign has a weight, and the total sets one of three levels. The checker never says that a message is safe. The tests run it on every card: each scam must raise at least a warning, and no genuine card may be rated a strong scam. The same engine runs in the game and on the website.

## The daily case

`app/src/engine/daily.ts` numbers the cases from Case #1 on 16 October 2026, one for each day of the local calendar. The cards come from a shuffle seeded with the day and the edition, so every device picks the same ten without a server. Each set has at least three genuine cards and four scams, no more than two of one kind, and runs from the easiest to the hardest. The Gulf edition draws from every card, and the Global edition from the worldwide ones.

## Privacy

There is no account, no ads, no tracking and no analytics. Settings, scores and the name on the certificate stay on the device, and a message pasted into the checker is discarded when you leave the screen. The built app carries a Content Security Policy that allows only the files bundled with it, and it asks for no access to contacts, location, camera, microphone, photos or notifications. The whole policy is on the [privacy page](https://siteq8.github.io/scam-game/privacy/).

## Build it

You need Node 22.

```bash
git clone https://github.com/SiteQ8/scam-game.git
cd scam-game
npm ci
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the game on port 5173, open to other devices on your network. |
| `npm run content` | Checks the cards, then writes `app/src/content/cards.json`. |
| `npm run build` | Runs `content`, then builds the game into `dist/`. |
| `npm run build:site` | Runs `build`, then writes the website and the browser game into `docs/`. |
| `npm test` | Runs the tests of the checker, the cards, the daily case, the website and the language rules. |
| `npm run check` | Checks the types. |
| `npm run brand` | Writes the names, the web address and the app ID from `brand.json` into the apps, the documents and the store listings. |

How the parts fit together:

1. Each card is JSON in `content/cards/`, written to [content/SCHEMA.md](content/SCHEMA.md), with a whole Arabic block and a whole English block.
2. `scripts/validate-content.mjs` checks every card: its fields, marks that quote the card exactly, the balance of its signs, the punctuation of both languages, real brand names and phone numbers that are not masked. `scripts/build-content.mjs` then merges the cards, links the recordings and draws the QR codes.
3. Vite builds the Preact app into `dist/`, and Capacitor copies it into the Android and iOS projects.
4. `scripts/build-site.mjs` writes the website from `site/` into `docs/`, with the game in `docs/play/`. It leaves `docs/about/` as it is. GitHub Pages serves `docs/`, and CI fails when the folder does not match the build.

### The apps

Android needs JDK 21 and the Android SDK, and iOS needs a Mac with Xcode. For Android:

```bash
npm run build
npx cap sync android
npx cap open android
```

For the iPhone, write `ios` in place of `android`. To build a debug APK from the command line, run `./gradlew assembleDebug` inside `android/`. The file lands in `android/app/build/outputs/apk/debug/`.

### Releases

Write `.github/release-notes/vX.Y.Z.md`, set the same version in `package.json` and merge both into `main`. `release.yml` then publishes the release, and `android.yml` and `ios.yml` build the apps, sign them and upload them for testing. A missing secret skips its own step and never stops a release. [store/SECRETS.md](store/SECRETS.md) lists the secrets, how to make each one and how the build numbers are worked out.

## What is where

| Path | Contents |
|---|---|
| `app/` | The game: the engine in `src/engine/`, the screens in `src/ui/` and every string in both languages in `src/i18n/strings.ts`. |
| `content/` | The cards and their schema. |
| `scripts/` | The card checks and the builds of the cards, the fonts, the icons and the website. |
| `site/` | The source of the website: its words in both languages, templates, styles and pictures. |
| `docs/` | The built website with the game in `docs/play/`. Change `site/` and build, not this folder. |
| `android/`, `ios/` | The Capacitor projects. |
| `store/` | The App Store and Google Play listings, with their screenshots and trailer. |
| `tests/` | The tests. |
| `tools/` | Scripts for the pictures, the trailer, the icons and the voices. They need Playwright, sharp or ffmpeg, and some have paths to set at the top of the file. |
| `DESIGN.md` | The colours, type and rules of the game and the website. |

## Suggest a card

Did a message fool you or someone you know? Send it to [site@hotmail.com](mailto:site@hotmail.com?subject=A%20message%20that%20fooled%20someone) with names, numbers and links removed. If it teaches something new, it may become a card. To write the card yourself, open a pull request: [CONTRIBUTING.md](CONTRIBUTING.md) explains the format and the rules. Please report security problems privately, as [SECURITY.md](SECURITY.md) describes.

<div dir="rtl" lang="ar">

## <a name="arabic"></a>محقق الاحتيال

لعبة مجانية بالعربية والإنجليزية تدرب الناس على كشف الاحتيال، وتعرض رسائل ومكالمات وبريدا ومحادثات وصفحات ورموز QR كالتي تصل إليهم، فتسحب البطاقة إلى اليسار إن رأيتها احتيالا وإلى اليمين إن رأيتها سليمة، ثم تحدد لك اللعبة الكلمات التي كشفتها.

**[العبها في متصفحك](https://siteq8.github.io/scam-game/play/?lang=ar)** أو اقرأ عنها في [الموقع](https://siteq8.github.io/scam-game/ar/)، وتطبيقا آيفون وأندرويد قريبا.

<table>
  <tr>
    <td><img src="docs/img/ar/card.webp" width="240" alt="رسالة نصية تنتظر حكمك"></td>
    <td><img src="docs/img/ar/debrief.webp" width="240" alt="رسالة احتيال وعلى كل علامة تحذير فيها رقم وتحتها الشرح"></td>
    <td><img src="docs/img/ar/call.webp" width="240" alt="مكالمة واردة مع نصها المكتوب"></td>
  </tr>
  <tr>
    <td align="center">اسحب لتحكم</td>
    <td align="center">كل علامة واضحة</td>
    <td align="center">مكالمات تسمعها</td>
  </tr>
</table>

### طريقة اللعب

في اللعبة 172 بطاقة من تسعة أنواع، منها 102 بطاقة احتيال و70 بطاقة سليمة، بأمثلة من الخليج العربي ومن حول العالم، وبعد كل سحبة ترقم اللعبة العلامات على البطاقة وتختم بدرس للمرة القادمة:

* **الأحمر** علامة تحذير تكشف الاحتيال.
* **الأخضر** علامة تدل على أن الرسالة سليمة.
* **الذهبي** تفصيل يطمئنك ولا يثبت شيئا، مثل القفل في شريط العنوان أو علامة التوثيق أو اسم مرسل تعرفه.

وكل الأسماء والأرقام والروابط في البطاقات وهمية، فالروابط لا تفتح ورموز QR ليس فيها إلا عبارة تقول إنها مثال للتدريب.

| الطريقة | ما تفعله فيها |
|---|---|
| ملف اليوم | تحكم على عشر بطاقات هي نفسها عند الجميع في ذلك اليوم، ثم تشارك عقدا من اللؤلؤ لا يكشف الإجابات |
| المسار | تجتاز ثمانية فصول من البداية إلى مستوى الخبراء، وفي كل فصل تحتاج إلى سبع إجابات صحيحة من عشر، ومن يجتازها كلها يحصل على شهادة باسمه |
| حزم البطاقات | تلعب ست حزم في كل منها عشر بطاقات، وموضوعاتها الاحتيال المصرفي والتوصيل والوظائف الوهمية والاستثمار والعملات الرقمية وانتحال الجهات الحكومية في الخليج العربي والتزييف بالذكاء الاصطناعي |
| سباق الستين ثانية | تجمع أكبر عدد من الأحكام الصحيحة قبل أن ينتهي الوقت، والحكم الخاطئ يخصم ثلاث ثوان |
| صيد العلامات | تلمس كل علامة تحذير في بطاقة الاحتيال قبل أن ينتهي الوقت |
| اللعب الجماعي | تديرون هاتفا واحدا بينكم، فيحكم كل لاعب على بطاقاته وتحسب اللعبة النقاط |
| أداة الفحص | تلصق رسالة وصلتك فترى ما فيها من علامات التحذير |

وكل حكم صائب يرفع نقاطك ومستواك، وفي اللعبة 31 شارة، والمكالمات فيها مسموعة ومعها نصها المكتوب، وفيها وضع للعائلة وكبار السن بخط أكبر وحركة أهدأ وبلا وقت محدد.

### أداة فحص الرسائل

تقرأ الأداة الرسالة بالعربية أو الإنجليزية وتبحث في نصها وروابطها ورقم مرسلها عن علامات التحذير، كالاستعجال والتهديد وطلب الرمز أو الدفع والروابط المختصرة والعناوين التي تقلد المواقع الرسمية.

ولكل علامة وزن، ومن مجموع الأوزان تأتي النتيجة في ثلاث درجات، لكن الأداة لا تقول أبدا إن الرسالة آمنة.

وهي نفسها في اللعبة وفي الموقع، وتجربها الاختبارات على كل البطاقات لتتأكد من أن كل بطاقة احتيال تثير تحذيرا، وأن البطاقة السليمة لا تعد احتيالا قويا.

### الخصوصية

لا حساب في اللعبة ولا إعلانات ولا تتبع ولا أدوات تحليل، وتبقى إعداداتك ونقاطك والاسم الذي تكتبه على الشهادة على جهازك، والرسالة التي تلصقها في أداة الفحص تزول حين تغادر الشاشة، وتجد السياسة كاملة في [صفحة الخصوصية](https://siteq8.github.io/scam-game/ar/privacy/).

### اقترح بطاقة

إن خدعتك رسالة أو خدعت شخصا تعرفه فأرسلها إلى [site@hotmail.com](mailto:site@hotmail.com) بعد أن تحذف منها الأسماء والأرقام والروابط، فإن كان فيها درس جديد فقد تصبح بطاقة في اللعبة، ومن أراد أن يكتب البطاقة بنفسه فصيغتها وقواعدها في [CONTRIBUTING.md](CONTRIBUTING.md).

أما بناء اللعبة وتشغيلها فخطواته في القسم الإنجليزي من هذه الصفحة.

</div>

<!-- about -->
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Scam Detective is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). The game asks players to send in the messages that fooled them. These show which tricks are going round now, and the chapter’s examples are checked against them. It adds:

- The parcel scam as it arrives in a text, in a call and in a QR code (chapter 2, Threat Actors and Landmark Incidents)
- Calls from people who say they are the fraud team of a bank, with their transcripts (chapter 17, Financial Services Security)
- The details that reassure people and prove nothing, such as a padlock, a verified badge or a familiar sender name (chapter 21, People, Culture and Workforce)
- Genuine messages among the scams, because doubting everything is a mistake too (chapter 21, People, Culture and Workforce)

The [About page](https://siteq8.github.io/scam-game/about/en/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

لعبة مجانية لكل من يحمل هاتفا، تعرض عليه رسائل ومكالمات كالتي تصله كل يوم ليحكم على كل منها، ثم تبين له ما كان يكشف المحتال.

أعدها [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

تطلب اللعبة ممن خدعته رسالة أن يرسلها، وهذه الرسائل تبين أي الحيل تنتشر الآن، فتراجع عليها أمثلة الفصل.

- احتيال الشحنات كما يصل في رسالة نصية وفي مكالمة وفي رمز QR (الفصل 2، التهديدات والمهاجمون)
- التفاصيل التي تطمئن الناس ولا تثبت شيئا، كالقفل وعلامة التوثيق واسم المرسل المألوف (الفصل 17، العنصر البشري والتوعية الأمنية)
- رسائل سليمة بين رسائل الاحتيال، لأن من يشك في كل شيء يخطئ أيضا (الفصل 17، العنصر البشري والتوعية الأمنية)
- مكالمات من يدعي أنه من قسم مكافحة الاحتيال في البنك، ومعها نصها (الفصل 17، العنصر البشري والتوعية الأمنية)

في [صفحة عن الأداة](https://siteq8.github.io/scam-game/about/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

MIT, © 2026 Ali AlEnezi. See [LICENSE](LICENSE). The fonts, the icons, the libraries and the sounds keep their own terms, which [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) lists with their copyright lines.

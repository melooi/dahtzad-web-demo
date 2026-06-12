# Handoff: صفحهٔ محصول دشت‌زاد (برگه گلابی خشک)

> پکیج تحویل برای پیاده‌سازی در کدبیس واقعی با **Claude Code**.
> این سند خودبسنده است؛ توسعه‌دهنده‌ای که در گفتگوی طراحی نبوده باید بتواند فقط با همین README صفحه را بسازد.

---

## ۱) Overview
صفحهٔ محصولِ یک فروشگاه خشکبارِ برند **«دشت‌زاد»** (RTL/فارسی). محصول نمونه: «برگه گلابی خشک ممتاز».
صفحه شامل: گالری تصویر، باکس خرید (انتخاب وزن/بسته‌بندی/تعداد، قیمت، نِشان تخفیف نقدی، نوار ارسال رایگان)، نوار اعتماد، ویژگی‌ها، داستان برند، مشخصات + ارزش غذایی، دیدگاه خریداران (با توصیه و «مفید بود»)، محصولات مرتبط، سؤالات متداول، فوتر، و یک نوارِ خریدِ چسبان (sticky) + Cart Drawer.

## ۲) About the Design Files
فایل‌های پوشهٔ `reference/` **مرجع طراحی‌اند که با HTML/React-via-Babel ساخته شده‌اند** — پروتوتایپ برای نشان‌دادن ظاهر و رفتار، **نه کدِ پروداکشن برای کپیِ مستقیم**.
وظیفهٔ پیاده‌سازی: **بازآفرینی این طراحی در استک هدف** (طبق استانداردهای بخش ۱۱) — نه شیپ‌کردن HTML.
استک مرجع عمداً سبک است (React UMD dev + Babel standalone + CSS دستی) و هیچ‌کدام از قواعد Next.js/TS/Tailwind را رعایت نمی‌کند؛ آن قواعد را در پیاده‌سازی اعمال کنید.

## ۳) Fidelity
**High-fidelity.** رنگ‌ها، تایپوگرافی، فاصله‌ها و تعامل‌ها نهایی‌اند. UI را پیکسل‌پرفکت با کتابخانه‌ها و الگوهای موجودِ کدبیس بازبسازید. متن‌ها (copy) دقیقاً همان‌هایی‌اند که در `reference/data.js` آمده — عیناً استفاده کنید.

---

## ۴) Design Tokens

رنگ‌ها به‌صورت **oklch** تعریف شده‌اند (Tailwind v4 مستقیم پشتیبانی می‌کند). در `@theme` با کنوانسیون زوجیِ `X` / `X-foreground` تعریف کنید.

### Palette → پیشنهاد توکن `dz-*`
| نقش | توکن پیشنهادی | مقدار (oklch) | hex تقریبی |
|---|---|---|---|
| پس‌زمینهٔ صفحه (سفید) | `--color-dz-paper` | `oklch(1 0 0)` | `#ffffff` |
| باند خاکستریِ کم‌رنگ | `--color-dz-paper-2` | `oklch(0.972 0.003 80)` | `#f6f5f3` |
| سطح کارت | `--color-dz-surface` | `oklch(1 0 0)` | `#ffffff` |
| کارت گرمِ روشن | `--color-dz-surface-warm` | `oklch(0.985 0.004 80)` | `#fbfaf8` |
| متن اصلی (قهوه‌ایِ تیره) | `--color-dz-ink` | `oklch(0.255 0.022 56)` | `#332b25` |
| متن ثانویه | `--color-dz-ink-soft` | `oklch(0.405 0.028 58)` | `#574c43` |
| کپشن/سوم | `--color-dz-ink-faint` | `oklch(0.575 0.024 62)` | `#867a6f` |
| خط مو | `--color-dz-hair` | `oklch(0.912 0.006 80)` | `#e6e4e0` |
| خط مو پررنگ | `--color-dz-hair-strong` | `oklch(0.845 0.008 78)` | `#d2cec8` |
| **پرایمری** (زیتونیِ تیره) | `--color-dz-primary` | `oklch(0.435 0.062 142)` | `#4a6340` |
| پرایمری تیره‌تر (hover) | `--color-dz-primary-deep` | `oklch(0.345 0.052 145)` | `#384e30` |
| پرایمریِ تینت (سطح) | `--color-dz-primary-soft` | `oklch(0.928 0.030 140)` | `#dceadb` |
| روی پرایمری | `--color-dz-primary-foreground` | `oklch(1 0 0)` | `#ffffff` |
| **خاکی/کلِی** (terracotta) | `--color-dz-clay` | `oklch(0.585 0.108 46)` | `#a9633f` |
| کلِی تینت | `--color-dz-clay-soft` | `oklch(0.935 0.034 52)` | `#f1e3d8` |
| **طلایی/برنجی** | `--color-dz-gold` | `oklch(0.715 0.092 80)` | `#c79a4e` |
| طلاییِ تیره | `--color-dz-gold-deep` | `oklch(0.585 0.082 78)` | `#9a7536` |
| هانی/گلابی | `--color-dz-honey` | `oklch(0.795 0.105 78)` | `#e0ac5a` |
| ستاره (امتیاز) | `--color-dz-star` | `oklch(0.745 0.13 78)` | `#d8a23a` |

> رنگ‌های accent عمداً **chroma و lightness نزدیک** دارند و فقط hue فرق می‌کند (زیتونی ۱۴۲، خاکی ۴۶، طلایی ۸۰). این هارمونی را حفظ کنید.

### Typography
- **خانوادهٔ فونت در مرجع:** `Vazirmatn` (وزن‌های 300–900، از Google Fonts).
- **در پروداکشن طبق استاندارد شما:** `IRANYekanX` با `next/font/local` (self-host). فقط نام فونت را جایگزین کنید؛ مقیاس‌ها یکی‌اند.
- کلاس `.display` = وزن ۷۰۰ + `letter-spacing: -0.01em` (برای تیترها/قیمت/اعداد بزرگ).
- بدنه: ۱۶px پایه، `line-height: 1.7`. تیترها `line-height: 1.25`.
- مقیاس‌های کلیدی (کلمپ‌شده):
  - `h1` محصول: `clamp(30px, 4.5vw, 46px)` / 700 / lh 1.28
  - `.sec__title`: `clamp(28px, 4vw, 40px)` / 700
  - `.sec__kicker`: 12.5px / 600 / `letter-spacing: .08em` / رنگ `clay`
  - زیرتیتر لاتین: 14px / `letter-spacing: .04em` / `dir=ltr` / رنگ `ink-faint`
  - قیمت بزرگ: ~۲۸–۳۲px / 700

### Spacing / Radii / Shadow
- شعاع: `--r-sm: 8px`، `--r: 14px`، `--r-lg: 22px`، `--r-xl: 30px`.
- سایه‌ها (oklch با آلفا):
  - `shadow-sm`: `0 1px 2px oklch(0.3 0.02 60 /.06), 0 2px 6px oklch(0.3 0.02 60 /.05)`
  - `shadow`: `0 2px 6px oklch(0.3 0.02 60 /.06), 0 14px 34px oklch(0.3 0.02 60 /.09)`
  - `shadow-lg`: `0 8px 20px oklch(0.3 0.02 60 /.08), 0 30px 70px oklch(0.3 0.02 60 /.14)`
- عرض ماکزیمم محتوا: `--maxw: 1200px` (کلاس `.wrap` = `max-width:1200px; margin-inline:auto; padding-inline: clamp(16px, 4vw, 32px)`).

---

## ۵) Screens / Views

### A. Product Page (تک‌صفحه، اسکرول عمودی)
**Layout کلی:** `<main>` با `dir="rtl"`؛ بخش‌ها به‌ترتیب زیر، هرکدام داخل `.wrap`. دو بخش پس‌زمینهٔ `dz-paper-2` دارند (Story و Reviews) برای ریتم بصری.

ساختار از بالا به پایین:
1. **Top bar** (نازک، پس‌زمینهٔ تیرهٔ زیتونی): یادداشت پشتیبانی + سوییچر (دکوری).
2. **Header / Nav:** برندمارک (مهرِ دایره‌ایِ «د» + نام «دشت‌زاد» + تگ‌لاین «روایت یک نسل از ۱۳۰۵») سمت راست؛ ناوبریِ دسته‌ها وسط؛ ابزارها (جستجو/حساب/سبد با شمارنده) سمت چپ.
3. **Hero** — گرید دو ستونه `dz-hero` (`grid-template-columns: 1.05fr 0.95fr` تقریبی؛ زیر breakpoint تک‌ستون):
   - **ستون راست = Gallery** (`layout="side"`: نوار تامبنیل عمودی + تصویر اصلی). تصویر اصلی نسبت `1/1`، شعاع `--r-lg`، دو بَج روی تصویر (top-inline-start): «ممتاز» (clay) ؛ شمارندهٔ تصویر `n / m` پایین inline-end با فونت مونو.
   - **ستون چپ = Buy column** (`dz-buycol`، در دسکتاپ `position: sticky; top: 80px`).
4. **Trust strip** (کارت با ۴ آیتم: ارسال سریع/ضمانت اصالت/بازگشت ۷ روزه/پشتیبانی).
5. **Highlights** — گرید `repeat(auto-fit, minmax(220px,1fr))` از ۴ کارت آیکن‌دار.
6. **Story** (پس‌زمینهٔ `dz-paper-2`) — گرید `1.1fr 0.9fr`: متن داستان + placeholder تصویر `aspect 4/5`.
7. **Specs + Nutrition** — گرید `dz-detail` دو ستونه: جدول مشخصات + کارت ارزش غذایی (هدر سبز، ردیف‌ها با bar طلایی برای درصد).
8. **Reviews** (پس‌زمینهٔ `dz-paper-2`) — گرید `dz-reviews`: کارت خلاصهٔ امتیاز (sticky) + لیست کارت‌های دیدگاه.
9. **Related** — گرید `repeat(auto-fill, minmax(220px,1fr))` کارت محصول.
10. **FAQ** — آکاردئون (وسط‌چین head).
11. **Footer** + **Sticky buy bar** + **Cart Drawer**.

---

## ۶) Components (دقیق)

### Buy Box (`BuyBox` — مهم‌ترین بخش تعاملی)
ستون عمودی با `gap: 20px`. اجزا به‌ترتیب:
1. **عنوان محصول:** کیکر «خط محصول · مبدأ» (13.5px/600، `ink-soft`) → `h1` (clamp بالا) → **زیرتیتر لاتین** (`dir=ltr`, 14px, `ink-faint`، `Premium Sun-Dried Pear Slices`) → خط امتیاز (`RatingLine`).
2. **تگ‌لاین** (16.5px، `ink-soft`، `text-wrap: pretty`).
3. **BadgeRow:** چیپ‌های ارگانیک/بدون شکر/حلال/بدون نگهدارنده (`.badge`، سبزِ تینت).
4. **انتخاب وزن (`WeightSelect`):** سه گزینهٔ چیپ‌مانند؛ گزینهٔ فعال border `dz-primary` + پس‌زمینهٔ `dz-primary-soft`؛ گزینهٔ «۵۰۰ گرم» برچسب «محبوب». هر گزینه قیمت و قیمتِ خط‌خوردهٔ `old` را نشان می‌دهد.
5. **نوع بسته‌بندی:** دو دکمهٔ کارتی (زیپ‌کیپ کرافت / قوطی هدیه `+۴۵٬۰۰۰`). فعال = border سبز + `primary-soft`.
6. **Stock urgency (`.stock`):** «تنها N عدد باقی مانده» (رنگ clay/600) + نوار پیشرفت با گرادیان `clay→gold`، عرض = `left/of`.
7. خط جداکنندهٔ مو.
8. **تعداد (`QtyStepper`):** برچسب «تعداد» + استپر `− N +`.
9. **ردیف مبلغ:** «مبلغ قابل پرداخت» + (در صورت تخفیف) `discount-chip` قرمزِ clay با «٪N تخفیف» + `Price` بزرگ (قیمت فعلی + قیمت خط‌خوردهٔ قدیمی).
10. **★ نِشان تخفیف نقدی (`cash-nudge`)** — دکمهٔ تمام‌عرض، border **خط‌چینِ طلایی**، پس‌زمینهٔ زردِ خیلی‌کم‌رنگ. حالت بسته: چیپِ گردِ طلایی «٪۳» + متن «تخفیف پرداخت نقدی می‌خوای؟ بزن روی من». با کلیک باز می‌شود → border ممتد سبز + پس‌زمینهٔ `primary-soft`، نمایش «با پرداخت نقدی (درگاه دشت‌زاد) | `cashTotal` تومان | چیپ `cashSave` تومان سود». محاسبه: `cashTotal = round(total*(1-0.03)/1000)*1000` ؛ `cashSave = total - cashTotal`. (نرخ از `PRODUCT.cashDiscount`.)
11. **★ نوار ارسال رایگان (`freeship`)** — آیکن کامیون + متنِ پویا: اگر `total < 700000` → «تا `X` تومان دیگر تا ارسال رایگان» (با `b` رنگ clay)؛ وگرنه `data-done=true` (پس‌زمینهٔ `primary-soft`) → «این سفارش **ارسال رایگان** دارد». آستانه = `700000`.
12. **دکمه‌ها:** «افزودن به سبد خرید» (primary، تمام‌عرض، آیکن سبد) + دکمهٔ مربعیِ علاقه‌مندی (ghost، ۵۶px).
13. **سه سیگنال:** ارسال سریع / ضمانت اصالت / بازگشت ۷ روزه (آیکن سبز + متن 13px).

### Review Card (`ReviewCard` — حالت داخلی دارد)
کارت با `padding: 22`:
- هدر: آواتارِ حرفِ اول (دایرهٔ ۴۲px، `clay-soft`/`clay`) + نام/600 + بَجِ «خرید تأییدشده» (آیکن check) + شهر·تاریخ (`ink-faint`) + Stars.
- متن دیدگاه (`ink-soft`، 15px، lh 1.9).
- **فوتر (`review-foot`، با border-top):** «این محصول را توصیه می‌کنم» (سبز، آیکن check) سمت راست + دکمهٔ **«مفید بود (N)»** سمت چپ (`margin-inline-start:auto`). کلیک = toggle؛ `data-on=true` → border/پس‌زمینهٔ سبز و شمارنده +۱. مقدار پایه از `review.helpful`.

### اجزای کمکی
- **`Price`**: قیمت با اعداد فارسی + «تومان»؛ قیمت قدیمی خط‌خورده (`strike`).
- **`Stars`**: ۵ ستاره SVG، پرشدنِ نسبت به `Math.round(value)`، رنگ `dz-star`.
- **`Badge`**: چیپ گرد؛ واریانت‌های پیش‌فرض(سبز)/`clay`/`gold`.
- **`Icon`**: آیکن‌ها از **Font Awesome 6 Free** (وبفونت). کامپوننت `Icon` نامِ داخلی را به کلاس FA نگاشت می‌کند (`name → 'fa-solid fa-...'`) و `<i>` با `font-size = size` رندر می‌کند؛ رنگ از `currentColor`. نگاشت کامل در `reference/components.jsx` (آبجکت `FA`). در پروداکشن از `@fortawesome/react-fontawesome` (وارداتِ tree-shaken آیکن‌ها) یا ست آیکن کدبیس استفاده کنید.
- **`QtyStepper`، `WeightSelect`، `Gallery`، `Accordion`، `Toast`، `CartDrawer`، `StickyBar`** — منطق کامل در `reference/`.

---

## ۷) Interactions & Behavior
- **انتخاب وزن/بسته/تعداد** → قیمت کل، تخفیف، قیمت نقدی و نوار ارسال رایگان همگی **بازمحاسبه می‌شوند** (state واحد `sel = {wid, qty, pkg}`).
- **افزودن به سبد** → آیتم در سبد merge می‌شود (کلید = wid+pkg)، Cart Drawer باز می‌شود، Toast «به سبد اضافه شد» نمایش داده می‌شود.
- **Sticky buy bar**: وقتی Buy Box از ویوپورت خارج شد ظاهر می‌شود (IntersectionObserver روی `buyRef`). شامل تصویر کوچک + نام + وزن/تعداد + قیمت + دکمهٔ افزودن.
- **cash-nudge**: toggle باز/بسته (state محلی).
- **review «مفید بود»**: toggle محلی، +۱.
- **Accordion FAQ**: تک‌بازشو، چرخش ۱۸۰° آیکن chevronD، transition `.2s`.
- **Gallery**: کلیک تامبنیل → تصویر اصلی عوض می‌شود (`active` state).
- **Toast**: `data-show` با ترنزیشن opacity/translate؛ خودکار بعد از چند ثانیه بسته می‌شود.

## ۸) State Management
- `sel: {wid, qty, pkg}` — انتخاب جاری (بالا نگه‌داری می‌شود تا Sticky bar هم بخواند).
- `cart: Item[]` — `{key, name, variant, unit, qty}`؛ تابع `mergeItem`.
- `cartOpen: boolean`، `toast: {show, msg}`، `stickyShow: boolean`.
- محلیِ هر کامپوننت: `Gallery.active`، `BuyBox.cashOpen`، `ReviewCard.helped`، `Accordion.openIndex`.
- **داده‌ها**: همگی استاتیک در `reference/data.js` (`window.DASHTZAD.PRODUCT`). در پروداکشن از WooCommerce/منبع واقعی بیاید و با **zod** اعتبارسنجی/تایپ شود.

## ۹) Responsive
- `dz-hero`، `dz-footer`، `paytrust`، `dz-detail`، `dz-reviews` زیر ~۹۰۰px تک‌ستون می‌شوند.
- `dz-gallery-side` در موبایل `column-reverse` و تامبنیل‌ها افقیِ اسکرول‌شو.
- موبایل-اول بسازید؛ فاصله‌گذاری منطقی `ms-*`/`me-*` و `inset-inline-*` (نه `ml/mr/left/right`).

## ۱۰) RTL / فارسی (الزامی)
- `dir="rtl" lang="fa"` روی ریشه.
- **همهٔ اعداد فارسی**: تابع `toFa` در مرجع از `toLocaleString('en-US')` + نگاشت رقم استفاده می‌کند؛ در پروداکشن `Intl.NumberFormat('fa-IR')`.
- قیمت‌ها «تومان». ممیز فارسی `٫`، جداکنندهٔ هزارگان.
- **زیرتیتر لاتین** عمداً `dir=ltr` است (تنها بخش LTR).
- چِورِن‌های breadcrumb با `transform: scaleX(-1)` معکوس‌اند تا با جریان RTL هم‌خوان باشند (به سمت چپ). در پیاده‌سازی از آیکن left-pointing یا همین فلیپ استفاده کنید.

---

## ۱۱) قواعد پیاده‌سازی (استاندارد کارفرما — رعایت کن)
کدبیس مرجعِ این قواعد است؛ همه را اعمال کن:
- **Next.js App Router + TypeScript (strict)**. پیش‌فرض Server Component؛ `"use client"` فقط برای: Buy Box، Gallery، Cart Drawer، Sticky bar، cash-nudge، review helpful. باقی صفحه سرور.
- **Tailwind v4** با توکن‌های `dz-*` در `@theme` (جدول بخش ۴)؛ کنوانسیون `X`/`X-foreground`. **بدون CSS دستی و بدون `!important`.**
- **IRANYekanX** با `next/font/local` (self-host)، `display: swap` (صفر CLS).
- **CVA** برای واریانت‌ها (Badge/Button/WeightOption)، override با `cn()` (clsx + tailwind-merge).
- **کامپوننت compound** به‌جای props انبوه؛ `asChild`/Slot برای پلی‌مورفیسم (مثل دکمه‌ای که `<Link>` است)؛ `React.ComponentProps<"tag">` برای حفظ `aria-*`/`dir`.
- **zod** تک‌منبع تایپ محصول + اعتبارسنجی؛ `satisfies` + `as const`؛ discriminated union؛ گاردِ `data ?? notFound()`.
- **SEO**: `generateMetadata` پویا + `canonical`؛ **JSON-LD `Product`** (قیمت IRR، `aggregateRating` از `ratingBreakdown`، `review`‌ها)؛ `sitemap.ts`/`robots.ts` کدمحور؛ `opengraph-image` با فونت فارسی.
- **Performance**: `<Suspense>` برای بخش‌های کند (Reviews/Related)؛ `next/image` با `sizes` دقیق + `priority` روی تصویر اصلی گالری (LCP)؛ `next/dynamic` برای Cart Drawer.
- **امنیت**: HTML توضیحاتِ ووکامرس قبل از `dangerouslySetInnerHTML` با `isomorphic-dompurify` پاک شود؛ هیچ secret در Client/`NEXT_PUBLIC_*`.

## ۱۲) Assets
- **فونت**: مرجع از Vazirmatn (Google) استفاده می‌کند؛ پروداکشن IRANYekanX self-host.
- **آیکن‌ها**: **Font Awesome 6 Free** (در مرجع از CDN cdnjs لود می‌شود: `css/all.min.css`). نگاشت نام‌های داخلی → کلاس FA در `components.jsx`. در پروداکشن `@fortawesome/fontawesome-svg-core` + `react-fontawesome` با وارداتِ مستقیمِ هر آیکن (بدون CDN، tree-shaken). آیکن‌های استفاده‌شده: `leaf, shield-halved, truck, rotate-left, phone, plus, minus, xmark, angle-left, angle-down, check, thumbs-up(regular), sun, seedling, box, cube, certificate, magnifying-glass, user(regular), medal, scissors, star, cart-shopping, heart(regular)`. ستاره‌های امتیاز = `fa-solid fa-star` (پر) / `fa-regular fa-star` (خالی).
- **تصاویر محصول**: در مرجع **placeholder راه‌راه با برچسب مونو** هستند (هنوز عکس واقعی تأمین نشده). جای آن‌ها تصاویر واقعی محصول با `next/image` بگذارید. برچسب‌های مورد انتظار در `PRODUCT.gallery` آمده (مثلاً «عکس اصلی محصول — حلقه‌های گلابی خشک روی تخته چوب»).

## ۱۳) Files (در `reference/`)
| فایل | محتوا |
|---|---|
| `product-page.html` | نقطهٔ ورود؛ ترتیب لود اسکریپت‌ها |
| `styles.css` | کل سیستم طراحی (توکن‌ها، کلاس‌ها، ریسپانسیو) — **منبع اصلی توکن‌ها** |
| `data.js` | دادهٔ محصول + `toFa` (همهٔ copyها اینجاست) |
| `components.jsx` | اتم‌ها: Icon/Stars/Badge/Price/QtyStepper/WeightSelect/Gallery/Accordion/Toast/Ph |
| `sections.jsx` | بخش‌ها: Header/Crumbs/BuyBox/StickyBar/Reviews/ReviewCard/Nutrition/Specs/… |
| `layouts.jsx` | `LayoutClassic` — چیدمان کل صفحه |
| `app.jsx` | ریشهٔ React: state سبد/توست/استیکی |

> ترتیب مطالعه پیشنهادی: `styles.css` (توکن‌ها) → `data.js` (مدل داده/copy) → `layouts.jsx` (چیدمان) → `sections.jsx`/`components.jsx` (جزئیات هر بلوک).

// "How to use" guide. Every new button needs one entry here: check.js fails until it has one.
const HELP=[["#navBack","↩️","رجوع خطوة للشاشة اللي قبلها","Go back one screen"],
["#navHome","✖️","إلغاء والرجوع للرئيسية","Cancel and return home"],
["#navHelp","❓","فتح الشرح ده","Open this guide"],
["#updBtn","↻","فحص تحديث التطبيق","Check for an app update"],
["#lang","🌐","EN / AR: تغيير اللغة","EN / AR: switch language"],
["#units","⚖️","lb/oz أو kg/g: تغيير الوحدات","lb/oz or kg/g: switch units"],
["#import","📥","استيراد نسخة احتياطية","Import a backup"],
["#photo","📷","تصوير أو اختيار صورة أكل أو باركود","Take or choose a food or barcode photo"],
["today","📅","تسجيل أكل النهارده","Log today"],
["tomorrow","🗓️","تخطيط أكل بكرة","Plan tomorrow"],
["new","🍽️","إضافة أكل أو شرب","Add food or a drink"],
["c","🗂️","اختيار قسم الأكل","Choose a food group"],
["sub","🔖","قسم فرعي","Sub-group"],
["addi","➕","إضافة الصنف للوجبة","Add the item to the meal"],
["own","✍️","إضافة صنف باسمه","Add an item by name"],
["swap","🔁","تغيير الصنف المختار","Swap the selected item"],
["type","🥩","اختيار النوع بالظبط","Choose the exact type"],
["prep","🥗","طريقة التحضير: طازج، سلطة، عصير","Preparation: fresh, salad, juice"],
["cook","🍳","طريقة الطبخ","Cooking method"],
["mix","🥣","طريقة خلط المشروب","How the drink is mixed"],
["weigh","⚖️","الوزن ني ولا مطبوخ","Weighed raw or cooked"],
["q","🔢","كمية سريعة جاهزة","Quick amount"],
["w","🧭","التنقل بين خطوات الإضافة","Move between the adding steps"],
["edit1","✏️","تعديل صنف في الوجبة","Edit an item in the meal"],
["rm","🗑️","شيل صنف من الوجبة","Remove an item from the meal"],
["cups","☕","عدد الكوبايات قبل الحفظ","Number of cups before saving"],
["lsave","💾","حفظ الوجبة","Save the meal"],
["cup","🔂","زود أو قلل كوبايات مشروب محفوظ","More or fewer cups of a saved drink"],
["edit","📝","تعديل وجبة محفوظة","Edit a saved meal"],
["plus","🔼","زود الكمية","Increase the amount"],
["minus","🔽","قلل الكمية","Decrease the amount"],
["drop","❌","مسح صنف من وجبة محفوظة","Delete an item from a saved meal"],
["desc","💬","وصف الأكلة كلها","Describe the whole meal"],
["ask","🔎","بحث بالوصف","Search by description"],
["openOff","🌍","بحث أونلاين في Open Food Facts","Search Open Food Facts online"],
["offGo","🔍","تنفيذ البحث","Run the search"],
["pickAny","✅","اختيار نتيجة من البحث","Pick a search result"],
["backInput","⤴️","رجوع لإدخال الوجبة","Back to meal entry"],
["gemSet","✨","إعدادات مفتاح Gemini الاختياري للصور","Optional Gemini photo key settings"],
["gemToggleVis","👁","إظهار أو إخفاء مفتاح Gemini","Show or hide Gemini key"],
["gemCheckSave","✅","فحص وحفظ مفتاح Gemini وتفعيل البحث الحي","Check & save Gemini key for live AI"],
["gemClear","🧹","مسح مفتاح Gemini","Clear Gemini key"],
["gemScan","✨","تحليل الصورة بـ Gemini","Analyze photo with Gemini"],
["gemAccept","✅","اعتماد وإضافة نتيجة Gemini","Save and add Gemini result"],
["restaurants","🍔","أكل خارجي — منيو المطاعم الأمريكية الحي","Eating out — live US restaurant menus"],
["drinks","☕","شرب وكافيهات ومخابز — منيو حي لستاربكس، 85°C، 7 Leaves وغيرها (مشروبات وكيك ومخبوزات)","Drinks, cafes & bakeries — live brand menus (Starbucks, 85°C, 7 Leaves & more, drinks + cakes/pastries)"],
["dbrand","🏪","اختار براند كافيه أو مخبز عشان يجيب المنيو الحي بتاعه","Pick a cafe or bakery brand to load its live menu"],
["drinkCustomGo","🔎","ابحث عن أي كافيه أو محل عصاير أو مخبز تاني بالاسم","Search any custom cafe, juice bar, or bakery by name"],
["dbrandRefresh","↻","تحديث منيو الكافيه أو المخبز من الويب لايف","Refresh this cafe or bakery menu from the live web"],
["dmcat","🗂️","فلترة منيو الكافيه حسب القسم (قهوة، بارد، كيك، مخبوزات)","Filter cafe menu by category (coffee, iced, cakes, bakery)"],
["pickLiveDrink","➕","اختار أي مشروب أو كيكة لمراجعة الكمية والحجم وتسجيلها","Pick a drink or cake item to review size/amount and log it"],
["rrKind","🔄","بدّل نوع التسجيل بين مشروب أو أكل/كيك قبل الحفظ","Toggle logging as Drink vs Food / Cake before saving"],
["quickGo","⚡","هات سعرات منتج باسم المطعم واسم المنتج","Get calories by restaurant and item name"],
["rbrand","🏷️","اختيار مطعم أمريكي لتحميل المنيو الحي","Tap a US restaurant to load its live menu"],
["restCustomGo","🔎","البحث عن أي مطعم أمريكي غير موجود بالقائمة","Search any custom US restaurant live menu"],
["rbrandRefresh","↻","إعادة تحميل منيو المطعم من الويب","Refresh restaurant live menu"],
["rmcat","🗂️","تصفية أصناف المنيو حسب القسم","Filter menu items by category"],
["pickLiveItem","🍽️","اختيار وجبة من المنيو ومراجعتها","Pick a live menu item to review"],
["grPort","📦","اختيار حجم الكمية (عبوة/كيس/حصة/قطعة/oz/g)","Pick photo portion (pkg/bag/serving/piece/oz/g)"],
["rrRange","↕️","اختيار الحد الأدنى أو المتوسط أو الأعلى للسعرات","Choose Low, Mid, or High calorie estimate"],
["rrLog","✅","إضافة وجبة المطعم ليومك","Log restaurant meal to today"],
["rrSaveCombo","⭐","حفظ الوجبة كـ Combo سريع","Save meal as a quick combo"],
["comboLog","⚡","تسجيل كومبو محفوظ بضغطة واحدة","Log saved combo in one tap"],
["comboDel","🗑️","مسح كومبو محفوظ","Delete saved combo"],
["aiPhoto","🤖","التعرف على الأكلة من الصورة","Recognize food in the photo"],
["shareLens","📸","مشاركة الصورة لـ Google Lens","Share the photo to Google Lens"],
["fbManual","📋","حفظ الصورة وإدخال يدوي","Keep the photo and enter values"],
["manual","⌨️","إدخال الأرقام يدويًا","Enter values by hand"],
["msave","💾","حفظ الإدخال اليدوي","Save the manual entry"],
["range","↕️","اختيار تقدير أقل أو أعلى","Choose a lower or higher estimate"],
["done","☑️","تأكيد النتيجة","Confirm the result"],
["final","🏁","التقرير النهائي لليوم","Final day report"],
["end","🌙","إنهاء اليوم ودخوله في الأسبوع","End the day and count it in the week"],
["plan","🧾","حفظه كخطة","Save as a plan"],
["suggest","🎯","اقتراح كميات توصل للهدف","Suggest amounts to reach the target"],
["undo","⏪","رجوع الكميات القديمة","Undo the suggested amounts"],
["pdf","📄","تنزيل تقرير اليوم PDF","Download the day PDF"],
["week","📊","تقرير الأسبوع","Weekly report"],
["wpdf","🗒️","تنزيل تقرير الأسبوع PDF","Download the week PDF"],
["days","📚","كل أيامك المسجلة","All logged days"],
["open","📂","فتح يوم قديم","Open a past day"],
["home","🏠","رجوع للرئيسية","Home"],
["target","🎚️","تغيير الهدف والوزن","Change target and weight"],
["saveT","✔️","حفظ الهدف","Save the target"],
["export","📤","تصدير نسخة احتياطية","Export a backup"],
["usda","🏛️","فتح لوحة بيانات USDA الرسمية والبحث الحي","Open USDA FoodData Central live lookup & sync"],
["usdaItem","🏛️","جلب القيم الرسمية للصنف ده من USDA (لكل 100 جم و 1 جم)","Get official USDA per-100g & per-1g data for this item"],
["usdaGo","🔎","بحث مباشر في قاعدة بيانات USDA","Search USDA FoodData Central live"],
["usdaPick","✅","اعتماد نتيجة USDA الرسمية وإضافتها","Apply or add official USDA entry"],
["usdaSaveKey","💾","حفظ مفتاح USDA المجاني على جهازك فقط","Save free USDA API key locally"],
["usdaClearKey","🧹","مسح مفتاح USDA","Clear USDA API key"],
["usdaSyncAll","🔄","تحديث كل الأصناف الأساسية من USDA","Sync all built-in foods from USDA"],
["check","🛡️","فحص وإصلاح البيانات","Check and fix data"],
["restore","♻️","استرجاع آخر نسخة تلقائية","Restore the last auto-backup"],
["fresh","🧹","مسح أكل اليوم","Clear the day's food"]];

const GUIDE_ICONS={
  start:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg>`,
  home:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>`,
  usda:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V9"/><path d="M19 21V9"/><path d="M9 21V9"/><path d="M15 21V9"/><path d="M2 9l10-6 10 6z"/></svg>`,
  food:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11h18a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8z"/><path d="M5 11a7 7 0 0 1 14 0"/><path d="M2 15h20"/></svg>`,
  drink:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V8z"/><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M7 4c0 1 1 1 1 2M11 4c0 1 1 1 1 2M4 21h13"/></svg>`,
  scan:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3.5"/></svg>`,
  key:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.8 12.2L21 2"/><path d="M17 6l3 3"/><path d="M14.5 8.5l2.5 2.5"/></svg>`,
  report:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>`,
  shield:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 4v6c0 5.5-3.4 9.5-8 10-4.6-.5-8-4.5-8-10V6l8-4z"/><path d="M12 8v5"/><path d="M12 16h.01"/></svg>`
};

// Single-source bilingual guide (EN + Egyptian AR)
// RULE for any person or AI editing this app: read AI_INSTRUCTIONS.md and update this guide with every change.
const GUIDE_VERSION="v40";
const GUIDE_DATA=[
  {id:"new40",icon:"start",accent:"#65d49c",
    en:{title:"New in v40: Quick add",sub:"Latest update",steps:["🍔 Open Eating out (or Add food → Dishes).","✍️ Type the restaurant and the item, then tap Get calories.","📷 Or take a photo of the item or its name.","✅ Pick the right match, check size and calories, then add it to your day."],badges:["Quick add"]},
    ar:{title:"الجديد في v40: إضافة سريعة",sub:"آخر تحديث",steps:["🍔 افتح أكل خارجي (أو إضافة أكل ← أكلات جاهزة).","✍️ اكتب اسم المطعم واسم المنتج ودوس هات السعرات.","📷 أو صوّر المنتج أو اسمه.","✅ اختار الصح، راجع الحجم والسعرات، وضيفه ليومك."],badges:["إضافة سريعة"]}},
  {id:"fix39",icon:"start",accent:"#65d49c",
    en:{title:"Fixed in v39",sub:"Latest update",steps:["⚡ Restaurant menus use a faster model and a shorter list (20–24 items).","⏳ Loading can take up to 2 minutes. If web search fails, you get a labeled AI estimate."],badges:["Menus"]},
    ar:{title:"تصليح v39",sub:"آخر تحديث",steps:["⚡ منيو المطاعم بقى بموديل أسرع وقايمة أقصر (20–24 صنف).","⏳ التحميل ممكن ياخد لحد دقيقتين. ولو بحث الويب فشل هيظهر تقدير مكتوب عليه إنه تقدير."],badges:["المنيو"]}},
  {id:"fix38",icon:"start",accent:"#65d49c",
    en:{title:"Fixed in v38",sub:"Latest update",steps:["☕ The Drinks & Cafes button on the home screen opens again."],badges:["Drinks"]},
    ar:{title:"تصليح v38",sub:"آخر تحديث",steps:["☕ زرار شرب وكافيهات في الرئيسية رجع يفتح."],badges:["المشروبات"]}},
  {id:"new",icon:"start",accent:"#65d49c",
    en:{title:"What's new in v37",sub:"Latest update",steps:["🍲 Add food → Dishes now asks which restaurant, then shows its menu with calories.","🗓 Menus are searched again after 3 days; the fetch date is shown. Tap ↻ to refresh now.","📷 Photo scan and menus use the current Gemini 3 models.","✅ After updating, open Gemini settings and tap Check & Save."],badges:["Dishes","Gemini 3"]},
    ar:{title:"الجديد في v37",sub:"آخر تحديث",steps:["🍲 إضافة أكل ← أكلات جاهزة: بيسألك من أنهي مطعم وبعدين يعرض المنيو بالسعرات.","🗓 المنيو بيتبحث عنه من جديد بعد 3 أيام وتاريخه ظاهر. دوس ↻ للتحديث فورًا.","📷 تصوير الأكل والمنيو شغالين بموديلات Gemini 3 الحالية.","✅ بعد التحديث افتح إعدادات Gemini ودوس فحص وحفظ."],badges:["المطاعم","Gemini 3"]}},
  {
    id:"start",icon:"start",accent:"#d9a941",
    en:{
      title:"Quick Start & Daily Goal",
      sub:"Up and running in 30 seconds",
      steps:[
        "Set your daily calorie target & weight from Target on the home screen.",
        "Pick your preferred language (EN / AR) and units (lb/oz or kg/g) at the top.",
        "Tap Today to log meals, or Tomorrow to plan ahead."
      ],
      badges:["EN / AR","lb/oz ↔ kg/g","Works Offline"]
    },
    ar:{
      title:"ابدأ بسرعة والهدف اليومي",
      sub:"تظبط التطبيق في 30 ثانية",
      steps:[
        "حدد هدف السعرات اليومي والوزن من زرار الهدف في الصفحة الرئيسية.",
        "اختار اللغة (EN / AR) والوحدات (lb/oz أو kg/g) من الشريط فوق.",
        "اضغط النهارده عشان تسجل أكلك، أو بكرة عشان تخطط مسبقًا."
      ],
      badges:["عربي / إنجليزي","lb/oz ↔ kg/g","شغال أوفلاين"]
    }
  },
  {
    id:"home",icon:"home",accent:"#e0b956",
    en:{
      title:"Home Screen & Main Actions",
      sub:"Everything you need, one tap away",
      bullets:[
        "Calorie Ring shows consumed vs remaining calories and Protein / Carbs / Fat totals.",
        "Add Food logs base groceries, Eating out (restaurants), Drinks & Cafes, or custom entries.",
        "Top Bar gives you Back, Cancel/Home, this Guide, and Update Check."
      ],
      badges:["Live Ring","Quick Add","One-Tap Back"]
    },
    ar:{
      title:"الشاشة الرئيسية والأزرار الأساسية",
      sub:"كل حاجة قدامك بضغطة واحدة",
      bullets:[
        "الدائرة بتوضح السعرات اللي أكلتها واللي فاضلالك مع إجمالي البروتين والكارب والدهون.",
        "إضافة أكل بتدخلك على أكلات البيت الأساسية، أكل خارجي، شرب وكافيهات، أو إدخال يدوي.",
        "الشريط فوق فيه رجوع، الرئيسية، الشرح ده، وفحص التحديثات."
      ],
      badges:["متابعة لحظية","إضافة سريعة","رجوع سهل"]
    }
  },
  {
    id:"usda",icon:"usda",accent:"#65d49c",
    en:{
      title:"Base Foods & USDA FoodData Central",
      sub:"Official per-gram, per-mL & per-oz accuracy",
      bullets:[
        "Everyday base/grocery foods (chicken breast, ground beef, eggs, whole milk, rice, oats) are separated from restaurant brands.",
        "Look up any food live from USDA FoodData Central and apply exact values per 100g, 1g, and 1 oz.",
        "For liquids like milk or oils, the app also calculates per 100 mL, 1 mL, and 1 fl oz using real density.",
        "No key required for single lookups (uses DEMO_KEY). Add an optional free USDA key for bulk sync."
      ],
      link:{url:"https://fdc.nal.usda.gov/api-key-signup",ar:"احصل على مفتاح USDA مجاني ↗",en:"Get free USDA API key ↗"},
      badges:["per 100g / 1g","per 100mL / 1mL","DEMO_KEY ready"]
    },
    ar:{
      title:"الأكلات الأساسية وبيانات USDA الرسمية",
      sub:"دقة رسمية بالجرام والمللي والأونصة",
      bullets:[
        "أكلات البيت والسوبرماركت (صدور فراخ، لحمة مفرومة، بيض، لبن كامل، رز، شوفان) مفصولة تمامًا عن المطاعم.",
        "تقدر تبحث عن أي صنف مباشر من USDA وتحفظ قيمته الرسمية لكل 100 جم و1 جم و1 oz.",
        "للسوائل زي اللبن والزيوت، التطبيق بيحسب كمان لكل 100 mL و1 mL و1 fl oz بكثافة السائل الحقيقية.",
        "البحث الفردي شغال فورًا من غير مفتاح (بـ DEMO_KEY). المفتاح المجاني اختياري للتحديث الجماعي."
      ],
      link:{url:"https://fdc.nal.usda.gov/api-key-signup",ar:"احصل على مفتاح USDA مجاني ↗",en:"Get free USDA API key ↗"},
      badges:["لكل 100 جم / 1 جم","لكل 100 mL / 1 mL","شغال بـ DEMO_KEY"]
    }
  },
  {
    id:"restaurants",icon:"food",accent:"#f0a44b",
    en:{
      title:"Eating out — US Restaurant Chains",
      sub:"Full categorized live menus, saved on your phone",
      bullets:[
        "Tap any major US chain (McDonald's, Taco Bell, Chipotle, Chick-fil-A, In-N-Out, Dave's Hot Chicken, Jack in the Box, KFC & more).",
        "Gemini pulls a full categorized menu (Burgers/Entrees, Chicken, Sides, Breakfast, Salads, Desserts, Sauces).",
        "Not listed? Type any restaurant name in the custom search box to fetch it live.",
        "Every menu you load is cached on your device so it opens instantly next time — tap Refresh full menu anytime."
      ],
      badges:["Full Categories","On-Device Cache","Saved Combos"]
    },
    ar:{
      title:"أكل خارجي — مطاعم أمريكا",
      sub:"منيو كامل متقسم ومحفوظ على جهازك",
      bullets:[
        "اضغط على أي براند مشهور (ماكدونالدز، تاكو بيل، تشيبوتلي، تشيك-فيل-إيه، إن-آند-أوت، ديفز هوت تشيكن وغيرها).",
        "التطبيق بيجيب منيو كامل متقسم (برجر/وجبات، فراخ، جانبيات، فطار، سلطات، حلويات، صوصات).",
        "لو المطعم مش موجود، اكتب اسمه في البحث الحر وهيجيب المنيو بتاعه لايف.",
        "أي منيو بتحمله بيتحفظ على جهازك ويفتح فورًا المرة الجاية — وتقدر تضغط تحديث المنيو الكامل في أي وقت."
      ],
      badges:["أقسام كاملة","محفوظ على جهازك","كومبو سريع"]
    }
  },
  {
    id:"drinks",icon:"drink",accent:"#c59bff",
    en:{
      title:"Drinks & Cafes (incl. Cakes & Bakeries)",
      sub:"Coffee, cold brew, tea, boba, smoothies & pastries",
      bullets:[
        "Browse major chains like Starbucks, 85°C Bakery Cafe, 7 Leaves Cafe, Dunkin', Dutch Bros, Panera Bread, and Krispy Kreme.",
        "Full menus include drinks AND bakery/cake items with sizes (Tall / Grande / Venti, iced/hot, slice/piece).",
        "Use the Drink vs Food / Cake toggle before logging so pastries count as food and coffees count as drinks.",
        "Custom search works for any local cafe, juice bar, or bakery — all menus cache locally with a Refresh button."
      ],
      badges:["Drinks + Cakes","Size Picks","Drink/Food Toggle"]
    },
    ar:{
      title:"شرب وكافيهات (ومخابز وكيك)",
      sub:"قهوة، بارد، شاي، بوبا، سموزي وحلويات",
      bullets:[
        "تصفّح براندات مشهورة زي Starbucks، 85°C Bakery Cafe، 7 Leaves Cafe، Dunkin'، Dutch Bros، Panera Bread وKrispy Kreme.",
        "المنيو بيجيب المشروبات وكمان الكيك والمخبوزات بالأحجام (Tall / Grande / Venti، سخن/بارد، شريحة/قطعة).",
        "استخدم زر التبديل بين مشروب أو أكل/كيك قبل الحفظ عشان الكيك يتحسب أكل والمشروب يتحسب شرب.",
        "تقدر تبحث عن أي كافيه أو محل عصاير تاني — وكل المنيوهات بتتحفظ على جهازك مع زر تحديث."
      ],
      badges:["مشروبات + كيك","اختيار الحجم","تبديل شرب/أكل"]
    }
  },
  {
    id:"scan",icon:"scan",accent:"#5ec8f2",
    en:{
      title:"AI Photo & Package Scanner",
      sub:"Snap a meal, label, or barcode",
      bullets:[
        "Tap the camera button to take a photo or upload one from your gallery.",
        "With your Gemini key enabled, AI estimates kcal, protein, carbs, and fat and shows an editable review card before saving.",
        "For packaged foods, pick exact portion chips (bag, ½ bag, serving, piece, oz, g) or scan barcodes via Open Food Facts.",
        "No key or offline? It falls back cleanly to barcode scan, Open Food Facts search, Google Lens, or manual entry."
      ],
      badges:["AI Scan","Portion Chips","Barcode Fallback"]
    },
    ar:{
      title:"تصوير الأكل وقراءة العلب بالذكاء الاصطناعي",
      sub:"صوّر طبقك أو العلبة أو الباركود",
      bullets:[
        "اضغط زر الكاميرا عشان تصوّر أو تختار صورة من المعرض.",
        "مع مفتاح Gemini، الذكاء الاصطناعي بيحسب السعرات والبروتين والكارب والدهون ويفتحلك كارت مراجعة وتعديل قبل الحفظ.",
        "للأكل المعلّب، اختار الكمية جاهزة (كيس، نص كيس، حصة، قطعة، oz، g) أو امسح الباركود من Open Food Facts.",
        "لو مفيش مفتاح أو نت، التطبيق بيرجع تلقائيًا للباركود أو بحث Open Food Facts أو Google Lens أو الإدخال اليدوي."
      ],
      badges:["تحليل AI","أحجام جاهزة","بديل باركود"]
    }
  },
  {
    id:"gemini",icon:"key",accent:"#d9a941",
    en:{
      title:"Settings & Gemini API Key Setup",
      sub:"Free personal key · stays 100% on your device",
      steps:[
        "Tap Get Gemini API key ↗ below to jump straight to Google AI Studio.",
        "Sign in with Google and click Create API key.",
        "Copy the key and paste it into Settings → Gemini AI Key.",
        "Tap Check & Save — live menus and AI photo scan turn on immediately!"
      ],
      link:{url:"https://aistudio.google.com/apikey",ar:"احصل على مفتاح Gemini ↗",en:"Get Gemini API key ↗"},
      note:"Privacy: bsfuel_gemini_key and bsfuel_usda_key stay strictly in your device's localStorage. They are NEVER sent to GitHub and NEVER included in JSON backups.",
      badges:["Local-Only","Not in Backups","Free Tier"]
    },
    ar:{
      title:"الإعدادات وتفعيل مفتاح Gemini",
      sub:"مفتاح مجاني شخصي · بيتحفظ على جهازك فقط",
      steps:[
        "اضغط احصل على مفتاح Gemini ↗ تحت عشان تفتح صفحة Google AI Studio مباشرة.",
        "سجّل دخولك بحساب جوجل واضغط Create API key.",
        "انسخ المفتاح والصقه داخل الإعدادات ← مفتاح Gemini.",
        "اضغط فحص وحفظ — وكده المنيو الحي وتصوير الأكل بالـ AI يشتغلوا فورًا!"
      ],
      link:{url:"https://aistudio.google.com/apikey",ar:"احصل على مفتاح Gemini ↗",en:"Get Gemini API key ↗"},
      note:"الخصوصية: مفاتيح bsfuel_gemini_key وbsfuel_usda_key بتتحفظ محليًا فقط على جهازك. مش بتترفع على GitHub ومش بتدخل أبدًا في ملفات النسخة الاحتياطية.",
      badges:["محلي فقط","خارج الـ Backup","مجاني"]
    }
  },
  {
    id:"reports",icon:"report",accent:"#8cd465",
    en:{
      title:"Reports, Backups & Bilingual Footer",
      sub:"Track progress and keep your data safe",
      bullets:[
        "Daily & Weekly Reports show bar charts, averages, and smart tips — export clean PDF summaries anytime.",
        "Past Days keeps all your history safely organized by date.",
        "Backup & Restore exports/imports JSON (API keys excluded) and includes Check & Fix Data + Auto-Backup restore.",
        "Language Switch (EN / AR) flips the entire app — including the footer credit, copyright, and privacy link — between LTR and RTL."
      ],
      badges:["PDF Reports","JSON Backup","EN ↔ AR Footer"]
    },
    ar:{
      title:"التقارير، النسخ الاحتياطي وتغيير اللغة",
      sub:"تابع تقدمك واحمي بياناتك بسهولة",
      bullets:[
        "التقرير اليومي والأسبوعي بيعرض رسوم بيانية ومتوسطات ونصايح — مع تصدير PDF نظيف في أي وقت.",
        "الأيام السابقة بتحفظ كل سجلاتك مرتبة بالتاريخ.",
        "النسخ الاحتياطي بيصدّر ويستورد ملف JSON (بدون مفاتيح الـ API) مع فحص وإصلاح البيانات واسترجاع آخر نسخة تلقائية.",
        "زرار اللغة (EN / AR) بيحوّل التطبيق كله — بما في ذلك حقوق الملكية ورابط الخصوصية أسفل اللوجو — بين LTR وRTL."
      ],
      badges:["تقارير PDF","نسخ JSON","فوتر عربي/إنجليزي"]
    }
  },
  {
    id:"disclaimer",icon:"shield",accent:"#eb7b6c",
    en:{
      title:"Medical Disclaimer",
      sub:"Important health note",
      note:"All calories, macros, and AI/USDA/menu figures in Black Stone Fuel are for informational and personal tracking purposes only. They are NOT medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional or registered dietitian for personal medical or nutrition decisions.",
      badges:["Informational Only","Not Medical Advice"]
    },
    ar:{
      title:"إخلاء مسؤولية طبي",
      sub:"تنبيه صحي مهم",
      note:"كل قيم السعرات والماكروز وبيانات الذكاء الاصطناعي وUSDA والمنيوهات في Black Stone Fuel هي لأغراض المعلومات والمتابعة الشخصية فقط، وليست نصيحة طبية أو تشخيصًا أو علاجًا. استشر دائمًا طبيبًا أو أخصائي تغذية مؤهل قبل أي قرار صحي أو غذائي خاص بك.",
      badges:["للمعلومات فقط","ليست نصيحة طبية"]
    }
  }
];

function renderGuideHtml(){
  const isAr=S.lang==="ar";
  const dir=isAr?"rtl":"ltr";
  const t=(ar,en)=>isAr?ar:en;
  const pills=GUIDE_DATA.map(s=>`<a href="#g-${s.id}" class="hg-pill" style="--ac:${s.accent}">${esc(isAr?s.ar.title.split(" — ")[0].split(" (")[0]:s.en.title.split(" — ")[0].split(" (")[0])}</a>`).join("");
  const cards=GUIDE_DATA.map(s=>{
    const d=isAr?s.ar:s.en;
    const icon=GUIDE_ICONS[s.icon]||"";
    const stepsHtml=d.steps?`<ol class="hg-steps">${d.steps.map((x,i)=>`<li><span class="hg-num" style="background:${s.accent}">${i+1}</span><span>${esc(x)}</span></li>`).join("")}</ol>`:"";
    const bulletsHtml=d.bullets?`<ul class="hg-list">${d.bullets.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"";
    const linkHtml=d.link?`<a href="${d.link.url}" target="_blank" rel="noopener noreferrer" class="hg-link" style="--ac:${s.accent}">${esc(isAr?d.link.ar:d.link.en)}</a>`:"";
    const noteHtml=d.note?`<div class="hg-note" style="--ac:${s.accent}">${esc(d.note)}</div>`:"";
    const badgesHtml=d.badges?`<div class="hg-badges">${d.badges.map(b=>`<span>${esc(b)}</span>`).join("")}</div>`:"";
    return `<article id="g-${s.id}" class="hg-card" style="--ac:${s.accent}">
      <div class="hg-head">
        <div class="hg-ico">${icon}</div>
        <div class="hg-titles">
          <h3>${esc(d.title)}</h3>
          <p>${esc(d.sub)}</p>
        </div>
      </div>
      ${stepsHtml}${bulletsHtml}${linkHtml}${noteHtml}${badgesHtml}
    </article>`;
  }).join("");
  const btnRows=HELP.map(([,i,a,en])=>`<div class="hg-btnrow"><span class="hg-bi">${i}</span><span>${esc(t(a,en))}</span></div>`).join("");
  return `<style>
    #help{position:fixed;inset:0;z-index:60;overflow:auto;background:#08090a;color:#f4ecda;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px calc(env(safe-area-inset-bottom,0px) + 32px);font-family:"Inter","IBM Plex Sans Arabic",system-ui,sans-serif;line-height:1.65;-webkit-font-smoothing:antialiased}
    .hg-wrap{max-width:680px;margin:0 auto}
    .hg-top{position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0 12px;background:linear-gradient(#08090a 78%,rgba(8,9,10,0))}
    .hg-close{border:1px solid rgba(217,169,65,.4);background:rgba(217,169,65,.12);color:#ffefba;border-radius:999px;padding:8px 16px;font:600 13px/1 inherit;cursor:pointer}
    .hg-ver{font-size:12px;color:#b8ad94;letter-spacing:.04em}
    .hg-hero{margin:4px 0 14px;padding:18px 16px;border-radius:18px;background:radial-gradient(120% 100% at 0% 0%,rgba(217,169,65,.18),rgba(20,21,24,.95) 60%);border:1px solid rgba(217,169,65,.28)}
    .hg-hero h2{margin:0 0 6px;font-size:24px;line-height:1.25;color:#fff6dc;font-weight:800}
    .hg-hero p{margin:0;font-size:14px;color:#d6cbb2}
    .hg-pills{display:flex;gap:8px;overflow:auto;padding:4px 0 12px;scrollbar-width:none}
    .hg-pills::-webkit-scrollbar{display:none}
    .hg-pill{flex:0 0 auto;text-decoration:none;color:#f2e7ce;font-size:12px;font-weight:600;padding:7px 12px;border-radius:999px;border:1px solid color-mix(in srgb,var(--ac) 45%,transparent);background:rgba(255,255,255,.04)}
    .hg-card{margin:12px 0;padding:16px;border-radius:18px;background:#111317;border:1px solid rgba(255,255,255,.08);box-shadow:0 8px 24px rgba(0,0,0,.28)}
    .hg-head{display:flex;gap:12px;align-items:center;margin-bottom:10px}
    .hg-ico{flex:0 0 42px;width:42px;height:42px;border-radius:13px;display:grid;place-items:center;color:var(--ac);background:color-mix(in srgb,var(--ac) 14%,transparent);border:1px solid color-mix(in srgb,var(--ac) 38%,transparent)}
    .hg-ico svg{width:22px;height:22px}
    .hg-titles h3{margin:0;font-size:16.5px;font-weight:700;color:#fff7e3}
    .hg-titles p{margin:2px 0 0;font-size:12.5px;color:#b8ad94}
    .hg-steps{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:8px}
    .hg-steps li{display:flex;align-items:flex-start;gap:10px;font-size:14px;color:#ece2cc}
    .hg-num{flex:0 0 23px;width:23px;height:23px;border-radius:7px;display:grid;place-items:center;font-size:12px;font-weight:800;color:#0b0c0e;margin-top:2px}
    .hg-list{margin:6px 0 0;padding-${isAr?"right":"left"}:18px;display:grid;gap:6px;font-size:14px;color:#ece2cc}
    .hg-link{display:inline-flex;align-items:center;justify-content:center;gap:6px;margin-top:12px;padding:10px 14px;border-radius:12px;text-decoration:none;font-size:13.5px;font-weight:700;color:#0b0c0e;background:var(--ac)}
    .hg-note{margin-top:10px;padding:11px 12px;border-radius:12px;font-size:13px;color:#f3e7cb;background:color-mix(in srgb,var(--ac) 10%,transparent);border-${isAr?"right":"left"}:3px solid var(--ac)}
    .hg-badges{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
    .hg-badges span{font-size:11.5px;font-weight:600;color:#ded2b7;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08)}
    .hg-ref{margin-top:16px;border-radius:16px;background:#111317;border:1px solid rgba(255,255,255,.08);overflow:hidden}
    .hg-ref summary{cursor:pointer;padding:14px 16px;font-weight:700;font-size:14.5px;color:#ffefba;list-style:none}
    .hg-ref-list{padding:0 16px 12px}
    .hg-btnrow{display:flex;gap:10px;align-items:center;padding:8px 0;border-top:1px solid rgba(255,255,255,.06);font-size:13.5px;color:#e6dbc2}
    .hg-bi{flex:0 0 30px;text-align:center;font-size:19px}
  </style>
  <div class="hg-wrap" dir="${dir}">
    <div class="hg-top">
      <button type="button" class="hg-close" id="helpClose">${t("→ رجوع","← Back")}</button>
      <span class="hg-ver">Black Stone Fuel · ${typeof APP_VERSION!=="undefined"?APP_VERSION:"v40"}</span>
    </div>
    <div class="hg-hero">
      <h2>${t("دليل استخدام التطبيق","How to Use Black Stone Fuel")}</h2>
      <p>${t("شرح بسيط وواضح لكل ميزة وزرار — بدون أي تعقيد تقني.","A clean, plain-language guide to every feature and button in the app.")}</p>
    </div>
    <nav class="hg-pills" aria-label="${t("أقسام الدليل","Guide sections")}">${pills}</nav>
    ${cards}
    <details class="hg-ref">
      <summary>${t(`مرجع كل الأزرار (${HELP.length} زر) ▾`,`All Buttons Reference (${HELP.length}) ▾`)}</summary>
      <div class="hg-ref-list">${btnRows}</div>
    </details>
  </div>`;
}

document.addEventListener("click",e=>{
  if(e.target.id==="helpClose")return document.querySelector("#help")?.remove();
  if(e.target.closest?.("#navHelp")?.id!=="navHelp"&&e.target.id!=="navHelp")return;
  document.querySelector("#help")?.remove();
  const box=document.createElement("div");box.id="help";
  box.setAttribute("role","dialog");
  box.setAttribute("aria-modal","true");
  box.dir=S.lang==="ar"?"rtl":"ltr";
  box.innerHTML=renderGuideHtml();
  document.body.appendChild(box);
});

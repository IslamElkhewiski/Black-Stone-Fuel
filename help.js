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
["wipeAll","♻️","امسح كل بيانات التطبيق وابدأ من جديد","Erase all app data and start over"],
["gemLabel","📸","صوّر ملصق القيم لنتيجة أدق","Snap the nutrition label for accurate numbers"],
["gemScan","✨","تحليل الصورة بـ Gemini","Analyze photo with Gemini"],
["gemAccept","✅","اعتماد وإضافة نتيجة Gemini","Save and add Gemini result"],
["restaurants","🍔","أكل خارجي — المطعم والمنتج","Eating out — restaurant and item"],
["drinks","☕","شرب من البيت أو من كافيه","Drinks at home or from a cafe"],
["rrKind","🔄","بدّل نوع التسجيل بين مشروب أو أكل/كيك قبل الحفظ","Toggle logging as Drink vs Food / Cake before saving"],
["place","🏷️","اختيار المطعم أو الكافيه من القايمة","Pick a restaurant or cafe from the list"],
["quickPick","✅","اختيار المنتج أو الكومبو الصح","Choose the matching item or combo"],
["spoon","🥄","اختيار نص أو معلقة صغيرة أو كبيرة","Pick half or one teaspoon or tablespoon"],
["showFacts","✅","أكد الوزن وشوف القيم","Confirm the amount and show values"],
["wkPrev","⬅️","عرض الأسبوع السابق","Show the previous week"],
["wkNext","➡️","عرض الأسبوع التالي","Show the next week"],
["quickGo","⚡","دوّر على المنتج جوه المكان اللي اخترته","Find the item at the chosen place"],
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
["fresh","🧹","مسح أكل اليوم","Clear the day's food"],
["resetAsk","🗑️","فتح تأكيد إعادة ضبط أو مسح البيانات","Open reset / clear all data confirmation"],
["resetLogs","🧹","مسح السجلات فقط مع الاحتفاظ بالهدف ومفاتيح API","Clear logs only (keep target & API keys)"],
["resetAll","⚠️","إعادة ضبط كاملة ومسح كل بيانات التطبيق","Full reset (clear all app data)"],
["resetCancel","✖️","إلغاء عملية المسح","Cancel reset"]];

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
const GUIDE_VERSION="0.1.10";
const GUIDE_DATA=[
  {"id": "new0110", "icon": "food", "accent": "#f0c869", "en": {"title": "New in 0.1.10", "sub": "Every unit shows its weight", "steps": ["⚖️ Pick a unit and see its grams and ounces", "👆 Open What each unit weighs to compare them all"]}, "ar": {"title": "الجديد في 0.1.10", "sub": "كل وحدة ووزنها", "steps": ["⚖️ اختار الوحدة وشوف هي كام جرام وأونصة", "👆 افتح «وزن كل وحدة» عشان تقارن بينهم"]}},
  {"id": "new019", "icon": "scan", "accent": "#5ec8f2", "en": {"title": "New in 0.1.9", "sub": "Pack check and reset", "steps": ["📦 Photo results show one unit and the whole pack", "🔁 Gemini checks its answer a second time", "♻️ Reset the whole app is in Settings", "🧹 This update started the app clean once"]}, "ar": {"title": "الجديد في 0.1.9", "sub": "فحص العبوة والريسيت", "steps": ["📦 نتيجة التصوير بتعرض الوحدة الواحدة والعبوة كلها", "🔁 Gemini بيراجع إجابته مرة تانية", "♻️ زرار ريسيت للتطبيق كله في الإعدادات", "🧹 التحديث ده صفّر التطبيق مرة واحدة"]}},
  {"id": "new018", "icon": "food", "accent": "#f0c869", "en": {"title": "New in 0.1.8", "sub": "Separate meals and sachets", "steps": ["🍽 Each meal and drink has its own numbered list", "➕ Tap Food or Drinks again to start a new one", "🟨 Sugar or sweetener: choose the unit packet (one small sachet)", "📷 Photo scan now uses the weight of one sachet, not 100 g"]}, "ar": {"title": "الجديد في 0.1.8", "sub": "كل وجبة لوحدها والكيس الصغير", "steps": ["🍽 كل وجبة ومشروب ليه قايمة لوحده برقم", "➕ دوس أكل أو شرب تاني عشان تبدأ واحد جديد", "🟨 السكر أو المحلي: اختار الوحدة «كيس صغير»", "📷 التصوير بقى ياخد وزن الكيس الواحد مش 100 جم"]}},
  {"id": "new017", "icon": "start", "accent": "#f0c869", "en": {"title": "New in 0.1.7", "sub": "Collapsible lists", "steps": ["🔥 Today’s calories stay at the top", "👆 Tap a meal to open it, tap again to close", "🧭 Eating out, Week, Target and My days are under More"]}, "ar": {"title": "الجديد في 0.1.7", "sub": "قوايم بتتفتح وتتقفل", "steps": ["🔥 سعرات النهاردة ظاهرة فوق", "👆 دوس على الوجبة تفتح، ودوس تاني تقفل", "🧭 أكل خارجي والأسبوع والهدف وأيامي جوه «المزيد»"]}},
  {"id": "new016", "icon": "start", "accent": "#f0c869", "en": {"title": "New in 0.1.6", "sub": "Colorful PDF report", "steps": ["📊 Add your meals, then open the Final report", "📄 Tap the PDF button to get charts for calories, protein, carbs and fat", "📤 Save or share the file"]}, "ar": {"title": "الجديد في 0.1.6", "sub": "تقرير PDF بالألوان", "steps": ["📊 ضيف وجباتك وافتح التقرير النهائي", "📄 دوس زرار PDF يطلع رسومات للسعرات والبروتين والكارب والدهون", "📤 احفظ الملف أو شاركه"]}},
  {"id": "new015", "icon": "scan", "accent": "#5ec8f2", "en": {"title": "New in 0.1.5", "sub": "Snap the nutrition label", "steps": ["⚠️ When a result says Estimate, a new button appears", "📸 Tap it and photograph the Nutrition Facts label"]}, "ar": {"title": "الجديد في 0.1.5", "sub": "صوّر ملصق القيم", "steps": ["⚠️ لما النتيجة تكون تقديرية هيظهر زرار جديد", "📸 دوس عليه وصوّر جدول القيم الغذائية"]}},
  {"id": "new014", "icon": "scan", "accent": "#5ec8f2", "en": {"title": "New in 0.1.4", "sub": "Photo scan searches the web", "steps": ["📷 The app reads the brand and product name from your photo", "🌐 It looks the product up online and shows where the numbers came from", "⚠️ If marked Estimate, snap the nutrition label"]}, "ar": {"title": "الجديد في 0.1.4", "sub": "التصوير بقى يدوّر على النت", "steps": ["📷 التطبيق بيقرا الماركة واسم المنتج من الصورة", "🌐 بيدوّر عليه على النت ويقولك الأرقام جاية منين", "⚠️ لو مكتوب تقدير، صوّر ملصق القيم الغذائية"]}},
  {"id": "new013", "icon": "scan", "accent": "#5ec8f2", "en": {"title": "New in 0.1.3", "sub": "Gemini photo scan fixes", "steps": ["📷 Fixed consecutive & repeated photo scans (cancels stale requests instead of dropping new photos).", "🧠 Added multi-model fallback (404 / 429 / 5xx), white backdrop for transparent PNGs, HEIC notice, and multi-item plate JSON parsing.", "🖼️ Restored the corrupted header WebP logo so it displays crisply everywhere."], "badges": ["0.1.3", "Photo Fix"]}, "ar": {"title": "الجديد في 0.1.3", "sub": "إصلاح شامل لتصوير وبحث الصور بـ Gemini", "steps": ["📷 تم إصلاح مشكلة الصور المتتالية أو إعادة اختيار نفس الصورة (إلغاء الطلب القديم بدل تجاهل الصورة الجديدة).", "🧠 إضافة fallback بين موديلات Gemini عند 404/429/5xx، خلفية بيضاء للصور الشفافة، رسالة واضحة لصور HEIC، ودعم قراءة أطباق متعددة الأصناف.", "🖼️ تم إصلاح واسترجاع اللوجو الأساسي في الهيدر ليعمل بوضوح كامل."], "badges": ["0.1.3", "إصلاح الصور"]}},
  {"id": "new012", "icon": "start", "accent": "#65d49c", "en": {"title": "New in 0.1.2", "sub": "Latest update", "steps": ["🧴 Pump unit for syrups, sauces and liquids.", "📏 More units: shot, splash, drop, pinch, scoop, packet, cube, mug, can, bottle, litre, kilo. Each shows where it fits.", "ℹ️ Unit weights are approximate."], "badges": ["Units"]}, "ar": {"title": "الجديد في 0.1.2", "sub": "آخر تحديث", "steps": ["🧴 وحدة البامب للسيرب والصوص والسوايل.", "📏 وحدات أكتر: شوت، دفقة، نقطة، رشة، سكوب، ظرف، مكعب، مج، كانز، إزازة، لتر، كيلو. كل صنف بيظهر له المناسب.", "ℹ️ أوزان الوحدات تقريبية."], "badges": ["الوحدات"]}},
  {"id": "new011", "icon": "start", "accent": "#65d49c", "en": {"title": "New in 0.1.1", "sub": "Latest update", "steps": ["🗑 On the home screen, delete one item, then answer Yes or No.", "➖ Change the amount with − and + on the same row.", "🔎 Item search returns up to 4 matches, or take a photo."], "badges": ["Easy delete"]}, "ar": {"title": "الجديد في 0.1.1", "sub": "آخر تحديث", "steps": ["🗑 في الرئيسية احذف صنف واحد بس، وأكد بأيوه أو لا.", "➖ غيّر الكمية بـ − و + في نفس السطر.", "🔎 البحث بيرجّع لحد 4 نتائج، أو صوّر المنتج."], "badges": ["حذف سهل"]}},
  {"id": "new102", "icon": "start", "accent": "#65d49c", "en": {"title": "New in 0.102", "sub": "Latest update", "steps": ["🔁 Item search retries in three ways before giving up.", "🛠 If it fails, the real Google error is shown. Send a screenshot of it.", "🌐 A button opens a web search for the product."], "badges": ["Search"]}, "ar": {"title": "الجديد في 0.102", "sub": "آخر تحديث", "steps": ["🔁 البحث عن المنتج بيحاول 3 طرق قبل ما يقف.", "🛠 لو فشل بيظهر سبب الخطأ من جوجل. ابعت سكرين شوت بيه.", "🌐 زرار بيفتح بحث عن المنتج على الويب."], "badges": ["البحث"]}},
  {"id": "new101", "icon": "start", "accent": "#65d49c", "en": {"title": "Version 0.101", "sub": "Latest update", "steps": ["🔢 Versions are now written as 0.101, then 0.102, and so on."], "badges": ["Version"]}, "ar": {"title": "إصدار 0.101", "sub": "آخر تحديث", "steps": ["🔢 رقم الإصدار بقى بالشكل 0.101 وبعده 0.102 وهكذا."], "badges": ["الإصدار"]}},
  {"id": "new43", "icon": "start", "accent": "#65d49c", "en": {"title": "New in v43", "sub": "Latest update", "steps": ["✏️ On the summary, tap any item to edit it, × to remove, or add another.", "✅ Enter the amount, tap OK, then see calories, protein, carbs and fat.", "📅 Weekly report: totals, averages, advice, previous weeks and PDF.", "⚕️ The not-medical-advice note has its own color."], "badges": ["Edit", "Weekly"]}, "ar": {"title": "الجديد في v43", "sub": "آخر تحديث", "steps": ["✏️ في الملخص دوس على أي صنف تعدله، × تشيله، أو ضيف صنف.", "✅ اكتب الكمية ودوس أوكي، وبعدها تظهر السعرات والبروتين والكارب والدهون.", "📅 التقرير الأسبوعي: إجمالي ومتوسط ونصايح وأسابيع سابقة و PDF.", "⚕️ ملاحظة «مش استشارة طبية» بلون مختلف."], "badges": ["تعديل", "أسبوعي"]}},
  {"id": "new42", "icon": "start", "accent": "#65d49c", "en": {"title": "New in v42", "sub": "Latest update", "steps": ["🥄 Quantity screen: ½ or 1 teaspoon / tablespoon buttons, with the weight in grams."], "badges": ["Spoons"]}, "ar": {"title": "الجديد في v42", "sub": "آخر تحديث", "steps": ["🥄 في شاشة الكمية: أزرار نص أو معلقة صغيرة وكبيرة، ومعاها الوزن بالجرام."], "badges": ["المعلقة"]}},
  {"id": "new41", "icon": "start", "accent": "#65d49c", "en": {"title": "What's new in v41", "sub": "Latest update", "steps": ["🍔 Full restaurant menus are gone: pick or type a place, type the item, tap Find item.", "🍟 Sizes and combo options appear to choose from.", "📷 You can take or upload a photo of the item.", "🏠 Home drinks are back: coffee, milk, sugar, chocolate, juice and extras, by spoon or gram."], "badges": ["Fast add", "Home drinks"]}, "ar": {"title": "الجديد في v41", "sub": "آخر تحديث", "steps": ["🍔 اتشالت منيوهات المطاعم الكاملة: اختار المكان أو اكتبه، اكتب المنتج، ودوس هات المنتج.", "🍟 الأحجام واختيارات الكومبو بتظهر تختار منها.", "📷 تقدر تصوّر المنتج أو ترفع صورته.", "🏠 مشروبات البيت رجعت: قهوة ولبن وسكر وشوكولاتة وعصاير وإضافات، بالمعلقة أو الجرام."], "badges": ["إضافة سريعة", "مشروبات البيت"]}},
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
  {"id": "photoscan", "icon": "scan", "accent": "#5ec8f2", "en": {"title": "Photo scan", "sub": "From photo to calories", "steps": ["1️⃣ Add your Gemini key in Settings.", "2️⃣ Photograph the front of the product with its name clear.", "3️⃣ Check the source line: label, Open Food Facts, Google Search or Estimate.", "4️⃣ If it says Estimate, tap Snap nutrition label.", "✅ Set the amount, then Save & Add to Meal."], "badges": ["Gemini", "Label"]}, "ar": {"title": "التصوير", "sub": "من الصورة للسعرات", "steps": ["1️⃣ ضيف مفتاح Gemini من الإعدادات.", "2️⃣ صوّر وش المنتج والاسم باين.", "3️⃣ شوف سطر المصدر: الملصق أو Open Food Facts أو بحث جوجل أو تقدير.", "4️⃣ لو مكتوب تقدير، دوس صوّر ملصق القيم.", "✅ ظبط الكمية وبعدين حفظ وإضافة للوجبة."], "badges": ["Gemini", "الملصق"]}},
  {"id": "units", "icon": "food", "accent": "#f0c869", "en": {"title": "What the units mean", "sub": "Sachet, spoon, cup in grams", "steps": ["🟨 Small sachet: sugar about 4 g (15 kcal), sweetener about 1 g (0 to 4 kcal).", "🥄 Teaspoon: 5 ml, sugar about 4 g. Tablespoon: 15 ml, sugar about 12 g.", "☕ Cup: 240 ml. Fluid ounce: 30 ml. Ounce: 28 g.", "📦 Big bag: one serving is on the label. Whole pack is all of it.", "🔢 1 oz = 28.35 g. 1 lb = 453.6 g = 16 oz.", "⚖️ A kitchen scale in grams is the most accurate."], "badges": ["g", "ml"]}, "ar": {"title": "يعني إيه الوحدات", "sub": "الكيس والمعلقة والكوباية بالجرام", "steps": ["🟨 الكيس الصغير: السكر حوالي 4 جم (15 سعرة)، والمحلي حوالي 1 جم (من 0 لـ 4 سعرات).", "🥄 المعلقة الصغيرة: 5 مللي، والسكر فيها حوالي 4 جم. الكبيرة: 15 مللي، والسكر حوالي 12 جم.", "☕ الكوباية: 240 مللي. الأونصة السائلة: 30 مللي. الأونصة: 28 جم.", "📦 الكيس الكبير: الحصة مكتوبة على الملصق، والعبوة كلها يعني الكيس كله.", "🔢 1 أونصة = 28.35 جم. 1 رطل (باوند) = 453.6 جم = 16 أونصة.", "⚖️ أدق حاجة ميزان مطبخ بالجرام."], "badges": ["جم", "مل"]}},
  {"id": "restaurants", "icon": "food", "accent": "#f0a44b", "en": {"title": "Eating out", "sub": "Place + item, no full menus", "steps": ["1️⃣ Pick a restaurant or type its name.", "2️⃣ Type the item, or add a photo.", "3️⃣ Choose the right size or combo.", "✅ Check calories and add it to your day."], "badges": ["Combos", "Photo"]}, "ar": {"title": "أكل خارجي", "sub": "المكان + المنتج من غير منيو كامل", "steps": ["1️⃣ اختار المطعم أو اكتب اسمه.", "2️⃣ اكتب المنتج أو صوّره.", "3️⃣ اختار الحجم أو الكومبو الصح.", "✅ راجع السعرات وضيفه ليومك."], "badges": ["كومبو", "صورة"]}},
  {"id": "drinks", "icon": "drink", "accent": "#c59bff", "en": {"title": "Drinks & Cafes", "sub": "At home or from a cafe", "steps": ["🏠 Home drinks: pick the type, then spoon, half spoon, grams or ml.", "☕ Cafe: pick or type it, type the drink or add a photo, choose the match.", "✅ Choose drink or food/cake before saving."], "badges": ["Home", "Cafe"]}, "ar": {"title": "شرب وكافيهات", "sub": "من البيت أو من كافيه", "steps": ["🏠 مشروبات البيت: اختار النوع وبعدين معلقة أو نص معلقة أو جرام أو مل.", "☕ كافيه: اختاره أو اكتبه، اكتب المشروب أو صوّره، واختار الصح.", "✅ حدد مشروب ولا أكل/كيك قبل الحفظ."], "badges": ["البيت", "كافيه"]}},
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
        "Tap Check & Save — item search and AI photo scan turn on immediately!"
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
        "اضغط فحص وحفظ — وكده البحث عن المنتجات وتصوير الأكل بالـ AI يشتغلوا فورًا!"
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
      <span class="hg-ver">Black Stone Fuel · ${typeof APP_VERSION!=="undefined"?APP_VERSION:"0.1.4"}</span>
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

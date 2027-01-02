const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";"),n=v=>Math.max(0,+v||0),R=Math.round;
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
let S={units:"us",v:2,kg:0,lang:"en",target:0,sex:"male",days:{}},step="home",date=day(),D=null,busy=0,src=[],undo=null,offRes=[],offErr="",fbPrev="";
const APP_VERSION="0.1.14",APP_BUILD="2027-01-02 12:43 UTC",APP_BUILD_ISO="2027-01-02T12:43:00Z",SW_CACHE="bsfuel-0.1.14",LAST_CHECK_STORE="bsfuel_last_check";
let resetConfirm=0,weekOff=0,restFromTray=0,upState="ok",localRes=[],offBusy=0,offStatus="",fbUrl="",restChain="",restCustom="",restMenu=null,restMenuFilter="",restMenuCat="all",restEstBusy=0,restEstErr="",restSel=null,restUnit="serving",restBaseG=0,restLogKind="food",drinkChain="",drinkCustom="",drinkMenu=null,drinkMenuFilter="",drinkMenuCat="all",drinkEstBusy=0,drinkEstErr="",gemCheckBusy=0,gemCheckMsg="",gemCheckOk=0,grPortion="serving",grMult=1,usdaQ="",usdaRes=[],usdaMsg="",usdaErr="",usdaBusyUi=0;
const isOnline=()=>typeof navigator==="undefined"?true:navigator.onLine!==false;
const validPic=v=>/^data:image\/jpeg;base64,[\w+\/=]+$/.test(v);
const buildBackup=(withPics=true)=>{const out=JSON.parse(JSON.stringify(S));if(withPics&&Object.keys(PICS).length){const cleanPics={};for(const k in PICS)if(validPic(PICS[k]))cleanPics[k]=PICS[k];if(Object.keys(cleanPics).length)out.pics=cleanPics}if(typeof loadCombos==="function"){const cb=loadCombos();if(cb.length)out.combos=cb}delete out.aiKey;delete out.apiKey;delete out.geminiKey;delete out.bsfuel_gemini_key;delete out.bsfuel_gemini_auto;delete out.bsfuel_gemini_verified;delete out.bsfuel_usda_key;return out};
const T=(a,e)=>S.lang=="ar"?a:e;
const U={g:["جرام","g"],ml:["مللي","ml"],tsp:["معلقة صغيرة","tsp"],tbsp:["معلقة كبيرة","tbsp"],cup:["كوباية","cup"],piece:["قطعة / كيس","piece / packet"],spray:["رشة (بخة)","spray"],bag:["كيس","sachet / bag"],oz:["أونصة","oz"],lb:["رطل (باوند)","lb"],floz:["أونصة سائلة","fl oz"],pump:["بامب (بخة)","pump"],shot:["شوت","shot"],splash:["دفقة سايلة","splash"],drop:["نقطة","drop"],pinch:["رشة صغيرة","pinch"],scoop:["سكوب","scoop"],packet:["كيس صغير","packet"],cube:["مكعب","cube"],mug:["مج","mug"],can:["كانز","can"],bottle:["إزازة","bottle"],l:["لتر","L"],kg:["كيلو","kg"]};
const COOK={none:["من غير طبخ","No cooking"],boil:["مسلوق","Boiled"],grill:["مشوي","Grilled"],oven:["فرن / إير فراير","Oven / air fryer"],stew:["مطبوخ على النار","Stewed"],fry:["مقلي (سجل الزيت اللي اتشرب)","Fried (log absorbed oil)"]};
const IC={food:"M6 3v5a3 3 0 0 0 6 0V3M9 3v18M17 21V3c-3 2-4 7-3 10h3",drink:"M7 9h10l-1 12H8zM6 6h12v3H6zM10 6V3h4v3M8 14h8",week:"M4 21V13h3v8M10.500 21V8h3v13M17 21V3h3v18",target:"M12 3a9 9 0 1 0 9 9M12 8a4 4 0 1 0 4 4M12 12l8-8M16 3.500V8h4.500",report:"M8 4H5v17h14V4h-3M8 3h8v4H8zM8 14l3 3 5-6",cam:"M3 8h4l2-3h6l2 3h4v12H3zM12 10a3.500 3.500 0 1 0 .100 0",pic:"M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M16 8h.100",days:"M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M8 14h2M14 14h2M8 18h2",save:"M12 3v12M7 10l5 5 5-5M4 17v4h16v-4"};
const FILL={food:"M6 3h6v5a3 3 0 0 1-6 0zM14 13c-1-3 0-8 3-10v10z",drink:"M7 13h10l-.700 8H7.700zM6 6h12v3H6z",week:"M4 13h3v8H4zM10.500 8h3v13h-3zM17 3h3v18h-3z",target:"M12 8a4 4 0 1 0 4 4h-4z",report:"M5 4h14v17H5z",cam:"M3 8h18v12H3z",pic:"M3 17l6-6 5 5 3-3 4 4v3H3z",days:"M4 5h16v5H4z",save:"M4 17h16v4H4z"};
const ic=k=>`<span class="badge"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path class="soft" d="${FILL[k]}"/><path d="${IC[k]}"/></svg></span>`;
const CAT={"drink":[],"food":[["بروتين","Protein","لحمة مفرومة 10%|Ground beef 10%|176|20|0|10|.95|110|g;لحمة مفرومة 20%|Ground beef 20%|254|17.2|0|20|.95|110|g;لحمة قليلة الدهن|Lean beef|150|22|0|6|1|100|g;ضاني|Lamb|282|17|0|23|1|100|g;كبدة|Liver|135|20.4|3.9|3.6|1|100|g;سجق|Sausage|300|14|2|26|1|50|piece;صدور فراخ|Chicken breast|120|22.5|0|2.6|1|150|g;ورك من غير جلد|Thigh skinless|121|19.7|0|4.1|1|100|g;فراخ بالجلد|Chicken with skin|215|18.6|0|15.1|1|120|g;ديك رومي|Turkey breast|114|23.3|0|2.3|1|100|g;بلطي|Tilapia|96|20.1|0|1.7|1|120|g;سلمون|Salmon|208|20.4|0|13.4|1|120|g;جمبري|Shrimp|85|20.1|0|0.5|1|100|g;تونة في مية|Tuna in water|86|19.4|0|1|1|140|g;تونة في زيت|Tuna in oil|198|29.1|0|8.2|1|140|g;بيضة|Egg|143|12.6|0.7|9.5|1|50|piece;بياض بيض|Egg white|52|10.9|0.7|0.2|1|33|piece"],["نشويات","Carbs","رز (ني)|Rice raw|365|7.1|80|0.7|.85|45|g;رز (مطبوخ)|Rice cooked|130|2.7|28.2|0.3|.8|158|g;مكرونة (ني)|Pasta raw|371|13|74.7|1.5|.45|80|g;برغل (ني)|Bulgur raw|342|12.3|75.9|1.3|.75|40|g;شوفان|Oats|389|16.9|66.3|6.9|.4|40|g;بطاطس|Potato|77|2|17.5|0.1|.7|170|g;بطاطا|Sweet potato|86|1.6|20.1|0.1|.7|150|g;توست|Toast|265|9|49|3|.3|30|piece"],["خضار","Vegetables","خضار مشكل|Mixed veg|65|3|13|.5|.6|100|g;طماطم|Tomato|18|0.9|3.9|0.2|.95|120|piece;خيار|Cucumber|15|0.7|3.6|0.1|.6|100|piece;بصل|Onion|40|1.1|9.3|0.1|.7|110|piece;توم|Garlic|149|6.4|33.1|0.5|.6|3|piece;فلفل|Pepper|20|0.9|4.6|0.2|.5|120|piece;كوسة|Zucchini|17|1.2|3.1|0.3|.6|200|g;باذنجان|Eggplant|25|1|5.9|0.2|.5|250|g;بسلة|Peas|81|5.4|14.4|0.4|.65|80|g;فاصوليا خضرا|Green beans|31|1.8|7|0.2|.5|100|g;جزر|Carrot|41|0.9|9.6|0.2|.6|60|piece;بامية|Okra|33|1.9|7.5|0.2|.5|100|g;سبانخ|Spinach|23|2.9|3.6|0.4|.3|100|g;بروكلي|Broccoli|34|2.8|6.6|0.4|.4|100|g;خس|Lettuce|17|1.2|3.3|0.3|.2|100|g"],["بقوليات وألبان","Legumes & dairy","عدس (ني)|Lentils raw|352|24.6|63.4|1.1|.85|50|g;حمص مسلوق|Chickpeas|164|8.9|27.4|2.6|.7|100|g;فاصوليا بيضا مسلوقة|White beans|139|9.7|25.1|0.3|.8|100|g;زبادي|Yogurt|61|3.5|4.7|3.2|1.03|170|g;زبادي يوناني|Greek yogurt|59|10.2|3.6|0.4|1.05|170|g;قريش|Cottage cheese|98|11.1|3.4|4.3|1|100|g;جبنة بيضا|White cheese|264|14.2|4.1|21.3|1|30|g;موتزاريلا|Mozzarella|300|22.2|2.2|22.4|.5|30|g"],["أكلات جاهزة","Dishes","شاورما فراخ (ساندوتش)|Chicken shawarma|230|13|22|10|1|250|piece;كباب وكفتة|Kebab & kofta|250|18|3|19|1|200|g;بيتزا (شريحة)|Pizza slice|266|11|33|10|.6|107|piece;برجر|Burger|254|13|24|12|1|220|piece;بطاطس محمرة|French fries|312|3.4|41|15|.5|120|g"],["فاكهة","Fruit","موز|Banana|89|1.1|22.8|0.3|.95|118|piece;تفاح|Apple|52|0.3|13.8|0.2|.8|180|piece;برتقال|Orange|47|0.9|11.8|0.1|.8|130|piece;بلح|Date|282|2.5|75|0.4|.8|8|piece;بطيخ|Watermelon|30|0.6|7.5|0.1|.6|300|g;عنب|Grapes|69|0.7|18.1|0.2|.7|100|g;مانجا|Mango|60|0.8|15|0.4|.8|200|piece;فراولة|Strawberry|32|0.7|7.7|0.3|.6|150|g"],["زيوت ودهون","Oils & fats","زيت أفوكادو|Avocado oil|884|0|0|100|.91|14|tbsp;زيت زيتون|Olive oil|884|0|0|100|.91|14|tbsp;زيت ذرة|Corn oil|900|0|0|100|.92|14|tbsp;زيت عباد الشمس|Sunflower oil|884|0|0|100|.92|14|tbsp;زيت جوز هند|Coconut oil|892|0|0|99.1|.92|14|tbsp;سمنة|Ghee|876|0.3|0|99.5|.91|14|tbsp;زبدة|Butter|717|0.8|0.1|81.1|.95|14|tbsp"],["صوص وإضافات","Sauces & extras","مايونيز|Mayonnaise|680|1|0.6|74.8|.95|14|tbsp;كاتشب|Ketchup|101|1|27.4|0.1|1.15|17|tbsp;صلصة طماطم|Tomato paste|82|4.3|18.9|0.5|1.1|16|tbsp;مكسرات|Nuts|607|20|21|54|.55|28|g;زيتون|Olives|115|0.8|6.3|10.7|.6|4|piece;ملح وتوابل|Salt & spices|0|0|0|0|.6|2|tsp"]]};
for(const k in CAT)CAT[k]=CAT[k].map(c=>({ar:c[0],en:c[1],items:c[2].split(";").map(r=>{const[ar,en,K,p,cc,f,d,pc,u]=r.split("|");return{ar,en,k:+K,p:+p,c:+cc,f:+f,d:+d,pc:+pc,u}})}));
const MORE={food:{0:"لحمة بتلو|Veal beef|172|24|0|8|1|100|g;ريش ضاني|Lamb chops|372|14.5|0|34.4|1|100|g;كفتة مشوية|Grilled beef kofta|250|18|3|19|1|80|piece;بط|Duck|404|11.5|0|39.3|1|150|g;أجنحة فراخ|Chicken wings|191|17.5|0|12.8|1|35|piece;ماكريل|Mackerel fish|205|18.6|0|13.9|1|150|g;سردين معلب|Sardine fish|208|24.6|0|11.4|1|100|g;كاليماري|Calamari fish|92|15.6|3.1|1.4|1|100|g;بيضة مسلوقة|Boiled egg|155|12.6|1.1|10.6|1|50|piece",1:"رز بسمتي (مطبوخ)|Basmati rice cooked|121|3.5|25|.4|.8|158|g;رز بني (مطبوخ)|Brown rice cooked|123|2.7|25.6|1|.8|158|g;رز بالشعرية (مطبوخ)|Vermicelli rice cooked|160|3|30|3|.8|160|g;شعرية (ني)|Vermicelli pasta raw|371|13|74.7|1.5|.5|50|g;مكرونة (مطبوخة)|Pasta cooked|158|5.8|30.9|0.9|.6|140|g;إندومي (كيس)|Instant noodles pasta|450|9|60|19|.4|75|bag;عيش أسمر|Brown bread|252|12.4|42.7|3.5|.3|32|piece;تورتيلا|Tortilla bread|310|8|52|8|.5|60|piece;كينوا (مطبوخة)|Quinoa cooked|120|4.4|21.3|1.9|.8|185|g"}};
const HOME_DRINKS=[["قهوة وشاي","Coffee & tea","قهوة سادة|Black coffee|1|0.1|0|0|1|240|ml;إسبريسو|Espresso|9|0.1|1.7|0.2|1|30|ml;قهوة تركي|Turkish coffee|2|0.1|0.3|0|1|80|ml;نسكافيه (بودرة)|Instant coffee powder|353|12|75|0.5|.25|2|tsp;نسكافيه 3 في 1|3-in-1 coffee mix|440|3|75|14|.5|18|g;مبيض قهوة|Coffee creamer powder|546|4.8|55|35|.4|3|tsp;شاي|Black tea|1|0|0.3|0|1|240|ml;شاي أخضر|Green tea|1|0.2|0|0|1|240|ml"],
["لبن","Milk","لبن كامل الدسم|Whole milk|61|3.2|4.8|3.3|1.03|240|ml;لبن 2%|2% milk|50|3.3|4.8|2|1.03|240|ml;لبن خالي الدسم|Skim milk|34|3.4|5|0.1|1.03|240|ml;لبن لوز|Almond milk unsweetened|15|0.6|0.6|1.2|1.02|240|ml;لبن شوفان|Oat milk|48|1|6.6|2.1|1.03|240|ml;لبن مكثف محلى|Condensed milk|321|7.9|54|8.7|1.3|20|tbsp;نص ونص|Half and half|131|3|4.3|11.5|1.01|15|tbsp;لبن بودرة|Milk powder|496|26|38|27|.5|8|tbsp"],
["سكر وتحلية","Sweeteners","سكر|Sugar|387|0|100|0|.85|4|tsp;سكر بني|Brown sugar|380|0|98|0|.9|4|tsp;عسل|Honey|304|0.3|82|0|1.42|21|tbsp;سيرب فانيليا|Vanilla syrup|260|0|65|0|1.25|15|tbsp;محلي دايت|Zero-calorie sweetener|0|0|0|0|.5|1|tsp"],
["شوكولاتة وبودرة","Chocolate & powders","كاكاو خام|Cocoa powder|228|20|21|10|.45|5|tbsp;بودرة شوكولاتة سخنة|Hot chocolate mix|400|5|80|8|.55|28|g;صوص شوكولاتة|Chocolate syrup|279|2|65|1|1.3|20|tbsp;ماتشا|Matcha powder|324|30|39|5|.4|2|tsp;بروتين واي|Whey protein powder|400|80|8|6|.45|30|g"],
["عصاير وساقع","Juice & soft drinks","عصير برتقان|Orange juice|45|0.7|10|0.2|1.04|240|ml;عصير تفاح|Apple juice|46|0.1|11|0.1|1.04|240|ml;عصير مانجا|Mango nectar|51|0.1|13|0.1|1.05|240|ml;كولا|Cola|42|0|10.6|0|1.04|355|ml;مشروب طاقة|Energy drink|45|0|11|0|1.04|250|ml"],
["إضافات","Extras","كريمة مخفوقة|Whipped cream|257|3.2|12.5|22|.3|15|tbsp;كريمة طبخ تقيلة|Heavy cream|340|2.8|2.8|36|1|15|tbsp;قرفة|Cinnamon|247|4|81|1.2|.56|2|tsp;مية|Water|0|0|0|0|1|240|ml"]];
CAT.drink=HOME_DRINKS.map(c=>({ar:c[0],en:c[1],items:c[2].split(";").map(r=>{const[ar,en,K,p,cc,f,d,pc,u]=r.split("|");return{ar,en,k:+K,p:+p,c:+cc,f:+f,d:+d,pc:+pc,u}})}));
for(const k in MORE)for(const i in MORE[k])CAT[k][i].items.push(...MORE[k][i].split(";").map(r=>{const[ar,en,K,p,c,f,d,pc,u]=r.split("|");return{ar,en,k:+K,p:+p,c:+c,f:+f,d:+d,pc:+pc,u}}));
const SUB={"food0":[["لحمة","Meat",/beef|lamb|liver|sausage/i],["فراخ وطيور","Poultry",/chicken|thigh|turkey|duck/i],["سمك","Seafood",/fish|tilapia|salmon|shrimp|tuna/i],["بيض","Eggs",/egg/i]],"food1":[["رز","Rice",/rice/i],["مكرونة","Pasta",/pasta/i],["عيش","Bread",/bread|roll|toast/i],["تانية","Other",/potato|oats|bulgur|quinoa/i]]};
CAT.food[7].items.push(..."كمون|Cumin spice|375|17.8|44.2|22.3|.42|2|spray;فلفل أسود|Black pepper spice|251|10.4|64|3.3|.46|2|spray;بابريكا|Paprika spice|282|14.1|54|12.9|.46|2|spray;شطة|Chili spice|282|13.5|49.7|14.3|.46|2|spray;كركم|Turmeric spice|312|9.7|67.1|3.2|.6|3|spray;كزبرة ناشفة|Coriander spice|298|12.4|55|17.8|.4|2|spray;بهارات مشكلة|Mixed spice|300|11|55|10|.45|2|spray;مكعب مرقة|Stock cube|240|12|20|12|1|10|piece".split(";").map(r=>{const[ar,en,K,p,c,f,d,pc,u]=r.split("|");return{ar,en,k:+K,p:+p,c:+c,f:+f,d:+d,pc:+pc,u}}));
const uname=(x,u)=>u=="piece"?(/garlic/i.test(x.en)?["فص","clove"]:/baladi|pita|fino/i.test(x.en)?["رغيف","loaf"]:/toast|brown bread|pizza/i.test(x.en)?["شريحة","slice"]:/egg/i.test(x.en)&&!/plant/i.test(x.en)?["بيضة","egg"]:U.piece):U[u];
const unitsFor=x=>{const l=isFat(x)?["spray","tsp","tbsp","g"]:x.u=="ml"||x.u=="cup"?["ml","cup","tbsp","tsp","g"]:/garlic/i.test(x.en)?["piece","g","tsp"]:x.u=="piece"||x.u=="bag"?[x.u,"g"]:x.u=="spray"?["spray","tsp","g"]:x.u=="tsp"||x.u=="tbsp"?["tsp","tbsp","g"]:D.kind=="food"&&x.cat===0?["g"]:["g","tbsp","tsp","cup"];const more=[...(l.includes("g")?["oz","lb"]:[]),...(l.includes("ml")?["floz"]:[])];return Object.fromEntries([...new Set([x.u,...(S.units=="us"?[...more,...l]:[...l,...more]),...extraUnits(x)])].map(u=>[u,uname(x,u)]))};
const weighable=x=>D.kind=="food"&&x.cat===0&&["g","oz","lb"].includes(x.u)&&!/tuna|egg|sardine|pastrami/i.test(x.en);
const START={g:100,ml:200,tsp:1,tbsp:1,cup:1,piece:1,spray:2,bag:1,oz:4,lb:.5,floz:8,pump:2,shot:1,splash:1,drop:5,pinch:1,scoop:1,packet:1,cube:1,mug:1,can:1,bottle:1,l:1,kg:.5};
const oils=()=>CAT.food.find(c=>c.en=="Oils & fats").items;
const isFat=x=>D.kind=="food"&&x.cat===6;
const PREP={raw:["طازج / حبة","Fresh / whole"],salad:["سلطة","Salad"],juice:["عصير","Juice"],blend:["خلاط / سموذي","Blended / smoothie"],boil:["مسلوق","Boiled"],grill:["مشوي","Grilled"],stew:["مطبوخ","Cooked stew"],soup:["شوربة","Soup"],fry:["مقلي","Fried"]};
const prepFor=x=>{if(D.kind!="food"||(x.cat!==2&&x.cat!==5))return null;const n=x.en;
if(x.cat===5)return/date/i.test(n)?["raw","blend"]:["raw","salad","juice","blend"];
if(/cucumber/i.test(n))return["raw","salad","juice"];if(/lettuce/i.test(n))return["raw","salad"];
if(/molokhia|okra|green beans|peas|zucchini|eggplant/i.test(n))return["boil","grill","stew","soup","fry"];
return["raw","salad","boil","grill","stew","soup","fry","juice"]};
const needsCook=()=>D.tray.some(x=>x.cat===0||x.cat===1||x.cat===3);
const expand=()=>{const out=D.tray.filter(x=>x.qty).map(x=>({...x}));const fried=out.find(y=>y.prep=="fry")||(D.cook=="fry"&&out.find(y=>[0,1,3].includes(y.cat)));if(D.kind=="food"&&fried&&!out.some(isFat)){const o=oils()[2];out.push({...o,ar:o.ar+" (تقديري)",en:o.en+" (estimated)",u:"g",qty:R(g(fried)*.1),cat:6})}out.forEach(y=>{if(y.prep&&y.prep!="raw"){y.ar+=` (${PREP[y.prep][0]})`;y.en+=` (${PREP[y.prep][1]})`}});if(D.mix=="yes"&&out[0]){out[0].ar+=" (مخلوط)";out[0].en+=" (mixed)"}return out};
const QUICK={g:[50,100,150,200,250],ml:[100,200,250,330],tsp:[.5,1,2,3],tbsp:[.5,1,2,3],cup:[.5,1,2],piece:[1,2,3,4],spray:[1,2,3,5],bag:[1,2,3,4],oz:[2,4,6,8,12],lb:[.25,.5,1,2],floz:[4,8,12,16],pump:[1,2,3,4,5,6],shot:[1,2,3,4],splash:[1,2,3],drop:[2,5,10],pinch:[1,2,3],scoop:[.5,1,2,3],packet:[1,2,3,4],cube:[1,2,3,4],mug:[.5,1,2],can:[.5,1,2],bottle:[.5,1,2],l:[.25,.5,1],kg:[.25,.5,1]};
// extra units that suit each kind of item
const extraUnits=x=>x.u=="ml"||x.u=="cup"?["splash","shot","pump","mug","can","bottle","l"]:isFat(x)?["pump","ml","pinch"]:x.u=="tsp"||x.u=="tbsp"?(/sugar|sweetener/i.test(x.en)?["packet","cube","pinch","pump","drop"]:x.d>=1||/cream/i.test(x.en)?["pump","splash","shot","ml","drop"]:["pinch","scoop","packet"]):x.u=="spray"?["pinch"]:x.u=="g"?(D.kind=="drink"?["scoop","packet","pinch"]:["kg"]):[];
const LOOK={food:["🍗","🍚","🥦","🫘","🍲","🍌","🫒","🥫"],drink:["☕","🥛","🍬","🍫","🧃","✨"]},HUE=[12,45,110,28,340,55,85,200];
const EMO="chili spice:🌶️;paprika spice:🌶️;stock cube:🧊;black pepper:⚫;turmeric spice:🟡;spice:🌿;shawarma:🌯;eggplant:🍆;egg white:🍳;boiled egg:🥚;egg:🥚;lamb chops:🍖;lamb:🐑;liver:🫀;sausage:🌭;pastrami:🥓;kofta|kebab:🍢;veal:🐄;lean beef:🥩;10%:🍔;20%:🍔;burger:🍔;duck:🦆;turkey:🦃;wings:🍗;thigh:🍗;chicken breast:🐔;chicken with:🍗;calamari:🦑;shrimp:🦐;tuna:🥫;sardine:🥫;salmon:🍣;fish|tilapia:🐟;avocado:🥑;olive oil:🫒;corn oil:🌽;sunflower:🌻;coconut oil:🥥;ghee:🫙;butter:🧈;tahini:🥣;mayonnaise:🥚;ketchup|tomato paste:🥫;nuts:🥜;olives:🫒;salt:🧂;koshari:🥘;stuffed veg:🫑;bechamel:🧆;pizza:🍕;fries:🍟;falafel:🧆;rice:🍚;quinoa:🌾;noodles:🍜;pasta|orzo:🍝;bulgur|freekeh:🌾;oats:🥣;sweet potato:🍠;potato:🥔;pita:🫓;baladi:🫓;tortilla:🌮;toast:🍞;fino:🥖;rusk:🥨;bread:🍞;mixed veg:🥗;tomato:🍅;cucumber:🥒;onion:🧅;garlic:🧄;pepper:🫑;zucchini:🥒;chickpea:🧆;peas:🫛;green beans:🫘;carrot:🥕;molokhia|spinach|okra:🥬;broccoli:🥦;lettuce:🥬;fava|bean|lentil:🫘;chickpea:🧆;greek yogurt:🍦;yogurt:🥛;cottage|white cheese:🧀;mozzarella|cheese:🧀;banana:🍌;apple:🍎;orange:🍊;date:🌴;watermelon:🍉;grapes:🍇;mango:🥭;strawberry:🍓;turkish coffee:☕;3-in-1|instant coffee:🥄;espresso:☕;cappuccino:☕;latte:🥛;mocha:🍫;matcha:🍵;green tea:🍵;herbal:🌿;hibiscus:🌺;iced tea:🧋;karak|milk tea:🫖;tea bag:🫖;coffee:☕;whole milk:🥛;semi:🥛;skim:🥛;lactose:🥛;almond:🌰;oat milk:🌾;soy:🫘;coconut drink:🥥;condensed|milk powder:🥫;milk:🥛;honey:🍯;brown sugar:🟫;sweetener|stevia:💊;sugar cane|sugarcane:🎋;sugar:🍬;cocoa:🍫;chocolate|hazelnut:🍫;cola:🥤;energy:⚡;juice|nectar:🧃;creamer:🥄;cream:🍦;syrup:🍾;cinnamon:🪵;whey:💪".split(";").map(r=>{const[k,e]=r.split(":");return[new RegExp(k,"i"),e]});
const pic=e=>e;
let PICS={};try{PICS=JSON.parse(localStorage.getItem("bsfuel_pics"))||{}}catch(e){}
const own=x=>validPic(PICS[x.en])?`<img class="mine" alt="" src="${PICS[x.en]}">`:"";
const LIVER='<svg class="liv" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="lv" x1="0" y1="0" x2=".6" y2="1"><stop stop-color="#c2604a"/><stop offset=".5" stop-color="#8c3326"/><stop offset="1" stop-color="#4a150f"/></linearGradient></defs><path fill="url(#lv)" d="M4 24C8 12 26 9 40 12c12 2 22 7 20 14-2 8-10 8-17 11-8 3-10 16-21 17C10 55 1 38 4 24z"/><path fill="none" stroke="#e8a08c" stroke-width="1.6" stroke-linecap="round" d="M36 12c-3 9 0 18 7 24"/><path fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round" d="M10 25c4-8 13-10 22-9"/></svg>';
const hit=x=>/liver/i.test(x.en)?LIVER:(EMO.find(m=>m[0].test(x.en))||[0,"🍽"])[1];
const emo=x=>own(x)||realPic(x,hit(x));
// Real food photos (Wikipedia / Wikimedia). The emoji stays when offline or when no photo exists.
const PHOTO_MAP=[["veal","Veal"],["duck","Duck as food"],["chicken wings","Buffalo wing"],["mackerel","Mackerel as food"],["sardine","Sardines as food"],["calamari","Fried calamari"],["rotisserie","Rotisserie chicken"],["sirloin","Sirloin steak"],["vermicelli","Vermicelli"],["instant noodles","Instant noodle"],["brown rice","Brown rice"],["basmati","Basmati"],["brown bread","Brown bread"],["tortilla","Tortilla"],["quinoa","Quinoa"],["bagel","Bagel"],["oatmeal","Oatmeal"],["sourdough","Sourdough"],["cauliflower gnocchi","Gnocchi"],["roasted veg","Roasting"],["avocado$","Avocado"],["cheddar","Cheddar cheese"],["string cheese","String cheese"],["cream cheese","Cream cheese"],["hummus","Hummus"],["burrito","Burrito"],["chicken bake","Casserole"],["protein bar","Protein bar"],["mac and cheese","Macaroni and cheese"],["blueberr","Blueberry"],["raspberr","Raspberry"],["pineapple","Pineapple"],["cumin","Cumin"],["black pepper","Black pepper"],["paprika","Paprika"],["chili spice","Chili powder"],["turmeric","Turmeric"],["coriander","Coriander"],["stock cube","Bouillon cube"],["peanut butter","Peanut butter"],["almond butter","Almond butter"],["almonds","Almond"],["ranch","Ranch dressing"],["bbq","Barbecue sauce"],["syrup","Syrup"],["^protein$","Meat"],["^vegetables$","Vegetable"],["^carbs$","Staple food"],["^oils","Cooking oil"],["^sauces","Sauce"],["^legumes","Legume"],["^dishes","Dish (food)"],["^fruit$","Fruit"],["ground beef|lean beef","Ground beef"],["^lamb","Lamb and mutton"],["^liver","Liver (food)"],["sausage","Sausage"],["chicken breast","Chicken as food"],["thigh|chicken with skin","Roast chicken"],["turkey","Turkey as food"],["tilapia","Tilapia"],["salmon","Salmon as food"],["shrimp","Shrimp and prawn as food"],["tuna","Tuna"],["egg white","Egg white"],["^egg$|boiled egg","Boiled egg"],["^rice","Cooked rice"],["^pasta","Pasta"],["bulgur","Bulgur"],["^oats","Oatmeal"],["sweet potato","Sweet potato"],["french fries","French fries"],["^potato","Potato"],["toast","Toast"],["mixed veg","Mixed vegetables"],["tomato paste","Tomato paste"],["^tomato","Tomato"],["cucumber","Cucumber"],["^onion","Onion"],["^garlic","Garlic"],["^pepper","Bell pepper"],["zucchini","Zucchini"],["eggplant","Eggplant"],["^peas","Pea"],["green bean","Green bean"],["carrot","Carrot"],["okra","Okra"],["spinach","Spinach"],["broccoli","Broccoli"],["lettuce","Lettuce"],["lentil","Lentil"],["chickpea","Chickpea"],["white bean","Navy bean"],["greek yogurt","Strained yogurt"],["^yogurt","Yogurt"],["cottage cheese","Cottage cheese"],["white cheese","Feta"],["mozzarella","Mozzarella"],["shawarma","Shawarma"],["kebab|kofta","Kofta"],["pizza","Pizza"],["^burger","Hamburger"],["banana","Banana"],["^apple$","Apple"],["^orange$","Orange (fruit)"],["^date","Date palm"],["watermelon","Watermelon"],["grapes","Grape"],["^mango$","Mango"],["strawberry","Strawberry"],["olive oil","Olive oil"],["sunflower oil","Sunflower oil"],["coconut oil","Coconut oil"],["corn oil","Corn oil"],["avocado oil","Avocado oil"],["ghee","Ghee"],["^butter$","Butter"],["mayonnaise","Mayonnaise"],["ketchup","Ketchup"],["^nuts","Nut (fruit)"],["^olives","Olive"]].map(m=>[new RegExp(m[0],"i"),m[1]]);
const PHOTO_CACHE="bsfuel_realpics";
let realPics={};try{realPics=JSON.parse(localStorage.getItem(PHOTO_CACHE))||{}}catch(e){}
const safePhoto=u=>/^https:\/\/upload\.wikimedia\.org\/[^"'<>\s]+$/.test(u||"");
const realPic=(x,fallback)=>{const m=PHOTO_MAP.find(m=>m[0].test(x.en));return m?`<span class="rp" data-w="${m[1]}">${fallback}</span>`:fallback};
const photoJobs={};
function fillPhotos(){document.querySelectorAll(".rp:not([data-done])").forEach(async el=>{el.dataset.done=1;const w=el.dataset.w;let u=realPics[w];
  if(!safePhoto(u)){try{photoJobs[w]=photoJobs[w]||fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(w)).then(r=>r.ok?r.json():null);const j=await photoJobs[w];u=j&&j.thumbnail&&j.thumbnail.source;if(!safePhoto(u))return;realPics[w]=u;localStorage.setItem(PHOTO_CACHE,JSON.stringify(realPics))}catch(e){delete photoJobs[w];return}}
  const im=new Image();im.alt="";im.className="mine";im.onload=()=>el.replaceChildren(im);im.src=u})}
if(typeof MutationObserver!=="undefined"&&typeof document!=="undefined"&&document.body){new MutationObserver(fillPhotos).observe(document.body,{childList:true,subtree:true});fillPhotos()}

async function myPhoto(f){const x=D.tray[D.cur];try{const u=URL.createObjectURL(await toJpeg(f)),im=new Image();im.src=u;await im.decode();const c=document.createElement("canvas"),m=Math.min(im.width,im.height);c.width=c.height=160;c.getContext("2d").drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,160,160);URL.revokeObjectURL(u);PICS[x.en]=c.toDataURL("image/jpeg",.8);localStorage.setItem("bsfuel_pics",JSON.stringify(PICS));render()}catch(e){say(T("الصورة ما اتحفظتش.","The photo could not be saved."))}}
const tile=(a,i,emo,title,sub,h,on)=>`<button class="tl ${on?"sel":""}" style="--h:${h}" data-a="${a}" data-i="${i}"><span>${emo}</span><b>${title}</b><small>${sub}</small></button>`;
const dots=at=>`<div class="dots">${[0,1,2,3].map(i=>`<i class="${i<=at?"f":""}"></i>`).join("")}</div>`;
const chosen=()=>D.tray.map((x,i)=>`<div class="row">${btn("edit1",`${hit(x)} ${esc(T(x.ar,x.en))}: ${x.qty} ${T(...uname(x,x.u))} · ${R(sum([x]).k)} ${T("سعرة","kcal")}`,"chip",i)} ${btn("rm","×","chip",i)}</div>`).join("");
const back=to=>btn("w",T("→ رجوع","← Back"),"chip",to);
function listView(){const w=D.w||"cat",c=CAT[D.kind][D.c||0],order=ORDER[D.kind],t=sum(expand());
const total=D.tray.length?`<div class="sum"><b>${R(t.k)} ${T("سعرة","kcal")}</b> · <small>${mac(t)}</small></div>`:"";
if(w=="cat")return`${D.tray.length?"":`<div class="two">${btn("desc",T("📷 صورة / وصف","📷 Photo / describe"),"go")}${btn("openOff",T("🔎 بحث / باركود","🔎 Search / barcode"))}</div>`}${dots(0)}<h2>${D.tray.length?T("ضيف إيه؟","Add what?"):T("ابدأ بإيه؟","Start with?")}</h2><div class="items">${order.map(i=>tile("c",i,D.kind=="food"?realPic(CAT[D.kind][i],LOOK[D.kind][i]):pic(LOOK[D.kind][i]),T(CAT[D.kind][i].ar,CAT[D.kind][i].en),(D.kind=="food"&&i==4?T("اختار المطعم","Pick a restaurant"):CAT[D.kind][i].items.length+T(" صنف"," items")),HUE[i],D.tray.some(x=>x.cat==i))).join("")}</div>${D.tray.length?back("more"):""}${total}`;
if(w=="item"){return`${back("cat")}<h2>${T(c.ar,c.en)}: ${T("اختار","choose")}</h2>${(SUB[D.kind+D.c]||[]).length?`<div class="cats">${[[T("الكل","All")],...SUB[D.kind+D.c].map(g=>[T(g[0],g[1])])].map((g,i)=>btn("sub",g[0],"chip "+((D.sub||0)==i?"on":""),i)).join("")}</div>`:""}<div class="items">${c.items.map((x,j)=>D.sub&&!SUB[D.kind+D.c][D.sub-1][2].test(x.en)?"":tile("addi",j,emo(x),T(x.ar,x.en),"<i>"+x.k+T(" سعرة /100 جم"," kcal /100 g")+"</i><i>"+T("ب ","P ")+x.p+T(" · ك "," · C ")+x.c+T(" · د "," · F ")+x.f+"</i>",HUE[D.c],D.tray.some(y=>y.en==x.en))).join("")}</div><p>${T("مش في القايمة؟ اكتبه أو صوّره:","Not listed? Type it or photograph it:")}</p><div class="own"><input id="own" value="${esc(D.own||"")}" placeholder="${T("اسم الصنف أو الماركة","Item or brand")}">${btn("own",T("ضيف","Add"))}<label class="chip cambtn">📷<input type="file" class="one" accept="image/*"></label></div>${total}`}
const x=D.tray[D.cur];
if(w=="qty"&&x)return`${dots(1)}${back("item")}<h2 style="text-align:center"><span class="hero-emo">${emo(x)}</span><br>${esc(T(x.ar,x.en))}</h2><p>${T("الكمية قد إيه؟","How much?")}</p><div>${(D.kind=="drink"&&x.u=="g"?[.5,1,2,5,10,20]:QUICK[x.u]).map(q=>btn("q",q,"chip "+(x.qty==q?"on":""),q)).join("")}</div>${unitGuide(x)}${"tsp" in unitsFor(x)?`<p>🥄 ${T("بالمعلقة أو البامب","By spoon or pump")}</p><div>${[[.5,"tsp","½ معلقة صغيرة","½ tsp"],[1,"tsp","معلقة صغيرة","1 tsp"],[.5,"tbsp","½ معلقة كبيرة","½ tbsp"],[1,"tbsp","معلقة كبيرة","1 tbsp"],[1,"pump","١ بامب","1 pump"],[2,"pump","٢ بامب","2 pumps"],[3,"pump","٣ بامب","3 pumps"]].filter(o=>o[1] in unitsFor(x)).map(([q,u,ar,en])=>btn("spoon",`${T(ar,en)} <small style="color:inherit">(${+g({...x,u,qty:q}).toFixed(1)} ${T("جم","g")})</small>`,"chip "+(x.u==u&&x.qty==q?"on":""),q+"|"+u)).join("")}</div>`:""}<div class="two"><input type="number" min="0" step="any" class="tq" data-i="${D.cur}" value="${x.qty}" aria-label="${T("الكمية","Quantity")}"><select class="tu" data-i="${D.cur}" aria-label="${T("الوحدة","Unit")}">${opt(unitsFor(x),x.u)}</select></div>${typesFor(x).length?`<h2>${T("نوعها إيه؟","Which type?")}</h2><div style="text-align:center">${typesFor(x).map((t,i)=>btn("type",T(t[0],t[1]),"chip "+(x.en==t[1]?"on":""),i)).join("")}</div>`:""}${prepFor(x)?`<h2>${T("هتاكلها إزاي؟","How will you have it?")}</h2><div>${prepFor(x).map(k=>btn("prep",T(...PREP[k]),"chip "+(x.prep==k?"on":""),k)).join("")}</div>${x.prep=="salad"?`<small>${T("ضيف الزيت أو الصوص من «إضافات».","Add the oil or dressing under additions.")}</small>`:x.prep=="juice"?`<small>${T("العصير سكره بيتحسب سكر حر. لو ضفت سكر، ضيفه من «إضافات».","Juice sugar counts as free sugar. Log any added sugar under additions.")}</small>`:x.prep=="blend"?`<small>${T("ضيف اللبن أو الزبادي أو العسل من «إضافات».","Add milk, yogurt or honey under additions.")}</small>`:""}`:""}${D.shown==[D.cur,x.en,x.qty,x.u,x.cooked].join("|")?factBoxes(sum([x]),g(x)):btn("showFacts",T("أوكي، وريني القيم ✓","OK, show values ✓"),"go")}${x.u=="g"?`<div>${btn("q",T("1 جم","1 g"),"chip "+(x.qty==1?"on":""),1)}${btn("q",T("100 جم","100 g"),"chip "+(x.qty==100?"on":""),100)}${x.srvG?btn("q",T(`1 كيس/حصة (${x.srvG} جم)`,`1 serving/bag (${x.srvG} g)`),"chip "+(x.qty==x.srvG?"on":""),x.srvG):""}</div>`:""}${weighable(x)?`<p>${T("وزنتها إمتى؟","When did you weigh it?")}</p>${btn("weigh",T("ني","Raw"),"chip "+(x.cooked?"":"on"),0)}${btn("weigh",T("بعد الطبخ","Cooked"),"chip "+(x.cooked?"on":""),1)}<p><small>${T("بعد الطبخ الميه بتقل، فبنزود القيم حوالي 35%. دده تقريبي.","Cooking removes water, so values are raised about 35%. Approximate.")}</small></p>`:""}
<label class="chip cambtn">📷 ${T("حط صورتك للصنف ده","Use my own photo for this item")}<input type="file" class="mypic" accept="image/*"></label><div class="swap"><b>${T("مش هو بالظبط؟","Not exactly this?")}</b><label class="go photo">📷 ${T("صوّر اللي معاك أو الملصق","Photograph yours or its label")}<input type="file" class="swapf" accept="image/*"></label><div class="two"><input id="own" value="${esc(D.own||"")}" placeholder="${T("اكتب الماركة أو النوع","Brand or kind")}">${btn("swap",T("دوّر","Search"))}</div></div>
${btn("usdaItem",T("🔄 هات بيانات USDA الرسمية","🔄 Get USDA data"),"chip")}<details><summary>${T("القيم لكل 100 جرام (عدّلها من العلبة)","Values per 100 g (edit from the label)")}</summary><div class="two">${[["k","سعرات","kcal"],["p","بروتين","Protein"],["c","كارب","Carbs"],["f","دهون","Fat"]].map(([k,a,e])=>`<label>${T(a,e)}<input type="number" min="0" step="any" class="val" data-k="${k}" value="${x[k]}"></label>`).join("")}</div></details>${D.fromSum?btn("w",T("تمام، رجوع للملخص ✓","Done, back to summary ✓"),"go","sum"):btn("w",T("التالي","Next"),"go","more")}`;
if(w=="end")return`${back("more")}${D.kind=="food"&&needsCook()?`<h2>${T("طريقة السوا إيه؟","How was it cooked?")}</h2><div>${Object.entries(COOK).map(([k,v])=>btn("cook",T(...v),"chip "+(D.cook==k?"on":""),k)).join("")}</div>${D.cook=="fry"&&!D.tray.some(isFat)?`<p class="warn">${T("ما ضفتش زيت، فهقدّره بـ10% من وزن أول صنف. الأدق تضيفه من الإضافات.","No oil added, so it is estimated at 10% of the first item’s weight. Adding it yourself is more accurate.")}</p>`:""}`:""}<h2>${T("اتخلط مع بعضه؟","Was it mixed together?")}</h2>${btn("mix",T("أيوه","Yes"),"chip "+(D.mix=="yes"?"on":""),"yes")}${btn("mix",T("لا","No"),"chip "+(D.mix=="no"?"on":""),"no")}${btn("w",T("الملخص","Summary"),"go","sum")}${total}`;
if(w=="sum")return`${dots(3)}${back("end")}<h2>${T("الملخص","Summary")}</h2><p class="muted-note">✏️ ${T("دوس على أي صنف تعدله، أو × تشيله","Tap an item to edit it, or × to remove it")}</p>${chosen()}${expand().slice(D.tray.filter(x=>x.qty).length).map(y=>`<div class="row">${esc(line(y))}</div>`).join("")}${btn("w",T("➕ ضيف صنف","➕ Add item"),"chip","cat")}${D.kind=="drink"&&D.at<0?`<div class="cupbox"><p>${T("شربت الكوباية دي كام مرة النهارده؟","How many of this cup today?")}</p>${btn("cups","−","chip",-1)}<b>☕ ${D.cups||1}</b>${btn("cups","+","chip",1)}<p>${T("الإجمالي","Total")}: <b>${R(t.k*(D.cups||1))}</b> ${T("سعرة","kcal")}</p></div>`:""}${total}${btn("lsave",T("ضيفه ليومي ✓","Add to my day ✓"),"go")}`;
return`${dots(2)}<h2>${T("اختياراتك","Your items")}</h2>${chosen()}<h2>${T("في إضافات تانية؟","Any additions?")}</h2><div class="two">${btn("w",T("نعم","Yes"),"go","cat")}${btn("w",T("لا","No"),"go","end")}</div>${total}`}
async function makeThumbDataUrl(file){const u=URL.createObjectURL(await toJpeg(file)),im=new Image();im.src=u;await im.decode();const c=document.createElement("canvas"),m=Math.min(im.width,im.height);c.width=c.height=160;c.getContext("2d").drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,160,160);URL.revokeObjectURL(u);return c.toDataURL("image/jpeg",.8)}
async function scanBarcodeFromFile(file){try{if(!("BarcodeDetector"in window))return zxingScan(file);const det=new BarcodeDetector({formats:["ean_13","ean_8","upc_a","upc_e","code_128"]}),bm=await createImageBitmap(file),res=await det.detect(bm);bm.close?.();return res&&res[0]&&res[0].rawValue?String(res[0].rawValue):zxingScan(file)}catch(e){return zxingScan(file)}}
const isBarcode=q=>/^\d{8,14}$/.test(String(q||"").trim());
const buildOffBarcodeUrl=code=>`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(String(code||"").trim())}.json`;
const buildOffSearchUrl=q=>`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(String(q||"").trim())}&search_simple=1&action=process&json=1&page_size=12&fields=product_name,product_name_en,product_name_ar,brands,code,nutriments,serving_size,serving_quantity,image_small_url`;
function mapOffProduct(p){
  if(!p||!p.nutriments)return null;
  const nu=p.nutriments;
  const rawK=nu["energy-kcal_100g"];
  const rawKj=nu["energy_100g"]??nu["energy-kj_100g"];
  const kcal=n(rawK!==undefined&&rawK!==""&&Number.isFinite(+rawK)?+rawK:(rawKj!==undefined&&rawKj!==""&&Number.isFinite(+rawKj)?+rawKj/4.184:0));
  const pr=n(nu.proteins_100g),ca=n(nu.carbohydrates_100g),fa=n(nu.fat_100g);
  if(!kcal&&!pr&&!ca&&!fa)return null;
  const nm=String(p.product_name_ar||p.product_name||p.generic_name||p.product_name_en||"Product").trim();
  const en=String(p.product_name_en||p.product_name||nm).trim();
  const br=String(p.brands||"").split(",")[0].trim();
  const sq=parseFloat(String(p.serving_quantity||"").replace(",","."));
  const ss=String(p.serving_size||"").trim();
  const sm=ss.match(/(\d+(?:[.,]\d+)?)\s*(?:g|gr|gm|ml)\b/i);
  const srvG=Number.isFinite(sq)&&sq>0?sq:(sm?parseFloat(sm[1].replace(",",".")):(parseFloat(ss)||0));
  const r2=v=>Math.round(v*100)/100,r1=v=>Math.round(v*10)/10;
  const k100=r1(kcal),p100=r1(pr),c100=r1(ca),f100=r1(fa);
  const per1={k:r2(k100/100),p:r2(p100/100),c:r2(c100/100),f:r2(f100/100)};
  const perSrv=srvG>0?{g:r1(srvG),k:r1(k100*srvG/100),p:r1(p100*srvG/100),c:r1(c100*srvG/100),f:r1(f100*srvG/100),label:ss||(r1(srvG)+" g")}:null;
  return{ar:br?`${nm} (${br})`:nm,en:br?`${en} (${br})`:en,k:k100,p:p100,c:c100,f:f100,d:1,pc:srvG>0?r1(srvG):100,srvG:srvG>0?r1(srvG):0,srvLabel:ss||"",per1,per100:{k:k100,p:p100,c:c100,f:f100},perSrv,u:"g",code:String(p.code||""),img:String(p.image_small_url||"")};
}
async function fetchWithTimeout(url,ms=10000){
  const hasAc=typeof AbortController!="undefined";
  const ac=hasAc?new AbortController():null;
  const tm=ac?setTimeout(()=>ac.abort(),ms):null;
  try{return await fetch(url,ac?{signal:ac.signal}:{})}
  catch(e){if(e&&e.name==="AbortError")throw{code:"timeout"};throw e}
  finally{if(tm)clearTimeout(tm)}
}
async function offBarcode(code){
  if(!isOnline())throw{code:"offline"};
  const r=await fetchWithTimeout(buildOffBarcodeUrl(code));
  if(!r.ok)throw{code:"http_"+r.status};
  const j=await r.json();
  if(!j||j.status!==1||!j.product)throw{code:"not_found"};
  const x=mapOffProduct(j.product);
  if(!x)throw{code:"not_found"};
  return x;
}
async function offSearch(q){
  if(!isOnline())throw{code:"offline"};
  const r=await fetchWithTimeout(buildOffSearchUrl(q));
  if(!r.ok)throw{code:"http_"+r.status};
  const j=await r.json();
  return(j.products||[]).map(mapOffProduct).filter(Boolean).slice(0,12);
}
function openFallback(file,targetAt){
  fbPrev="";
  if(fbUrl){try{URL.revokeObjectURL(fbUrl)}catch(e){}fbUrl=""}
  D.fbTarget=targetAt;
  D.fbFile=file;
  D.gemRes=null;
  offRes=[];localRes=[];offErr="";offStatus="";offBusy=0;
  if(file){
    try{fbUrl=URL.createObjectURL(file)}catch(e){fbUrl=""}
    toJpeg(file).then(b=>{
      if(b&&typeof File!="undefined"){
        try{D.fbShareFile=new File([b],"food-photo.jpg",{type:"image/jpeg"})}catch(e){D.fbShareFile=file}
      }
      return makeThumbDataUrl(b||file);
    }).then(u=>{
      fbPrev=u;
      D.pendingPic=u;
      const im=$("#fbPrevImg");
      if(im)im.src=u;
      const sl=$("#savePhotoLink");
      if(sl&&!sl.getAttribute("href"))sl.href=u;
    }).catch(()=>{});
  }
  D.stage="photo_fallback";step="build";render();
}
const offMeta=p=>{const k1=(p.k/100).toFixed(2),srv=p.perSrv?` · ${R(p.perSrv.k)}/${p.perSrv.g}g`:"";return`${p.local?T("قاعدة البيانات","Built-in"):"Open Food Facts"} · ${k1} ${T("سعرة/جم","kcal/g")}${srv} · ${T("ب","P")} ${p.p} · ${T("ك","C")} ${p.c} · ${T("د","F")} ${p.f}`};
function localSearch(q){
  const term=String(q||"").trim().toLowerCase();
  if(!term)return[];
  const out=[];
  for(const kind in CAT)for(const c of CAT[kind])for(const x of c.items){
    if(x.en.toLowerCase().includes(term)||x.ar.includes(term))out.push({...x,local:1,kind});
  }
  return out.slice(0,8);
}
function one(img,at){
  const q=(D.own||"").trim(),ci=D.c||0;
  if(!img&&!q)return say(T("اكتب اسم الصنف.","Type a name."));
  if(img){
    work(T("بفحص الصورة…","Checking photo…"),async d=>{
      if(isOnline()){
        const bc=await scanBarcodeFromFile(img);
        if(bc){
          try{
            const x=part(await offBarcode(bc));
            x.qty=START[x.u];x.cat=ci;
            const old=d.tray[at];
            if(old){x.qty=old.qty;x.u=old.u;d.tray[at]=x}else d.tray.push(x);
            d.cur=old?at:d.tray.length-1;d.w="qty";d.own="";
            say(T(`اتلاقى بالباركود (${bc}). اكتب الكمية.`,`Found by barcode (${bc}). Set the amount.`));
            return;
          }catch(e){}
        }
      }
      openFallback(img,at);
    });
    return;
  }
  D.offQ=q;D.stage="off";offRes=[];localRes=[];offErr="";localRes=localSearch(q);runOffSearch(q);render();
}
let offReqId=0;
async function runOffSearch(q){
  q=String(q||"").trim();
  if(!q){
    offBusy=0;offStatus="";
    offErr=T("اكتب اسم أكلة أو منتج أو باركود الأول.","Type a food name, brand, or barcode first.");
    render();return;
  }
  const myId=++offReqId;
  D.offQ=q;
  localRes=localSearch(q);
  offRes=[];offErr="";
  if(!isOnline()){
    offBusy=0;
    offStatus=localRes.length?T(`أوفلاين — ظاهر ${localRes.length} نتيجة من قاعدة البيانات`,`Offline — showing ${localRes.length} built-in result(s)`):"";
    if(!localRes.length)offErr=T("إنت أوفلاين. جرّب لما النت يرجع.","Offline. Try again when connected.");
    render();return;
  }
  offBusy=1;
  offStatus=T(`⏳ جاري البحث في Open Food Facts…${localRes.length?` (${localRes.length} محلي جاهز)`:""}`,`⏳ Searching Open Food Facts…${localRes.length?` (${localRes.length} local ready)`:""}`);
  render();
  try{
    const online=isBarcode(q)?[await offBarcode(q)]:await offSearch(q);
    if(myId!==offReqId)return;
    offRes=online;
    const tot=localRes.length+offRes.length;
    offStatus=tot?T(`✓ تم العثور على ${localRes.length} محلي + ${offRes.length} أونلاين`,`✓ Found ${localRes.length} built-in + ${offRes.length} online`):"";
    if(!tot)offErr=T("مفيش نتائج. جرّب كلمة تانية أو إنجليزي.","No results found. Try another keyword.");
  }catch(e){
    if(myId!==offReqId)return;
    const msg=e&&e.code==="timeout"?T("البحث أونلاين أخد وقت طويل. جرّب تاني.","Online search timed out. Try again."):why(e);
    if(localRes.length){
      offStatus=T(`ظاهر ${localRes.length} نتيجة محلية (${msg})`,`Showing ${localRes.length} built-in result(s) (${msg})`);
    }else{
      offStatus="";offErr=msg;
    }
  }finally{
    if(myId===offReqId){offBusy=0;render()}
  }
}
const ORDER={food:[0,2,1,6,7,3,4,5],drink:[0,1,2,3,5,4]};
const g=x=>x.qty*({g:1,ml:x.d,tsp:5*x.d,tbsp:15*x.d,cup:240*x.d,piece:x.pc,spray:1,bag:x.pc,oz:28.3495,lb:453.592,floz:29.5735*x.d,pump:10*x.d,shot:30*x.d,splash:15*x.d,drop:.05*x.d,pinch:.3*x.d,scoop:30,packet:x.pc<=30?x.pc:4,cube:4,mug:350*x.d,can:355*x.d,bottle:500*x.d,l:1000*x.d,kg:1000}[x.u]);
const sum=ps=>ps.reduce((a,x)=>{const m=g(x)/100;return{k:a.k+x.k*m,p:a.p+x.p*m,c:a.c+x.c*m,f:a.f+x.f*m}},{k:0,p:0,c:0,f:0});
const part=x=>{const o={ar:String(x.ar||x.en),en:String(x.en||x.ar),k:n(x.k),p:n(x.p),c:n(x.c),f:n(x.f),d:n(x.d)||1,pc:n(x.pc)||100,u:U[x.u]?x.u:"g",qty:n(x.qty)};if(x.cooked!==undefined)o.cooked=!!x.cooked;if(x.rawBase&&typeof x.rawBase==="object")o.rawBase={k:n(x.rawBase.k),p:n(x.rawBase.p),c:n(x.rawBase.c),f:n(x.rawBase.f)};if(Number.isFinite(x.cupBase)&&x.cupBase>0)o.cupBase=x.cupBase;return o};
const meal=m=>({id:String(m.id),kind:m.kind=="drink"?"drink":"food",cook:COOK[m.cook]?m.cook:"none",cups:n(m.cups)||1,time:String(m.time||""),parts:m.parts.map(part)});
function clean(o){const days={};for(const d in o.days)if(/^\d{4}-\d\d-\d\d$/.test(d))days[d]={status:["done","plan"].includes(o.days[d].status)?o.days[d].status:"",meals:o.days[d].meals.map(meal)};return{units:o.units=="metric"?"metric":"us",v:2,kg:n(o.kg),lang:o.v==2&&o.lang=="ar"?"ar":"en",target:n(o.target),sex:o.sex=="female"?"female":"male",days}}
const load=k=>{const v=localStorage.getItem(k);return v?clean(JSON.parse(v)):null};
const save=()=>{try{const old=localStorage.getItem("bsfit2");if(old){try{JSON.parse(old);localStorage.setItem("bsfit2_prev",old);if(localStorage.getItem("bsfit2_date")!=day()){localStorage.setItem("bsfit2_day",old);localStorage.setItem("bsfit2_date",day())}}catch(e){}}const now=JSON.stringify(S);localStorage.setItem("bsfit2",now);if(!localStorage.getItem("bsfit2_prev"))localStorage.setItem("bsfit2_prev",now)}catch(e){say(T("الحفظ ما تمش.","Could not save."))}};
let recovered=0;
try{const found=load("bsfit2");if(found)S=found;else{const o=JSON.parse(localStorage.getItem("bsfit"));if(o){S.target=n(o.target);S.sex=o.sex;for(const e of o.log){const d=S.days[e.date]||={status:o.closed[e.date]?"done":"",meals:[]};d.meals.push({id:e.id,kind:"food",cook:"none",parts:[{ar:e.name,en:e.name,k:e.k,p:e.p,c:e.c,f:e.f,d:1,pc:100,u:"piece",qty:1}]})}S=clean(S);save()}}}catch(e){for(const key of["bsfit2_prev","bsfit2_day"]){try{const b=load(key);if(b){S=b;recovered=1;break}}catch(x){}}try{localStorage.setItem("bsfit2_bad",localStorage.getItem("bsfit2"))}catch(x){}}
const say=t=>$("#msg").textContent=t;
const get=(d=date)=>S.days[d]||{status:"",meals:[]},make=()=>S.days[date]||={status:"",meals:[]};
const total=d=>sum(get(d).meals.flatMap(m=>m.parts)),floor=()=>S.sex=="female"?1200:1500;
const mac=t=>T(`بروتين ${R(t.p)}، كارب ${R(t.c)}، دهون ${R(t.f)} جم`,`Protein ${R(t.p)}, carbs ${R(t.c)}, fat ${R(t.f)} g`);
const btn=(a,t,c="",i="")=>`<button class="${c}" data-a="${a}" data-i="${esc(i)}">${t}</button>`;
const opt=(o,v)=>Object.entries(o).map(([k,t])=>`<option value="${k}" ${k==v?"selected":""}>${T(...t)}</option>`).join("");
const line=x=>`${T(x.ar,x.en)}: ${x.qty} ${T(...uname(x,x.u))} (${R(g(x))} ${T("جم","g")}، ${R(sum([x]).k)} ${T("سعرة","kcal")})`;
const mno=m=>{const i=get().meals.filter(z=>z.kind==m.kind).indexOf(m);return i<0?"":" "+(i+1)};
const mname=m=>T(m.kind=="drink"?"مشروب":"أكل",m.kind=="drink"?"Drink":"Food")+mno(m)+(m.kind=="drink"&&m.cups>1?` (× ${m.cups})`:"")+(m.kind=="food"&&m.cook!="none"?` (${T(...COOK[m.cook])})`:"");
const counted=d=>get(d).meals.length&&(get(d).status=="done"||(d<day()&&get(d).status!="plan"));
const wk=()=>[-6,-5,-4,-3,-2,-1,0].map(o=>day(o-7*weekOff));
const weekSum=()=>{const d=wk().filter(counted);return{n:d.length,t:sum(d.flatMap(x=>get(x).meals.flatMap(m=>m.parts)))}};
const factBoxes=(v,grams)=>`<div class="facts">${[["k","🔥","سعرة","kcal"],["p","🥩","بروتين جم","Protein g"],["c","🍞","كارب جم","Carbs g"],["f","🥑","دهون جم","Fat g"]].map(([k,i,a,e])=>`<div><span>${i}</span><b>${R(v[k])}</b><small>${T(a,e)}</small></div>`).join("")}</div>${grams?`<p class="muted-note">${T("الوزن","Weight")}: ${R(grams)} ${T("جم","g")}</p>`:""}`;
const DISC=()=>T("ملاحظة مهمة: النصايح دي عامة ومش استشارة طبية. اسأل دكتور أو أخصائي تغذية.","Important: this advice is general and is not medical advice. Ask a doctor or dietitian.");
const discBox=()=>`<div class="disc">⚕️ ${DISC()}</div>`;
function weekLines(){const w=wk().filter(counted).map(d=>({d,k:total(d).k}));if(!w.length)return[T("لسه مفيش يوم منتهي.","No finished days yet.")];const net=w.reduce((a,x)=>a+x.k-S.target,0),top=[...w].sort((a,b)=>b.k-a.k)[0],h=w.length>>1,av=l=>l.reduce((a,x)=>a+x.k,0)/l.length;
return[...w.map(x=>`${x.d}: ${R(x.k)} / ${S.target}`),T(net>0?"صافي الزيادة":"صافي العجز",net>0?"Net surplus":"Net deficit")+`: ${R(Math.abs(net))}`,T("أعلى يوم","Highest day")+`: ${top.d} (${R(top.k)})`,T("أيام في حدود ±10%","Days within ±10%")+`: ${w.filter(x=>Math.abs(x.k-S.target)<=S.target*.1).length} / ${w.length}`,...(h?[T("فرق آخر الأيام عن أولها","Later vs earlier days")+`: ${R(av(w.slice(-h))-av(w.slice(0,h)))}`]:[])]}
const dayLines=()=>{const t=total(date);return[date+" — "+(get().status=="plan"?T("خطة","Plan"):T("تقرير اليوم","Day report")),T("الهدف","Target")+`: ${S.target}`,T("الإجمالي","Total")+`: ${R(t.k)}`,T("الفرق عن الهدف","Difference")+`: ${R(t.k-S.target)}`,mac(t),...get().meals.flatMap(m=>["",mname(m),...m.parts.map(x=>"• "+line(x))])]};
// What a unit weighs, in grams and ounces (pounds from 453 g)
const weightText=gr=>{const a=gr<1?Math.round(gr*100)/100:Math.round(gr*10)/10;return`${a} ${T("جم","g")} · ${gr>=453?Math.round(gr/453.592*100)/100+" "+T("رطل","lb"):Math.round(gr/28.3495*100)/100+" "+T("أونصة","oz")}`};
const unitWeight=(x,u,qty=1)=>weightText(g({...x,u,qty}));
const unitGuide=x=>`<p class="muted-note">⚖️ <b>${x.qty} ${T(...uname(x,x.u))} = ${unitWeight(x,x.u,x.qty)}</b></p><details class="ux-drop"><summary>${T("وزن كل وحدة","What each unit weighs")}</summary><div class="ux-drop-body">${Object.keys(unitsFor(x)).map(u=>`<div class="row">1 ${T(...uname(x,u))} = ${unitWeight(x,u)}</div>`).join("")}</div></details>`;
const qtyRow=(x,m,i)=>`<div class="irow"><span>${hit(x)} <b>${esc(T(x.ar,x.en))}</b><small>${x.qty} ${T(...uname(x,x.u))}${x.u=="g"?"":` (${unitWeight(x,x.u,x.qty)})`} · ${R(sum([x]).k)} ${T("سعرة","kcal")}</small></span>${btn("minus","−","",m+":"+i)}${btn("plus","+","",m+":"+i)}${btn("drop","🗑","del",m+":"+i)}</div>`;
function askDel(name,yes){const d=document.createElement("dialog");d.className="ask";d.innerHTML=`<p>${T("تحذف الصنف ده؟","Delete this item?")}</p><b>${esc(name)}</b><div class="two"><button type="button" class="go" value="y">${T("أيوه، احذف","Yes, delete")}</button><button type="button" value="n">${T("لا","No")}</button></div>`;d.addEventListener("click",e=>{const v=e.target.value;if(!v)return;d.close();d.remove();if(v=="y")yes()});d.addEventListener("cancel",()=>d.remove());document.body.appendChild(d);d.showModal()}
let lastHealFixed=0;function heal(){let fixed=0;const cap=(x,k,max)=>{const v=x[k];if(!Number.isFinite(v)||v<0||v>max){x[k]=Number.isFinite(v)&&v>0?max:0;fixed++}};for(const d in S.days){const day_=S.days[d];day_.meals=day_.meals.filter(m=>{m.parts=m.parts.filter(x=>{cap(x,"k",902);cap(x,"p",100);cap(x,"c",100);cap(x,"f",100);cap(x,"qty",20000);const ok=x.qty>0;if(!ok)fixed++;return ok});return m.parts.length})}lastHealFixed=fixed;if(fixed&&typeof say==="function"&&document.querySelector("#msg"))say(T(`تم ضبط ${fixed} قيمة غير صالحة تلقائيًا للحفاظ على بياناتك.`,`Adjusted ${fixed} invalid value(s) automatically to keep your data safe.`));return fixed}
function selfTest(){const bad=[],near=(name,x,want)=>{if(Math.abs(sum([part(x)]).k-want)>.5)bad.push(name)};
near("ounce",{k:100,u:"oz",qty:4},113.4);near("pound",{k:100,u:"lb",qty:1},453.6);near("grams",{k:176,u:"g",qty:150},264);near("spoon",{k:884,d:.91,u:"tbsp",qty:1},120.7);near("piece",{k:143,pc:50,u:"piece",qty:2},143);near("ml",{k:61,d:1.03,u:"ml",qty:200},125.7);
for(const kind in CAT)for(const c of CAT[kind])for(const x of c.items)if(!(x.k>=0&&x.k<=902&&x.d>0&&x.pc>0&&U[x.u]))bad.push(x.en);return bad}
function fit(){for(const el of document.querySelectorAll(".datebox span,.tl b")){el.style.fontSize="";let size=parseFloat(getComputedStyle(el).fontSize);while(el.scrollWidth>el.clientWidth+1&&size>11.5)el.style.fontSize=(--size)+"px"}}
function render(){try{draw()}catch(e){console.error(e);try{heal();step="home";D=null;draw();say(T("حصلت مشكلة ورجعتك للرئيسية. بياناتك محفوظة.","Something went wrong, so you are back home. Your data is kept."))}catch(x){say(T("الشاشة ما فتحتش. اقفل التطبيق وافتحه تاني.","The screen failed to load. Close and reopen the app."))}}}
function draw(){say("");document.documentElement.className=step;$("#lang").value=S.lang;$("#units").value=S.units;document.documentElement.lang=S.lang;document.documentElement.dir=T("rtl","ltr");syncUpCard();const t=total(date),left=S.target-t.k,d=get();let h="";
if(!S.target||step=="target")h=`<section><h2>${ic("target")}${T("هدفك كام سعرة في اليوم؟","Daily calorie target?")}</h2><input id="tg" type="number" value="${S.target||""}" placeholder="1500"><select id="sex">${opt({male:["رجل (الحد الأدنى 1500)","Man (minimum 1500)"],female:["ست (الحد الأدنى 1200)","Woman (minimum 1200)"]},S.sex)}</select><label>${T(S.units=="us"?"وزنك بالباوند (لنصايح البروتين، اختياري)":"وزنك بالكيلو (لنصايح البروتين، اختياري)",S.units=="us"?"Body weight in lb (for protein advice, optional)":"Body weight in kg (for protein advice, optional)")}<input id="kg" type="number" inputmode="decimal" value="${S.kg?S.units=="us"?R(S.kg*2.20462):S.kg:""}"></label>${btn("saveT",T("حفظ","Save"),"go")}</section>`;
else if(step=="home")h=`<section><div class="two">${btn("today",T("النهارده","Today"),date==day()?"go":"")}${btn("tomorrow",T("بكرة","Tomorrow"),date==day(1)?"go":"")}</div><label class="datebox"><span>${new Date(date+"T19:00").toLocaleDateString(T("ar-EG","en-US"),{weekday:"short",day:"numeric",month:"short",year:"numeric"})}</span><input type="date" id="date" value="${date}" aria-label="Date"></label><small>${d.status=="plan"?T("خطة","Plan"):d.status=="done"?T("يوم منتهي (ينفع تعدله)","Finished day (still editable)"):T("يوم مفتوح","Open day")}</small><div class="big ${left<0?"warn":""}">${R(Math.abs(left))}</div><div style="text-align:center">${left<0?T("سعرة فوق الهدف","kcal over target"):T("سعرة باقية","kcal left")}</div><div class="bar"><i style="width:${Math.min(100,t.k/S.target*100)}%"></i></div><p>${R(t.k)} / ${S.target}. ${mac(t)}</p>${S.target<floor()?`<p class="warn">${T("هدفك أقل من الحد الأدنى العام","Your target is below the general minimum of")} ${floor()}</p>`:""}</section>
<div class="two">${btn("new",ic("food")+T("أكل","Food"),"tile","food")}${btn("drinks",ic("drink")+T("شرب وكافيهات","Drinks & Cafes"),"tile")}</div>
${d.meals.map((m,j)=>fold("m"+date+j,`${ic(m.kind)}<span>${mname(m)}<small class="inside">${m.parts.map(x=>esc(T(x.ar,x.en))).join(" + ")}</small></span><b>${R(sum(m.parts).k)} ${T("سعرة","kcal")}</b>`,`${m.kind=="drink"?`<div class="cupbox">${btn("cup","−","chip",j+":-1")}<b>☕ ${m.cups||1}</b>${btn("cup","+","chip",j+":1")} <small>${T("كوبايات","cups")}</small></div>`:""}${m.parts.map((x,i)=>qtyRow(x,j,i)).join("")}${btn("edit",T("ضيف مكونات","Add ingredients"),"",j)}`)).join("")}
${d.meals.length?btn("final",ic("report")+T("التقرير النهائي","Final report"),"go tile"):""}
${fold("more",`<span>🧭 ${T("المزيد","More")}</span>`,`<div class="nav" style="grid-template-columns:repeat(4,minmax(0,1fr))">${btn("restaurants",ic("food")+T("أكل خارجي","Eating out"),"tile")}${btn("week",ic("week")+T("الأسبوع","Week"),"tile")}${btn("target",ic("target")+T("الهدف","Target"),"tile")}${btn("days",ic("days")+T("أيامي","My days"),"tile")}</div>`)}
<details class="menu-dd"><summary>⚙️ ${T("البيانات المحفوظة والإعدادات","Saved data & settings")}</summary><div class="menu-list">
  <button class="menu-item" data-a="export"><span>📤</span><span>${T("تصدير نسخة احتياطية (JSON)","Export JSON")}</span></button>
  <label class="menu-item"><span>📥</span><span>${T("استيراد نسخة احتياطية","Import JSON")}</span><input type="file" id="import" accept=".json"></label>
  <button class="menu-item" data-a="gemSet"><span>✨</span><span>${T("مفتاح Gemini للصور (اختياري)","Gemini Photo Key (optional)")}</span></button>
  <button class="menu-item" data-a="usda"><span>🔄</span><span>${T("تحديث السعرات من USDA","Update values from USDA")}</span></button>
  <button class="menu-item" data-a="check"><span>🛡️</span><span>${T("فحص وإصلاح البيانات","Check & Fix Data")}</span></button>
  <button class="menu-item" data-a="restore"><span>⏪</span><span>${T("استرجاع آخر نسخة تلقائية","Restore Last Auto-Backup")}</span></button>
  <button class="menu-item danger" data-a="fresh"><span>🗑️</span><span>${T("مسح أكل اليوم","Clear Today’s Food")}</span></button>
  <button class="menu-item danger" data-a="wipeAll"><span>♻️</span><span>${T("ريسيت للتطبيق كله","Reset the whole app")}</span></button>
  <a class="menu-item" href="privacy.html" style="text-decoration:none"><span>🔒</span><span>${T("الخصوصية وإخلاء المسؤولية","Privacy & Disclaimer")}</span></a>
  <textarea id="out" hidden></textarea>
</div></details>`;
else if(step=="build")h=`<section><h2>${D.kind=="food"?T("أكلت إيه؟","What did you eat?"):T("شربت إيه؟","What did you drink?")}</h2>${buildView()}${btn("home",T("إلغاء","Cancel"))}</section>`;
else if(step=="gemini"){const hasK=typeof getGemKey==="function"&&!!getGemKey(),verK=typeof isGemVerified==="function"&&isGemVerified(),autoOn=typeof getGemAuto==="function"?getGemAuto():false,curM=typeof getGemModel==="function"?getGemModel():"gemini-3.8-flash";h=`<section><h2>✨ ${T("مفتاح Gemini لتحليل الصور والمطاعم","Gemini AI Key (Photos & Live Menus)")}</h2><p class="muted-note">${T("اختياري — بيتحفظ على جهازك فقط (localStorage) ومش بيتبعت لـ GitHub ومش بيدخل في النسخة الاحتياطية.","Optional — stored strictly on your device (localStorage), never in GitHub or backups.")}</p><div class="ai-box" style="border:1px solid rgba(217,169,65,.38);border-radius:14px;padding:12px;margin:10px 0;background:rgba(217,169,65,.06)"><a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" class="go" style="display:flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;width:100%;box-sizing:border-box;padding:12px 14px;border-radius:12px;font-weight:700;margin-bottom:10px"><span>🔑 ${T("احصل على مفتاح Gemini ↗","Get Gemini API key ↗")}</span></a><ol style="margin:0;padding-${T("right","left")}:20px;font-size:13px;line-height:1.75;color:#e8dfc8"><li>${T("اضغط <b>احصل على مفتاح Gemini ↗</b> فوق","Tap <b>Get Gemini API key ↗</b> above")}</li><li>${T("سجّل دخولك واضغط <b>Create API key</b>","Sign in & click <b>Create API key</b>")}</li><li>${T("انسخ المفتاح والصقه هنا","Copy & paste the key below")}</li><li>${T("اضغط <b>فحص وحفظ</b> — وكده جاهز لمنيو المطاعم والكافيهات وتصوير الأكل!","Tap <b>Check & Save</b> — ready for live restaurant/cafe menus & AI photo scan!")}</li></ol></div><div class="ai-status ${hasK&&(verK||gemCheckOk)?"ok":""}">${gemCheckMsg?esc(gemCheckMsg):verK?T("● متصل ✓ (محفوظ على جهازك)","● Connected ✓ (Saved on this device)"):hasK?T("● المفتاح محفوظ (دوس فحص وحفظ للتأكد)","● Key saved (tap Check & Save to verify)"):T("○ مفيش مفتاح محفوظ","○ No key saved")}</div><label>${T("Gemini API Key","Gemini API Key")}<div class="two" style="grid-template-columns:minmax(0,1fr) auto"><input id="gemKeyIn" type="password" value="${esc(hasK?getGemKey():"")}" placeholder="AIza..." autocomplete="off"><button type="button" class="chip" data-a="gemToggleVis">👁</button></div></label><label>${T("الموديل","Model")}<select id="gemModelIn"><option value="gemini-3.8-flash" ${curM=="gemini-3.8-flash"?"selected":""}>gemini-3.8-flash (${T("مستحسن","Recommended")})</option><option value="gemini-3.5-flash-lite" ${curM=="gemini-3.5-flash-lite"?"selected":""}>gemini-3.5-flash-lite (${T("أسرع وأرخص","Faster, cheaper")})</option></select></label><label class="menu-item" style="justify-content:center;gap:10px;margin:8px 0"><input id="gemAutoIn" type="checkbox" ${autoOn?"checked":""} style="width:20px;height:20px;min-height:20px;margin:0;accent-color:#d9a941"><span>${T("شغّل AI تلقائيًا عند التقاط أي صورة","Use AI automatically on photos")}</span></label>${btn("gemCheckSave",gemCheckBusy?T("جاري الفحص…","Checking…"):T("فحص وحفظ المفتاح","Check & Save"),"go")}${hasK?btn("gemClear",T("مسح المفتاح","Clear Key")):""}<p class="muted-note">${T("ملاحظة أمان: للاستخدام الشخصي المفتاح على جهازك كافي. لو هتشارك التطبيق مع ناس كتير، الأفضل تحطه ورا Cloudflare Worker.","Security note: On-device storage is fine for personal use. For public sharing, route calls through a Cloudflare Worker.")}</p>${btn("home",T("رجوع","Back"))}</section>`;}
else if(step=="drinks"){
  const hasK=typeof getGemKey==="function"&&!!getGemKey();
  const dChains=typeof DRINK_CHAINS!=="undefined"?DRINK_CHAINS:["Starbucks","85°C Bakery Cafe","7 Leaves Cafe","Dunkin'","Dutch Bros","Panera Bread","Krispy Kreme"];
  const menu=drinkMenu;
  const menuCats=menu?["all",...new Set(menu.items.map(x=>x.category))]:[];
  const filtered=menu?menu.items.filter(it=>(drinkMenuCat==="all"||it.category===drinkMenuCat)&&(!drinkMenuFilter.trim()||`${it.name_en} ${it.name_ar} ${it.category}`.toLowerCase().includes(drinkMenuFilter.trim().toLowerCase()))):[];
  h=`<section><h2>☕ ${T("شرب وكافيهات ومخابز","Drinks, Cafes & Bakeries")}</h2><p class="muted-note">${T("اختار أي كافيه أو مخبز أو محل عصاير وهيفتحلك منيو المشروبات والكيك والحلويات لايف عبر Gemini + Google Search.","Tap any cafe, bakery, or drink chain to fetch its live drinks, cakes & pastries menu via Gemini + Google Search.")}</p>
  ${!hasK?`<div class="ai-box"><p class="muted-note">${T("عشان تجيب منيو أي كافيه أو مخبز لايف، الصق مفتاح Gemini واضغط «فحص وحفظ».","To load live cafe & bakery menus, paste your Gemini key and tap Check & Save.")}</p>${btn("gemSet",T("⚙️ إعداد مفتاح Gemini","⚙️ Set Up Gemini Key"),"chip")}</div>`:""}
  ${placeUI("drink")}
  ${btn("home",T("رجوع","Back"))}</section>`;
}
else if(step=="restaurants"){
  const combos=typeof loadCombos==="function"?loadCombos():[];
  const chains=typeof US_CHAINS!=="undefined"?US_CHAINS:[];
  const hasK=typeof getGemKey==="function"&&!!getGemKey();
  const menu=restMenu;
  const menuCats=menu?["all",...new Set(menu.items.map(x=>x.category))]:[];
  const filtered=menu?menu.items.filter(it=>(restMenuCat==="all"||it.category===restMenuCat)&&(!restMenuFilter.trim()||`${it.name_en} ${it.name_ar} ${it.category}`.toLowerCase().includes(restMenuFilter.trim().toLowerCase()))):[];
  h=`<section><h2>🍔 ${T("أكل خارجي — مطاعم أمريكا","Eating Out — US Restaurants")}</h2><p class="muted-note">${T("اختار المطعم أو اكتب اسمه، واكتب المنتج اللي جبته.","Pick or type the restaurant, then type the item you bought.")}</p>
  ${!hasK?`<div class="ai-box"><p class="muted-note">${T("عشان تجيب المنيو الحي لأي مطعم، الصق مفتاح Gemini واضغط «فحص وحفظ».","To load live restaurant menus, paste your Gemini key and tap Check & Save.")}</p>${btn("gemSet",T("⚙️ إعداد مفتاح Gemini","⚙️ Set Up Gemini Key"),"chip")}</div>`:""}
  ${placeUI("food")}
  ${combos.length?`<div class="swap"><b>⭐ ${T("الكومبوز المحفوظة (ضغطة واحدة)","Saved Combos (1-tap log)")}</b><div class="off-list">${combos.map(c=>`<div class="off-item" style="align-items:center"><span><b>${esc(T(c.name_ar,c.name_en))}</b><small>${esc(c.chain)} · ${c.kcal} ${T("سعرة","kcal")} · ${T("ب","P")} ${c.p} · ${T("ك","C")} ${c.c} · ${T("د","F")} ${c.f}</small></span><div style="display:flex;gap:4px;flex-shrink:0">${btn("comboLog","+", "chip on",c.id)}${btn("comboDel","×","chip",c.id)}</div></div>`).join("")}</div></div>`:""}
  ${btn("home",T("رجوع","Back"))}</section>`;
}
else if(step=="rest_review"&&restSel){
  const r=restSel,srvG=Math.max(1,r.serving_g||100);
  if(!restBaseG)restBaseG=srvG;
  const shownQty=typeof fromBaseGrams==="function"?fromBaseGrams(restBaseG,restUnit,srvG,1):restBaseG;
  const ratio=restBaseG/srvG;
  const kMid=Math.round(((r.kcal_min+r.kcal_max)/2)*ratio);
  h=`<section><h2>${esc(T(r.name_ar,r.name_en))}</h2><div class="ai-status ${r.grounded?"ok":""}">${esc(r.source_note||(r.grounded?T("مصدر مباشر من الويب","Grounded web search"):T("تقدير ذكاء اصطناعي","AI estimate")))}</div><p class="muted-note">${esc(r.chain)} · ${T("النطاق","Range")}: <b>${r.kcal_min}–${r.kcal_max} ${T("سعرة","kcal")}</b>${r.serving_note||r.note?" · "+esc(r.serving_note||r.note):""}</p>${Array.isArray(r.sources)&&r.sources.length?`<div class="ai-box"><small><b>${T("المصادر:","Sources:")}</b></small>${r.sources.map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener" style="display:block;font-size:.82rem;margin:2px 0;word-break:break-all">${esc(s.title||s.url)}</a>`).join("")}</div>`:""}
  <div class="ux-kcal-hero"><b>${R(r.kcal_cur??kMid)} ${T("سعرة","kcal")}</b><small>${Math.round(restBaseG*10)/10} g · ${esc(restLogKind=="drink"?T("مشروب","Drink"):T("أكل / كيك","Food / Cake"))}</small></div>
  <div class="two"><label>${T("الكمية","Amount")}<input id="rrQty" type="number" step="0.01" value="${shownQty}"></label><label>${T("الوحدة","Unit")}<select id="rrUnit">${(typeof ALL_UNITS_LIST!=="undefined"?ALL_UNITS_LIST:["g","oz","ml","floz","cup","tbsp","tsp","serving","piece","package"]).map(u=>`<option value="${u}" ${restUnit==u?"selected":""}>${typeof unitLabel==="function"?unitLabel(u):u}</option>`).join("")}</select></label></div>
  ${btn("rrLog",T("✅ إضافة ليومي","✅ Log to Today"),"go")}
  <details class="ux-drop"><summary>${T("إظهار / إخفاء الحقائق الغذائية والخيارات","Show / Hide nutrition facts & options")}</summary><div class="ux-drop-body">
    <div class="two">${btn("rrRange",T("الحد الأدنى ","Low ")+r.kcal_min,"chip","min")}${btn("rrRange",T("المتوسط ","Mid ")+Math.round((r.kcal_min+r.kcal_max)/2),"chip on","mid")}</div>
    <div style="text-align:center">${btn("rrRange",T("الحد الأعلى ","High ")+r.kcal_max,"chip","max")}</div>
    <div class="two"><label>${T("سعرات (للحصة الحالية)","Calories (current)")}<input id="rrK" type="number" value="${r.kcal_cur??kMid}"></label><label>${T("بروتين (جم)","Protein (g)")}<input id="rrP" type="number" step="0.1" value="${Math.round(r.p*ratio*10)/10}"></label></div>
    <div class="two"><label>${T("كارب (جم)","Carbs (g)")}<input id="rrC" type="number" step="0.1" value="${Math.round(r.c*ratio*10)/10}"></label><label>${T("دهون (جم)","Fat (g)")}<input id="rrF" type="number" step="0.1" value="${Math.round(r.f*ratio*10)/10}"></label></div>
    <div class="two">${btn("rrKind",T("☕ سجل كمشروب","☕ Log as Drink"),"chip "+(restLogKind=="drink"?"on":""),"drink")}${btn("rrKind",T("🍽️ سجل كأكل / كيك","🍽️ Log as Food / Cake"),"chip "+(restLogKind=="food"?"on":""),"food")}</div>
    ${btn("rrSaveCombo",T("⭐ حفظ كـ Combo سريع","⭐ Save as Quick Combo"),"chip")}
  </div></details>
  ${btn(restLogKind=="drink"?"drinks":"restaurants",restLogKind=="drink"?T("رجوع للشرب والكافيهات","Back to Drinks & Cafes"):T("رجوع لأكل خارجي","Back to Eating Out"))}</section>`;
}
else if(step=="usda"){
  const hasK=typeof getUsdaKey==="function"&&!!getUsdaKey();
  const lastAt=typeof usdaLastSync==="function"?usdaLastSync():"";
  const cnt=typeof usdaSyncedCount==="function"?usdaSyncedCount():0;
  h=`<section><h2>🏛️ ${T("الأكل الأساسي — بيانات USDA الرسمية (لكل 100 جم / 1 جم / 100 مل)","Base Foods — USDA FoodData Central (per g / mL / oz)")}</h2>
  <p class="muted-note">${T("محدث: ","Synced: ")}<b>${cnt}</b> ${T("صنف","items")}${lastAt?` · ${T("آخر تحديث: ","Last sync: ")}${esc(lastAt)}`:""}</p>
  <div class="ai-box"><label>${T("ابحث عن أي صنف مباشر من USDA (مثلاً: ground beef 90/10, chicken breast)","Look up any food live from USDA (e.g. ground beef 90/10, chicken breast)")}<div class="two" style="grid-template-columns:minmax(0,1fr) auto"><input id="usdaQIn" value="${esc(usdaQ)}" placeholder="${T("اسم الأكل بالإنجليزي…","Food name…")}"><button type="button" class="go" data-a="usdaGo" ${usdaBusyUi?"disabled":""}>${T("بحث","Go")}</button></div></label>
  ${usdaMsg?`<p class="muted-note" style="color:#3be08d">${esc(usdaMsg)}</p>`:""}
  ${usdaErr?`<p class="warn">${esc(usdaErr)}</p>`:""}
  ${usdaRes.length?`<div class="off-list">${usdaRes.map((r,idx)=>`<button class="off-item" data-a="usdaPick" data-i="${idx}"><span><b>${esc(r.description)}</b><small>${esc(r.dataType)} · <b>${r.k_1g.toFixed(2)} kcal/1g</b> · ${r.k_oz??R(r.k*28.3495/100)} kcal/1oz${r.isLiquid?` · <b>${R(r.k_100ml)} kcal/100mL</b> · ${r.k_1ml.toFixed(2)} kcal/1mL · ${r.k_floz} kcal/fl oz`:""} · P ${r.p} · C ${r.c} · F ${r.f}</small></span><span style="text-align:end;flex-shrink:0"><b>${R(r.k)}</b><small>/100g</small></span></button>`).join("")}</div>`:""}
  </div>
  <div class="swap"><b>${T("مفتاح USDA المجاني (اختياري للتحديث الجماعي)","Free USDA API Key (optional for bulk sync)")}</b><p class="muted-note">${T("يتخزن على جهازك فقط ومش بيدخل في النسخة الاحتياطية. بدون مفتاح، البحث الفردي فوق شغال بـ DEMO_KEY.","Stored strictly on-device and excluded from backups. Without a key, single lookups above use DEMO_KEY.")}</p><a href="https://fdc.nal.usda.gov/api-key-signup" target="_blank" rel="noopener noreferrer" class="chip on" style="display:flex;align-items:center;justify-content:center;gap:6px;text-decoration:none;width:100%;box-sizing:border-box;margin:6px 0 10px"><span>🏛️ ${T("احصل على مفتاح USDA مجاني ↗","Get free USDA API key ↗")}</span></a><input id="usdaKeyIn" type="password" value="${esc(hasK?getUsdaKey():"")}" placeholder="USDA API Key" autocomplete="off"><div class="two">${btn("usdaSaveKey",T("حفظ المفتاح","Save Key"),"chip on")}${hasK?btn("usdaClearKey",T("مسح","Clear"),"chip"):""}</div>${btn("usdaSyncAll",usdaBusyUi?T("جاري التحديث…","Syncing…"):T("تحديث كل الأصناف من USDA","Update All Built-in Foods"),"go")}</div>
  ${btn("home",T("رجوع","Back"))}</section>`;
}
else if(step=="final")h=`<section><h2>${ic("report")}${T("التقرير ده إيه؟","What is this report?")}</h2>${date<=day()?btn("end",T("نهاية اليوم (يدخل في الأسبوع)","End of day (counts in the week)"),"go"):""}${btn("plan",T("خطة مستقبلية","Future plan"))}${btn("home",T("رجوع","Back"))}</section>`;
else if(step=="report")h=reportView()+`${d.status=="plan"?btn("suggest",T("اقترح كميات توصل للهدف","Suggest amounts to hit target"),"go")+(undo?btn("undo",T("رجّع الكميات","Undo")):""):""}${btn("pdf",T("نزّل PDF","Download PDF"),"go")}${btn("home",T("تعديل الكميات","Edit amounts"))}`;
else if(step=="week"){const w=weekSum(),ds=wk();h=`<section><h2>${ic("week")}${T("التقرير الأسبوعي","Weekly report")}</h2><p class="muted-note">${ds[0]} → ${ds[6]}</p><div class="two">${btn("wkPrev",T("الأسبوع اللي قبله","Previous week"),"chip")}${btn("wkNext",T("الأسبوع اللي بعده","Next week"),"chip")}</div><h2>${T("إجمالي الأسبوع","Week total")} (${w.n} ${T("يوم","days")})</h2>${factBoxes(w.t)}${w.n?`<h2>${T("المتوسط في اليوم","Daily average")}</h2>${factBoxes(Object.fromEntries(["k","p","c","f"].map(k=>[k,w.t[k]/w.n])))}`:""}${ds.map(x=>`<small>${x}${counted(x)?" · "+R(total(x).k):""}</small><div class="bar"><i style="width:${counted(x)?Math.min(100,total(x).k/S.target*80):0}%"></i></div>`).join("")}${tipsBox(weekTips(),T("نصايح الأسبوع","Advice for the week"))}${w.n?"":discBox()}${btn("wpdf",T("نزّل PDF","Download PDF"),"go")}${btn("home",T("رجوع","Back"))}</section>`}
else if(step=="days")h=`<section>${Object.keys(S.days).filter(x=>get(x).meals.length).sort().reverse().map(x=>btn("open",`${x}: ${R(total(x).k)} ${get(x).status=="plan"?T("(خطة)","(plan)"):""}`,"",x)).join("")}${btn("home",T("رجوع","Back"))}</section>`;
else h=`<section><h2>🛡️ ${T("البيانات المحفوظة","Saved data")}</h2>${btn("check",T("افحص التطبيق وصلّح البيانات","Check & Fix Data"),"go")}${btn("restore",T("استرجع آخر نسخة تلقائية","Restore Last Auto-Backup"))}</section><section>${btn("export",T("تصدير نسخة (JSON)","Export JSON"),"go")}<label class="chip" style="width:100%">${T("استيراد نسخة (JSON)","Import JSON")}<input type="file" id="import" accept=".json"></label><textarea id="out" hidden></textarea></section><section style="border-color:rgba(255,90,79,.32)">${!resetConfirm?btn("resetAsk",T("🗑️ إعادة ضبط / مسح كل البيانات","🗑️ Reset / Clear All Data"),"danger-btn"):`<div class="reset-box"><b>⚠️ ${T("تأكيد مسح البيانات","Confirm data reset")}</b><p>${T("اختار إيه اللي عايز تمسحه. تقدر تصدّر نسخة احتياطية الأول عشان متضيعش حاجة.","Choose what to clear. Export a backup first so nothing is lost.")}</p>${btn("export",T("📤 تصدير نسخة احتياطية الأول","📤 Export Backup First"),"chip")}${btn("resetLogs",T("🧹 مسح السجلات فقط (الاحتفاظ بالهدف والمفاتيح)","🧹 Clear Logs Only (Keep API Keys & Target)"),"danger-btn")}${btn("resetAll",T("🗑️ إعادة ضبط كاملة (مسح كل شيء)","🗑️ Full Reset (Clear Everything)"),"reset-solid")}${btn("resetCancel",T("إلغاء","Cancel"),"chip")}</div>`}${btn("home",T("رجوع","Back"))}</section>`;
$("#v").innerHTML=h;if(step=="home"&&Object.keys(S.days).length>2&&Date.now()-(+localStorage.getItem("bsfuel_last_export")||0)>6048e5)say(T("فكرة: صدّر نسخة احتياطية من الإعدادات.","Tip: export a backup from Settings."));if(window.requestAnimationFrame)requestAnimationFrame(fit)}
const file=(id,icon,t,extra)=>`<label class="tile">${ic(icon)}${t}<input type="file" id="${id}" class="ph" accept="image/*" ${extra}></label>`;
function buildView(){
if(D.stage=="input")return(D.w&&D.w!="cat")||D.tray.length?listView():`${listView()}<details ${D.more_open?"open":""}><summary>${T("أو اوصف/صوّر الأكلة كلها مرة واحدة","Or describe / photograph the whole thing")}</summary><textarea id="q" rows="2" placeholder="${D.kind=="food"?T("مثلاً: 200 جم أرز بني، 150 جم صدر فراخ مشوي، معلقة زيت زيتون","e.g. 6 oz grilled chicken breast, 1 cup brown rice, 1 tbsp olive oil"):T("مثلاً: قهوة بلبن بمعلقتين سكر","e.g. latte with two sugars")}">${esc(D.name)}</textarea>${btn("ask",T("احسبها","Work it out"),"go")}<div class="two">${file("cam","cam",T("صوّر","Take photo"),'capture="environment"')}${file("gal","pic",T("من التليفون","From phone"),"")}</div>${btn("manual",T("أدخل الأرقام بنفسي","Enter numbers myself"))}</details>`;
if(D.stage=="off"){const combined=[...localRes,...offRes];return`<h2>🔎 ${T("ابحث عن أي أكلة أو منتج","Search Food or Product")}</h2><div class="two"><input id="offq" value="${esc(D.offQ||"")}" placeholder="${T("اسم الأكلة أو المنتج أو الباركود","Type food, product, or barcode")}"><button class="go" data-a="offGo" ${offBusy?"disabled":""}>${offBusy?T("جاري…","Searching…"):T("بحث","Search")}</button></div>${offStatus?`<p class="muted-note">${esc(offStatus)}</p>`:""}${offErr?`<p class="warn">${esc(offErr)}</p>`:""}<label class="chip" style="width:100%">📷 ${T("اقرأ باركود من صورة","Scan barcode from photo")}<input type="file" class="bcfile" accept="image/*"></label><div class="off-list">${combined.map((p,i)=>`<button class="off-item" data-a="pickAny" data-i="${i}"><span><b>${esc(T(p.ar,p.en))}</b><small>${offMeta(p)}</small></span><b>${R(p.k)} ${T("سعرة","kcal")}</b></button>`).join("")}</div>${btn("backInput",T("→ رجوع","← Back"))}`;}
if(D.stage=="photo_fallback"){const combined=[...localRes,...offRes],dlHref=fbUrl||fbPrev||"";return`<div class="fb-card"><img id="fbPrevImg" class="fb-preview" alt="" src="${fbPrev||fbUrl||""}" ${fbPrev||fbUrl?"":"hidden"}>${btn("gemScan",typeof getGemKey==="function"&&getGemKey()?offErr?T("🔄 أعد المحاولة","🔄 Try again"):T("✨ تحليل ذكي بـ Gemini","✨ Analyze with Gemini"):T("✨ تحليل بـ Gemini (أضف مفتاحك)","✨ Analyze with Gemini (add key)"),"go")}${offStatus?`<p class="muted-note">${esc(offStatus)}</p>`:""}${offErr?`<p class="warn">${esc(offErr)}</p>`:""}${combined.length?`<div class="off-list">${combined.map((p,i)=>`<button class="off-item" data-a="pickAny" data-i="${i}"><span><b>${esc(T(p.ar,p.en))}</b><small>${offMeta(p)}</small></span><b>${R(p.k)} ${T("سعرة","kcal")}</b></button>`).join("")}</div>`:""}<details class="ux-drop"><summary>${T("خيارات إضافية (بحث / باركود / يدوي)","More options (search / Lens / manual)")}</summary><div class="ux-drop-body"><div class="two"><input id="offq" value="${esc(D.offQ||"")}" placeholder="${T("اكتب اسم الأكلة أو المنتج","Type food or product name")}"><button data-a="offGo" ${offBusy?"disabled":""}>${offBusy?T("جاري…","Searching…"):T("بحث","Search")}</button></div>${btn("gemSet",T("⚙️ إعدادات مفتاح Gemini","⚙️ Gemini Key Settings"),"chip")}${btn("aiPhoto",T("🔍 تعرف محلي (أوفلاين ~150 ميجا)","🔍 On-device CLIP (~150 MB)"))}${btn("shareLens",T("📸 شارك الصورة لـ Google Lens","📸 Share Photo to Google Lens"),"go")}<div class="two"><a class="chip" id="savePhotoLink" ${dlHref?`href="${dlHref}"`:""} download="food-photo.jpg" style="text-decoration:none;display:flex;align-items:center;justify-content:center">💾 ${T("حفظ الصورة","Save Photo")}</a><a class="chip" href="https://lens.google.com/" target="_blank" rel="noopener" style="text-decoration:none;display:flex;align-items:center;justify-content:center">↗ ${T("فتح Google Lens","Open Lens")}</a></div>${btn("fbManual",T("📝 سجّل يدوي (مع حفظ الصورة)","📝 Save Photo & Enter Manually"))}</div></details>${btn("backInput",T("رجوع","Back"))}</div>`;}
if(D.stage=="gemini_review"&&D.gemRes){const gr=D.gemRes;if(!gr.seen){gr.seen=1;grPortion="serving";grMult=1;gr.serving_g=gr.serving_g||100;gr.package_g=gr.package_g||gr.serving_g}const baseG=typeof computePhotoPortionGrams==="function"?computePhotoPortionGrams(gr,grPortion,grMult):gr.serving_g,sc=baseG/100;const pOpts=photoUnitOptions(gr);return`<div class="fb-card">${gr.thumb?`<img class="fb-preview" alt="" src="${gr.thumb}">`:""}<h2 style="margin:6px 0 2px">${esc(T(gr.name_ar,gr.name_en))}</h2><div class="ux-kcal-hero"><b>${R(gr.kcal_100g*sc)} ${T("سعرة","kcal")}</b><small><bdi>${baseG} g</bdi> · Gemini ${esc(gr.confidence.toUpperCase())}</small></div>${typeof photoSourceHtml==="function"?photoSourceHtml(gr):""}${photoPackHtml(gr)}<div class="two"><label>${T("الكمية","Amount")}<input id="grMultIn" type="number" step="0.25" min="0.05" value="${grMult}"></label><label>${T("الوحدة","Unit")}<select id="grUnitSel">${pOpts.map(([k,lbl])=>`<option value="${k}" ${grPortion==k?"selected":""}>${lbl}</option>`).join("")}</select></label></div><div class="cats" style="display:none">${pOpts.slice(0,2).map(([k,lbl])=>btn("grPort",lbl,"chip",k)).join("")}</div>${btn("gemAccept",T("✅ حفظ وإضافة للوجبة","✅ Save & Add to Meal"),"go")}<details class="ux-drop"><summary>${T("إظهار / إخفاء الحقائق الغذائية والتعديل","Show / Hide nutrition facts & edit")}</summary><div class="ux-drop-body">${gr.note?`<p class="muted-note">${esc(gr.note)}</p>`:""}<div class="sum"><small>${T("بروتين","Protein")} <b>${R(gr.p_100g*sc)}g</b> · ${T("كارب","Carbs")} <b>${R(gr.c_100g*sc)}g</b> · ${T("دهون","Fat")} <b>${R(gr.f_100g*sc)}g</b></small></div><label>${T("الاسم بالإنجليزي","Product name (EN)")}<input id="grEn" value="${esc(gr.name_en)}"></label><label>${T("الاسم بالعربي","Product name (AR)")}<input id="grAr" value="${esc(gr.name_ar)}"></label><div class="two"><label>${T("سعرات /100جم","kcal /100g")}<input id="grK" type="number" step="0.1" value="${gr.kcal_100g}"></label><label>${T("بروتين /100جم","Protein /100g")}<input id="grP" type="number" step="0.1" value="${gr.p_100g}"></label></div><div class="two"><label>${T("كارب /100جم","Carbs /100g")}<input id="grC" type="number" step="0.1" value="${gr.c_100g}"></label><label>${T("دهون /100جم","Fat /100g")}<input id="grF" type="number" step="0.1" value="${gr.f_100g}"></label></div>${btn("fbManual",T("📝 تعديل يدوي","📝 Manual Entry"))}</div></details>${btn("backInput",T("إلغاء","Cancel"))}</div>`;}
if(D.stage=="manual")return`<label>${T("الاسم","Name")}<input id="mn" value="${esc(D.name)}"></label><label>${T("الوزن بالجرام","Grams")}<input id="mg" type="number"></label><label>${T("سعرات لكل 100 جرام","kcal per 100 g")}<input id="mk" type="number"></label>${btn("msave",T("حفظ","Save"),"go")}`;
const r=D.res,tot=k=>R(r.reduce((a,x)=>a+x[k],0));
return`${r.map(x=>`<div class="row">${esc(T(x.ar,x.en))}: ${R(x.g)} ${T("جم","g")}، ${R(x[D.pick])} ${T("سعرة","kcal")}</div>`).join("")}<div class="big">${tot(D.pick)}</div><p>${esc(T(D.note.ar,D.note.en))}</p>${tot("kmin")<tot("kmax")?[["kmin",T("الحد الأدنى","Low")],["k",T("المتوسط","Middle")],["kmax",T("الحد الأقصى","High")]].map(([k,t])=>`<button class="chip ${D.pick==k?"on":""}" data-a="range" data-i="${k}">${t}: ${tot(k)}</button>`).join(""):""}${src.map(x=>`<div><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title||x.url)}</a></div>`).join("")}${btn("done",T("ضيفه ليومي","Add to my day"),"go")}`}
const why=e=>({offline:T("إنت أوفلاين دلوقتي. استخدم القايمة المدمجة أو أدخل الأرقام يدويًا.","Offline. Use the built-in list or enter numbers manually."),rate_limited:T("حاول تاني بعد شوية.","Please try again in a moment."),not_found:T("المنتج مش موجود.","Product not found."),timeout:T("الاتصال أخد وقت طويل. جرّب تاني.","Request timed out. Try again."),invalid_json:T("ما قدرش يقرأ البيانات. جرّب تاني.","Could not read data. Try again.")}[e&&e.code]||T("ما نجحش. جرّب تاني.","Something went wrong. Try again."));
async function work(msg,fn){if(busy)return;busy=1;const d=D;say(msg);try{await fn(d);if(D==d&&step=="build")render()}catch(e){say(why(e))}busy=0}
async function toJpeg(f){try{const url=await new Promise((y,no)=>{const r=new FileReader();r.onload=()=>y(r.result);r.onerror=no;r.readAsDataURL(f)}),im=new Image();im.src=url;await im.decode();const s=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*s;c.height=im.height*s;c.getContext("2d").drawImage(im,0,0,c.width,c.height);return await new Promise(y=>c.toBlob(b=>y(b||f),"image/jpeg",.85))}catch(e){return f}}
function identify(photo){
  const name=D.name;
  if(photo){
    work(T("بفحص الصورة…","Checking photo…"),async d=>{
      if(isOnline()){
        const bc=await scanBarcodeFromFile(photo);
        if(bc){
          try{
            const x=await offBarcode(bc);
            Object.assign(d,{res:[{ar:x.ar,en:x.en,g:x.pc||100,k:x.k*(x.pc||100)/100,kmin:x.k*(x.pc||100)/100,kmax:x.k*(x.pc||100)/100,p:x.p*(x.pc||100)/100,c:x.c*(x.pc||100)/100,f:x.f*(x.pc||100)/100}],pick:"k",cook:"none",note:{ar:`باركود ${bc}`+(x.srvG?"":" · حجم الحصة مش معروف، راجع الوزن"),en:`Barcode ${bc}`+(x.srvG?"":" · serving size unknown, check the weight")},stage:"result"});
            say("");return;
          }catch(e){}
        }
      }
      openFallback(photo,-1);
      if(typeof getGemKey==="function"&&getGemKey()&&typeof getGemAuto==="function"&&getGemAuto()&&isOnline()&&typeof runGeminiOnFallback==="function"){
        setTimeout(()=>{if(D&&D.stage==="photo_fallback"&&D.fbFile===photo)runGeminiOnFallback()},50);
      }
    });
    return;
  }
  D.offQ=name;D.stage="off";offRes=[];offErr="";localRes=localSearch(name);runOffSearch(name);render();
}
function compute(){identify(null)}
function store(parts){const d=make(),m=meal({id:D.id||Date.now(),kind:D.kind,cook:D.cook,cups:D.cups,time:D.time||new Date().toTimeString().slice(0,5),parts:[...D.parts,...parts]});D.at<0?d.meals.push(m):d.meals[D.at]=m;save();step="home";render()}
const MAC=[["p","بروتين","Protein","#2fbf71"],["c","كارب","Carbs","#f2a71b"],["f","دهون","Fat","#ef5b5b"]];
const KIND={food:["🍽️","الأكل","Food","#e8862e"],drink:["☕","المشروبات","Drinks","#2f9fd8"]};
const TYPES=[[/liver/i,[["كبدة بقري","Beef liver",135,20.4,3.9,3.6],["كبدة ضاني","Lamb liver",139,20.4,1.8,5],["كبدة بتلو","Veal liver",140,19.9,2.9,4.9],["كبدة فراخ","Chicken liver",119,16.9,.7,4.8]]],
[/ground beef/i,[["مفرومة 5% دهن","Ground beef 5%",137,21.4,0,5],["مفرومة 10% دهن","Ground beef 10%",176,20,0,10],["مفرومة 15% دهن","Ground beef 15%",215,18.6,0,15],["مفرومة 20% دهن","Ground beef 20%",254,17.2,0,20],["مفرومة 30% دهن","Ground beef 30%",332,14.4,0,30]]],
[/chicken (breast|thigh|with|wing|drum)|thigh skinless/i,[["صدور من غير جلد","Chicken breast skinless",120,22.5,0,2.6],["صدور بالجلد","Chicken breast with skin",172,20.8,0,9.2],["ورك من غير جلد","Chicken thigh skinless",121,19.7,0,4.1],["ورك بالجلد","Chicken thigh with skin",221,16.5,0,16.6],["أجنحة","Chicken wing",191,17.5,0,13],["دبوس من غير جلد","Chicken drumstick skinless",116,19.4,0,3.8]]],
[/rice.*cooked/i,[["رز أبيض مطبوخ","White rice cooked",130,2.7,28,.3],["رز بسمتي مطبوخ","Basmati rice cooked",121,3.5,25,.4],["رز بني مطبوخ","Brown rice cooked",123,2.7,26,1]]]];
const typesFor=x=>(TYPES.find(t=>t[0].test(x.en))||[0,[]])[1];
const det=x=>{const v=sum([x]);return`${R(g(x))} ${T("جم","g")}${S.units=="us"?` (${(g(x)/28.3495).toFixed(1)} oz)`:""} · ${T("بروتين","P")} ${v.p.toFixed(1)} · ${T("كارب","C")} ${v.c.toFixed(1)} · ${T("دهون","F")} ${v.f.toFixed(1)}`};
const meta=m=>{const k=sum(m.parts).k;return`${m.time?m.time+" · ":""}${R(k)} ${T("سعرة","kcal")} · ${R(k/S.target*100)}% ${T("من الهدف","of target")}`};
function facts(){const ms=get().meals,all=ms.flatMap(m=>m.parts),t=sum(all);if(!t.k)return[];const top=[...all].sort((a,b)=>sum([b]).k-sum([a]).k)[0],drink=sum(ms.filter(m=>m.kind=="drink").flatMap(m=>m.parts)).k,oil=sum(all.filter(x=>oils().some(o=>x.en.startsWith(o.en)))).k,cups=ms.filter(m=>m.kind=="drink").reduce((a,m)=>a+m.cups,0),sugar=sum(all.filter(x=>/sugar|honey/i.test(x.en))).k;
return[T("أعلى صنف","Top item")+`: ${T(top.ar,top.en)} (${R(sum([top]).k)})`,T("من المشروبات","From drinks")+`: ${R(drink)} (${R(drink/t.k*100)}%) · ${cups} ${T("كوباية","cups")}`,T("من الزيوت والسمنة","From oils and fats")+`: ${R(oil)}`,T("من السكر والعسل","From sugar and honey")+`: ${R(sugar)}`,T("عدد الأصناف","Items logged")+`: ${all.length}`]}
const inCat=(x,i)=>CAT.food[i].items.some(o=>x.en.startsWith(o.en))&&!/juice|nectar|paste|\(blended/i.test(x.en);
const freeSugar=x=>/sugar|honey|syrup|regular cola|nectar|juice|condensed|chocolate|sweet cocoa|energy|iced tea|karak|3-in-1|hazelnut|ketchup/i.test(x.en)&&!/sugarless|unsweetened/i.test(x.en)?Math.min(sum([x]).c*4,sum([x]).k):0;
const stats=ps=>({...sum(ps),fv:ps.filter(x=>inCat(x,2)||inCat(x,5)).reduce((a,x)=>a+g(x),0),sugar:ps.reduce((a,x)=>a+freeSugar(x),0),fish:ps.some(x=>/tilapia|salmon|tuna|fish|shrimp|calamari/i.test(x.en)),legume:ps.some(x=>/fava|lentil|chickpea|beans|falafel/i.test(x.en)&&!/green beans/i.test(x.en)),plants:new Set(ps.filter(x=>inCat(x,2)||inCat(x,5)).map(x=>x.en.split(" (")[0]))});
const G="#2fbf71",Y="#f2a71b";
function judge(t){const out=[],lo=R(S.kg*1.2),hi=R(S.kg*1.6);
if(!S.kg)out.push([Y,T("اكتب وزنك في «الهدف» عشان أحسب احتياجك من البروتين.","Add your weight under Target to check protein.")]);
else if(t.p<lo)out.push([Y,T(`البروتين ${R(t.p)} جم، أقل من ${lo} جم بحوالي ${R(lo-t.p)}. جرب صدور فراخ أو تونة في مية أو سمك أو زبادي يوناني أو عدس.`,`Protein ${R(t.p)} g, about ${R(lo-t.p)} g under ${lo} g. Try chicken breast, tuna in water, fish, Greek yogurt or lentils.`)]);
else out.push(t.p>hi?[Y,T(`البروتين ${R(t.p)} جم، أعلى من النطاق ${lo}–${hi}. مفيش داعي تزود.`,`Protein ${R(t.p)} g, above the ${lo}–${hi} g range. No need for more.`)]:[G,T(`البروتين ${R(t.p)} جم، في النطاق ${lo}–${hi}.`,`Protein ${R(t.p)} g, within ${lo}–${hi} g.`)]);
out.push(t.fv<400?[Y,T(`خضار وفاكهة ${R(t.fv)} جم من 400. ناقصك ${R(400-t.fv)}: طبق سلطة أو ثمرة فاكهة.`,`Fruit and veg ${R(t.fv)} of 400 g. ${R(400-t.fv)} g short: add a salad or a fruit.`)]:[G,T(`خضار وفاكهة ${R(t.fv)} جم، ممتاز.`,`Fruit and veg ${R(t.fv)} g: target met.`)]);
const sp=t.k?R(t.sugar/t.k*100):0;out.push(sp>=10?[Y,T(`السكر الحر حوالي ${sp}% من سعراتك، والحد أقل من 10%. قلل سكر المشروبات والعصير.`,`Free sugar is about ${sp}% of calories; keep it under 10%. Cut sugar in drinks and juice.`)]:[G,T(`السكر الحر حوالي ${sp}%، أقل من 10%.`,`Free sugar about ${sp}%, under 10%.`)]);return out}
function gapTips(t){const out=[];if(!S.target)return out;const all=CAT.food.flatMap(c=>c.items),f=re=>all.find(x=>re.test(x.en)),serve=(x,gr)=>T(`${gr} جم ${x.ar} (حوالي ${R(x.k*gr/100)} سعرة، ${R(x.p*gr/100)} جم بروتين)`,`${gr} g ${x.en} (about ${R(x.k*gr/100)} kcal, ${R(x.p*gr/100)} g protein)`);
let left=S.target-t.k;const need=S.kg?S.kg*1.2-t.p:0,picks=[];
const add=(re,gr)=>{const x=f(re);if(x&&x.k*gr/100<=left+50){picks.push(serve(x,gr));left-=x.k*gr/100}};
if(need>10)add(/chicken breast/i,need>30?150:100);
if(t.fv<400){add(/cucumber/i,150);add(/apple/i,150)}
if(left>250)add(/rice cooked/i,200);if(left>150)add(/greek yogurt/i,170);if(left>150)add(/^banana$/i,120);
if(picks.length)out.push([Y,T("عشان تكمّل الناقص (اختيارات مقترحة): ","To fill the gap (suggestions): ")+picks.join(T("، و"," + "))]);
if(t.k<floor())out.push([Y,T(`إجمالي اليوم أقل من ${floor()} سعرة. لو سجلت كل أكلك، محتاج تاكل أكتر.`,`Today is under ${floor()} kcal. If everything is logged, you need to eat more.`)]);
else if(t.k>S.target*1.1)out.push([Y,T("زيادة يوم واحد عادية. ارجع لهدفك الطبيعي بكرة من غير ما تعوّض بالجوع.","One high day is normal. Return to your usual target tomorrow; no need to skip meals.")]);
return out}
function dayTips(){const ps=get().meals.flatMap(m=>m.parts);if(!ps.length)return[];const t=stats(ps),out=judge(t),best=ps.filter(x=>sum([x]).p>=10).sort((a,b)=>sum([b]).p/sum([b]).k-sum([a]).p/sum([a]).k)[0];
if(S.target)out.unshift(Math.abs(t.k-S.target)<=S.target*.1?[G,T("السعرات قريبة من هدفك.","Calories are close to your target.")]:[Y,T(`السعرات ${t.k>S.target?"أعلى":"أقل"} من هدفك بـ${R(Math.abs(t.k-S.target))}.`,`Calories are ${R(Math.abs(t.k-S.target))} ${t.k>S.target?"over":"under"} target.`)]);
if(best)out.push([G,T(`أحسن بروتين النهارده مقارنة بسعراته: ${best.ar}`,`Leanest protein today: ${best.en}`)]);out.push(...gapTips(t));return out}
function weekTips(){const days=wk().filter(counted).map(d=>stats(get(d).meals.flatMap(m=>m.parts)));if(!days.length)return[];const av=k=>days.reduce((a,x)=>a+x[k],0)/days.length,out=judge({k:av("k"),p:av("p"),fv:av("fv"),sugar:av("sugar")}),plants=new Set(days.flatMap(x=>[...x.plants])).size,fish=days.filter(x=>x.fish).length,leg=days.filter(x=>x.legume).length;
out.push([plants>=8?G:Y,T(`تنوع: ${plants} نوع خضار وفاكهة الأسبوع ده${plants<8?". غير الألوان والأنواع.":"."}`,`Variety: ${plants} fruit and veg types this week${plants<8?". Mix in new colors and kinds.":"."}`)],[fish>=2?G:Y,T(`سمك: ${fish} يوم. الهدف العملي مرتين.`,`Fish: ${fish} day(s). Aim for about two.`)],[leg>=2?G:Y,T(`بقوليات: ${leg} يوم.${leg<2?" جرب عدس أو فول أو حمص.":""}`,`Legumes: ${leg} day(s).${leg<2?" Try lentils, fava or chickpeas.":""}`)]);return out}
const tipsBox=(l,title)=>l.length?`<section><h2>🎯 ${title}</h2>${l.map(([c,t])=>`<div class="tip" style="--t:${c}">${esc(t)}</div>`).join("")}<small>${T("متوسطات اليوم المسجل. البروتين من الإرشادات الأمريكية 2025–2030، والخضار والسكر من منظمة الصحة العالمية. نصايح عامة للبالغين، ولو عندك مرض في الكلى أو سكر، اسأل دكتورك.","Based on logged days. Protein: US Dietary Guidelines 2025–2030. Produce and sugar: WHO. General adult advice; with kidney disease or diabetes, ask your doctor.")}</small>${discBox()}</section>`:"";
// Collapsible list. Remembers what is open while the screen re-renders.
const OPEN=new Set();
const fold=(key,head,body)=>`<details class="fold" data-fold="${key}"${OPEN.has(key)?" open":""}><summary>${head}<i aria-hidden="true"></i></summary><div class="fold-body">${body}</div></details>`;
document.addEventListener("toggle",e=>{const k=e.target.dataset?.fold;if(k)OPEN[e.target.open?"add":"delete"](k)},true);
function reportView(){const t=total(date),ms=get().meals,kc={p:4,c:4,f:9},all=t.p*4+t.c*4+t.f*9||1,over=t.k>S.target;
return tipsBox(dayTips(),T("نصايح اليوم","Today’s advice"))+`<section class="hero"><small>${date} · ${get().status=="plan"?T("خطة","Plan"):T("تقرير اليوم","Day report")}</small><div class="ring" style="background:conic-gradient(${over?"#ef5b5b":"#d9a941"} ${Math.min(100,t.k/S.target*100)}%,#2a2d31 0)"><div><b>${R(t.k)}</b><small>${T("من","of")} ${S.target}</small></div></div><p>${over?"⚠️ "+T("زيادة","Over by"):"✅ "+T("باقي","Left")} <b>${R(Math.abs(S.target-t.k))}</b></p></section>
<div class="macs">${MAC.map(([k,a,e,c])=>`<div style="--m:${c}"><b>${R(t[k])}</b><small>${T(a,e)} (${T("جم","g")})</small><small>${R(t[k]*kc[k]/all*100)}%</small></div>`).join("")}</div>
${["food","drink"].map(k=>{const l=ms.filter(m=>m.kind==k),[sym,a,e,c]=KIND[k];return l.map((m,j)=>fold("r"+date+k+j,`<span style="color:${c}">${sym} ${esc(mname(m))}</span><b>${R(sum(m.parts).k)} ${T("سعرة","kcal")}</b>`,`<p><small>${meta(m)}</small></p>${m.parts.map(x=>{const v=sum([x]).k;return`<div class="rline"><span>${hit(x)} ${esc(T(x.ar,x.en))} <small>${x.qty} ${T(...uname(x,x.u))}</small><br><small>${det(x)}</small></span><b>${R(v)}</b></div><div class="bar thin"><i style="width:${Math.min(100,v/(t.k||1)*100)}%;background:${c}"></i></div>`}).join("")}`)).join("")}).join("")}${facts().length?fold("facts",`<span>💡 ${T("تفاصيل اليوم","Day details")}</span>`,facts().map(f=>`<div class="row">${esc(f)}</div>`).join("")):""}`}
function fitFont(ctx,str,maxW,startSize,minSize=16,weight="bold"){let sz=startSize;const fam="Inter,'IBM Plex Sans Arabic',system-ui,sans-serif";while(sz>minSize){ctx.font=`${weight} ${sz}px ${fam}`;if(ctx.measureText(String(str||"")).width<=maxW)break;sz-=1}ctx.font=`${weight} ${sz}px ${fam}`;return sz}
function wrapCanvasText(ctx,str,maxW){const words=String(str||"").split(/\s+/).filter(Boolean);if(!words.length)return[""];const lines=[];let cur="";for(const w of words){if(ctx.measureText(w).width>maxW){if(cur){lines.push(cur);cur=""}let ch="";for(const c of w){if(ctx.measureText(ch+c).width<=maxW||!ch)ch+=c;else{lines.push(ch);ch=c}}cur=ch;continue}const cand=cur?cur+" "+w:w;if(ctx.measureText(cand).width<=maxW||!cur){cur=cand}else{lines.push(cur);cur=w}}if(cur)lines.push(cur);return lines}
async function dayPdf(){await document.fonts.ready;const doc=new jspdf.jsPDF({unit:"pt",format:"a4"}),cv=document.createElement("canvas");cv.width=1190;cv.height=1684;const x=cv.getContext("2d"),ar=S.lang=="ar",X=v=>ar?1190-v:v,t=total(date);let y,page=0;
const setF=size=>x.font=`bold ${size}px Inter,'IBM Plex Sans Arabic',system-ui,sans-serif`;
const box=(l,top,w,h,c)=>{x.fillStyle=c;x.fillRect(ar?1190-l-w:l,top,w,h)},text=(v,l,top,size,c,align,max)=>{x.direction=T("rtl","ltr");x.textAlign=align||T("right","left");x.fillStyle=c;setF(size);x.fillText(v,X(l),top,max||900)};
const pages=[];const flush=()=>{pages.push(cv.toDataURL("image/jpeg",.9));page++},fresh=()=>{box(0,0,1190,1684,"#fff");box(0,0,1190,150,"#0b0c0e");box(0,146,1190,4,"#d9a941");const im=document.querySelector("img.logo");if(im&&im.complete)x.drawImage(im,ar?1040:24,14,122,122);const hSz=fitFont(x,"BLACK STONE FUEL",760,46,28);text("BLACK STONE FUEL",168,94,hSz,"#e8bd55",undefined,760);text(date,1120,92,28,"#fff",T("left","right"),240);y=198};
fresh();text(T("إجمالي السعرات","Total calories")+`: ${R(t.k)} / ${S.target}`,70,y+30,38,"#111");box(70,y+55,1050,34,"#e6e6e6");box(70,y+55,1050*Math.min(1,t.k/(S.target||1)),34,t.k>S.target?"#ef5b5b":"#d9a941");y+=130;
MAC.forEach(([k,a,e,c],i)=>{box(70+i*360,y,330,130,c);text(T(a,e),95+i*360,y+45,28,"#fff");text(R(t[k])+T(" جم"," g"),95+i*360,y+105,44,"#fff")});y+=180;
const room=h=>{if(y+h>1585){flush();fresh()}};
const drawWrapped=(str,l,size,c,maxW,lh)=>{setF(size);const lines=wrapCanvasText(x,str,maxW);for(const ln of lines){room(lh);text(ln,l,y,size,c,undefined,maxW);y+=lh}return lines.length};
for(const k of["food","drink"]){const l=get().meals.filter(m=>m.kind==k);if(!l.length)continue;const[,a,e,c]=KIND[k];room(150);box(70,y,1050,64,c);text(T(a,e)+" · "+R(sum(l.flatMap(m=>m.parts)).k),95,y+44,32,"#fff");y+=100;
for(const m of l){room(120);text(mname(m),80,y,fitFont(x,mname(m),1020,28,18),c,undefined,1020);y+=38;drawWrapped(meta(m),80,22,"#666",1020,30);y+=14;for(const p of m.parts){const title=`${T(p.ar,p.en)} — ${p.qty} ${T(...uname(p,p.u))}`;setF(26);const tLines=wrapCanvasText(x,title,820);setF(21);const dLines=wrapCanvasText(x,det(p),960);room(tLines.length*34+dLines.length*28+56);text(R(sum([p]).k)+"",1100,y,26,"#111",T("left","right"));for(const tl of tLines){text(tl,100,y,26,"#222",undefined,820);y+=34}for(const dl of dLines){text(dl,100,y,21,"#666",undefined,960);y+=28}box(70,y-6,1050,2,"#e4e4e4");y+=44}y+=14}}
const tips=dayTips();if(tips.length){room(100);text(T("نصايح اليوم","Today’s advice"),80,y+30,32,"#8c6420");y+=80;for(const tip of tips){drawWrapped(tip[1],100,26,"#222",980,40)}}
const f=facts();if(f.length){room(100);text(T("تفاصيل اليوم","Day details"),80,y+30,32,"#8c6420");y+=80;for(const ln of f){drawWrapped(ln,100,26,"#222",980,40)}}{setF(24);const n=wrapCanvasText(x,"⚕ "+DISC(),990);room(n.length*36+60);y+=24;box(60,y,1070,n.length*36+28,"#e3f0fc");y+=40;for(const s of n){text(s,80,y,24,"#125a94",undefined,1020);y+=36}}flush();const totP=pages.length;pages.forEach((imgData,idx)=>{if(idx>0)doc.addPage();doc.addImage(imgData,"JPEG",0,0,595,842);doc.setFontSize(9);doc.setTextColor(120,120,120);doc.text(`${T("صفحة","Page")} ${idx+1} / ${totP}`,595/2,824,{align:"center"})});await give(`day-${date}.pdf`,doc.output("blob"))}
async function give(filename,data){try{const blob=data instanceof Blob?data:new Blob([data]);
if(blob.type==="application/pdf"&&navigator.maxTouchPoints>0){try{const f=new File([blob],filename,{type:blob.type});if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return true}}catch(e){if(e.name==="AbortError")return false}}
const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);return true}catch(e){say(T("التنزيل ما تمش.","Download did not work."));return false}}
const JSPDF="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
const loadPdfLib=()=>window.jspdf?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement("script");s.src=JSPDF;s.onload=ok;s.onerror=()=>{s.remove();no(new Error("jspdf"))};document.head.appendChild(s)});
async function safePdf(make){try{say(T("بجهّز الـPDF…","Preparing PDF…"));await loadPdfLib();say("");await make()}catch(e){console.error(e);say(isOnline()?T("الـPDF ما اتعملش. جرّب تاني.","The PDF failed. Try again."):T("مكتبة الـPDF مش متخزنة أوفلاين. افتح النت مرة واحدة وبعدين هيشتغل.","PDF library is not cached offline yet. Go online once and it will work."))}}
async function pdf(lines,name){await document.fonts.ready;const doc=new jspdf.jsPDF({unit:"pt",format:"a4"}),c=document.createElement("canvas");c.width=1190;c.height=1684;const x=c.getContext("2d"),X=T(1110,80),F=s=>`${s}px Inter,'IBM Plex Sans Arabic',system-ui,sans-serif`;let y,pg=0;
const wPages=[];const fresh=()=>{x.fillStyle="#fff";x.fillRect(0,0,1190,1684);x.fillStyle="#0b0c0e";x.fillRect(0,0,1190,150);x.fillStyle="#d9a941";x.fillRect(0,146,1190,4);x.direction=T("rtl","ltr");x.textAlign=T("right","left");x.fillStyle="#e8bd55";x.font="bold "+F(44);x.fillText("BLACK STONE FUEL",X,95);y=218},flush=()=>{wPages.push(c.toDataURL("image/jpeg",.9));pg++};fresh();
for(const l of lines){const note=String(l).startsWith("⚕");x.font=F(28);const w=wrapCanvasText(x,l,990);if(y+w.length*44>1630){flush();fresh();x.font=F(28)}if(note){x.fillStyle="#e3f0fc";x.fillRect(60,y-40,1070,w.length*44+28)}x.fillStyle=note?"#125a94":"#111";for(const s of w){x.fillText(s,X,y,1030);y+=44}y+=12}flush();wPages.forEach((im,idx)=>{if(idx>0)doc.addPage();doc.addImage(im,"JPEG",0,0,595,842);doc.setFontSize(9);doc.setTextColor(120,120,120);doc.text(`${T("صفحة","Page")} ${idx+1} / ${wPages.length}`,595/2,824,{align:"center"})});await give(name,doc.output("blob"))}
function suggest(){const ps=get().meals.flatMap(m=>m.parts),scal=ps.filter(x=>x.k>90),s=sum(scal).k,fixed=sum(ps).k-s;if(!s)return say(T("مفيش مكونات أقدر أظبطها.","Nothing to adjust."));undo={date,q:ps.map(x=>x.qty)};const r=Math.min(1.6,Math.max(.6,(S.target-fixed)/s));
scal.forEach(x=>{const st=x.u=="g"||x.u=="ml"?5:.5;x.qty=Math.max(st,R(x.qty*r/st)*st)});save();render();const off=R(total(date).k-S.target);say(T(`الخطة دلوقتي ${off} سعرة عن الهدف.`,`The plan is now ${off} kcal from target.`)+(Math.abs(off)>100?T(" ضيف أو شيل صنف."," Add or remove an item."):""))}
document.addEventListener("click",async ev=>{const b=ev.target.closest("[data-a]");if(!b||busy)return;const a=b.dataset.a,i=b.dataset.i,go=s=>{step=s;render()};
if(a=="restaurants")restFromTray=0;if(["home","week","days","backup","target","final","gemini","restaurants","drinks","usda"].includes(a))go(a);
if(a=="usdaItem"){const cur=D&&D.tray&&D.tray[D.cur];usdaQ=cur?cur.en:"";usdaRes=[];usdaErr="";usdaMsg="";go("usda");if(usdaQ){usdaBusyUi=1;render();try{usdaRes=await usdaSearchOne(usdaQ);usdaMsg=usdaRes.length?T("اختار النتيجة الرسمية الصح:","Pick the matching official entry:"):T("مفيش نتائج.","No matches.")}catch(e){usdaErr=usdaErrMsg(e)}usdaBusyUi=0;render()}}
if(a=="usdaGo"){usdaQ=($("#usdaQIn")?.value||"").trim();if(!usdaQ)return;usdaBusyUi=1;usdaErr="";usdaMsg="";render();try{usdaRes=await usdaSearchOne(usdaQ);usdaMsg=usdaRes.length?T("اختار نتيجة عشان تطبقها:","Tap a result to apply or add:"):T("مفيش نتائج.","No matches.")}catch(e){usdaErr=usdaErrMsg(e)}usdaBusyUi=0;render()}
if(a=="usdaPick"&&usdaRes[+i]){const u=usdaRes[+i];if(D&&D.tray&&D.tray[D.cur]){Object.assign(D.tray[D.cur],{k:u.k,p:u.p,c:u.c,f:u.f});D.tray[D.cur].rawBase=null;go("build");say(T("تم تحديث الصنف من USDA ✓","Item updated from USDA ✓"))}else{D={kind:"food",cook:"none",parts:[],at:-1,stage:"input",name:"",cat:0,tray:[part({ar:u.description,en:u.description,k:u.k,p:u.p,c:u.c,f:u.f,u:"g",qty:100})],cur:0,w:"qty"};go("build");say(T("تمت الإضافة من USDA ✓ راجع الكمية.","Added from USDA ✓ Set the amount."))}}
if(a=="usdaSaveKey"){const v=($("#usdaKeyIn")?.value||"").trim();setUsdaKey(v);usdaMsg=v?T("تم حفظ مفتاح USDA على جهازك فقط ✓","USDA key saved on this device only ✓"):T("تم مسح المفتاح.","Key cleared.");usdaErr="";render()}
if(a=="usdaClearKey"){setUsdaKey("");usdaMsg=T("تم مسح مفتاح USDA.","USDA key cleared.");usdaErr="";render()}
if(a=="usdaSyncAll"){usdaBusyUi=1;usdaErr="";usdaMsg=T("بحدّث الأصناف من USDA…","Syncing built-in foods from USDA…");render();const r=await updateUsda((i,n)=>{usdaMsg=T(`جاري التحديث… ${i}/${n}`,`Updating… ${i}/${n}`);render()});usdaBusyUi=0;if(r&&r.error)usdaErr=r.error;else if(r)usdaMsg=T(`تم: ${r.ok} متراجع، ${r.changed} اتغيروا، ${r.skipped} ثابتين.`,`Done: ${r.ok} checked, ${r.changed} changed, ${r.skipped} kept.`);render()}
if(a=="grPort"){grPortion=i;render()}
if(a=="dbrand"||a=="drinkCustomGo"||a=="dbrandRefresh"){
  const b=a=="drinkCustomGo"?($("#drinkCustomIn")?.value||"").trim():(a=="dbrandRefresh"?drinkChain:i);
  if(a=="drinkCustomGo")drinkCustom=b;
  if(!b)return say(T("اختار أو اكتب اسم الكافيه أو المخبز.","Pick or type a cafe or bakery name."));
  drinkChain=b;drinkMenuCat="all";drinkMenuFilter="";drinkEstBusy=1;drinkEstErr="";render();
  try{drinkMenu=await fetchDrinkBrandLiveMenu(b,a=="dbrandRefresh");if(!drinkMenu||!drinkMenu.items.length)drinkEstErr=T("مفيش بيانات منيو متاحة دلوقتي.","No menu data returned right now.")}
  catch(e){drinkEstErr=typeof geminiErrorMsg==="function"?geminiErrorMsg(e):String(e.message||e)}
  drinkEstBusy=0;render();
}
if(a=="dmcat"){drinkMenuCat=i;render()}
if(a=="pickLiveDrink"&&drinkMenu&&drinkMenu.items[+i]){const it=drinkMenu.items[+i];const isBaked=/cake|pastr|bakery|donut|muffin|croissant|cookie|brownie|pie|bread/i.test(it.category+" "+it.name_en);restLogKind=isBaked?"food":"drink";restSel={...it,kcal_cur:it.kcal||Math.round((it.kcal_min+it.kcal_max)/2),grounded:drinkMenu.grounded,sources:drinkMenu.sources,source_note:drinkMenu.source_note};restUnit="serving";restBaseG=it.serving_g||(isBaked?95:240);go("rest_review")}
if(a=="quickPick"&&quickRes&&quickRes.items[+i]){const it=quickRes.items[+i];restLogKind=quickKind;restChain=quickRes.chain;restSel={...it,kcal_cur:it.kcal,grounded:quickRes.grounded,sources:quickRes.sources,source_note:quickRes.source_note};restUnit="serving";restBaseG=it.serving_g||(quickKind=="drink"?350:200);go("rest_review")}
if(a=="spoon"){const x=D.tray[D.cur],[q,u]=i.split("|");x.u=u;x.qty=+q;render()}
if(a=="rrKind"){restLogKind=i==="drink"?"drink":"food";render()}
if(a=="rbrand"||a=="restCustomGo"||a=="rbrandRefresh"){
  const target=a==="restCustomGo"?($("#restCustomIn")?.value||"").trim():a==="rbrandRefresh"?restChain:i;
  if(!target)return say(T("اكتب اسم المطعم الأول.","Type a restaurant name first."));
  restChain=target;restMenuFilter="";restMenuCat="all";restEstErr="";
  if(typeof getGemKey==="function"&&!getGemKey()){restEstErr=geminiErrorMsg({message:"NO_KEY"});go("gemini");return}
  restEstBusy=1;render();
  try{restMenu=await fetchBrandLiveMenu(target,a==="rbrandRefresh");restEstBusy=0;render()}
  catch(e){restEstBusy=0;restEstErr=typeof geminiErrorMsg==="function"?geminiErrorMsg(e):String(e);render()}
}
if(a=="rmcat"){restMenuCat=i;render()}
if(a=="pickLiveItem"&&restMenu&&restMenu.items[+i]){restLogKind="food";const it=restMenu.items[+i];restSel={...it,kcal_cur:it.kcal||Math.round((it.kcal_min+it.kcal_max)/2),grounded:restMenu.grounded,sources:restMenu.sources,source_note:restMenu.source_note};restUnit="serving";restBaseG=it.serving_g||220;go("rest_review")}
if(a=="rrRange"&&restSel){const srv=Math.max(1,restSel.serving_g||100),ratio=restBaseG/srv;restSel.kcal_cur=Math.round((i=="min"?restSel.kcal_min:i=="max"?restSel.kcal_max:(restSel.kcal_min+restSel.kcal_max)/2)*ratio);render()}
if(a=="rrLog"&&restSel){const qG=Math.max(1,restBaseG||restSel.serving_g||100),kTot=n($("#rrK")?.value),pTot=n($("#rrP")?.value),cTot=n($("#rrC")?.value),fTot=n($("#rrF")?.value);const sc=100/qG;const d=make();d.meals.push(meal({id:Date.now(),kind:restLogKind==="drink"?"drink":"food",cook:"none",cups:1,time:new Date().toTimeString().slice(0,5),parts:[{ar:restSel.name_ar,en:`${restSel.chain}: ${restSel.name_en}`,k:Math.min(902,Math.round(kTot*sc*10)/10),p:Math.min(100,Math.round(pTot*sc*10)/10),c:Math.min(100,Math.round(cTot*sc*10)/10),f:Math.min(100,Math.round(fTot*sc*10)/10),u:"g",qty:Math.round(qG*10)/10}]}));save();restSel=null;if(restFromTray&&D?.tray?.length){D.w="cat";go("build")}else go("home");restFromTray=0;say(T("تمت إضافة الوجبة ✓","Meal logged ✓"))}
if(a=="rrSaveCombo"&&restSel){const c=addCombo({chain:restSel.chain,name_en:restSel.name_en,name_ar:restSel.name_ar,kcal:n($("#rrK")?.value),p:n($("#rrP")?.value),c:n($("#rrC")?.value),f:n($("#rrF")?.value),serving_g:Math.round(restBaseG||restSel.serving_g||100),note:restSel.note_en||restSel.note||""});say(T("تم حفظ الكومبو: ","Saved combo: ")+T(c.name_ar,c.name_en)+" ⭐")}
if(a=="comboLog"){const c=loadCombos().find(x=>x.id===i);if(c){const qG=Math.max(1,c.serving_g||100),sc=100/qG;const d=make();d.meals.push(meal({id:Date.now(),kind:"food",cook:"none",cups:1,time:new Date().toTimeString().slice(0,5),parts:[{ar:c.name_ar,en:`${c.chain}: ${c.name_en}`,k:Math.min(902,Math.round(c.kcal*sc*10)/10),p:Math.min(100,Math.round(c.p*sc*10)/10),c:Math.min(100,Math.round(c.c*sc*10)/10),f:Math.min(100,Math.round(c.f*sc*10)/10),u:"g",qty:qG}]}));save();go("home");say(T("اتسجل الكومبو بضغطة واحدة ✓","Combo logged in one tap ✓"))}}
if(a=="comboDel"){if(!b.dataset.ok){b.dataset.ok=1;return b.textContent=T("؟","?")}deleteCombo(i);render()}
if(a=="restEst"){restEstQ=($("#restEstIn")?.value||"").trim();const typedChain=($("#restChainIn")?.value||"").trim();if(typedChain)restChain=typedChain;if(!restEstQ)return say(T("اكتب اسم الوجبة الأول.","Type a meal first."));if(typeof getGemKey==="function"&&!getGemKey()){restEstErr=geminiErrorMsg({message:"NO_KEY"});go("gemini");return}restEstBusy=1;restEstErr="";render();try{const est=await lookupRestaurantLive(restChain,restEstQ);restSel={...est,kcal_cur:Math.round((est.kcal_min+est.kcal_max)/2)};restUnit="serving";restBaseG=est.serving_g||250;restEstBusy=0;go("rest_review")}catch(e){restEstBusy=0;restEstErr=typeof geminiErrorMsg==="function"?geminiErrorMsg(e):String(e);render()}}
if(a=="gemSet")go("gemini");
if(a=="gemToggleVis"){const inp=$("#gemKeyIn");if(inp)inp.type=inp.type==="password"?"text":"password"}
if(a=="gemCheckSave"){const v=($("#gemKeyIn")?.value||"").trim(),m=$("#gemModelIn")?.value||"gemini-3.8-flash",au=$("#gemAutoIn")?.checked!==false;if(!v){gemCheckOk=0;gemCheckMsg=T("الصق مفتاح Gemini الأول.","Paste a Gemini API key first.");render();return}gemCheckBusy=1;gemCheckMsg=T("بفحص المفتاح…","Checking key…");render();try{await verifyGemKey(v,m);setGemModel(m);setGemKey(v);setGemVerified(true);setGemAuto(au);gemCheckOk=1;gemCheckMsg=T("متصل ✓ (محفوظ على جهازك)","Connected ✓ (Saved on this device)")}catch(e){gemCheckOk=0;gemCheckMsg=geminiErrorMsg(e)}gemCheckBusy=0;render()}
if(a=="gemClear"){if(typeof setGemKey==="function")setGemKey("");say(T("تم مسح مفتاح Gemini من جهازك.","Gemini key cleared from your device."));render()}
if(a=="gemAccept"&&D&&D.gemRes){const nameAr=($("#grAr")?.value||D.gemRes.name_ar||"").trim()||"Scanned food",nameEn=($("#grEn")?.value||D.gemRes.name_en||nameAr).trim(),srv=typeof computePhotoPortionGrams==="function"?computePhotoPortionGrams(D.gemRes,grPortion,grMult):Math.max(1,n(D.gemRes.serving_g)),k=Math.min(902,n($("#grK")?.value)),p=Math.min(100,n($("#grP")?.value)),c=Math.min(100,n($("#grC")?.value)),f=Math.min(100,n($("#grF")?.value));if(D.gemRes.thumb&&validPic(D.gemRes.thumb)){PICS[nameEn]=D.gemRes.thumb;try{localStorage.setItem("bsfuel_pics",JSON.stringify(PICS))}catch(e){}}else if(D.pendingPic&&validPic(D.pendingPic)){PICS[nameEn]=D.pendingPic;try{localStorage.setItem("bsfuel_pics",JSON.stringify(PICS))}catch(e){}D.pendingPic=""}const it=part({ar:nameAr,en:nameEn,k,p,c,f,u:"g",qty:srv});it.cat=D.c>=0?D.c:4;if(D.fbTarget>=0&&D.tray[D.fbTarget])D.tray[D.fbTarget]=it;else D.tray.push(it);D.cur=D.fbTarget>=0?D.fbTarget:D.tray.length-1;D.w="qty";D.stage="input";D.gemRes=null;render();say(T("تمت الإضافة من Gemini ✓ راجع الكمية.","Added from Gemini ✓ Check the amount."))}
if(a=="quickoff"){D={kind:"food",cook:"none",parts:[],at:-1,stage:"off",name:"",cat:-1,tray:[],offQ:""};offRes=[];offErr="";go("build")}
if(a=="openOff"){D.stage="off";D.offQ=D.offQ||D.name||"";offErr="";render()}
if(a=="offGo"){D.offQ=($("#offq")?.value||"").trim();runOffSearch(D.offQ)}
if(a=="pickAny"){const p=[...localRes,...offRes][+i];if(p){const x=part({...p,qty:p.local?START[p.u]:p.srvG||p.pc||START[p.u]||100,u:p.local?p.u:"g"});if(p.srvG){x.srvG=p.srvG;x.srvLabel=p.srvLabel||""}x.cat=D.c>=0?D.c:4;if(D.pendingPic&&validPic(D.pendingPic)){PICS[x.en]=D.pendingPic;try{localStorage.setItem("bsfuel_pics",JSON.stringify(PICS))}catch(e){}D.pendingPic=""}if(D.fbTarget>=0&&D.tray[D.fbTarget])D.tray[D.fbTarget]=x;else D.tray.push(x);D.cur=D.fbTarget>=0?D.fbTarget:D.tray.length-1;D.w="qty";D.stage="input";render();say(T("اتضاف. راجع الكمية.","Added. Set the amount."))}}
if(a=="backInput"){D.stage="input";render()}
if(a=="fbManual"){if(fbPrev)D.pendingPic=fbPrev;D.stage="manual";render()}
if(a=="shareLens"){const f=D.fbShareFile||D.fbFile;if(f&&navigator.share&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:"Black Stone Fuel"});offStatus=T("تم فتح المشاركة ✓","Share sheet opened ✓");render()}catch(e){if(e&&e.name!=="AbortError"){offErr=T("اضغط «حفظ الصورة» ثم «فتح Google Lens» بالأسفل.","Tap \"Save Photo\" then \"Open Lens\" below.");render()}}}else{offErr=T("المتصفح مش بيدعم مشاركة الصور مباشرة. اضغط «حفظ الصورة» ثم «فتح Google Lens».","Direct photo share isn’t supported here. Tap \"Save Photo\" then \"Open Lens\".");render()}}
if(a=="saveT"){const t=n($("#tg").value);if(!t)return say(T("اكتب الرقم.","Enter a number."));S.kg=S.units=="us"?n($("#kg").value)/2.20462:n($("#kg").value);S.target=t;S.sex=$("#sex").value;save();go("home")}
if(a=="today"||a=="tomorrow"){date=day(a=="today"?0:1);undo=null;render()}
if(a=="fresh"){if(!b.dataset.ok){b.dataset.ok=1;return b.textContent=T("هيمسح أكل اليوم ده. اضغط تاني للتأكيد","This clears this day’s food. Tap again")}delete S.days[date];undo=null;save();go("target")}
if(a=="new"){D={kind:i,cook:"none",parts:[],at:-1,stage:"input",name:"",cat:-1,tray:[]};src=[];go("build")}
if(a=="edit"){const m=get().meals[i];D={...m,parts:[...m.parts],at:+i,stage:"input",name:"",cat:-1,tray:[]};src=[];go("build")}
if(a=="desc"){const el=$("details");el.open=true;$("#q").focus();el.scrollIntoView?.()}
if(a=="w"){D.w=i;render()}
if(a=="sub"){D.sub=+i;render()}
if(a=="c"){if(D.kind=="food"&&+i===4){restFromTray=1;restMenu=null;restChain="";restEstErr="";go("restaurants");return}D.sub=0;D.c=+i;D.w="item";D.own="";render()}
if(a=="addi"){D.fromSum=0;const x=CAT[D.kind][D.c].items[i];const u=S.units=="us"&&x.u=="g"?"oz":S.units=="us"&&x.u=="ml"?"floz":x.u;D.tray.push({...part({...x,u,qty:isFat({cat:D.c})?1:START[u]}),cat:D.c});D.cur=D.tray.length-1;D.w="qty";render()}
if(a=="own")one()
if(a=="swap")one(null,D.cur)
if(a=="showFacts"){const x=D.tray[D.cur];D.shown=[D.cur,x.en,x.qty,x.u,x.cooked].join("|");render()}
if(a=="wkPrev"){weekOff++;render()}
if(a=="wkNext"){weekOff=Math.max(0,weekOff-1);render()}
if(a=="edit1"){D.fromSum=D.w=="sum";D.cur=+i;D.c=D.tray[i].cat;D.w="qty";render()}
if(a=="prep"){D.tray[D.cur].prep=i;render()}
if(a=="type"){const x=D.tray[D.cur],t=typesFor(x)[i];Object.assign(x,{ar:t[0],en:t[1],k:t[2],p:t[3],c:t[4],f:t[5],cooked:false});render()}
if(a=="weigh"){const x=D.tray[D.cur],want=i=="1";if(!x.rawBase)x.rawBase=x.cooked?{k:x.k/1.35,p:x.p/1.35,c:x.c/1.35,f:x.f/1.35}:{k:x.k,p:x.p,c:x.c,f:x.f};if(!!x.cooked!==want){["k","p","c","f"].forEach(k=>x[k]=Math.round(x.rawBase[k]*(want?1.35:1)*10)/10);x.cooked=want}render()}
if(a=="q"){D.tray[D.cur].qty=+i;render()}
if(a=="rm"&&!b.dataset.ok){const x=D.tray[+i];return askDel(T(x.ar,x.en),()=>{b.dataset.ok=1;b.click()})}
if(a=="rm"){D.tray.splice(i,1);if(!D.tray.length)D.w="cat";render()}
if(a=="cook"){D.cook=i;render()}
if(a=="mix"){D.mix=i;render()}
if(a=="check"){const bad=selfTest(),fixed=heal();if(fixed)save();render();say(bad.length?T("فيه مشكلة في الحسابات: ","Calculation problem: ")+bad.join(", "):T(`الحسابات سليمة. اتصلّح ${fixed} عنصر.`,`Calculations passed. Items repaired: ${fixed}.`))}
if(a=="restore"){if(!b.dataset.ok){b.dataset.ok=1;return b.textContent=T("اضغط تاني للاسترجاع","Tap again to restore")}try{const old=load("bsfit2_prev")||load("bsfit2_day");if(!old)return say(T("مفيش نسخة لسه.","No backup yet."));S=old;save();step="home";render()}catch(x){say(T("النسخة مش سليمة.","That backup is damaged."))}}
if(a=="lsave"){const out=expand();if(!out.length)return say(T("اختار صنف واكتب الكمية.","Pick an item and a quantity."));const k=D.kind=="drink"&&D.at<0?D.cups||1:1;store(out.map(y=>({...y,qty:y.qty*k})))}
if(a=="cups"){D.cups=Math.max(1,(D.cups||1)+ +i);render()}
if(a=="cup"){const[j,d]=i.split(":"),m=get().meals[j],now=m.cups||1,next=Math.max(1,now+ +d);m.parts.forEach(x=>{if(!Number.isFinite(x.cupBase)||x.cupBase<=0)x.cupBase=x.qty/now;x.qty=Math.round(x.cupBase*next*100)/100});m.cups=next;save();render()}
if(a=="ask"){D.name=$("#q").value.trim();if(D.name)identify();else say(T("اكتب الاسم الأول.","Type a name first."))}
if(a=="manual"){D.name=$("#q").value.trim();D.stage="manual";render()}
if(a=="msave"){const name=$("#mn").value.trim(),q=n($("#mg").value),k=n($("#mk").value);if(!name||!q||!$("#mk").value)return say(T("اكمل الخانات.","Fill all fields."));if(D.pendingPic&&validPic(D.pendingPic)){PICS[name]=D.pendingPic;try{localStorage.setItem("bsfuel_pics",JSON.stringify(PICS))}catch(e){}D.pendingPic=""}store([{ar:name,en:name,k,u:"g",qty:q}])}
if(a=="pick"){D.amt=$("#amt").value;D.more=$("#more").value;D.ans[i]=D.ans[i]==b.dataset.v?"":b.dataset.v;render()}
if(a=="calc"){D.amt=$("#amt").value.trim();D.more=$("#more").value;compute()}
if(a=="range"){D.pick=i;render()}
if(a=="done")store(D.res.map(x=>{const m=x.k?x[D.pick]/x.k:1,h=100/x.g;return{ar:x.ar,en:x.en,k:x[D.pick]*h,p:x.p*m*h,c:x.c*m*h,f:x.f*m*h,u:"g",qty:x.g}}));
if(["plus","minus","drop"].includes(a)){const[j,k]=i.split(":"),m=get().meals[j],x=m.parts[k],st=x.u=="g"||x.u=="ml"?10:x.u=="lb"?.25:.5;if(a=="drop"){if(!b.dataset.ok)return askDel(T(x.ar,x.en),()=>{b.dataset.ok=1;b.click()});m.parts.splice(k,1);if(!m.parts.length)get().meals.splice(j,1)}else{x.qty=Math.round(Math.max(Math.min(st,x.qty),x.qty+(a=="plus"?st:-st))*100)/100;if(m.kind=="drink")x.cupBase=Math.round((x.qty/(m.cups||1))*1000)/1000;}undo=null;save();render()}
if(a=="end"){make().status="done";save();go("report")}
if(a=="plan"){if(date<=day()){const from=get(),to=day(1);if(!get(to).meals.length)S.days[to]={status:"plan",meals:JSON.parse(JSON.stringify(from.meals))};date=to}make().status="plan";undo=null;save();go("report");say(T("دي خطة يوم ","Plan for ")+date)}
if(a=="suggest")suggest();
if(a=="undo"&&undo&&undo.date==date){get().meals.flatMap(m=>m.parts).forEach((x,k)=>x.qty=undo.q[k]);undo=null;save();render()}
if(a=="open"){date=i;undo=null;go("home")}
if(a=="pdf")safePdf(dayPdf);
if(a=="wpdf"){const w=weekSum(),av=k=>R(w.t[k]/(w.n||1));safePdf(()=>pdf([T("التقرير الأسبوعي","Weekly report")+`: ${wk()[0]} → ${wk()[6]}`,"",T("إجمالي السعرات","Total calories")+`: ${R(w.t.k)}`,T("بروتين","Protein")+`: ${R(w.t.p)} ${T("جم","g")} · `+T("كارب","Carbs")+`: ${R(w.t.c)} ${T("جم","g")} · `+T("دهون","Fat")+`: ${R(w.t.f)} ${T("جم","g")}`,T("المتوسط اليومي","Daily average")+`: ${av("k")} ${T("سعرة","kcal")} · ${T("بروتين","P")} ${av("p")} · ${T("كارب","C")} ${av("c")} · ${T("دهون","F")} ${av("f")}`,"",...weekLines(),"",...weekTips().map(t=>"• "+t[1]),"","⚕ "+DISC()],`week-${wk()[6]}.pdf`))}
if(a=="resetAsk"){resetConfirm=1;render();return}
if(a=="resetCancel"){resetConfirm=0;render();return}
if(a=="resetLogs"){resetConfirm=0;S.days={};PICS={};try{localStorage.removeItem("bsfuel_pics");localStorage.removeItem("bsfuel_auto_backup")}catch(e){}save();savePics();go("home");say(T("تم مسح السجلات فقط ✓ (الهدف ومفاتيح API محفوظة)","Logs cleared ✓ (Target & API keys kept)"));return}
if(a=="resetAll"){resetConfirm=0;try{for(const k of["bsfit2","bsfuel_v2","bsfuel_pics","bsfuel_auto_backup","bsfuel_combos","bsfuel_rest_menus","bsfuel_drink_menus","bsfuel_last_check","bsfuel_last_export","bsfuel_gemini_key","bsfuel_gemini_model","bsfuel_gemini_auto","bsfuel_gemini_verified","bsfuel_usda_key"])localStorage.removeItem(k)}catch(e){}S={lang:S.lang||"en",units:S.units||"us",target:0,days:{}};PICS={};go("home");say(T("تمت إعادة ضبط التطبيق بالكامل ✓","Full app reset complete ✓"));return}
if(a=="export"){const d=JSON.stringify(buildBackup(true));localStorage.setItem("bsfuel_last_export",Date.now());if(!await give("blackstone-fuel.json",d)){const o=$("#out");o.hidden=false;o.value=d}}});
document.addEventListener("input",e=>{if(e.target.id=="q")D.name=e.target.value;if(e.target.id=="own")D.own=e.target.value;if(e.target.id=="offq")D.offQ=e.target.value});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target&&e.target.id==="offq"){e.preventDefault();D.offQ=e.target.value.trim();runOffSearch(D.offQ)}});
document.addEventListener("click",e=>{if(e.target.id=="date")try{e.target.showPicker()}catch(x){}});
document.addEventListener("change",async e=>{const t=e.target;if(t.classList.contains("tq")){D.tray[t.dataset.i].qty=n(t.value);render()}if(t.classList.contains("iq")){D.tray[t.dataset.i][t.dataset.k]=t.value;render()}if(t.classList.contains("tu")){const x=D.tray[t.dataset.i];x.u=t.value;x.qty=START[x.u];render()}if(t.id=="units"){S.units=t.value;save();render()}if(t.id=="lang"){S.lang=t.value;save();render()}
if(t.id=="gemAutoIn"&&typeof setGemAuto==="function"){setGemAuto(t.checked);say(t.checked?T("تم تفعيل التحليل التلقائي للصور ✓","Auto AI photo scan enabled ✓"):T("تم إيقاف التحليل التلقائي للصور.","Auto AI photo scan turned off."))}
if(t.id=="rrQty"&&restSel){restBaseG=toBaseGrams(n(t.value),restUnit,restSel.serving_g||100,1);restSel.kcal_cur=Math.round(((restSel.kcal_min+restSel.kcal_max)/2)*(restBaseG/Math.max(1,restSel.serving_g||100)));render()}
if(t.id=="rrUnit"&&restSel){restUnit=t.value;render()}if(t.id=="grUnitSel"){grPortion=t.value;grMult=t.value=="g"||t.value=="ml"?100:1;render()}
if(t.id=="grMultIn"){grMult=Math.max(0.1,n(t.value)||1);render()}
if(t.id=="restMenuSearchIn"){restMenuFilter=t.value;render();const q=$("#restMenuSearchIn");if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length)}}if(t.id=="date"&&t.value){date=t.value;undo=null;render()}if(t.classList.contains("ph")&&t.files&&t.files[0]){D.name="";identify(t.files[0])}if(t.classList.contains("one")&&t.files[0])one(t.files[0]);if(t.classList.contains("swapf")&&t.files[0])one(t.files[0],D.cur);if(t.classList.contains("val")){D.tray[D.cur][t.dataset.k]=n(t.value);render()}if(t.classList.contains("mypic")&&t.files[0])myPhoto(t.files[0]);if(t.classList.contains("bcfile")&&t.files[0]){const bc=await scanBarcodeFromFile(t.files[0]);if(bc){D.offQ=bc;runOffSearch(bc)}else say(T("ما لقتش باركود واضح في الصورة. اكتب الرقم يدويًا.","No clear barcode found in photo. Type the code manually."))}if(t.id=="import"&&t.files[0])try{const raw=JSON.parse(await t.files[0].text());S=clean(raw);heal();if(raw&&raw.pics&&typeof raw.pics==="object"){let nP=0;for(const k in raw.pics)if(validPic(raw.pics[k])){PICS[k]=raw.pics[k];nP++}if(nP)try{localStorage.setItem("bsfuel_pics",JSON.stringify(PICS))}catch(e){}}if(raw&&Array.isArray(raw.combos)&&typeof saveCombos==="function")saveCombos(raw.combos);save();step="home";render();say(T("تم استيراد البيانات بنجاح.","Backup imported successfully."))}catch(x){say(T("الملف مش صالح.","Invalid file."))}});
heal();render();
if(recovered)say(T("البيانات كانت تالفة واتسترجعت من النسخة الاحتياطية.","Damaged data was restored from the automatic backup."));else if(selfTest().length)say(T("فحص الحسابات لقى مشكلة.","The calculation check found a problem."));
function fmtBuildTime(loc){
  try{
    const d=new Date(APP_BUILD_ISO);
    const wd=d.toLocaleDateString(loc,{weekday:"long"});
    const tm=d.toLocaleTimeString(loc,{hour:"numeric",minute:"2-digit"});
    return`${wd} · ${tm}`;
  }catch(e){return APP_BUILD}
}
function syncUpCard(){
  const loc=T("ar-EG","en-US"),bd=new Date(APP_BUILD_ISO);
  const mo=$("#calMo"),dy=$("#calDy"),st=$("#upStatus"),dt=$("#upDot"),lb=$("#upState"),vi=$("#verInfo"),bt=$("#upBuild"),sb=$("#upSub");
  if(mo)mo.textContent=bd.toLocaleDateString(loc,{month:"short"}).toUpperCase();
  if(dy)dy.textContent=String(bd.getDate());
  const mode=!isOnline()?"offline":upState;
  const labels={
    ok:T("أحدث إصدار","UP TO DATE"),
    checking:T("جاري الفحص…","CHECKING…"),
    update:T("يوجد تحديث","UPDATE AVAILABLE"),
    offline:T("أوفلاين","OFFLINE")
  };
  if(st)st.className="up-status "+mode;
  if(dt)dt.className="up-dot "+mode;
  if(lb)lb.textContent=labels[mode]||labels.ok;
  if(vi)vi.textContent=APP_VERSION;
  if(bt)bt.textContent=fmtBuildTime(loc);
  if(sb){
    let lc="";try{lc=localStorage.getItem(LAST_CHECK_STORE)||""}catch(e){}
    if(lc){
      try{
        const tm=new Date(lc).toLocaleString(loc,{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});
        sb.textContent=T(`آخر فحص · ${tm}`,`Last update · checked ${tm}`);
      }catch(e){sb.textContent=T("آخر تحديث · اضغط للفحص","Last update · tap to check")}
    }else sb.textContent=T("آخر تحديث · اضغط للفحص","Last update · tap to check");
  }
  if(document.querySelectorAll){
    for(const b of document.querySelectorAll("[data-lang]"))b.classList?.toggle?.("on",b.dataset.lang===S.lang);
    for(const b of document.querySelectorAll("[data-unit]"))b.classList?.toggle?.("on",b.dataset.unit===S.units);
  }
  syncFooter();
}
function syncFooter(){
  const ft=$("#siteFooter"),im=$("#ftImg"),cr=$("#ftCredit"),cp=$("#ftCopy"),pr=$("#ftPriv");
  if(ft)ft.dir=T("rtl","ltr");
  if(im)im.alt=T("Black Stone لتطوير الويب والبرمجة","Black Stone, Web Development & Code");
  if(cr)cr.textContent=T("تصميم وتطوير Black Stone","Designed & developed by Black Stone");
  if(cp)cp.textContent=T("© 2026 Black Stone. جميع الحقوق محفوظة.","© 2026 Black Stone. All rights reserved.");
  if(pr)pr.textContent=T("الخصوصية وإخلاء المسؤولية","Privacy & Disclaimer");
}
let lastError="";
window.addEventListener?.("error",e=>{lastError=String(e.message||"")});
window.addEventListener?.("unhandledrejection",e=>{lastError=String(e.reason&&e.reason.message||e.reason||"")});
async function diagnose(){
  const found=[],fixed=[];
  const run=async(name,fn)=>{try{await fn()}catch(e){console.error(e);found.push(name)}};
  await run(T("فحص الحسابات","calculation check"),()=>{const bad=selfTest();if(bad.length)found.push(T("حسابات: ","calculations: ")+bad.slice(0,3).join(", "))});
  await run(T("فحص البيانات","data check"),()=>{const c=heal();if(c){save();render();fixed.push(T(`${c} قيمة غلط`,`${c} bad values`))}});
  await run(T("فحص الأيقونات","icon check"),()=>{const box=document.createElement("div");box.style.cssText="position:absolute;visibility:hidden";document.body.appendChild(box);
    const off=Object.keys(IC).filter(k=>{box.innerHTML=ic(k);const b=box.querySelector("svg").getBBox();return b.x<-.5||b.y<-.5||b.x+b.width>24.5||b.y+b.height>24.5});
    box.remove();if(off.length)found.push(T("أيقونات خارجة: ","icons out of bounds: ")+off.join(", "))});
  await run(T("فحص التنسيق","layout check"),()=>{fit();const h=document.documentElement;if(h.scrollWidth>h.clientWidth+1)found.push(T("الشاشة أعرض من الموبايل","page wider than screen"));
    const broken=[...document.images].filter(i=>i.complete&&!i.naturalWidth).length;if(broken)found.push(T(`${broken} صورة مش بتفتح`,`${broken} broken images`))});
  await run(T("مكتبة الـPDF","PDF library"),async()=>{if(!window.jspdf){await loadPdfLib();fixed.push("PDF")}});
  await run(T("ملفات الأوفلاين","offline files"),async()=>{if(!("caches"in window)||!isOnline()||!(await caches.has(SW_CACHE)))return;const c=await caches.open(SW_CACHE);let added=0;
    for(const f of ["./index.html","./style.css","./app.js","./photo.js","./usda.js","./nav.js","./help.js","./dropdown.js"])if(!(await c.match(f))){await c.add(f);added++}
    if(added)fixed.push(T(`${added} ملف ناقص`,`${added} missing files`))});
  if(lastError){found.push(T("خطأ في الكود: ","code error: ")+lastError.slice(0,80));lastError=""}
  return(fixed.length?T(" · اتصلّح: "," · Fixed: ")+fixed.join(", "):"")+(found.length?T(" · محتاج مراجعة: "," · Needs review: ")+found.join(" | "):T(" · الفحص سليم ✓"," · Checks passed ✓"));
}
async function checkForUpdate(){
  const ub=$("#updBtn");
  if(ub){ub.disabled=true;ub.classList.add("spinning")}
  try{
    if(!isOnline()){upState="offline";syncUpCard();const r=await diagnose();say(T("إنت أوفلاين","Offline")+r);return}
    upState="checking";syncUpCard();
    say(T("بفحص التحديثات والأخطاء…","Checking for updates and errors…"));
    const res=await fetch(`./sw.js?t=${Date.now()}`,{cache:"no-store"});
    if(!res.ok)throw new Error("http "+res.status);
    const remote=((await res.text()).match(/bsfuel-[\w.-]+/)||[SW_CACHE])[0];
    try{localStorage.setItem(LAST_CHECK_STORE,new Date().toISOString())}catch(e){}
    if(remote!==SW_CACHE){
      upState="update";syncUpCard();
      say(T(`لقينا إصدار جديد (${remote}). جاري التحديث…`,`Update found (${remote}). Updating…`));
      const reg=("serviceWorker"in navigator)?await navigator.serviceWorker.getRegistration():null;
      if(reg){
        await reg.update();
        const w=reg.installing||reg.waiting;
        if(w){w.postMessage({type:"SKIP_WAITING"});
          await new Promise(ok=>{const done=()=>{if(w.state==="activated"||w.state==="redundant")ok()};w.addEventListener("statechange",done);done();setTimeout(ok,20000)});
          if(w.state==="redundant")throw new Error("install failed")}
      }
      location.reload();return;
    }
    upState="ok";syncUpCard();
    const r=await diagnose();
    say(T(`أنت على أحدث إصدار · ${APP_VERSION}`,`Up to date · ${APP_VERSION}`)+r);
  }catch(e){
    console.error(e);upState="ok";syncUpCard();
    say(T("التحديث ما تمش دلوقتي. جرّب تاني.","The update did not finish. Try again."));
  }finally{
    if(ub){ub.disabled=false;ub.classList.remove("spinning")}
  }
}
document.addEventListener("click",e=>{
  const ref=e.target&&e.target.closest&&e.target.closest("#updBtn");
  if(ref)return checkForUpdate();
  const lg=e.target&&e.target.closest&&e.target.closest("[data-lang]");
  if(lg){
    
    S.lang=lg.dataset.lang==="ar"?"ar":"en";save();render();return;
  }
  const un=e.target&&e.target.closest&&e.target.closest("[data-unit]");
  if(un){S.units=un.dataset.unit==="metric"?"metric":"us";save();render();return}
});
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js");

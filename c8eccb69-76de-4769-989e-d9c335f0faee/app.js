const categories = [
  {id:"auxiliary",fa:"ماشین‌آلات فرعی",en:"Auxiliary Machinery",short:"پمپ‌ها، کمپرسورها، بویلرها و تجهیزات کمکی موتورخانه",image:"https://images.unsplash.com/photo-1720371144909-743d94bb7e56?auto=format&fit=crop&w=900&q=85",imageAlt:"Machinery and pipework in an industrial equipment room",items:["پمپ‌ها|Pumps","کمپرسورهای هوا|Air Compressors","تصفیه‌کننده‌ها|Purifiers","بویلرها|Boilers","مبدل‌های حرارتی|Heat Exchangers","تولیدکننده آب شیرین|Fresh Water Generator","جداساز آب روغنی|Oily Water Separator","تصفیه فاضلاب|Sewage Treatment","کوره سوزاننده|Incinerator"]},
  {id:"diesel",fa:"موتورهای دیزل دریایی",en:"Diesel Engines",short:"طراحی، اجزا، عملکرد و عیب‌یابی موتورهای دیزل کشتی",image:"https://images.unsplash.com/photo-1523559094051-53bac879eb80?auto=format&fit=crop&w=900&q=85",imageAlt:"A real diesel generator engine with visible belts and components",items:["موتور دو زمانه|Two-Stroke Engine","موتور چهار زمانه|Four-Stroke Engine","موتور اصلی|Main Engine","موتور کمکی|Auxiliary Engine","پیستون و رینگ|Piston & Rings","لاینر سیلندر|Cylinder Liner","میل‌لنگ|Crankshaft","میل سوپاپ|Camshaft","سامانه تزریق سوخت|Fuel Injection","توربوشارژر|Turbocharger","سوپاپ‌ها|Engine Valves","سامانه راه‌اندازی|Starting System"]},
  {id:"electrical",fa:"سیستم‌های الکتریکی کشتی",en:"Marine Electrical Systems",short:"تولید، توزیع، حفاظت و کنترل برق کشتی",image:"https://images.unsplash.com/photo-1761141535640-c78744c4f369?auto=format&fit=crop&w=900&q=85",imageAlt:"Marine-style electrical control room with switchboards and gauges",items:["ژنراتورها|Generators","آلترناتورها|Alternators","تابلو برق اصلی|Main Switchboard","تابلو اضطراری|Emergency Switchboard","ترانسفورماتورها|Transformers","موتورهای الکتریکی|Electric Motors","کلیدهای مدار شکن|Circuit Breakers","توزیع قدرت|Power Distribution","عایق و ارتینگ|Insulation & Earthing","اتصال ساحلی|Shore Connection","سیستم باتری|Battery Systems"]},
  {id:"fuel",fa:"سیستم سوخت‌رسانی",en:"Fuel Oil System",short:"انتقال، تصفیه، کنترل ویسکوزیته و تزریق سوخت",image:"https://images.unsplash.com/photo-1758873263491-f3969d8c6fda?auto=format&fit=crop&w=900&q=85",imageAlt:"Industrial filtration equipment with gauges and filters",items:["انتقال سوخت|Fuel Transfer","تصفیه سوخت|Fuel Purification","تأمین سوخت|Fuel Supply","پمپ‌های بوستر|Booster Pumps","فیلتر سوخت|Fuel Filters","گرم‌کن سوخت|Fuel Heaters","کنترل ویسکوزیته|Viscosity Control","تزریق سوخت|Fuel Injection"]},
  {id:"lubrication",fa:"سیستم روغن‌کاری",en:"Lubrication Oil System",short:"روغن‌کاری اصلی، سیلندرها و یاتاقان‌ها",image:"https://images.unsplash.com/photo-1777118947168-b6e806cb80cf?auto=format&fit=crop&w=900&q=85",imageAlt:"A pleated oil filter used in an industrial lubrication system",items:["پمپ روغن‌کاری|Lube Oil Pumps","فیلتر روغن|Oil Filters","سردکن روغن|LO Coolers","روغن‌کاری سیلندر|Cylinder Lubrication","تانک کارتر|Sump Tanks","تصفیه روغن|Oil Purification","روغن‌کاری یاتاقان|Bearing Lubrication"]},
  {id:"cooling",fa:"سیستم خنک‌کاری",en:"Cooling Water System",short:"خنک‌کاری مرکزی، آب دریا و آب شیرین",image:"https://images.unsplash.com/photo-1660543228631-3f2341090afe?auto=format&fit=crop&w=900&q=85",imageAlt:"Large industrial cooling machinery connected to pipework",items:["خنک‌کاری مرکزی|Central Cooling","خنک‌کاری آب دریا|Sea Water Cooling","خنک‌کاری آب شیرین|Fresh Water Cooling","پمپ‌های خنک‌کاری|Cooling Pumps","منبع انبساط|Expansion Tank","شیر ترموستاتیک|Thermostatic Valve","خنک‌کن هوا|Air Cooler","مبدل حرارتی|Heat Exchanger"]},
  {id:"air",fa:"هوای فشرده و راه‌اندازی",en:"Compressed Air System",short:"هوای راه‌اندازی، کنترل، سرویس و توزیع هوا",image:"https://images.unsplash.com/photo-1738918922725-d70c666ddccb?auto=format&fit=crop&w=900&q=85",imageAlt:"A row of industrial air receiver tanks",items:["هوای راه‌اندازی|Starting Air","کمپرسور هوا|Air Compressor","منبع هوای فشرده|Air Receiver","شیر راه‌اندازی|Starting Valve","هوای کنترل|Control Air","هوای سرویس|Service Air","خشک‌کن هوا|Air Dryer","توزیع هوا|Air Distribution"]},
  {id:"steering",fa:"سیستم فرمان‌پذیری",en:"Steering Gear System",short:"اجرا، کنترل و ایمنی هدایت کشتی",image:"https://images.unsplash.com/photo-1788629325547-041ccf2684f2?auto=format&fit=crop&w=900&q=85",imageAlt:"A ship steering wheel and instrument panel inside a boat cabin",items:["فرمان دو پایه|Two-Ram Gear","فرمان چهار پایه|Four-Ram Gear","پمپ هیدرولیک|Hydraulic Pumps","واحد قدرت هیدرولیک|Hydraulic Power Unit","شیرهای کنترلی|Control Valves","سکان|Rudder","ساقه سکان|Rudder Stock","فرمان اضطراری|Emergency Steering","لوله‌کشی هیدرولیک|Hydraulic Piping"]},
  {id:"navigation",fa:"سامانه‌های ناوبری",en:"Navigation Systems",short:"رادار، GPS، ECDIS، AIS و ابزارهای هدایت کشتی",image:"./ship-background.jpg",imageAlt:"A commercial vessel at sea, illustrating marine navigation",items:["رادار دریایی|Marine Radar","سامانه GPS|GPS","سامانه ECDIS|ECDIS","سامانه AIS|Automatic Identification System","ژیروکامپاس|Gyrocompass","عمق‌یاب|Echo Sounder","سرعت‌سنج کشتی|Speed Log","خلبان خودکار|Autopilot","سامانه ناوبری اینرسی|Inertial Navigation System","ثبت‌کننده اطلاعات سفر|Voyage Data Recorder"]},
  {id:"propulsion",fa:"سیستم رانش و انتقال قدرت",en:"Propulsion System",short:"شفت، ملخ، گیربکس و پیشرانش کشتی",image:"https://images.unsplash.com/photo-1702935285687-575ac7299861?auto=format&fit=crop&w=900&q=85",imageAlt:"A large marine propeller displayed on a dockside walkway",items:["شفت اصلی|Main Shaft","ملخ کشتی|Propeller","استرن تیوب|Stern Tube","یاتاقان شفت|Shaft Bearings","کوپلینگ|Couplings","گیربکس کاهش|Reduction Gearbox","ملخ گام‌قابل کنترل|CPP","بوستر|Bow Thruster","همراستایی شفت|Shaft Alignment"]},
  {id:"piping",fa:"سیستم‌های لوله‌کشی کشتی",en:"Marine Piping Systems",short:"سیستم‌های آب، سوخت، بلیج، بالاست و حریق",image:"https://images.unsplash.com/photo-1682268294196-8a8dd14c0326?auto=format&fit=crop&w=900&q=85",imageAlt:"Pipes and valves inside a ship",items:["سیستم بلیج|Bilge System","سیستم بالاست|Ballast System","لوله حریق|Fire Main","لوله سوخت|Fuel Oil Piping","لوله روغن|Lube Oil Piping","لوله خنک‌کاری|Cooling Piping","سیستم بخار|Steam System","لوله هوای فشرده|Air Piping","آب آشامیدنی|Fresh Water","لوله فاضلاب|Sewage Piping"]},
  {id:"automation",fa:"کنترل و اتوماسیون موتورخانه",en:"Automation & Control",short:"PLC، سنسورها، هشدارها و سیستم ایمنی",image:"https://images.unsplash.com/photo-1685720543547-cc4873188c75?auto=format&fit=crop&w=900&q=85",imageAlt:"A control room filled with electronic monitoring equipment",items:["سیستم PLC|PLC Systems","سنسورها|Sensors","کنترل دما|Temperature Control","کنترل فشار|Pressure Control","کنترل سطح|Level Control","هشدار و مانیتورینگ|Alarm System","کنترل از راه دور|Remote Control","سیستم ایمنی موتور|Engine Safety","کنترل پمپ اتوماتیک|Pump Control","سامانه UMS|UMS Systems"]},
  {id:"hvac",fa:"تهویه و تبرید",en:"HVAC & Refrigeration",short:"تهویه، سردخانه، کولر و تاسیسات تبرید",image:"https://images.unsplash.com/photo-1698479603408-1a66a6d9e80f?auto=format&fit=crop&w=900&q=85",imageAlt:"Industrial air-conditioning units",items:["ماشین تبرید|Refrigeration Plant","تهویه مطبوع|Air Conditioning","سامانه تهویه|Ventilation","کمپرسور تبرید|Refrigeration Compressor","تبخیرکننده|Evaporator","کندانسور|Condenser","واحد تهویه هوا|Air Handling Unit","اتاق‌های سرد|Cold Rooms"]},
  {id:"safety",fa:"ایمنی موتورخانه",en:"Engine Room Safety",short:"حریق، اضطراری، خروج و حفاظت موتور",image:"https://images.unsplash.com/photo-1770228528400-c09e42a74fa5?auto=format&fit=crop&w=900&q=85",imageAlt:"Fire hose box mounted on a ship",items:["سیستم ثابت CO2|Fixed CO2 System","تشخیص حریق|Fire Detection","پمپ‌های آتش‌نشانی|Fire Pumps","پمپ اضطراری|Emergency Fire Pump","سامانه آب مه‌پاش|Water Mist","ژنراتور اضطراری|Emergency Generator","راه‌های خروج|Escape Systems","حفاظت کارتر|Crankcase Protection"]},
  {id:"maintenance",fa:"تعمیرات و نگهداری",en:"Maintenance & Troubleshooting",short:"PMS، اورهال، آنالیز ارتعاش و عیب‌یابی",image:"https://images.unsplash.com/photo-1791218611508-28745922e368?auto=format&fit=crop&w=900&q=85",imageAlt:"A crew member inspecting equipment in a submarine engine room",items:["سامانه نگهداری PMS|Planned Maintenance","اورهال موتور|Engine Overhauling","بازرسی یاتاقان|Bearing Inspection","نگهداری پمپ|Pump Maintenance","اورهال شیر|Valve Overhauling","آنالیز ارتعاش|Vibration Analysis","عیب‌یابی|Troubleshooting","مانیتورینگ وضعیت|Condition Monitoring","همراستایی و کلیرانس|Alignment & Clearance"]},
  {id:"instrumentation",fa:"ابزار دقیق",en:"Instrumentation",short:"اندازه‌گیری فشار، دما، جریان، سطح و ارتعاش",image:"https://images.unsplash.com/photo-1791230460946-cf71f2b07e58?auto=format&fit=crop&w=900&q=85",imageAlt:"Engine-panel tachometer and pressure gauges aboard a ship",items:["فشارسنج|Pressure Gauges","دماسنج|Thermometers","فلوسنج|Flow Meters","سنسور سطح|Level Gauges","تاکومتر|Tachometers","مولتی‌متر|Multimeters","میگر|Meggers","کلمپ متر|Clamp Meters","ابزار کالیبراسیون|Calibration"]},
  {id:"thermo",fa:"ترمودینامیک و مکانیک سیالات",en:"Thermodynamics & Fluids",short:"چرخه‌ها، انتقال حرارت، پمپ‌ها و محاسبات جریان",image:"https://images.unsplash.com/photo-1729997310227-cf906bb3a84a?auto=format&fit=crop&w=900&q=85",imageAlt:"The internal mechanism of a steam engine",items:["ترمودینامیک|Thermodynamics","مکانیک سیالات|Fluid Mechanics","انتقال حرارت|Heat Transfer","نظریه پمپ و توربین|Pump & Turbine","احتراق|Combustion","چرخه موتور دیزل|Diesel Cycle","خواص سیالات|Fluid Properties","محاسبات فشار و جریان|Pressure & Flow"]}
];
const resources=[
  {id:"little-mcgeorge",title:"General Engineering Knowledge",description:"مرجعی فشرده برای آشنایی با دانش پایه مهندسی دریایی، ماشین‌آلات و سامانه‌های کشتی.",cover:"https://covers.openlibrary.org/b/id/1399256-L.jpg",coverAlt:"Cover of General Engineering Knowledge by H. D. McGeorge",aliases:["مک‌جورج کوچک","کتاب مکجورج کوچک","Little McGeorge","General Engineering Knowledge","H. D. McGeorge"]},
  {id:"big-mcgeorge",title:"Marine Auxiliary Machinery",description:"مرجعی جامع درباره ماشین‌آلات کمکی دریایی، از جمله پمپ‌ها، بویلرها، کمپرسورها و دیگر تجهیزات موتورخانه.",cover:"https://covers.openlibrary.org/b/id/1400445-L.jpg",coverAlt:"Cover of Marine Auxiliary Machinery, the McGeorge reference",aliases:["مک‌جورج بزرگ","کتاب مکجورج بزرگ","Big McGeorge","Marine Auxiliary Machinery","H. D. McGeorge"]},
  {id:"reeds-vol-8",title:"Reeds Vol. 8 – General Engineering Knowledge for Marine Engineers",description:"مبانی مهندسی عمومی، ماشین‌آلات دریایی، سامانه‌های کمکی و دانش فنی ضروری برای مهندسان دریایی را پوشش می‌دهد.",cover:"https://covers.openlibrary.org/b/id/8821856-L.jpg",coverAlt:"Reeds Vol. 8: General Engineering Knowledge for Marine Engineers",aliases:["ریدز جلد ۸","ریدز جلد 8","Reeds Volume 8","General Engineering Knowledge"]},
  {id:"reeds-vol-12",title:"Reeds Vol. 12 – Motor Engineering Knowledge for Marine Engineers",description:"بر موتورهای دیزل دریایی، اجزای موتور، تزریق سوخت، احتراق و شیوه کار موتور تمرکز دارد.",cover:"https://covers.openlibrary.org/b/id/8821840-L.jpg",coverAlt:"Reeds Vol. 12: Motor Engineering Knowledge for Marine Engineers",aliases:["ریدز جلد ۱۲","ریدز جلد 12","Reeds Volume 12","Motor Engineering Knowledge"]},
  {id:"reeds-vol-5",title:"Reeds Vol. 5 – Ship Construction",description:"ساختار کشتی، بدنه، روش‌های کشتی‌سازی، مواد و اجزای سازه‌ای را توضیح می‌دهد.",cover:"https://covers.openlibrary.org/b/id/9143060-L.jpg",coverAlt:"Reeds Vol. 5: Ship Construction for Marine Engineers",aliases:["ریدز جلد ۵","ریدز جلد 5","Reeds Volume 5","Ship Construction"]},
  {id:"whartons-marine-engineering",title:"Wharton's Marine Engineering",description:"مرجعی تخصصی برای یادگیری اصول کارکرد موتورهای دریایی، شناخت اجزای اصلی، بررسی چرخه‌های کاری و درک عملکرد سیستم‌ها و ماشین‌آلات موتورخانه کشتی.",cover:"./whartons-marine-engineering-cover.png",coverAlt:"Diesel Engines, Third Edition, by A. J. Wharton (user-provided cover)",pdf:"./Diesel_Engines_A_J_Wharton_1991.pdf",aliases:["ای جی وارتون","A. J. Wharton","Diesel Engines","موتورهای دیزل"]},
  {id:"practical-marine-electrical-knowledge",title:"Practical Marine Electrical Knowledge – Dennis T. Hall",description:"سامانه‌های برق دریایی، ژنراتورها، آلترناتورها، تابلوهای برق، موتورهای الکتریکی، ترانسفورماتورها و حفاظت الکتریکی را توضیح می‌دهد.",cover:"https://covers.openlibrary.org/b/id/9001710-L.jpg",coverAlt:"Practical Marine Electrical Knowledge",aliases:["دانش کاربردی برق دریایی","Dennis T. Hall","Marine Electrical Knowledge","Electrical Systems"]}
];
const equipmentAliases={
 "diesel|Turbocharger":["توربوچارژر","توربوشارژر","توربو شارژر","Turbo Charger","TC"],
 "diesel|Main Engine":["موتور دیزل","موتور اصلی","Diesel Engine","ME"],
 "diesel|Auxiliary Engine":["موتور دیزل کمکی","Diesel Generator Engine","AE"],
 "auxiliary|Purifiers":["جداکننده سوخت","تصفیه‌کننده سوخت","Fuel Oil Purifier","Fuel Purifier","FO Purifier","Separator"],
 "fuel|Fuel Purification":["جداکننده سوخت","تصفیه‌کننده سوخت","Fuel Oil Purifier","Fuel Purifier","FO Purifier","FO Separator"],
 "fuel|Fuel Transfer":["FO Transfer","Fuel Oil Transfer","HFO System"],
 "fuel|Fuel Supply":["سیستم سوخت","Fuel Oil Supply","FO System","HFO","MDO"],
 "lubrication|LO Coolers":["کولر روغن","Lubricating Oil Cooler","LO Cooler","LO"],
 "cooling|Sea Water Cooling":["آب دریا","SW Cooling","SW"],
 "cooling|Fresh Water Cooling":["آب شیرین","FW Cooling","FW"],
 "air|Starting Air":["هوای استارت","Start Air","SA"],
 "steering|Two-Ram Gear":["سیستم فرمان","فرمان هیدرولیک","Steering Gear","Steering System"],
 "steering|Four-Ram Gear":["سیستم فرمان","فرمان هیدرولیک","Steering Gear","Steering System"],
 "steering|Hydraulic Power Unit":["HPU","Hydraulic Unit"],
 "propulsion|CPP":["ملخ گام‌متغیر","Controllable Pitch Propeller"],
 "automation|PLC Systems":["Programmable Logic Controller"],
 "automation|UMS Systems":["Unattended Machinery Space"],
 "maintenance|Planned Maintenance":["سامانه نگهداری و تعمیرات","PMS"],
 "hvac|Refrigeration Plant":["سیستم تبرید","Refrigeration System","HVAC"],
 "hvac|Air Conditioning":["AC","A/C"],
 "safety|Fixed CO2 System":["سیستم اطفای حریق CO2","CO2 Fire System"]
};
const equipmentDescriptions={
 "Pumps":"انتقال سیالات میان تانک‌ها و سامانه‌های موتورخانه.",
 "Turbocharger":"افزایش هوای ورودی موتور با استفاده از انرژی گازهای خروجی.",
 "Fuel Purification":"جداسازی آب و ذرات آلاینده از سوخت پیش از مصرف.",
 "Purifiers":"جداسازی آب و ذرات جامد از سوخت یا روغن با نیروی گریز از مرکز.",
 "Steering Gear":"تبدیل فرمان کنترلی به حرکت هیدرولیکی سکان.",
 "Main Engine":"تولید توان اصلی برای به حرکت درآوردن سامانه رانش کشتی.",
 "CPP":"تنظیم گام ملخ برای کنترل نیروی رانش و جهت حرکت."
};
document.addEventListener("error",event=>{
 const image=event.target;
 if(image instanceof HTMLImageElement&&!image.dataset.fallback){
  image.dataset.fallback="true";
  image.src="./ship-background.jpg";
 }
},true);
const grid=document.getElementById("categoryGrid");
categories.forEach((c,i)=>{
  const a=document.createElement("a");a.className="category-card";a.href=`#category/${c.id}`;a.innerHTML=`<img src="${c.image}" alt="${c.imageAlt}" loading="lazy"><span class="card-number">${String(i+1).padStart(2,"0")}</span><span class="card-arrow">←</span><div class="card-content"><h3>${c.fa}</h3><span class="english-title">${c.en}</span><p>${c.short}</p></div>`;grid.appendChild(a);
});
document.getElementById("resourceGrid").innerHTML=resources.map(r=>`<a class="resource-card" href="#resource/${r.id}"><span class="resource-card-cover"><img src="${r.cover}" alt="${r.coverAlt}" loading="lazy"></span><span class="resource-card-body"><h3 lang="en" dir="ltr">${r.title}</h3><p lang="fa" dir="rtl">${r.description}</p><span class="resource-card-link">مشاهده جزئیات کتاب <b aria-hidden="true">←</b></span></span></a>`).join("");

const navLinks=document.getElementById("navLinks");
navLinks.innerHTML=`<div class="nav-item"><a href="#home">صفحه اصلی</a></div><div class="nav-item"><button type="button" aria-haspopup="true" aria-expanded="false" aria-controls="categoryMenu">دسته‌های آموزشی</button><div class="dropdown nav-dropdown-grid" id="categoryMenu">${categories.map((c,index)=>`<a href="#category/${c.id}"><span class="drop-icon">${["⚙","◉","ϟ","▤"][index%4]}</span><span>${c.fa}<br><small>${c.en}</small></span></a>`).join("")}</div></div><div class="nav-item"><button type="button" aria-haspopup="true" aria-expanded="false" aria-controls="resourceMenu">منابع آموزشی</button><div class="dropdown" id="resourceMenu">${resources.map(r=>`<a href="#resource/${r.id}"><span class="drop-icon">▤</span><span lang="en" dir="ltr">${r.title}</span></a>`).join("")}</div></div>`;

function setNavigationMenu(item,open){
 const button=item.querySelector("button");
 item.classList.toggle("open",open);
 button.setAttribute("aria-expanded",String(open));
}
function closeNavigationMenus(){
 document.querySelectorAll(".nav-item.open").forEach(item=>setNavigationMenu(item,false));
}
document.querySelectorAll(".nav-item").forEach(item=>{
 const button=item.querySelector("button");
 if(button)button.addEventListener("click",()=>{
  const shouldOpen=!item.classList.contains("open");
  closeNavigationMenus();
  setNavigationMenu(item,shouldOpen);
 });
});
document.addEventListener("click",event=>{if(!event.target.closest(".nav-item"))closeNavigationMenus()});
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeNavigationMenus()});
document.getElementById("menuToggle").addEventListener("click",e=>{navLinks.classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",navLinks.classList.contains("open"))});

const searchPanel=document.getElementById("searchPanel");
const searchInput=document.getElementById("searchInput");
const searchResults=document.getElementById("searchResults");
const clearSearch=document.getElementById("clearSearch");
const searchIndex=[];
const technicalSearchTerms=["معرفی دستگاه","Introduction","کاربرد و وظیفه","Applications","ساختار و اجزا","Components","نحوه عملکرد","Working Principle","روش راه‌اندازی","Operating Procedure","تعمیرات و نگهداری","Maintenance","عیب‌یابی","Troubleshooting","نکات ایمنی","Safety","مشخصات فنی","Technical Specifications"];

function normalizeSearch(value){
 return String(value||"").normalize("NFKC").toLocaleLowerCase()
  .replace(/[\u064B-\u065F\u0670]/g,"").replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[أإآ]/g,"ا")
  .replace(/[^\p{L}\p{N}]+/gu," ").trim().replace(/\s+/g," ");
}
function addToSearchIndex(entry){entry.normalized=normalizeSearch([entry.title,entry.subtitle,entry.description,entry.context,...entry.aliases].join(" "));searchIndex.push(entry)}
categories.forEach(c=>{
 addToSearchIndex({type:"دسته آموزشی",title:c.fa,subtitle:c.en,description:c.short,context:"دسته‌بندی مهندسی دریایی",image:c.image,href:`#category/${c.id}`,aliases:c.items.flatMap(item=>item.split("|"))});
 c.items.forEach(item=>{
  const [fa,en]=item.split("|");
  const aliases=equipmentAliases[`${c.id}|${en}`]||[];
  const description=equipmentDescriptions[en]||`${fa} برای کاربرد در ${c.fa}؛ ${c.short}.`;
  addToSearchIndex({type:"تجهیز و راهنمای فنی",title:fa,subtitle:en,description,context:c.fa,image:c.image,href:`#equipment/${c.id}/${encodeURIComponent(en)}`,aliases:[...aliases,...technicalSearchTerms]});
 });
});
resources.forEach(r=>addToSearchIndex({type:"کتاب مرجع",title:r.title,subtitle:"کتاب مهندسی دریایی",description:r.description,context:"کتابخانه منابع آموزشی",image:r.cover,href:`#resource/${r.id}`,aliases:[...r.aliases,"کتاب","کتاب مهندسی دریایی","منابع آموزشی"]}));

function escapeHtml(value){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]))}
function highlightText(value,query){
 const escaped=escapeHtml(value);
 const tokens=normalizeSearch(query).split(" ").filter(Boolean).sort((a,b)=>b.length-a.length);
 if(!tokens.length)return escaped;
 const pattern=tokens.map(token=>token.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|");
 return escaped.replace(new RegExp(`(${pattern})`,"giu"),"<mark>$1</mark>");
}
function scoreSearchResult(entry,query){
 const title=normalizeSearch(entry.title),subtitle=normalizeSearch(entry.subtitle),aliases=entry.aliases.map(normalizeSearch);
 let score=entry.type==="تجهیز و راهنمای فنی"?30:entry.type==="دسته آموزشی"?20:10;
 if(title===query||subtitle===query)score+=1000;
 else if(title.startsWith(query)||subtitle.startsWith(query))score+=750;
 else if(aliases.some(alias=>alias===query))score+=700;
 else if(title.includes(query)||subtitle.includes(query))score+=600;
 else if(aliases.some(alias=>alias.includes(query)))score+=500;
 return score;
}
function matchesSearchToken(entry,token){
 if(/^[a-z0-9]{1,3}$/i.test(token))return entry.normalized.split(" ").includes(token);
 return entry.normalized.includes(token);
}
function renderSearchResults(){
 const rawQuery=searchInput.value.trim();
 const query=normalizeSearch(rawQuery);
 clearSearch.hidden=!rawQuery;
 if(!query){searchResults.innerHTML='<div class="search-hint">نام تجهیز، سیستم یا موضوع آموزشی را فارسی یا انگلیسی وارد کنید.</div>';return}
 const tokens=query.split(" ");
 const matches=searchIndex.filter(entry=>tokens.every(token=>matchesSearchToken(entry,token)))
  .sort((a,b)=>scoreSearchResult(b,query)-scoreSearchResult(a,query)).slice(0,10);
 if(!matches.length){searchResults.innerHTML='<div class="search-empty"><strong>نتیجه‌ای پیدا نشد</strong><span>املای فارسی یا انگلیسی را بررسی کنید؛ برای نمونه «پمپ»، Pump یا Turbocharger.</span></div>';return}
 searchResults.innerHTML=matches.map(entry=>{
  const alias=entry.aliases.find(value=>tokens.every(token=>normalizeSearch(value).includes(token))&&!normalizeSearch(`${entry.title} ${entry.subtitle}`).includes(query));
  const aliasMarkup=alias?`<span class="search-match-alias">واژه مرتبط: ${highlightText(alias,rawQuery)}</span>`:"";
  return `<a class="search-result" role="option" href="${entry.href}"><img src="${entry.image}" alt="" loading="lazy"><span class="search-result-copy"><span class="search-result-heading"><strong>${highlightText(entry.title,rawQuery)}</strong><small>${entry.type}</small></span><span class="search-result-subtitle">${highlightText(entry.subtitle,rawQuery)} <i>· ${escapeHtml(entry.context)}</i></span><span class="search-result-description">${highlightText(entry.description,rawQuery)}</span>${aliasMarkup}</span></a>`;
 }).join("");
}
let searchTrigger=null;
function openSearch(event){searchTrigger=event.currentTarget;searchInput.value="";searchPanel.classList.add("open");document.body.classList.add("search-open");document.getElementById("searchToggle").setAttribute("aria-expanded","true");setTimeout(()=>searchInput.focus(),100);renderSearchResults()}
function closeSearch(restoreFocus=true){searchPanel.classList.remove("open");document.body.classList.remove("search-open");document.getElementById("searchToggle").setAttribute("aria-expanded","false");if(restoreFocus&&searchTrigger)searchTrigger.focus();searchTrigger=null}
document.getElementById("searchToggle").onclick=openSearch;document.getElementById("footerSearch").onclick=openSearch;
document.getElementById("closeSearch").onclick=closeSearch;
clearSearch.addEventListener("click",()=>{searchInput.value="";renderSearchResults();searchInput.focus()});
document.getElementById("viewEquipment").onclick=()=>document.getElementById("categories").scrollIntoView();
searchInput.addEventListener("input",renderSearchResults);
searchInput.addEventListener("keydown",event=>{
 if(event.key==="Escape"){closeSearch();return}
 if(event.key==="Enter"){const firstResult=searchResults.querySelector(".search-result");if(firstResult)firstResult.click()}
});
searchResults.addEventListener("click",event=>{if(event.target.closest("a"))closeSearch(false)});
searchPanel.addEventListener("click",event=>{if(event.target===searchPanel)closeSearch()});
searchPanel.addEventListener("keydown",event=>{
 if(event.key!=="Tab")return;
 const focusable=[...searchPanel.querySelectorAll('a[href],button:not(:disabled):not([hidden]),input:not(:disabled):not([hidden])')];
 if(!focusable.length){event.preventDefault();return}
 const first=focusable[0],last=focusable[focusable.length-1];
 if(!searchPanel.contains(document.activeElement)||(!event.shiftKey&&document.activeElement===last)){
  event.preventDefault();first.focus();
 }else if(event.shiftKey&&document.activeElement===first){
  event.preventDefault();last.focus();
 }
});

function categoryPage(c){
 return `<div class="detail-view"><div class="breadcrumbs"><a href="#home">صفحه اصلی</a> / ${c.fa}</div><section class="detail-hero"><img src="${c.image}" alt="${c.imageAlt}"><div class="detail-hero-content"><span class="eyebrow">${c.en}</span><h1>${c.fa}</h1><p>${c.short}؛ مبانی عملکرد، اجزا و موارد نگهداری به‌صورت تخصصی آموزش داده می‌شود.</p></div></section><div class="detail-grid"><aside class="detail-toc"><button onclick="location.hash='home'">↩ بازگشت به صفحه اصلی</button>${c.items.map((it,i)=>{const [fa,en]=it.split("|");return `<button onclick="location.hash='equipment/${c.id}/${encodeURIComponent(en)}'">${fa}</button>`}).join("")}</aside><div><article class="content-card"><h2>معرفی دسته‌بندی</h2><p>این بخش به بررسی مفاهیم اصلی، کاربردها، اجزا و وظایف سیستم‌های <strong>${c.fa}</strong> در موتورخانه کشتی می‌پردازد. اطلاعات برای دانشجویان مهندسی دریایی، کادت‌ها و مهندسان شناور تهیه شده است.</p></article><article class="content-card"><h2>تجهیزات مرتبط</h2><div class="equipment-list">${c.items.map(it=>{const [fa,en]=it.split("|");return `<a class="equipment-link" href="#equipment/${c.id}/${encodeURIComponent(en)}"><span>${fa}<br><small>${en}</small></span><span>←</span></a>`}).join("")}</div></article></div></div></div>`;
}
function fourStrokePage(c){
 const stages=[
  {id:"intake",name:"مکش",range:"۰ تا ۱۸۰ درجه",angle:0,title:"مکش (Intake Stroke)",text:"پیستون از نقطه مرگ بالا به سمت BDC حرکت می‌کند. هوای فشرده‌شده پس از عبور از کولر هوا وارد سیلندر می‌شود و در این مرحله سوختی تزریق نمی‌شود."},
  {id:"compression",name:"تراکم",range:"۱۸۰ تا ۳۶۰ درجه",angle:180,title:"تراکم (Compression Stroke)",text:"پیستون به سمت TDC حرکت می‌کند و حجم هوای داخل سیلندر کاهش می‌یابد. تراکم مؤثر پس از بسته شدن سوپاپ ورودی آغاز می‌شود."},
  {id:"combustion",name:"احتراق",range:"۳۴۵ تا ۴۵۰ درجه",angle:360,title:"پاشش و احتراق",text:"انژکتور سوخت را با فشار بالا پاشیده می‌کند. سوخت پس از تأخیر اشتعال و مخلوط‌شدن با هوای داغ به‌صورت خودکار مشتعل می‌شود؛ موتور دیزل به شمع احتیاج ندارد."},
  {id:"power",name:"قدرت",range:"۳۶۰ تا ۵۴۰ درجه",angle:450,title:"انبساط یا قدرت (Power Stroke)",text:"گازهای داغ منبسط می‌شوند و پیستون را به سمت BDC حرکت می‌دهند. نیروی پیستون از شاتون به میل‌لنگ منتقل می‌شود."},
  {id:"exhaust",name:"تخلیه",range:"۵۴۰ تا ۷۲۰ درجه",angle:540,title:"تخلیه (Exhaust Stroke)",text:"پیستون به سمت TDC حرکت می‌کند و گازهای احتراق از سوپاپ خروجی باز و منیفولد خروجی خارج می‌شوند."},
  {id:"overlap",name:"همپوشانی",range:"۶۷۰ تا ۵۰ درجه",angle:670,title:"همپوشانی سوپاپ‌ها",text:"سوپاپ ورودی و خروجی هم‌زمان باز هستند. هوای تازه به خروج بهتر گازهای باقی‌مانده کمک می‌کند و می‌تواند اجزای محفظه احتراق را خنک کند."}
 ];
 const components=[
  {id:"cylinder",fa:"سیلندر",en:"Cylinder",text:"محفظه اصلی حرکت پیستون و انجام چرخه احتراق و تراکم است."},
  {id:"liner",fa:"سیلندر و لاینر سیلندر",en:"Cylinder / Cylinder Liner",text:"فضای کاری و سطح هدایت پیستون را تشکیل می‌دهد."},
  {id:"piston",fa:"پیستون",en:"Piston",text:"گازهای فشرده و احتراق را دریافت می‌کند و حرکت رفت‌وبرگشتی را به شاتون منتقل می‌کند."},
  {id:"rings",fa:"رینگ‌های پیستون",en:"Piston Rings",text:"گازها را از حفره جانبی پیستون محبوس می‌کنند و روغن لایه روی لاینر را کنترل می‌کنند."},
  {id:"rod",fa:"شاتون",en:"Connecting Rod",text:"حرکت خطی پیستون را به حرکت دورانی میل‌لنگ تبدیل می‌کند."},
  {id:"crank",fa:"میل‌لنگ",en:"Crankshaft",text:"شاتون را دریافت کرده و قدرت دورانی تولید می‌کند."},
  {id:"inlet",fa:"سوپاپ ورودی",en:"Inlet Valve",text:"هوای تازه را از منیفولد ورودی وارد سیلندر می‌کند."},
  {id:"exhaust",fa:"سوپاپ خروجی",en:"Exhaust Valve",text:"گازهای سوخته را از سیلندر به منیفولد خروجی هدایت می‌کند."},
  {id:"injector",fa:"انژکتور سوخت",en:"Fuel Injector",text:"سوخت را با فشار بالا و به‌صورت ذرات ریز در هوای فشرده و داغ پاشیده می‌کند."},
  {id:"inman",fa:"منیفولد ورودی",en:"Inlet Manifold",text:"هوای تازه را به سوپاپ ورودی تحویل می‌دهد."},
  {id:"exman",fa:"منیفولد خروجی",en:"Exhaust Manifold",text:"گازهای خروجی را از سیلندر جمع‌آوری و به توربوشارژر هدایت می‌کند."}
 ];
 return `<div class="four-stroke-view detail-view" dir="rtl">
 <div class="breadcrumbs"><a href="#home">صفحه اصلی</a> / <a href="#category/diesel">${c.fa}</a> / موتور چهارزمانه</div>
 <header class="fs-hero"><div><span class="section-kicker">موتور دیزل دریایی · آموزش تعاملی</span><h1>موتور دیزل چهارزمانه</h1><p>نمایش فنی و هماهنگ چرخه مکش، تراکم، احتراق، قدرت و تخلیه در دو دور چرخش میل‌لنگ.</p></div></header>
 <section class="fs-layout">
  <div class="fs-main-column">
   <article class="fs-panel fs-animation-panel">
    <div class="fs-panel-heading"><div><span class="section-kicker">شبیه‌سازی دو‌بعدی</span><h2>برش مقطع سیلندر</h2></div><div class="fs-flow-key" aria-label="رنگ‌های جریان‌ها"><span class="air">هوای ورودی</span><span class="fuel">سوخت</span><span class="fire">احتراق</span><span class="exhaust">گاز خروجی</span></div><span id="fsLiveMode" class="fs-live"><i></i> پخش خودکار</span></div>
    <div class="fs-animation-grid">
     <svg id="fsEngineSvg" class="fs-engine-svg" viewBox="0 0 760 520" role="img" aria-label="برش مقطعی واقعی موتور دیزل دریایی چهارزمانه">
      <defs>
       <linearGradient id="fsMetal" x1="0" x2="1"><stop stop-color="#718995"/><stop offset=".25" stop-color="#cbd7dc"/><stop offset=".55" stop-color="#8fa4ad"/><stop offset="1" stop-color="#5d7480"/></linearGradient>
       <linearGradient id="fsCylinder" x1="0" x2="1"><stop stop-color="#405e6d"/><stop offset=".18" stop-color="#9db0b8"/><stop offset=".5" stop-color="#dce7ea"/><stop offset=".82" stop-color="#91a8b2"/><stop offset="1" stop-color="#3d5a69"/></linearGradient>
       <linearGradient id="fsHead" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7f969f"/><stop offset=".5" stop-color="#d0dbe0"/><stop offset="1" stop-color="#607985"/></linearGradient>
       <filter id="fsGlow"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
       <clipPath id="fsCylinderClip"><rect x="276" y="166" width="208" height="188" rx="12"/></clipPath>
      </defs>

      <g id="fsLabels" font-family="Vazirmatn,Tahoma,sans-serif">
       <text x="20" y="78" class="fs-svg-label">منیفولد ورودی</text><text x="20" y="94" class="fs-svg-sub">Inlet Manifold</text><path d="M175 86H250" class="fs-leader"/>
       <text x="20" y="150" class="fs-svg-label">سوپاپ ورودی</text><text x="20" y="166" class="fs-svg-sub">Inlet Valve</text><path d="M126 158H300" class="fs-leader"/>
       <text x="596" y="78" class="fs-svg-label">منیفولد خروجی</text><text x="596" y="94" class="fs-svg-sub">Exhaust Manifold</text><path d="M590 86H520" class="fs-leader"/>
       <text x="596" y="150" class="fs-svg-label">سوپاپ خروجی</text><text x="596" y="166" class="fs-svg-sub">Exhaust Valve</text><path d="M590 158H448" class="fs-leader"/>
       <text x="596" y="220" class="fs-svg-label">انژکتور سوخت</text><text x="596" y="236" class="fs-svg-sub">Fuel Injector</text><path d="M590 228H418" class="fs-leader"/>
       <text x="20" y="275" class="fs-svg-label">سیلندر و لاینر</text><text x="20" y="291" class="fs-svg-sub">Cylinder / Liner</text><path d="M165 283H258" class="fs-leader"/>
       <text x="20" y="345" class="fs-svg-label">پیستون و رینگ‌ها</text><text x="20" y="361" class="fs-svg-sub">Piston / Rings</text><path d="M176 353H286" class="fs-leader"/>
       <text x="596" y="350" class="fs-svg-label">شاتون</text><text x="596" y="366" class="fs-svg-sub">Connecting Rod</text><path d="M590 358H455" class="fs-leader"/>
       <text x="596" y="448" class="fs-svg-label">میل‌لنگ</text><text x="596" y="464" class="fs-svg-sub">Crankshaft</text><path d="M590 456H440" class="fs-leader"/>
      </g>

      <g id="fsTdcRef"><line x1="512" y1="176" x2="548" y2="176" stroke="#6f8a98" stroke-width="2" stroke-dasharray="8 6"/><text x="552" y="172" class="fs-svg-sub">TDC · نقطه مرگ بالا</text></g>
      <g id="fsBdcRef"><line x1="512" y1="326" x2="548" y2="326" stroke="#6f8a98" stroke-width="2" stroke-dasharray="8 6"/><text x="552" y="322" class="fs-svg-sub">BDC · نقطه مرگ پایین</text></g>

      <g id="fsManifolds">
       <path d="M178 92H300V122H330V150" fill="none" stroke="#69b4df" stroke-width="24" stroke-linejoin="round" data-part="inman" class="fs-clickable"/>
       <path d="M430 150V122H460V92H582" fill="none" stroke="#929c9f" stroke-width="24" stroke-linejoin="round" data-part="exman" class="fs-clickable"/>
      </g>

      <g id="fsCylinderAssembly" data-part="liner" class="fs-clickable">
       <rect x="222" y="36" width="316" height="28" rx="6" fill="url(#fsMetal)" stroke="#657e89" stroke-width="5"/>
       <rect x="244" y="64" width="272" height="18" rx="4" fill="#9eb0b7" stroke="#526a75" stroke-width="3"/>
       <circle cx="238" cy="50" r="6" fill="#3f5a66" stroke="#c4d1d6" stroke-width="3"/><circle cx="522" cy="50" r="6" fill="#3f5a66" stroke="#c4d1d6" stroke-width="3"/>
       <rect x="238" y="82" width="18" height="254" rx="8" fill="url(#fsCylinder)" stroke="#526e7b" stroke-width="5"/>
       <rect x="504" y="82" width="18" height="254" rx="8" fill="url(#fsCylinder)" stroke="#526e7b" stroke-width="5"/>
       <path d="M258 112H502V150H258Z" fill="url(#fsHead)" stroke="#536f7d" stroke-width="5" data-part="cylinder" class="fs-clickable"/>
       <rect x="258" y="150" width="244" height="220" rx="18" fill="url(#fsCylinder)" stroke="#526e7b" stroke-width="12"/>
       <rect x="276" y="166" width="208" height="188" rx="12" fill="#edf3f5" opacity=".38"/>
       <path d="M258 150v220M502 150v220" stroke="#415c69" stroke-width="5" opacity=".9"/>
      </g>

      <g id="fsValveTrain">
       <g id="fsInletValve" data-part="inlet" class="fs-clickable">
        <rect x="318" y="118" width="18" height="58" rx="7" fill="#70b9f4" stroke="#357ba9" stroke-width="3"/>
        <rect x="310" y="112" width="34" height="12" rx="5" fill="#b9d8e8" stroke="#4d7181" stroke-width="2"/>
        <ellipse cx="327" cy="176" rx="28" ry="8" fill="#8ac8ef" stroke="#357ba9" stroke-width="3"/>
        <path d="M299 188h56" stroke="#4a6f7d" stroke-width="5" stroke-linecap="round"/>
       </g>
       <g id="fsExhaustValve" data-part="exhaust" class="fs-clickable">
        <rect x="424" y="118" width="18" height="58" rx="7" fill="#afb6b8" stroke="#657277" stroke-width="3"/>
        <rect x="416" y="112" width="34" height="12" rx="5" fill="#d1d6d7" stroke="#69787d" stroke-width="2"/>
        <ellipse cx="433" cy="176" rx="28" ry="8" fill="#bdc4c5" stroke="#657277" stroke-width="3"/>
        <path d="M405 188h56" stroke="#4a6f7d" stroke-width="5" stroke-linecap="round"/>
       </g>
       <g id="fsInjector" data-part="injector" class="fs-clickable">
        <rect x="372" y="82" width="20" height="82" rx="7" fill="url(#fsMetal)" stroke="#526875" stroke-width="3"/>
        <rect x="366" y="74" width="32" height="18" rx="5" fill="#d3dde1" stroke="#526875" stroke-width="3"/>
        <path d="M378 164h8l-4 18z" fill="#dda64a" stroke="#80612e" stroke-width="2"/>
        <circle cx="382" cy="184" r="5" fill="#80612e"/>
       </g>
      </g>

      <g id="fsGasFlow">
       <g id="fsAirParticles"></g><g id="fsFuelParticles"></g><g id="fsFlame"></g><g id="fsExhaustParticles"></g>
      </g>

      <g id="fsPistonAssembly">
       <g id="fsPiston" data-part="piston" class="fs-clickable">
        <path d="M288 176H472V224Q472 238 458 240H302Q288 238 288 224Z" fill="url(#fsMetal)" stroke="#415963" stroke-width="4"/>
       </g>
       <g id="fsPistonRings" data-part="rings" class="fs-clickable">
        <path d="M289 190H471M289 200H471M289 210H471" stroke="#314e5b" stroke-width="5"/>
        <path d="M289 188H471M289 198H471M289 208H471" stroke="#e6edf0" stroke-width="2"/>
       </g>
       <g id="fsPistonPin"><circle cx="380" cy="238" r="9" fill="#526b75" stroke="#dce5e8" stroke-width="3"/></g>
      </g>

      <line id="fsRod" x1="380" y1="238" x2="380" y2="430" stroke="#526d79" stroke-width="28" stroke-linecap="round" data-part="rod" class="fs-clickable"/>
      <line id="fsRodCore" x1="380" y1="238" x2="380" y2="430" stroke="#dce6e9" stroke-width="7" stroke-linecap="round"/>
      <g id="fsCrankAssembly" data-part="crank" class="fs-clickable">
       <circle cx="380" cy="430" r="72" fill="#263f4b" stroke="#77909a" stroke-width="12"/>
       <circle cx="380" cy="430" r="48" fill="#edf2f4" opacity=".18"/>
       <circle cx="380" cy="430" r="15" fill="#607d89" stroke="#dce5e8" stroke-width="5"/>
       <circle id="fsCrankPin" cx="380" cy="388" r="16" fill="#ffc66d" stroke="#fff0c4" stroke-width="5"/>
      </g>
     </svg>
     <aside class="fs-component-panel" id="fsComponentPanel">
      <span class="section-kicker">اطلاعات قطعه انتخابی</span><h3 id="fsComponentName">پیستون</h3><small id="fsComponentEn" lang="en" dir="ltr">Piston</small><p id="fsComponentText">گازهای فشرده و احتراق را دریافت می‌کند و حرکت رفت‌وبرگشتی را به شاتون منتقل می‌کند.</p>
     </aside>
    </div>
   </article>
   <article class="fs-panel fs-controls-panel">
    <div class="fs-control-row"><button id="fsPlay" class="fs-btn fs-primary" type="button">▶ پخش</button><button id="fsPause" class="fs-btn" type="button">Ⅱ توقف</button><button id="fsStepBack" class="fs-btn" type="button">‹ گام قبل</button><button id="fsStepNext" class="fs-btn" type="button">گام بعد ›</button></div>
    <div class="fs-slider-row"><label for="fsSpeed">سرعت</label><input id="fsSpeed" type="range" min="25" max="200" value="70"><output id="fsSpeedOut">۷۰٪</output></div>
    <div class="fs-slider-row fs-angle-row"><label for="fsAngle">زاویه میل‌لنگ</label><input id="fsAngle" type="range" min="0" max="720" value="0" step="1"><output id="fsAngleOut">۰°</output></div>
    <div class="fs-mode-row"><label><input id="fsAutoMode" type="radio" name="fsMode" value="auto" checked> پخش خودکار</label><label><input id="fsManualMode" type="radio" name="fsMode" value="manual"> حالت دستی گام‌به‌گام</label></div>
   </article>
  </div>
  <aside class="fs-side-column">
   <article class="fs-panel fs-status-panel"><span class="section-kicker">اطلاعات زنده</span><h2 id="fsStrokeTitle">مکش</h2><div class="fs-status-grid"><div><span>زاویه میل‌لنگ</span><strong id="fsLiveAngle">۰°</strong></div><div><span>موقعیت پیستون</span><strong id="fsPistonPosition">TDC · نزدیک نقطه مرگ بالا</strong></div><div><span>سوپاپ ورودی</span><strong id="fsInletStatus" class="fs-open">باز</strong></div><div><span>سوپاپ خروجی</span><strong id="fsExhaustStatus">بسته</strong></div><div><span>پاشش سوخت</span><strong id="fsFuelStatus">پاشش سوخت: غیرفعال</strong></div><div><span>فاز احتراق</span><strong id="fsCombustionStatus">—</strong></div></div></article>
   <article class="fs-panel fs-stages-panel"><span class="section-kicker">انتخاب مستقیم مرحله</span><div class="fs-stages">${stages.map(s=>`<button type="button" data-angle="${s.angle}" data-stage="${s.id}"><strong>${s.name}</strong><span>${s.range}</span></button>`).join("")}</div></article>
  </aside>
 </section>
 <section class="fs-education">
  ${stages.map((s,i)=>`<article class="fs-stage-card" id="fsStage-${s.id}" data-stage-card="${s.id}"><span>${String(i+1).padStart(2,"۰")}</span><div><h3>${s.title}</h3><p>${s.text}</p></div></article>`).join("")}
 </section>
 <section class="fs-components-section"><span class="section-kicker">اجزا و کاربردها</span><h2>اجزای اصلی موتور</h2><div class="fs-components-grid">${components.map(p=>`<button type="button" data-component="${p.id}"><strong>${p.fa}</strong><small lang="en" dir="ltr">${p.en}</small></button>`).join("")}</div></section>
 <section class="fs-timing-section fs-panel"><div><span class="section-kicker">نمودار زمان‌بندی</span><h2>دایره ۷۲۰ درجه سوپاپ‌ها</h2></div>
  <svg id="fsTimingSvg" class="fs-timing-svg" viewBox="0 0 420 260" role="img" aria-label="نمودار دایره‌ای زمان‌بندی سوپاپ‌ها">
   <circle cx="210" cy="130" r="82" fill="#edf5f8" stroke="#c1d2da" stroke-width="20"/>
   <g id="fsTimingArcs"></g><circle cx="210" cy="130" r="48" fill="#fff" stroke="#d5e2e7"/>
   <g fill="#425f6c" font-size="11" font-family="Vazirmatn,Tahoma,sans-serif"><text x="210" y="35" text-anchor="middle">۰° / TDC مکش</text><text x="210" y="230" text-anchor="middle">۳۶۰° / TDC تراکم</text><text x="88" y="134" text-anchor="middle">۱۸۰° / BDC</text><text x="332" y="134" text-anchor="middle">۵۴۰° / BDC قدرت</text></g>
   <g fill="#245b74" font-size="10" font-family="Vazirmatn,Tahoma,sans-serif"><text x="210" y="105" text-anchor="middle">تراکم / مکش</text><text x="210" y="158" text-anchor="middle">قدرت / تخلیه</text></g>
   <line id="fsTimingIndicator" x1="210" y1="130" x2="210" y2="48" stroke="#10233f" stroke-width="4" stroke-linecap="round"/><circle cx="210" cy="130" r="7" fill="#10233f"/>
  </svg>
  <div class="fs-timing-legend"><span><i class="fs-inlet-key"></i> سوپاپ ورودی: IVO ۶۷۰° · IVC ۲۱۵°</span><span><i class="fs-exhaust-key"></i> سوپاپ خروجی: EVO ۴۹۰° · EVC ۵۰°</span><span><i class="fs-fuel-key"></i> تزریق سوخت: ۳۴۵ تا ۳۸۵°</span><span><i class="fs-overlap-key"></i> همپوشانی: ۶۷۰ تا ۷۲۰° و ۰ تا ۵۰°</span></div>
 </section>
 <section class="fs-notes fs-panel">
  <h2>آشنایی با عملکرد موتور دیزل چهارزمانه کشتی</h2>
  <div class="fs-notes-prose">
   <p>موتور دیزل چهارزمانه یکی از انواع موتورهای احتراق داخلی (Internal Combustion Engine) است که در آن انرژی شیمیایی سوخت به انرژی حرارتی و سپس انرژی مکانیکی تبدیل می‌شود. این موتور با استفاده از چهار مرحله اصلی مکش، تراکم، احتراق و تخلیه کار می‌کند. در موتورهای دیزل برخلاف موتورهای بنزینی، برای شروع احتراق از شمع استفاده نمی‌شود؛ بلکه هوا ابتدا در داخل سیلندر متراکم شده و دمای آن به مقدار زیادی افزایش پیدا می‌کند. سپس سوخت توسط انژکتور (Fuel Injector) به‌صورت پودر و با فشار بالا به داخل سیلندر تزریق می‌شود. تماس سوخت با هوای داغ و فشرده باعث خوداشتعالی (Compression Ignition) و آغاز احتراق می‌شود.</p>
   <article>
    <h3>۱. مرحله مکش (Intake Stroke)</h3>
    <p>در مرحله مکش، پیستون از نقطه مرگ بالا (Top Dead Center – TDC) به سمت نقطه مرگ پایین (Bottom Dead Center – BDC) حرکت می‌کند. هم‌زمان سوپاپ ورودی باز شده و هوای تازه وارد سیلندر می‌شود. در این مرحله سوپاپ خروجی بسته است و فضای داخل سیلندر با ورود هوا پر می‌شود. در موتورهای دریایی مجهز به توربوشارژر، هوای ورودی معمولاً پس از فشرده شدن توسط توربوشارژر و عبور از خنک‌کن هوای شارژ وارد سیلندر می‌شود.</p>
   </article>
   <article>
    <h3>۲. مرحله تراکم (Compression Stroke)</h3>
    <p>پس از پایان مرحله مکش، سوپاپ ورودی بسته می‌شود و پیستون از نقطه مرگ پایین به سمت نقطه مرگ بالا حرکت می‌کند. با کاهش حجم هوای داخل سیلندر، فشار و دمای آن به‌شدت افزایش می‌یابد. در انتهای این مرحله، هوای متراکم به دمای مناسبی برای اشتعال سوخت می‌رسد. نسبت تراکم بالا یکی از ویژگی‌های مهم موتورهای دیزل است و نقش اساسی در فرایند احتراق دارد.</p>
   </article>
   <article>
    <h3>۳. مرحله احتراق و قدرت (Combustion &amp; Power Stroke)</h3>
    <p>در نزدیکی انتهای مرحله تراکم، انژکتور سوخت را با فشار بالا به داخل محفظه احتراق تزریق می‌کند. سوخت به قطرات ریز تبدیل شده، با هوای داغ مخلوط می‌شود و پس از مدت کوتاهی به‌صورت خودبه‌خودی مشتعل می‌شود. انرژی آزادشده از احتراق باعث افزایش فشار گازهای داخل سیلندر شده و پیستون را به سمت پایین حرکت می‌دهد. این حرکت از طریق شاتون (Connecting Rod) به میل‌لنگ (Crankshaft) منتقل شده و به حرکت دورانی تبدیل می‌شود. در واقع، این مرحله تنها مرحله‌ای است که مستقیماً توان تولید می‌کند.</p>
   </article>
   <article>
    <h3>۴. مرحله تخلیه (Exhaust Stroke)</h3>
    <p>در مرحله آخر، سوپاپ خروجی باز می‌شود و پیستون از نقطه مرگ پایین به سمت نقطه مرگ بالا حرکت می‌کند. با حرکت پیستون، گازهای حاصل از احتراق از طریق سوپاپ خروجی به سمت منیفولد اگزوز هدایت می‌شوند. پس از خروج گازها، سیلندر برای آغاز چرخه بعدی آماده می‌شود.</p>
   </article>
   <article>
    <h3>نحوه تبدیل حرکت پیستون به حرکت دورانی</h3>
    <p>حرکت رفت‌وبرگشتی پیستون توسط شاتون به میل‌لنگ منتقل می‌شود. میل‌لنگ این حرکت خطی را به حرکت دورانی تبدیل می‌کند. هر چرخه کامل موتور چهارزمانه شامل دو دور کامل چرخش میل‌لنگ، یعنی ۷۲۰ درجه، است.</p>
   </article>
   <article>
    <h3>سیستم‌های مهم و تجهیزات جانبی</h3>
    <p>عملکرد صحیح موتور دیزل دریایی به تجهیزات و سیستم‌های کمکی آن نیز وابسته است. سیستم روغن‌کاری از تماس مستقیم و فرسایش قطعات متحرک جلوگیری می‌کند. سیستم خنک‌کاری دمای قطعات را در محدوده مجاز نگه می‌دارد. توربوشارژر با استفاده از انرژی گازهای خروجی، هوای بیشتری را وارد سیلندر می‌کند و خنک‌کن هوای شارژ دمای هوای فشرده‌شده را کاهش می‌دهد. همچنین سیستم سوخت‌رسانی، سیستم اگزوز و سیستم راه‌اندازی از دیگر بخش‌های مهم موتور هستند.</p>
   </article>
   <article>
    <h3>سوخت‌های مورد استفاده در موتورهای دیزل دریایی</h3>
    <p>بسته به طراحی موتور و تجهیزات سوخت‌رسانی، سوخت‌های مختلفی در کشتی‌ها استفاده می‌شوند. از جمله آن‌ها می‌توان به گازوئیل دریایی (Marine Diesel Oil – MDO)، گازوئیل دریایی تقطیری (Marine Gas Oil – MGO)، نفت کوره سنگین (Heavy Fuel Oil – HFO) و سوخت کم‌گوگرد دریایی (Very Low Sulphur Fuel Oil – VLSFO) اشاره کرد. هرکدام از این سوخت‌ها ویژگی‌هایی مانند گرانروی، میزان گوگرد و شرایط نگهداری متفاوتی دارند و استفاده از آن‌ها باید مطابق با محدودیت‌های سازنده موتور و الزامات زیست‌محیطی انجام شود.</p>
   </article>
  </div>
 </section>
 </div>`;
}
function initFourStrokeModule(){
const root=document.querySelector(".four-stroke-view");
if(!root)return;
const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let angle=0,playing=!reducedMotion,manual=reducedMotion,last=performance.now(),raf=0;
const $=id=>document.getElementById(id);
const pad=n=>n.toLocaleString("fa-IR");
const angleText=n=>`${pad(Math.round(n))}°`;
const inletOpen=a=>a>=670||a<215;
const exhaustOpen=a=>a>=490||a<50;
const fuelOn=a=>a>=345&&a<=385;
const fa=(n)=>n.toLocaleString("fa-IR");
const components={
 cylinder:["سیلندر","Cylinder","محفظه اصلی حرکت پیستون و انجام چرخه احتراق و تراکم است."],
 liner:["سیلندر و لاینر سیلندر","Cylinder / Cylinder Liner","فضای کاری و سطح هدایت پیستون را تشکیل می‌دهد؛ گازها در آن متراکم، احتراق و منبسط می‌شوند."],
 piston:["پیستون","Piston","نیروی گازها را دریافت کرده و حرکت رفت‌وبرگشتی را به شاتون و میل‌لنگ منتقل می‌کند."],
 rings:["رینگ‌های پیستون","Piston Rings","میان پیستون و لاینر مانع عبور گازهای احتراق می‌شوند و لایه روغن را کنترل می‌کنند."],
 rod:["شاتون","Connecting Rod","حرکت خطی پیستون را به حرکت دورانی میل‌لنگ تبدیل می‌کند."],
 crank:["میل‌لنگ","Crankshaft","گشتاور دورانی تولید می‌کند و پیستون را از مسیر رفت‌وبرگشتی به حرکت چرخشی پیوند می‌دهد."],
 inlet:["سوپاپ ورودی","Inlet Valve","بین ۶۷۰ تا ۲۱۵ درجه چرخه هوای تازه را به سیلندر می‌رساند."],
 exhaust:["سوپاپ خروجی","Exhaust Valve","بین ۴۹۰ تا ۵۰ درجه گازهای سوخته را به منیفولد خروجی هدایت می‌کند."],
 injector:["انژکتور سوخت","Fuel Injector","در محدوده ۳۴۵ تا ۳۸۵ درجه سوخت را به‌صورت ذرات ریز در هوای داغ و فشرده پاشیده می‌کند."],
 inman:["منیفولد ورودی","Inlet Manifold","هوای تازه را از سیستم شارژ هوا به سوی سوپاپ ورودی هدایت می‌کند."],
 exman:["منیفولد خروجی","Exhaust Manifold","گازهای خروجی را جمع‌آوری و معمولاً به توربوشارژر هدایت می‌کند."]
};
function setAngle(value){
 const raw=Number(value);
 angle=raw===720?720:((raw%720)+720)%720;
 $("fsAngle").value=Math.round(angle);$("fsAngleOut").value=angleText(angle);
 const rad=angle*Math.PI/180;
 const pistonTravel=102*(1-Math.cos(rad))/2;
 const pistonPinY=238+pistonTravel;
 const crankAngle=rad,crankX=380+52*Math.sin(crankAngle),crankY=430-52*Math.cos(crankAngle);
 $("fsPiston").setAttribute("transform",`translate(0 ${pistonTravel})`);
 $("fsPistonRings").setAttribute("transform",`translate(0 ${pistonTravel})`);
 $("fsPistonPin").setAttribute("transform",`translate(0 ${pistonTravel})`);
 $("fsCrankPin").setAttribute("cx",crankX);$("fsCrankPin").setAttribute("cy",crankY);
 $("fsRod").setAttribute("x2",crankX);$("fsRod").setAttribute("y2",crankY);$("fsRod").setAttribute("y1",pistonPinY);
 $("fsRodCore").setAttribute("x2",crankX);$("fsRodCore").setAttribute("y2",crankY);$("fsRodCore").setAttribute("y1",pistonPinY);
 const inlet=inletOpen(angle),exhaust=exhaustOpen(angle),fuel=fuelOn(angle);
$("fsInletValve").style.transform=`translateY(${inlet?18:0}px)`;$("fsInletValve").style.transformOrigin="327px 188px";
$("fsExhaustValve").style.transform=`translateY(${exhaust?18:0}px)`;$("fsExhaustValve").style.transformOrigin="433px 188px";
$("fsLiveAngle").textContent=angleText(angle);
let pistonPosition;
if(Math.abs(pistonTravel-0)<4)pistonPosition="TDC · نقطه مرگ بالا";
else if(Math.abs(pistonTravel-102)<4)pistonPosition="BDC · نقطه مرگ پایین";
else pistonPosition=pistonTravel<51?"بالای سیلندر":"پایین سیلندر";
$("fsPistonPosition").textContent=pistonPosition;
$("fsInletStatus").textContent=inlet?"باز":"بسته";$("fsInletStatus").className=inlet?"fs-open":"";
$("fsExhaustStatus").textContent=exhaust?"باز":"بسته";$("fsExhaustStatus").className=exhaust?"fs-open":"";
$("fsFuelStatus").textContent=fuel?"پاشش سوخت: فعال":"پاشش سوخت: غیرفعال";$("fsFuelStatus").className=fuel?"fs-open":"";
let stageName="مکش",stageId="intake";
if(angle>=180&&angle<345){stageName="تراکم";stageId="compression"}
if(angle>=345&&angle<450){stageName="احتراق";stageId="combustion"}
if(angle>=450&&angle<540){stageName="قدرت";stageId="power"}
if(angle>=540&&angle<670){stageName="تخلیه";stageId="exhaust"}
if(angle>=670||angle<50){stageName="همپوشانی سوپاپ‌ها";stageId="overlap"}
$("fsStrokeTitle").textContent=stageName;
let combustion="—";
if(angle>=345&&angle<355)combustion="تأخیر اشتعال";
else if(angle>=355&&angle<368)combustion="احتراق سریع";
else if(angle>=368&&angle<390)combustion="احتراق کنترل‌شده";
else if(angle>=390&&angle<=450)combustion="پس‌سوزی";
$("fsCombustionStatus").textContent=combustion;
document.querySelectorAll("[data-stage-card]").forEach(card=>card.classList.toggle("active",card.dataset.stageCard===stageId));
document.querySelectorAll("[data-stage]").forEach(btn=>btn.classList.toggle("active",btn.dataset.stage===stageId));
updateParticles(inlet,exhaust,fuel,angle);
updateTimingDiagram();
}
function updateParticles(inlet,exhaust,fuel,angle,pistonY){
const air=$("fsAirParticles"),fuelG=$("fsFuelParticles"),flame=$("fsFlame"),ex=$("fsExhaustParticles");
if(!air)return;
air.innerHTML="";fuelG.innerHTML="";flame.innerHTML="";ex.innerHTML="";
if(inlet){
 const stream=document.createElementNS("http://www.w3.org/2000/svg","path");
 stream.setAttribute("d","M327 188 C327 205 327 220 327 246");
 stream.setAttribute("fill","none");stream.setAttribute("stroke","#55bdf5");stream.setAttribute("stroke-width","11");stream.setAttribute("stroke-linecap","round");stream.setAttribute("stroke-dasharray","7 10");stream.setAttribute("opacity",".78");air.appendChild(stream);
 for(let i=0;i<11;i++){
  const phase=(angle*5+i*23)%115;
  const c=document.createElementNS("http://www.w3.org/2000/svg","circle");
  c.setAttribute("cx",(327+(i%3-1)*7)+(phase%19)-9);
  c.setAttribute("cy",188+phase*.48);
  c.setAttribute("r",i%4===0?"4.5":"3");
  c.setAttribute("fill","#83d1ff");c.setAttribute("opacity",".9");air.appendChild(c);
 }
}
if(fuel){
 const nozzle=document.createElementNS("http://www.w3.org/2000/svg","path");
 nozzle.setAttribute("d","M382 184 L382 218");
 nozzle.setAttribute("fill","none");nozzle.setAttribute("stroke","#ffd166");nozzle.setAttribute("stroke-width","3");nozzle.setAttribute("stroke-dasharray","3 5");nozzle.setAttribute("opacity",".95");fuelG.appendChild(nozzle);
 for(let i=0;i<18;i++){
  const progress=(i*7+(angle-345)*4)%34;
  const spread=(i-9)*1.15;
  const c=document.createElementNS("http://www.w3.org/2000/svg","circle");
  c.setAttribute("cx",382+spread+Math.sin(i*1.7)*3);
  c.setAttribute("cy",188+progress*.8);
  c.setAttribute("r",i%5===0?"3":"1.8");
  c.setAttribute("fill","#ffdf6b");c.setAttribute("opacity",".9");fuelG.appendChild(c);
 }
}
let combustion=angle>=345&&angle<=450;
if(combustion){
 const progress=(angle-345)/105;
 const travel=102*(1-Math.cos(angle*Math.PI/180))/2;
 const crownY=176+travel;
 const chamberY=Math.max(154,Math.min(210,crownY-24));
 for(let i=0;i<5;i++){
  const f=document.createElementNS("http://www.w3.org/2000/svg","ellipse");
  f.setAttribute("cx",382+(i-2)*18+Math.sin(progress*12+i)*5);
  f.setAttribute("cy",chamberY+(i%2)*8);
  f.setAttribute("rx",15+progress*11);
  f.setAttribute("ry",8+progress*7);
  f.setAttribute("fill",angle<355?"#ffe45b":angle<368?"#ffad32":angle<390?"#ff7a1a":"#de4a22");
  f.setAttribute("opacity",.9-progress*.12);
  f.setAttribute("filter","url(#fsGlow)");
  flame.appendChild(f);
 }
}
if(exhaust){
 const stream=document.createElementNS("http://www.w3.org/2000/svg","path");
 stream.setAttribute("d","M433 188 C433 165 445 150 460 150 L552 150");
 stream.setAttribute("fill","none");stream.setAttribute("stroke","#aab2b4");stream.setAttribute("stroke-width","12");stream.setAttribute("stroke-dasharray","8 9");stream.setAttribute("opacity",".65");ex.appendChild(stream);
 for(let i=0;i<13;i++){
  const phase=(angle*4+i*17)%150;
  const c=document.createElementNS("http://www.w3.org/2000/svg","circle");
  c.setAttribute("cx",433+phase*.78);
  c.setAttribute("cy",188-(phase*.42)+(i%3)*5);
  c.setAttribute("r",i%4===0?"7":"4.5");
  c.setAttribute("fill","#bec5c6");c.setAttribute("opacity",".52");ex.appendChild(c);
 }
}
}
function updateTimingDiagram(){
const arcs=$("fsTimingArcs");if(!arcs)return;
const point=(deg,r)=>{const a=(deg-90)*Math.PI/180;return [210+r*Math.cos(a),130+r*Math.sin(a)]};
const arc=(from,to,color)=>{let span=((to-from+720)%720);const [x1,y1]=point(from,82),[x2,y2]=point(from+span,82);const d=`M ${x1} ${y1} A 82 82 0 ${span>360?1:0} 1 ${x2} ${y2}`;const p=document.createElementNS("http://www.w3.org/2000/svg","path");p.setAttribute("d",d);p.setAttribute("fill","none");p.setAttribute("stroke",color);p.setAttribute("stroke-width","20");arcs.appendChild(p)};
arcs.innerHTML="";
arc(670,215,"#55aef1");arc(490,50,"#9da7aa");
if(angle>=345&&angle<=385){const [x1,y1]=point(345,82),[x2,y2]=point(385,82);const p=document.createElementNS("http://www.w3.org/2000/svg","path");p.setAttribute("d",`M ${x1} ${y1} A 82 82 0 0 1 ${x2} ${y2}`);p.setAttribute("fill","none");p.setAttribute("stroke","#ffc43d");p.setAttribute("stroke-width","7");arcs.appendChild(p)}
const [x,y]=point(angle,82);$("fsTimingIndicator").setAttribute("x2",x);$("fsTimingIndicator").setAttribute("y2",y);
}
function selectComponent(id){
const p=components[id];if(!p)return;
$("fsComponentName").textContent=p[0];$("fsComponentEn").textContent=p[1];$("fsComponentText").textContent=p[2];
document.querySelectorAll("[data-part],[data-component]").forEach(el=>el.classList.toggle("selected",el.dataset.part===id||el.dataset.component===id));
}
$("fsPlay").addEventListener("click",()=>{playing=true;manual=false;$("fsAutoMode").checked=true;$("fsLiveMode").innerHTML="<i></i> پخش خودکار";startAnimation()});
$("fsPause").addEventListener("click",()=>{playing=false;stopAnimation();$("fsLiveMode").innerHTML="<i></i> توقف دستی"});
$("fsStepBack").addEventListener("click",()=>{playing=false;stopAnimation();manual=true;$("fsManualMode").checked=true;setAngle(angle-10)});
$("fsStepNext").addEventListener("click",()=>{playing=false;stopAnimation();manual=true;$("fsManualMode").checked=true;setAngle(angle+10)});
$("fsSpeed").addEventListener("input",e=>{$("fsSpeedOut").value=`${fa(Number(e.target.value))}٪`});
 $("fsAngle").addEventListener("input",e=>{playing=false;stopAnimation();manual=true;$("fsManualMode").checked=true;setAngle(e.target.value)});
$("fsAutoMode").addEventListener("change",()=>{if($("fsAutoMode").checked){playing=true;manual=false;$("fsLiveMode").innerHTML="<i></i> پخش خودکار";startAnimation()}});
$("fsManualMode").addEventListener("change",()=>{if($("fsManualMode").checked){playing=false;stopAnimation();manual=true;$("fsLiveMode").innerHTML="<i></i> حالت دستی"}});
root.querySelectorAll("[data-stage]").forEach(btn=>btn.addEventListener("click",()=>{const a=Number(btn.dataset.angle);playing=false;stopAnimation();manual=true;$("fsManualMode").checked=true;$("fsLiveMode").innerHTML="<i></i> حالت دستی";setAngle(a)}));
root.querySelectorAll("[data-part]").forEach(el=>el.addEventListener("click",()=>selectComponent(el.dataset.part)));
root.querySelectorAll("[data-component]").forEach(btn=>btn.addEventListener("click",()=>selectComponent(btn.dataset.component)));
function tick(now){
 raf=0;
 if(!root.isConnected||!playing||manual)return;
 const dt=Math.min(40,now-last);last=now;
 setAngle(angle+(dt/1000)*(24*Number($("fsSpeed").value)/70));
 raf=requestAnimationFrame(tick);
}
function startAnimation(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
function stopAnimation(){if(raf){cancelAnimationFrame(raf);raf=0}}
setAngle(0);selectComponent("piston");
if(playing){raf=requestAnimationFrame(tick)}else{$("fsManualMode").checked=true;$("fsLiveMode").innerHTML="<i></i> حالت دستی"}
}
function equipmentPage(c,enName){
 enName=decodeURIComponent(enName);const item=c.items.find(it=>it.endsWith("|"+enName));const [fa]=item?item.split("|"):[enName,enName];
 if(c.id==="diesel"&&enName==="Four-Stroke Engine") return fourStrokePage(c);
 const sections=[
  ["معرفی دستگاه",`<p><strong>${fa}</strong> (<bdi>${enName}</bdi>) یکی از تجهیزات مرتبط با سامانه ${c.fa} است و نقش آن در حفظ ایمنی، عملکرد و کارایی موتورخانه بسیار مهم است.</p>`],
  ["کاربرد و وظیفه",`<p>این تجهیز برای فراهم‌کردن شرایط عملیاتی پایدار، کنترل انرژی و فرآیندهای موردنیاز موتور کشتی به کار می‌رود. وضعیت عملکرد آن بخشی از کنترل روزانه Watchkeeping محسوب می‌شود.</p>`],
  ["ساختار و اجزا","<p>ساختار دقیق و اجزای داخلی به مدل، سازنده و استاندارد تجهیز وابسته است. برای استفاده عملی، به دفترچه سازنده و نقشه‌های تاییدشده کشتی مراجعه کنید.</p>"],
  ["نحوه عملکرد","<p>عملکرد این تجهیز در یک چرخه عملیاتی شامل شروع، کنترل حالت کار، پایش پارامترها و توقف ایمن است. مقادیر مجاز باید از Manual و P&ID شناور استخراج شود.</p>"],
  ["روش راه‌اندازی و توقف","<p>پیش از راه‌اندازی، وضعیت سیال، تهویه، روغن‌کاری، ایمنی سامانه‌ها و هشدارهای تابلوی کنترل بررسی شود. توقف نیز فقط بر اساس دستورالعمل سازنده و تجربه مهندس نگهبان انجام می‌شود.</p>"],
  ["تعمیرات و نگهداری","<p>نگهداری باید در سیستم PMS ثبت شود؛ شامل بازرسی بصری، کالیبراسیون، بررسی نشتی، تمیزکاری و تست عملکرد تجهیزات ایمنی است.</p>"],
  ["عیب‌یابی","<p>علائم رایج شامل کاهش عملکرد، صدای غیرعادی، نوسان فشار، نشتی یا هشدار غیرمنتظره است. عامل اصلی هر مشکل با اندازه‌گیری و بررسی سامانه‌های مرتبط تعیین می‌شود.</p>"],
  ["نکات ایمنی","<p>از منبع برق و انرژی، ایزوهای فشار یا حرارت و اقدامات Lockout/Tagout استفاده کنید. کار روی بخش‌های داغ، پر فشار، چرخان یا الکتریکی نیازمند مجوز و تجهیزات ایمنی است.</p>"]
 ];
 return `<div class="detail-view"><div class="breadcrumbs"><a href="#home">صفحه اصلی</a> / <a href="#category/${c.id}">${c.fa}</a> / ${fa}</div><section class="detail-hero"><img src="${c.image}" alt="${fa}"><div class="detail-hero-content"><span class="eyebrow">${c.en} / ${enName}</span><h1>${fa}</h1><p>راهنمای تخصصی معرفی، عملکرد، نگهداری، عیب‌یابی و ایمنی تجهیز.</p></div></section><div class="detail-grid"><aside class="detail-toc">${sections.map((s,i)=>`<button onclick="document.getElementById('section-${i}')?.scrollIntoView()">${s[0]}</button>`).join("")}</aside><div>${sections.map((s,i)=>`<article class="content-card" id="section-${i}"><h2>${s[0]}</h2>${s[1]}</article>`).join("")}<article class="content-card"><h2>مشخصات فنی</h2><div class="spec-grid"><div><span>شماره تأیید</span><strong>Requires Manufacturer Data</strong></div><div><span>دسته‌بندی</span><strong>${c.en}</strong></div><div><span>استانداردها</span><strong>According to Ship Manual</strong></div><div><span>منبع داده</span><strong>Technical Manual Required</strong></div></div></article></div></div></div>`;
}
function resourcePage(id){
 const r=resources.find(book=>book.id===decodeURIComponent(id));
 if(!r)return null;
 return `<div class="detail-view book-detail-view"><div class="breadcrumbs"><a href="#home">صفحه اصلی</a> / <a href="#resources">کتابخانه مهندسی دریایی</a> / <bdi lang="en" dir="ltr">${r.title}</bdi></div><section class="book-detail-header"><div class="book-detail-copy"><span class="section-kicker">منابع آموزشی</span><h1 lang="en" dir="ltr">${r.title}</h1><p lang="fa" dir="rtl">${r.description}</p><div class="book-detail-actions"><a class="primary-button" href="#resources">بازگشت به کتابخانه <span aria-hidden="true">←</span></a>${r.pdf?`<a class="secondary-button book-open-button" href="${r.pdf}" target="_blank" rel="noopener">مطالعه کتاب مرجع</a>`:""}</div></div><div class="book-detail-cover"><img src="${r.cover}" alt="${r.coverAlt}"></div></section></div>`;
}

const homeMarkup=document.getElementById("app").innerHTML;
function router(){
 const hash=location.hash||"#home";
 const app=document.getElementById("app");
 if(hash==="#home"||hash==="#categories"||hash==="#resources"){
  app.innerHTML=homeMarkup;
  if(hash!=="#home")requestAnimationFrame(()=>document.querySelector(hash)?.scrollIntoView({behavior:"smooth"}));
  else window.scrollTo({top:0,behavior:"smooth"});
 }
 else if(hash.startsWith("#category/")){const c=categories.find(x=>x.id===hash.split("/")[1]);if(c){app.innerHTML=categoryPage(c);window.scrollTo({top:0,behavior:"smooth"})}}
 else if(hash.startsWith("#equipment/")){const [,id,en]=hash.split("/");const c=categories.find(x=>x.id===id);if(c){app.innerHTML=equipmentPage(c,en);window.scrollTo({top:0,behavior:"smooth"});if(id==="diesel"&&decodeURIComponent(en)==="Four-Stroke Engine")requestAnimationFrame(initFourStrokeModule)}}
 else if(hash.startsWith("#resource/")){const page=resourcePage(hash.slice("#resource/".length));if(page){app.innerHTML=page;window.scrollTo({top:0,behavior:"smooth"})}}
 else document.querySelector(hash)?.scrollIntoView();
}
window.addEventListener("hashchange",router);
window.addEventListener("hashchange",closeNavigationMenus);
document.getElementById("themeToggle").addEventListener("click",event=>{
 const enabled=document.body.classList.toggle("dark");
 event.currentTarget.setAttribute("aria-pressed",String(enabled));
});
window.addEventListener("scroll",()=>document.getElementById("backTop").classList.toggle("show",scrollY>500));
document.getElementById("backTop").onclick=()=>scrollTo({top:0,behavior:"smooth"});
window.addEventListener("load",()=>setTimeout(()=>document.getElementById("loader").classList.add("done"),350));
router();

const seasonalThemes={
 christmas:{label:"کریسمس",snowfall:true},
 nowruz:{label:"نوروز",snowfall:false},
 halloween:{label:"هالووین",snowfall:false},
 summer:{label:"تابستان",snowfall:false},
 winter:{label:"زمستان",snowfall:true}
};
const activeSeason="christmas";
document.body.dataset.season=activeSeason;
document.body.dataset.seasonLabel=seasonalThemes[activeSeason].label;
const snowContainer=document.getElementById("seasonalEffects");
const snowToggle=document.getElementById("snowToggle");
const reducedMotionPreference=window.matchMedia("(prefers-reduced-motion: reduce)");
for(let i=0;i<32;i++){
 const flake=document.createElement("span");
 flake.className="snowflake";
 flake.style.left=`${(i*37)%100}%`;
 flake.style.setProperty("--snow-duration",`${12+(i*7)%12}s`);
 flake.style.setProperty("--snow-delay",`-${(i*11)%18}s`);
 flake.style.setProperty("--snow-drift",`${(i%2?1:-1)*(8+(i*13)%26)}px`);
 flake.style.setProperty("--snow-size",`${3+(i*5)%6}px`);
 snowContainer.appendChild(flake);
}
let snowfallRequested=seasonalThemes[activeSeason].snowfall;
function applySnowfall(enabled){
 document.body.classList.toggle("snow-enabled",enabled);
 snowToggle.setAttribute("aria-pressed",String(enabled));
 snowToggle.setAttribute("aria-label",enabled?"خاموش کردن بارش برف":"روشن کردن بارش برف");
 snowToggle.title=enabled?"خاموش کردن بارش برف":"روشن کردن بارش برف";
}
function syncSnowfallPreference(preference){
 snowToggle.disabled=preference.matches;
 applySnowfall(snowfallRequested&&!preference.matches);
 if(preference.matches){
  snowToggle.setAttribute("aria-label","بارش برف به‌دلیل تنظیم کاهش حرکت غیرفعال است");
  snowToggle.title="بارش برف به‌دلیل تنظیم کاهش حرکت غیرفعال است";
 }
}
function setSnowfall(enabled){
 snowfallRequested=enabled;
 applySnowfall(enabled&&!reducedMotionPreference.matches);
}
syncSnowfallPreference(reducedMotionPreference);
reducedMotionPreference.addEventListener("change",syncSnowfallPreference);
snowToggle.addEventListener("click",()=>setSnowfall(!document.body.classList.contains("snow-enabled")));

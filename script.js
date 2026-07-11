// =============================
// Smooth Navbar Effect
// =============================

const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        nav.style.background = "rgba(8,12,25,.95)";
        nav.style.boxShadow = "0 10px 30px rgba(0,255,255,.15)";
        nav.style.padding = "12px 30px";

    } else {

        nav.style.background = "rgba(255,255,255,.08)";
        nav.style.boxShadow = "none";
        nav.style.padding = "15px 30px";

    }

});

// =============================
// Scroll Reveal Animation
// =============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.15
});

document.querySelectorAll(
".service-card,.price-card,.gallery-item,.section-title,form,.hero-left,.hero-right"
).forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});

// =============================
// Particle Background
// =============================

const particles=document.getElementById("particles");

for(let i=0;i<70;i++){

    const p=document.createElement("span");

    const size=Math.random()*5+2;

    p.style.width=size+"px";
    p.style.height=size+"px";

    p.style.left=Math.random()*100+"%";

    p.style.animationDuration=(Math.random()*12+8)+"s";

    p.style.animationDelay=Math.random()*6+"s";

    particles.appendChild(p);

}

// =============================
// Typing Hero Text
// =============================



// =============================
// Button Glow Animation
// =============================

setInterval(()=>{

document.querySelectorAll(".btn1,.nav-btn").forEach(btn=>{

btn.classList.toggle("pulse");

});

},1500);

// =============================
// Language Toggle

const translations = {
    en: {
        navHome: "Home",
        navServices: "Services",
        navPricing: "Pricing",
        navContact: "Contact",
        navContactBtn: "Contact Us",
        heroTag: "★ Welcome to Induwara Com Center",
        heroTitlePart1: "Premium Print Lab",
        heroTitlePart2: "& Creative Studio",
        heroDesc: "Fast local printing, branding, scanning and office solutions with premium finishing.",
        heroExplore: "Explore Services",
        heroContact: "Contact Us",
        heroSubtitle: "Trusted local print studio delivering fast, polished graphics, documents and premium finishing.",
        aboutSpan: "WHO WE ARE",
        aboutTitle: "About Our Company",
        aboutDesc: "Induwara Com Center is a community-focused print and design studio serving businesses, students, event planners and families. We use modern printing equipment, professional finishing tools and careful quality control to create sharp posters, banners, flyers, business cards, brochures, certificates and application documents. Whether you need a quick color print run, help preparing official forms, or reliable graphics for a local campaign, we make every project look polished and cost-effective.",
        aboutHighlightFast: "Fast Turnaround",
        aboutHighlightFastDesc: "In-house printing and finishing keep urgent jobs moving quickly.",
        aboutHighlightDetail: "Precision Work",
        aboutHighlightDetailDesc: "Careful color matching, crisp text and quality binding for every order.",
        aboutHighlightSupport: "Local Support",
        aboutHighlightSupportDesc: "Friendly advice on designs, formats, prices and digital applications.",
        servicesSpan: "WHAT WE DO",
        servicesTitle: "Our Services",
        servicesDesc: "A one-stop printing and design studio for businesses, events and personal projects.",
        servicePrinting: "Printing",
        servicePrintingDesc: "Digital printing for flyers, menus, invoices, booklets, posters and promotional materials.",
        serviceLamination: "Lamination",
        serviceLaminationDesc: "Strong lamination and binding for IDs, certificates, menus and custom document finishes.",
        serviceDesign: "Graphic Design",
        serviceDesignDesc: "Creative logos, banners, brochures and brand visuals that stand out.",
        serviceOnline: "Online Services",
        serviceOnlineDesc: "Assistance with government forms, applications, digital submissions and email support.",
        serviceTyping: "Document Typing",
        serviceTypingDesc: "Accurate typing for letters, resumes, forms and official documents.",
        servicePhotocopy: "Photocopy",
        servicePhotocopyDesc: "Fast, clear photocopying for single pages, booklets and legal documents.",
        whySpan: "WHY CHOOSE US",
        whyTitle: "Why Choose Us?",
        whyDesc: "We combine fast turnaround, fair pricing, and hands-on support so every order is finished with professional polish.",
        whyFast: "Fast Service",
        whyFastDesc: "Same-day printing and urgent support for last-minute projects.",
        whyAffordable: "Affordable Prices",
        whyAffordableDesc: "Clear pricing with discounts for bulk orders and regular customers.",
        whyQuality: "High Quality",
        whyQualityDesc: "Premium materials, accurate colors, and neat finishing every time.",
        whySupport: "Friendly Support",
        whySupportDesc: "Personal guidance through design, printing, application forms, and delivery options.",
        pricingSpan: "OUR PRICES",
        pricingTitle: "Popular Pricing",
        pricingDesc: "Choose services with transparent starting prices and optional bulk order savings.",
        pricePrinting: "Printing",
        pricePrintingDesc: "Black & white printing for documents and flyers.",
        priceColor: "Color Printing",
        priceColorDesc: "Premium quality color printing for posters and brochures.",
        priceDesign: "Graphic Design",
        priceDesignDesc: "Custom branded designs tailored to your message.",
        priceTyping: "Document Typing",
        priceTypingDesc: "Typed forms, resumes, certificates, and official letters.",
        contactSpan: "CONTACT US",
        contactTitle: "Let's Work Together",
        contactVisit: "Visit Us",
        contactAddress: "No. 45, Main Road, Colombo",
        contactPhone: "Call / WhatsApp",
        contactHours: "Working Hours",
        contactTime: "Mon - Sat: 8am – 8pm",
        contactEmailLabel: "Email",
        contactName: "Your Name",
        contactEmail: "Email",
        contactMessage: "Your Message",
        contactButton: "Send Message",
        footerText: "© 2026 Induwara Com Center. Visit or message us on WhatsApp for instant quotes."
    },
    si: {
        navHome: "මුල් පිටුව",
        navServices: "සේවා",
        navPricing: "මිල",
        navContact: "සම්බන්ධ වන්න",
        navContactBtn: "සම්බන්ධ වන්න",
        heroTag: "★ ඉන්දු වරා කොම් සෙන්ටර් වෙත සාදරයෙන් පිළිගනිමු",
        heroTitlePart1: "ප්‍රිමියම් මුද්‍රණාගාරය",
        heroTitlePart2: "& නිර්මාණාත්මක ස්ටුඩියෝව",
        heroDesc: "උසස් තත්ත්වයේ මුද්‍රණ, සැලසුම්, ස්කෑන් කිරීම සහ කාර්යාල උපකාරක සේවා.",
        heroExplore: "සේවා බලන්න",
        heroContact: "සම්බන්ධ වන්න",
        heroSubtitle: "ඉක්මන්, පරිපූර්ණ සහ ගුණාත්මක මුද්‍රණ, ලියවිලි සහ නිමාවන් ලබා දෙන විශ්වාසදායක ස්ථානය.",
        aboutSpan: "අපි කවුරුද",
        aboutTitle: "අප ගැන",
        aboutDesc: "ඉන්දු වරා කොම් සෙන්ටර් ව්‍යාපාරිකයින්, සිසුන්, උත්සව සංවිධායකයින් සහ පවුල් සඳහා ප්‍රයෝජනවත් මුද්‍රණ සහ නිර්මාණ විසදුම් සපයන අසල්වැසියානු ආයතනයකි. නවීන මුද්‍රණ උපකරණ, වෘත්තීය නිමාව සහ ගුණාත්මක පාලනය සමඟින් අපි පෝස්ටර්, බැනර්, ෆ්ලයර්, ව්‍යාපාර කාඩ්, බ්‍රෝෂර්, සහතික සහ අයදුම් ලියකියවිලි සාදා දෙනවා. වේගවත් වර්ණ මුද්‍රණයක් අවශ්‍යවුවද, නිල අයදුම්පත් සකස් කිරීමට උපකාරයක් අවශ්‍යවුවද, හෝ ප්‍රදේශීය ප්‍රචාරණයක් සඳහා විශ්වාසදායක ග්‍රැෆික් අවශ්‍යවුවද, අපි සෑම ව්‍යාපෘතියක්ම ලස්සන සහ කාර්යක්‍ෂම ලෙස ඉදිරිපත් කරමු.",
        aboutHighlightFast: "ඉක්මන් අවසානය",
        aboutHighlightFastDesc: "අභ්‍යන්තර මුද්‍රණය සහ නිමාව ඉක්මනින් ලබා දේ.",
        aboutHighlightDetail: "නිවැරදි වැඩ",
        aboutHighlightDetailDesc: "වර්ණ නිරූපණය, සිනිදු පාඨය සහ උසස් බැඳීම.",
        aboutHighlightSupport: "දේශීය සහාය",
        aboutHighlightSupportDesc: "නිර්මාණ, ආකෘති, මිල සහ ඩිජිටල් අයදුම් පිළිබඳ මෘදු උපදෙස්.",
        servicesSpan: "අපගේ සේවා",
        servicesTitle: "අපගේ සේවා",
        servicesDesc: "ව්‍යාපාර, උත්සව සහ පුද්ගලික ව්‍යාපෘති සඳහා එකම තැනේ මුද්‍රණ සහ නිර්මාණ සේවා.",
        servicePrinting: "මුද්‍රණය",
        servicePrintingDesc: "ඇඟවුම්, මෙනු, ඉන්වොයිස, පොත්, පෝස්ටර් සහ ප්‍රචාරක ද්‍රව්‍ය සඳහා ඩිජිටල් මුද්‍රණ.",
        serviceLamination: "ලැමිණේෂන්",
        serviceLaminationDesc: "හඳුනාගැනීම්, සහතික, මෙනු සහ පුද්ගලික ලියවිලි සඳහා ශක්තිමත් ලැමිණේෂන්.",
        serviceDesign: "ග්‍රැෆික් නිර්මාණය",
        serviceDesignDesc: "නිර්මාණශීලී ලාංඡන, බැනර්, බ්‍රෝෂර් සහ ලාංඡන දෘශ්‍ය.",
        serviceOnline: "ඔන්ලයින් සේවා",
        serviceOnlineDesc: "සරකේන් යෙදුම්, අයදුම්පත්, ඩිජිටල් යැවීම් සහ විද්‍යුත් තැපැල් සහාය.",
        serviceTyping: "ලියන සේවා",
        serviceTypingDesc: "කතෘ, ජීවKort, පැවැත්වීම් සහ නිල ලියවිලි සඳහා නිකුත් කිරීම.",
        servicePhotocopy: "පෙරළි පිටපත්",
        servicePhotocopyDesc: "එක, පොත් සහ නීතිපත්‍ර සඳහා වේගවත් පැහැදිලි පිටපත්.",
        whySpan: "ඇයි අපි",
        whyTitle: "ඇයි අපව තෝරන්නේ?",
        whyDesc: "ඉක්මන් පහසුකම්, ගුණාත්මක මිල සහ පාරිභෝගික සහාය අපගේ ප්‍රමුඛතා වේ.",
        whyFast: "ඉක්මන් සේවාව",
        whyFastDesc: "අවසන් මොහොතේ වැඩ සඳහා ඒ දිනම මුද්‍රණ සහ සහාය.",
        whyAffordable: "සුළු මිල",
        whyAffordableDesc: "වැඩි ඝනයන් සඳහා වට්ටම් සහ ප්‍රවෘත්තීන් සඳහා අනුවර්ත මිල.",
        whyQuality: "ඉහළ ගුණාත්මකභාවය",
        whyQualityDesc: "උසස් ද්‍රව්‍ය, නිවැරදි වර්ණ සහ ලස්සන නිමාව.",
        whySupport: "මිතුරන් සේ විදුලිය",
        whySupportDesc: "නිර්මාණ, මුද්‍රණ, අයදුම් හා බෙදාහැරීම ගැන පුද්ගලික උපදෙස්.",
        pricingSpan: "අපගේ මිල",
        pricingTitle: "ප්‍රචලිත මිල",
        pricingDesc: "පාරදර්ශී ආරම්භක මිල සහ ඝනතාවේ වට්ටම්.",
        pricePrinting: "මුද්‍රණය",
        pricePrintingDesc: "ලේඛන සහ ප්‍රචාරක ද්‍රව්‍ය සඳහා කළු සහ සුදු මුද්‍රණ.",
        priceColor: "වර්ණ මුද්‍රණ",
        priceColorDesc: "පෝස්ටර් සහ බ්‍රෝෂර් සඳහා උසස් වර්ණ මුද්‍රණ.",
        priceDesign: "ග්‍රැෆික් නිර්මාණය",
        priceDesignDesc: "ඔබගේ පණිවුඩයට ගැළපෙන අභිරුචි නිර්මාණ.",
        priceTyping: "ලියන සේවා",
        priceTypingDesc: "අයදුම්පත්, ජීවිකෝට්, සහතික සහ නිල ලිපි.",
        contactSpan: "අප හා සම්බන්ධ වන්න",
        contactTitle: "එක්ව වැඩ කරමු",
        contactVisit: "අප වෙත පැමිණෙන්න",
        contactAddress: "නැ. 45, ප්‍රධාන පාර, කොළඹ",
        contactPhone: "කතා / වට්ස් ඇප්",
        contactHours: "පැවැත්වීමේ අවස්ථා",
        contactTime: "සඳුදා - සෙනසුරාදා: පෙ.ව. 8 සිට ප.ව. 8 දක්වා",
        contactEmailLabel: "ඊමේල්",
        contactName: "ඔබේ නම",
        contactEmail: "ඊමේල්",
        contactMessage: "ඔබගේ පණිවිඩය",
        contactButton: "පණිවිඩයක් යවන්න",
        footerText: "© 2026 ඉන්දු වරා කොම් සෙන්ටර්. වට්ස්ඇප් හරහා අදම මිල අහන්න."
    }
};

const langToggle = document.getElementById("lang-toggle");

function setLanguage(lang) {
    const texts = translations[lang] || translations.en;
    const i18nElements = document.querySelectorAll("[data-i18n]");

    i18nElements.forEach(el => {
        const key = el.dataset.i18n;
        const value = texts[key];
        if (typeof value === "undefined") return;

        if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
            el.placeholder = value;
        } else {
            el.textContent = value;
        }
    });

    document.documentElement.lang = lang === "si" ? "si" : "en";
    if (langToggle) {
        langToggle.textContent = lang === "si" ? "English" : "සිංහල";
    }
    localStorage.setItem("siteLang", lang);
}

let currentLang = localStorage.getItem("siteLang");
if (currentLang !== "si" && currentLang !== "en") {
    currentLang = "en";
}

langToggle?.addEventListener("click", () => {
    currentLang = currentLang === "si" ? "en" : "si";
    setLanguage(currentLang);
});

setLanguage(currentLang);

// =============================
// Counter Animation
// =============================

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

const update=()=>{

const target=+counter.getAttribute("data-target");

const current=+counter.innerText;

const inc=target/80;

if(current<target){

counter.innerText=Math.ceil(current+inc);

setTimeout(update,20);

}else{

counter.innerText=target;

}

}

update();

});


/* Surprise Decor Studio – shared business data (packages, photos, add-ons, areas, reels) */
/* =========================================================
   Surprise Decor Studio – Ahmedabad
   ========================================================= */

const WHATSAPP_NUMBER = "916350613846";

/* ---------------------------------------------------------
   PACKAGES – name, price, photo and items for each package card.
   category: birthday | anniversary | couples | baby | haldi | pooja
   --------------------------------------------------------- */
const PACKAGES = [
  // ── Birthday ──
  {
    category: "birthday", label: "Birthday", badge: "Bestseller",
    name: "Classic Balloon Birthday Surprise", emoji: "🎂", price: 1499, image: "images/birthday-055.webp",
    colors: ["#ff9a9e", "#fecfef"],
    items: ["Metallic & pastel balloon decor", "Happy Birthday foil banner", "Shimmer curtain & cake table", "Setup at home or room"],
  },
  {
    category: "birthday", label: "Birthday", badge: "Trending",
    name: "Neon Name Backdrop Decor", emoji: "✨", price: 3499, image: "images/birthday-066.webp",
    colors: ["#a18cd1", "#fbc2eb"],
    items: ["Balloon garland with chrome balloons", "Customised name / age backdrop", "Neon 'Happy Birthday' light", "Fairy lights & cake table"],
  },
  {
    category: "birthday", label: "Kids Birthday", badge: "Kids",
    name: "Kids Theme Party Decor", emoji: "🧸", price: 4999, image: "images/birthday-088.webp",
    colors: ["#84fab0", "#8fd3f4"],
    items: ["Theme of choice (Boss Baby, Jungle, CoComelon…)", "Printed theme backdrop & cutouts", "Balloon garland & pillars", "Name & age board"],
  },
  {
    category: "birthday", label: "Milestone Birthday", badge: "Premium",
    name: "50th / 60th Birthday Royal Decor", emoji: "👑", price: 3999, image: "images/birthday-114.webp",
    colors: ["#f6d365", "#fda085"],
    items: ["Black & gold luxury balloons", "Big number foil / marquee", "'Happy 50th' custom board", "Pillar & cake table decor"],
  },
  // ── Anniversary ──
  {
    category: "anniversary", label: "Anniversary", badge: "Bestseller",
    name: "Red & Gold Grand Anniversary", emoji: "🥂", price: 2499, image: "images/anniversary-019.webp",
    colors: ["#f6d365", "#fda085"],
    items: ["Red & gold chrome balloon ring", "Happy Anniversary golden script", "Heart balloons & fairy lights", "Pillars with candles"],
  },
  {
    category: "anniversary", label: "Anniversary", badge: "Royal",
    name: "Royal Blue & Gold Heart Anniversary", emoji: "💞", price: 3999, image: "images/anniversary-015.webp",
    colors: ["#c471f5", "#fa71cd"],
    items: ["Giant heart-shaped balloon frame", "Royal blue & golden balloons", "Neon 'Happy Anniversary' sign", "Custom couple name board"],
  },
  // ── Proposal, room & bride to be ──
  {
    category: "couples", label: "Proposal", badge: "Romantic",
    name: "Marry Me Proposal Setup", emoji: "💍", price: 5999,
    colors: ["#ff758c", "#ff7eb3"],
    items: ["'Marry Me' marquee lights", "Candle & rose-petal pathway", "Red & white heart balloons", "Perfect photo spot setup"],
  },
  {
    category: "couples", label: "Romantic Room", badge: "Couples' Pick",
    name: "Romantic Room / Hotel Surprise", emoji: "🌹", price: 1999, image: "images/couples-103.webp",
    colors: ["#ff6a88", "#ff99ac"],
    items: ["Red & white heart balloons", "Rose petals heart on bed", "'Just Married' / 'I Love You' foils", "Hanging ribbons on ceiling"],
  },
  {
    category: "couples", label: "Bride To Be", badge: "Trending",
    name: "Bride To Be Night Decor", emoji: "👰", price: 2999, image: "images/couples-016.webp",
    colors: ["#fbc2eb", "#a6c1ee"],
    items: ["Black, pink & gold balloon arch", "Neon 'Bride To Be' sign", "Fairy light curtain", "Floral & photo corner"],
  },
  // ── Baby ──
  {
    category: "baby", label: "Baby Shower", badge: "Pastel",
    name: "Oh Baby! / He or She Baby Shower", emoji: "👶", price: 3999, image: "images/baby-106.webp",
    colors: ["#89f7fe", "#66a6ff"],
    items: ["Pastel balloon garland", "'He or She' / 'Oh Baby' backdrop", "BABY letter blocks & teddy", "Gender-reveal balloon (add-on)"],
  },
  {
    category: "baby", label: "Welcome Baby", badge: "New",
    name: "Welcome Home Baby Decor", emoji: "🍼", price: 2499, image: "images/baby-062.webp",
    colors: ["#fbc2eb", "#a6c1ee"],
    items: ["Pink / blue / neutral balloons", "'Welcome Baby' foil banner", "Fairy lights & teddy", "Door & room decoration"],
  },
  {
    category: "baby", label: "Naming Ceremony", badge: "Custom",
    name: "Naming Ceremony Decor", emoji: "🎀", price: 3999, image: "images/baby-124.webp",
    colors: ["#f093fb", "#f5576c"],
    items: ["Theme backdrop with baby's name", "Balloon garland & pillars", "Cradle / seating decor", "Welcome board"],
  },
  // ── Haldi & Mehndi ──
  {
    category: "haldi", label: "Haldi", badge: "Wedding",
    name: "Royal Haldi Ceremony Decor", emoji: "💛", price: 5999, image: "images/haldi-010.webp",
    colors: ["#ffd200", "#f7971e"],
    items: ["Yellow drape & marigold backdrop", "Colourful umbrellas & hangings", "Haldi urli with flowers", "Seating for bride / groom"],
  },
  {
    category: "haldi", label: "Mehndi", badge: "Wedding",
    name: "Royal Mehndi Ceremony Decor", emoji: "💚", price: 5999, image: "images/haldi-006.webp",
    colors: ["#56ab2f", "#a8e063"],
    items: ["Green leaf 'मेहंदी' backdrop", "Kites, tassels & umbrellas", "Floor seating with cushions", "Fairy lights"],
  },
  // ── Navratri & Ganpati ──
  {
    category: "pooja", label: "Navratri", badge: "Festival",
    name: "Navratri Mata Ki Chowki Decor", emoji: "🪔", price: 3999, image: "images/pooja-213.webp",
    colors: ["#ff9966", "#ff5e62"],
    items: ["Rose ring / floral backdrop", "Red & gold drapes", "Diyas, lights & rangoli", "Home, office or society"],
  },
  {
    category: "pooja", label: "Ganpati", badge: "Festival",
    name: "Ganpati Sthapana Mandap Decor", emoji: "🌺", price: 3499, image: "images/pooja-253.webp",
    colors: ["#f7971e", "#ffd200"],
    items: ["Floral mandap / canopy", "Pink, orange or purple drapes", "Table & platform decor", "Fairy lights & diyas"],
  },
  // ── Office & corporate (custom quote) ──
  {
    category: "custom", label: "Office & Corporate", badge: "Custom",
    name: "Office & Corporate Celebration", emoji: "🏢", price: null,
    colors: ["#a8edea", "#fed6e3"],
    items: ["Balloon & theme decor at your office or banquet", "Your company name & colours", "Setup and cleanup by our team", "Designed within your budget"],
  },
];

/* Add-ons (prices are shared on WhatsApp) and areas we serve */
const ADDONS = ["🎂 Cake", "💐 Fresh flowers", "📸 Photo props", "💡 Neon sign", "🎈 Gender-reveal balloon", "🪧 Custom name board"];
const AREAS = ["Satellite", "Bopal", "SG Highway", "Prahlad Nagar", "Vastrapur", "Navrangpura", "Maninagar", "Thaltej", "Chandkheda", "Gota", "Gandhinagar"];

/* Latest reels from @surprise_decor_studio_amd (shown with Instagram's official embed) */
const REELS = ["Ddwg9G_J5Xr", "DdzJE03T5DQ", "DdwhN76Jnan", "DgktCGeoh6R", "DgksyS0MbrX", "DgksfCWMRHB"];

/* Seasonal message for the top bar (month is 1–12). Add more seasons here. */
const SEASONS = [
  { key: "season.xmas", from: [12, 1], to: [1, 1], html: '🎄 Christmas &amp; New Year surprise setups — <a href="#book">book your date early!</a>' },
  { key: "season.valentine", from: [2, 1], to: [2, 14], html: '💝 Valentine\'s room &amp; proposal surprises — <a href="#book">book your date today!</a>' },
];

/* ---------------------------------------------------------
   GALLERY – photos from @surprise_decor_studio_amd (files in /images)
   cat: birthday | anniversary | baby | couples | haldi | pooja
   --------------------------------------------------------- */
const GALLERY = [
  { src: "images/birthday-055.webp", cat: "birthday", title: "Rose Gold & White Balloon Birthday" },
  { src: "images/birthday-066.webp", cat: "birthday", title: "Pink & Gold Neon Birthday" },
  { src: "images/birthday-021.webp", cat: "birthday", title: "Royal Blue & White Birthday" },
  { src: "images/birthday-081.webp", cat: "birthday", title: "White & Gold Birthday Arch" },
  { src: "images/birthday-126.webp", cat: "birthday", title: "Black, Gold & White Luxury Birthday" },
  { src: "images/birthday-114.webp", cat: "birthday", title: "50th Birthday Black & Gold" },
  { src: "images/birthday-077.webp", cat: "birthday", title: "65th Birthday Royal Theme" },
  { src: "images/birthday-109.webp", cat: "birthday", title: "25th Birthday Special" },
  { src: "images/birthday-098.webp", cat: "birthday", title: "Neon Ring 25th Birthday (Outdoor)" },
  { src: "images/birthday-150.webp", cat: "birthday", title: "Balcony Birthday Candle Setup" },
  { src: "images/birthday-102.webp", cat: "birthday", title: "Poolside Birthday Night" },
  { src: "images/birthday-054.webp", cat: "birthday", title: "Pink, White & Gold Birthday" },
  { src: "images/birthday-134.webp", cat: "birthday", title: "Premium Purple Birthday" },
  { src: "images/birthday-170.webp", cat: "birthday", title: "Princess Birthday Backdrop" },
  { src: "images/birthday-090.webp", cat: "birthday", title: "Name Letters Birthday" },
  { src: "images/birthday-155.webp", cat: "birthday", title: "Colourful Ring Birthday" },
  { src: "images/birthday-185.webp", cat: "birthday", title: "Kitty Theme 1st Birthday" },
  { src: "images/birthday-088.webp", cat: "birthday", title: "Boss Baby Theme Party" },
  { src: "images/birthday-128.webp", cat: "birthday", title: "Jungle Safari 1st Birthday" },
  { src: "images/birthday-107.webp", cat: "birthday", title: "Little Explorer Theme" },
  { src: "images/birthday-142.webp", cat: "birthday", title: "CoComelon 2nd Birthday" },
  { src: "images/birthday-144.webp", cat: "birthday", title: "Rainbow 1st Birthday" },
  { src: "images/birthday-141.webp", cat: "birthday", title: "Princess Theme 1st Birthday" },
  { src: "images/birthday-025.webp", cat: "birthday", title: "Lavender Fairy First Birthday" },
  { src: "images/birthday-069.webp", cat: "birthday", title: "Butterfly Theme Birthday" },
  { src: "images/birthday-085.webp", cat: "birthday", title: "Princess Castle Birthday" },
  { src: "images/anniversary-019.webp", cat: "anniversary", title: "Red & Gold Grand Anniversary" },
  { src: "images/anniversary-015.webp", cat: "anniversary", title: "Royal Blue & Gold Heart Anniversary" },
  { src: "images/anniversary-013.webp", cat: "anniversary", title: "Black, Gold & Silver Anniversary" },
  { src: "images/anniversary-017.webp", cat: "anniversary", title: "Red Heart Ring Frame Anniversary" },
  { src: "images/anniversary-046.webp", cat: "anniversary", title: "Blue & Gold Neon Anniversary" },
  { src: "images/anniversary-047.webp", cat: "anniversary", title: "Royal Blue & Silver Anniversary" },
  { src: "images/anniversary-048.webp", cat: "anniversary", title: "Red & White Neon Anniversary" },
  { src: "images/anniversary-044.webp", cat: "anniversary", title: "Name Board Anniversary" },
  { src: "images/anniversary-045.webp", cat: "anniversary", title: "Gold Letters Anniversary" },
  { src: "images/anniversary-120.webp", cat: "anniversary", title: "Candle Walkway Anniversary" },
  { src: "images/anniversary-125.webp", cat: "anniversary", title: "Pink & Red Hearts Anniversary" },
  { src: "images/baby-106.webp", cat: "baby", title: "\"He or She\" Baby Shower" },
  { src: "images/baby-119.webp", cat: "baby", title: "Sage Green Baby Shower" },
  { src: "images/baby-062.webp", cat: "baby", title: "Welcome Baby Teddy Setup" },
  { src: "images/baby-118.webp", cat: "baby", title: "Pink Welcome Baby Room" },
  { src: "images/baby-124.webp", cat: "baby", title: "Naming Ceremony Decor" },
  { src: "images/baby-138.webp", cat: "baby", title: "Jungle Naming Ceremony" },
  { src: "images/baby-060.webp", cat: "baby", title: "Promoted to Mommy & Daddy" },
  { src: "images/baby-051.webp", cat: "baby", title: "Royal Blue Baby Welcome" },
  { src: "images/baby-052.webp", cat: "baby", title: "Blue & Silver Welcome Baby" },
  { src: "images/baby-053.webp", cat: "baby", title: "Baby Boy Welcome Arch" },
  { src: "images/baby-057.webp", cat: "baby", title: "Welcome Baby Stair Decor" },
  { src: "images/baby-058.webp", cat: "baby", title: "Welcome Baby Neon Ring" },
  { src: "images/baby-059.webp", cat: "baby", title: "5 Months Celebration" },
  { src: "images/baby-061.webp", cat: "baby", title: "Welcome Baby Boy Walkway" },
  { src: "images/baby-137.webp", cat: "baby", title: "Welcome Home Little Princess" },
  { src: "images/baby-140.webp", cat: "baby", title: "Baby Girl Photo Wall" },
  { src: "images/baby-188.webp", cat: "baby", title: "Welcome Little Prince" },
  { src: "images/baby-205.webp", cat: "baby", title: "Green & White Welcome Baby" },
  { src: "images/baby-219.webp", cat: "baby", title: "Welcome Baby Boy Teddy Arch" },
  { src: "images/baby-200.webp", cat: "baby", title: "Welcome Baby Room Surprise" },
  { src: "images/haldi-010.webp", cat: "haldi", title: "Royal Haldi Ceremony" },
  { src: "images/haldi-006.webp", cat: "haldi", title: "Royal Mehndi Ceremony" },
  { src: "images/haldi-008.webp", cat: "haldi", title: "Haldi Ceremony with Urli" },
  { src: "images/haldi-007.webp", cat: "haldi", title: "Yellow Mehndi Seating" },
  { src: "images/haldi-009.webp", cat: "haldi", title: "Green Mehndi Backdrop" },
  { src: "images/haldi-011.webp", cat: "haldi", title: "Mehndi Lounge Setup" },
  { src: "images/haldi-012.webp", cat: "haldi", title: "Haldi Floral Frame" },
  { src: "images/haldi-003.webp", cat: "haldi", title: "Mehndi Stage" },
  { src: "images/haldi-005.webp", cat: "haldi", title: "Haldi Umbrella Decor" },
  { src: "images/haldi-030.webp", cat: "haldi", title: "Floral Ring Mehndi" },
  { src: "images/haldi-031.webp", cat: "haldi", title: "Royal Haldi Throne" },
  { src: "images/haldi-032.webp", cat: "haldi", title: "Colourful Mehndi Kites" },
  { src: "images/haldi-034.webp", cat: "haldi", title: "Mehndi with Umbrellas" },
  { src: "images/haldi-037.webp", cat: "haldi", title: "Yellow Theme Haldi" },
  { src: "images/haldi-074.webp", cat: "haldi", title: "Royal Yellow Haldi Sofa" },
  { src: "images/haldi-168.webp", cat: "haldi", title: "Haldi Stage Decor" },
  { src: "images/haldi-214.webp", cat: "haldi", title: "Haldi Ceremony Special" },
  { src: "images/pooja-213.webp", cat: "pooja", title: "Navratri Rose Ring Darbar" },
  { src: "images/pooja-253.webp", cat: "pooja", title: "Ganpati Floral Mandap" },
  { src: "images/pooja-186.webp", cat: "pooja", title: "Navratri Round Floral Backdrop" },
  { src: "images/pooja-190.webp", cat: "pooja", title: "Mata Rani Darbar Decor" },
  { src: "images/pooja-252.webp", cat: "pooja", title: "Ganpati Purple Floral Canopy" },
  { src: "images/pooja-187.webp", cat: "pooja", title: "Navratri Diya Decor" },
  { src: "images/pooja-193.webp", cat: "pooja", title: "Navratri Lotus & Diya Decor" },
  { src: "images/pooja-171.webp", cat: "pooja", title: "Navratri Flower Mandir" },
  { src: "images/pooja-000.webp", cat: "pooja", title: "Navratri Golden Drape Decor" },
  { src: "images/pooja-001.webp", cat: "pooja", title: "Navratri Marigold Decor" },
  { src: "images/pooja-151.webp", cat: "pooja", title: "Navratri Yellow Marigold" },
  { src: "images/pooja-152.webp", cat: "pooja", title: "Mata Ki Chowki Decor" },
  { src: "images/pooja-156.webp", cat: "pooja", title: "White Floral Navratri Decor" },
  { src: "images/pooja-160.webp", cat: "pooja", title: "Navratri Arch Decor" },
  { src: "images/pooja-224.webp", cat: "pooja", title: "Pink Drape Navratri Decor" },
  { src: "images/pooja-225.webp", cat: "pooja", title: "Red Rose Navratri Frame" },
  { src: "images/pooja-247.webp", cat: "pooja", title: "Ganpati Crystal Canopy" },
  { src: "images/pooja-259.webp", cat: "pooja", title: "Ganpati Pink & Yellow Mandap" },
  { src: "images/pooja-261.webp", cat: "pooja", title: "Ganpati Orange Drape Decor" },
  { src: "images/pooja-264.webp", cat: "pooja", title: "Ganpati Purple Drape Decor" },
  { src: "images/pooja-273.webp", cat: "pooja", title: "Navratri Pink Drape Darbar" },
  { src: "images/pooja-147.webp", cat: "pooja", title: "Navratri Floral Arch" },
  { src: "images/couples-103.webp", cat: "couples", title: "Just Married Room Surprise" },
  { src: "images/couples-016.webp", cat: "couples", title: "Bride To Be Night Decor" },
  { src: "images/couples-014.webp", cat: "couples", title: "Royal Blue & Gold Bride To Be" },
  { src: "images/couples-104.webp", cat: "couples", title: "Black & Silver Bride To Be" },
  { src: "images/couples-105.webp", cat: "couples", title: "Peach & Gold Bride To Be" },
  { src: "images/couples-018.webp", cat: "couples", title: "Floral Bride To Be" },
  { src: "images/couples-122.webp", cat: "couples", title: "Bride To Be Light Curtain" },
];


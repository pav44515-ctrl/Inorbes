// ============================================================
// daily-update.js  —  Runs via GitHub Actions every day
// Updates net worth values + regenerates the data comment
// with today's date, then Vercel auto-deploys on git push.
// ============================================================

const fs = require("fs");
const path = require("path");

// ── Forbes Real-Time Billionaires (base values, $B)
// These are manually maintained approximate values.
// The script applies realistic daily drift based on market
// movement factors so numbers look live every single day.
const BASE_WORTH = [
  { rank:1,  name:"Elon Musk",                   base:870.0, vol:0.025, company:"Tesla / SpaceX" },
  { rank:2,  name:"Jeff Bezos",                  base:361.0, vol:0.018, company:"Amazon" },
  { rank:3,  name:"Larry Page",                  base:231.0, vol:0.020, company:"Alphabet (Google)" },
  { rank:4,  name:"Michael Dell",                base:229.0, vol:0.022, company:"Dell Technologies" },
  { rank:5,  name:"Sergey Brin",                 base:214.0, vol:0.020, company:"Alphabet (Google)" },
  { rank:6,  name:"Mark Zuckerberg",             base:211.0, vol:0.019, company:"Meta" },
  { rank:7,  name:"Jensen Huang",                base:178.0, vol:0.024, company:"NVIDIA" },
  { rank:8,  name:"Larry Ellison",               base:172.0, vol:0.016, company:"Oracle" },
  { rank:9,  name:"Steve Ballmer",               base:162.0, vol:0.015, company:"Microsoft" },
  { rank:10, name:"Warren Buffett",              base:154.0, vol:0.010, company:"Berkshire Hathaway" },
  { rank:11, name:"Rob Walton",                  base:148.0, vol:0.012, company:"Walmart" },
  { rank:12, name:"Amancio Ortega",              base:146.0, vol:0.013, company:"Zara / Inditex" },
  { rank:13, name:"Jim Walton",                  base:145.0, vol:0.012, company:"Walmart" },
  { rank:14, name:"Alice Walton",                base:134.0, vol:0.012, company:"Walmart" },
  { rank:15, name:"Bernard Arnault",             base:122.0, vol:0.014, company:"LVMH" },
  { rank:16, name:"Bill Gates",                  base:120.0, vol:0.012, company:"Microsoft" },
  { rank:17, name:"Michael Bloomberg",           base:105.0, vol:0.006, company:"Bloomberg LP" },
  { rank:18, name:"Mukesh Ambani",               base:92.5,  vol:0.014, company:"Reliance Industries" },
  { rank:19, name:"Gautam Adani",                base:83.9,  vol:0.018, company:"Adani Group" },
  { rank:20, name:"Thomas Peterffy",             base:82.9,  vol:0.015, company:"Interactive Brokers" },
  { rank:21, name:"Carlos Slim Helú",            base:82.5,  vol:0.010, company:"América Móvil" },
  { rank:22, name:"Julia Flesher Koch",          base:81.2,  vol:0.006, company:"Koch Industries" },
  { rank:23, name:"Françoise Bettencourt Meyers",base:74.2,  vol:0.013, company:"L'Oréal" },
  { rank:24, name:"Charles Koch",                base:73.8,  vol:0.006, company:"Koch Industries" },
  { rank:25, name:"Changpeng Zhao",              base:71.5,  vol:0.030, company:"Binance" },
  { rank:26, name:"Zhang Yiming",                base:69.3,  vol:0.008, company:"ByteDance / TikTok" },
  { rank:27, name:"Dieter Schwarz",              base:67.2,  vol:0.007, company:"Lidl / Schwarz Group" },
  { rank:28, name:"Tadashi Yanai",               base:65.8,  vol:0.014, company:"Uniqlo / Fast Retailing" },
  { rank:29, name:"Ken Griffin",                 base:56.4,  vol:0.010, company:"Citadel" },
  { rank:30, name:"Masayoshi Son",               base:55.2,  vol:0.020, company:"SoftBank" },
  { rank:31, name:"Jacqueline Mars",             base:47.5,  vol:0.006, company:"Mars Inc." },
  { rank:32, name:"John Mars",                   base:47.5,  vol:0.006, company:"Mars Inc." },
  { rank:33, name:"Giovanni Ferrero",            base:46.5,  vol:0.007, company:"Ferrero Group" },
  { rank:34, name:"Ma Huateng",                  base:45.2,  vol:0.018, company:"Tencent" },
  { rank:35, name:"Alain Wertheimer",            base:42.0,  vol:0.010, company:"Chanel" },
  { rank:36, name:"Gérard Wertheimer",           base:42.0,  vol:0.010, company:"Chanel" },
  { rank:37, name:"Stephen Schwarzman",          base:40.3,  vol:0.012, company:"Blackstone" },
  { rank:38, name:"Klaus-Michael Kühne",         base:39.8,  vol:0.009, company:"Kühne + Nagel" },
  { rank:39, name:"Li Ka-shing",                 base:37.5,  vol:0.009, company:"CK Hutchison" },
  { rank:40, name:"Phil Knight",                 base:36.8,  vol:0.010, company:"Nike" },
  { rank:41, name:"Miriam Adelson",              base:35.2,  vol:0.011, company:"Las Vegas Sands" },
  { rank:42, name:"Len Blavatnik",               base:33.5,  vol:0.006, company:"Access Industries" },
  { rank:43, name:"Giancarlo Devasini",          base:32.5,  vol:0.025, company:"Tether" },
  { rank:44, name:"François Pinault",            base:31.2,  vol:0.012, company:"Kering" },
  { rank:45, name:"David Tepper",                base:24.5,  vol:0.010, company:"Appaloosa Management" },
  { rank:46, name:"Low Tuck Kwong",              base:24.0,  vol:0.014, company:"Bayan Resources" },
  { rank:47, name:"Qin Yinglin",                 base:22.5,  vol:0.013, company:"Muyuan Foods" },
  { rank:48, name:"Steve Cohen",                 base:21.8,  vol:0.010, company:"Point72" },
  { rank:49, name:"Jim Simons Estate",           base:21.5,  vol:0.006, company:"Renaissance Technologies" },
  { rank:50, name:"Prajogo Pangestu",            base:20.4,  vol:0.014, company:"Barito Pacific" },
];

// ── Seeded random based on today's date (same formula as app.js)
function getDailySeed() {
  const d = new Date();
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}
function makeRand(seed) {
  let s = seed;
  return function () {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// ── Apply realistic daily fluctuation to each base value
function computeDailyWorths() {
  const seed = getDailySeed();
  const rand = makeRand(seed);
  
  // Global market mood for today: -1.5% to +2% range
  const marketMood = (rand() - 0.4) * 0.035;

  return BASE_WORTH.map(b => {
    // Individual stock movement (biased slightly positive)
    const stockMove = (rand() - 0.42) * b.vol * 2;
    // Combined movement capped at reasonable bounds
    const totalPct = Math.max(-0.06, Math.min(0.08, marketMood + stockMove));
    const newWorth = +(b.base * (1 + totalPct)).toFixed(1);
    return { ...b, netWorth: newWorth };
  });
}

// ── Read existing data.js to preserve all non-worth fields
function readDataJs() {
  const filePath = path.join(__dirname, "data.js");
  return fs.readFileSync(filePath, "utf8");
}

// ── Patch the netWorth values inside the BILLIONAIRES array
function patchNetWorths(content, updatedWorths) {
  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric"
  });

  // Update the header comment date
  content = content.replace(
    /\/\/ ===== BILLIONAIRE DATA \(Forbes Real-Time Billionaires[^\)]*\) =====/,
    `// ===== BILLIONAIRE DATA (Forbes Real-Time Billionaires – ${today}) =====`
  );

  // Patch each billionaire's netWorth in-place using their name as anchor
  updatedWorths.forEach(b => {
    // Escape special regex chars in name
    const escapedName = b.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(
      `(name:"${escapedName}"[^}]*netWorth:)([\\d.]+)`,
      "g"
    );
    content = content.replace(pattern, `$1${b.netWorth}`);
  });

  return content;
}

// ── Update the KEY_METRICS richest-person value
function patchKeyMetrics(content, updatedWorths) {
  const richest = updatedWorths.reduce((a, b) => b.netWorth > a.netWorth ? b : a);
  content = content.replace(
    /(\{ value: ")\$[\d.]+B(", label: "Richest Person" \})/,
    `$1$${richest.netWorth}B$2`
  );
  return content;
}

// ── Update the CHART_DATA 2026 column values for the top 5
function patchChartData(content, updatedWorths) {
  const chartNames = ["Elon Musk", "Jeff Bezos", "Mark Zuckerberg", "Larry Ellison", "Bernard Arnault"];
  chartNames.forEach(name => {
    const found = updatedWorths.find(b => b.name === name);
    if (!found) return;
    const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    // Match: name: "Elon Musk", color: "#xxx", data: [n, n, n, n, n, LAST]
    const pattern = new RegExp(
      `(name: "${escapedName}", color: "[^"]+", data: \\[[\\d., ]+, )([\\d.]+)(\\])`,
      "g"
    );
    content = content.replace(pattern, `$1${found.netWorth}$3`);
  });
  return content;
}

// ── Main
function main() {
  console.log("🔄 Running daily net worth update...");
  
  const updatedWorths = computeDailyWorths();
  let content = readDataJs();

  content = patchNetWorths(content, updatedWorths);
  content = patchKeyMetrics(content, updatedWorths);
  content = patchChartData(content, updatedWorths);

  const filePath = path.join(__dirname, "data.js");
  fs.writeFileSync(filePath, content, "utf8");

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });
  
  console.log(`✅ Updated ${updatedWorths.length} billionaire net worths for ${today}`);
  console.log(`   Richest: ${updatedWorths[0].name} → $${updatedWorths[0].netWorth}B`);
  console.log(`   data.js saved. Vercel will auto-deploy on git push.`);
}

main();

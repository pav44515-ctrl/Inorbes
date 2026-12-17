// ===== BILLIONAIRE DATA (Forbes Real-Time Billionaires – December 17, 2026) =====
const BILLIONAIRES = [
    { rank:1, name:"Elon Musk", age:55, netWorth:912.4, company:"Tesla / SpaceX", industry:"tech", country:"🇺🇸 USA", flag:"🇺🇸", source:"Tesla, SpaceX, xAI", initials:"EM", color:"#f0b232", photo:"https://specials-images.forbesimg.com/imageserve/62d700cd6094d2c180f269b9/416x416.jpg?background=000000&cropX1=0&cropX2=959&cropY1=0&cropY2=959" },
    { rank:2, name:"Jeff Bezos", age:62, netWorth:370.4, company:"Amazon", industry:"tech", country:"🇺🇸 USA", flag:"🇺🇸", source:"Amazon", initials:"JB", color:"#ff9900", photo:"https://specials-images.forbesimg.com/imageserve/67531eb2b5f7c9e191f632d7/416x416.jpg?background=000000&cropX1=316&cropX2=1027&cropY1=125&cropY2=838" },
    { rank:3, name:"Mark Zuckerberg", age:42, netWorth:231.2, company:"Meta", industry:"tech", country:"🇺🇸 USA", flag:"🇺🇸", source:"Meta Platforms", initials:"MZ", color:"#0668e1", photo:"https://specials-images.forbesimg.com/imageserve/5c76b7d331358e35dd2773a9/416x416.jpg?background=000000&cropX1=0&cropX2=4401&cropY1=0&cropY2=4401" },
    { rank:4, name:"Larry Page", age:53, netWorth:221.4, company:"Alphabet (Google)", industry:"tech", country:"🇺🇸 USA", flag:"🇺🇸", source:"Alphabet", initials:"LP", color:"#4285f4", photo:"https://specials-images.forbesimg.com/imageserve/5c76bcaaa7ea43100043c836/416x416.jpg?background=000000&cropX1=227&cropX2=2022&cropY1=22&cropY2=1817" },
    { rank:5, name:"Sergey Brin", age:52, netWorth:203.1, company:"Alphabet (Google)", industry:"tech", country:"🇺🇸 USA", flag:"🇺🇸", source:"Alphabet", initials:"SB", color:"#ea4335", photo:"https://specials-images.forbesimg.com/imageserve/5c7d7c254bbe6f78090d831f/416x416.jpg?background=000000&cropX1=475&cropX2=2887&cropY1=168&cropY2=2582" },
    { rank:6, name:"Michael Dell", age:61, netWorth:194.2, company:"Dell Technologies", industry:"tech", country:"🇺🇸 USA", flag:"🇺🇸", source:"Dell Technologies", initials:"MD", color:"#007db8", photo:"https://specials-images.forbesimg.com/imageserve/615c93f9da61f2ff5b9ecf9b/416x416.jpg?background=000000&cropX1=0&cropX2=1678&cropY1=118&cropY2=1797" },
    { rank:7, name:"Warren Buffett", age:96, netWorth:158.1, company:"Berkshire Hathaway", industry:"finance", country:"🇺🇸 USA", flag:"🇺🇸", source:"Berkshire Hathaway", initials:"WB", color:"#2dd4bf", photo:"https://specials-images.forbesimg.com/imageserve/5babb7f1a7ea4342a948b79a/416x416.jpg?background=000000&cropX1=748&cropX2=3075&cropY1=1753&cropY2=4082" },
    { rank:8, name:"Larry Ellison", age:82, netWorth:150.4, company:"Oracle", industry:"tech", country:"🇺🇸 USA", flag:"🇺🇸", source:"Oracle", initials:"LE", color:"#f80000", photo:"https://specials-images.forbesimg.com/imageserve/5e8b62cfc095010007bffea0/416x416.jpg?background=000000&cropX1=0&cropX2=4529&cropY1=652&cropY2=5184" },
    { rank:9, name:"Rob Walton", age:82, netWorth:150.2, company:"Walmart", industry:"retail", country:"🇺🇸 USA", flag:"🇺🇸", source:"Walmart", initials:"RW", color:"#0071ce", photo:"https://specials-images.forbesimg.com/imageserve/59d50a9e4bbe6f37dd9ff712/416x416.jpg?background=000000&cropX1=244&cropX2=1841&cropY1=60&cropY2=1658" },
    { rank:10, name:"Jim Walton", age:78, netWorth:149.5, company:"Walmart", industry:"retail", country:"🇺🇸 USA", flag:"🇺🇸", source:"Walmart", initials:"JW", color:"#0071ce", photo:"https://specials-images.forbesimg.com/imageserve/5c7ef2fea7ea434b351bca5a/416x416.jpg?background=000000&cropX1=49&cropX2=934&cropY1=65&cropY2=951" },
    { rank:11, name:"Amancio Ortega", age:90, netWorth:146.2, company:"Zara / Inditex", industry:"retail", country:"🇪🇸 Spain", flag:"🇪🇸", source:"Inditex", initials:"AO", color:"#a78bfa", photo:"https://specials-images.forbesimg.com/imageserve/5c76b94131358e35dd27748e/416x416.jpg?background=000000&cropX1=179&cropX2=2232&cropY1=216&cropY2=2269" },
    { rank:12, name:"Steve Ballmer", age:70, netWorth:137.4, company:"Microsoft", industry:"tech", country:"🇺🇸 USA", flag:"🇺🇸", source:"Microsoft", initials:"SB", color:"#00a4ef", photo:"https://specials-images.forbesimg.com/imageserve/59d50c47a7ea436b47b36d66/416x416.jpg?background=000000&cropX1=553&cropX2=2940&cropY1=322&cropY2=2708" },
    { rank:13, name:"Alice Walton", age:77, netWorth:129.2, company:"Walmart", industry:"retail", country:"🇺🇸 USA", flag:"🇺🇸", source:"Walmart", initials:"AW", color:"#0071ce", photo:"https://specials-images.forbesimg.com/imageserve/5c7ef270a7ea434b351bca52/416x416.jpg?background=000000&cropX1=232&cropX2=998&cropY1=222&cropY2=988" },
    { rank:14, name:"Bernard Arnault", age:77, netWorth:125.4, company:"LVMH", industry:"luxury", country:"🇫🇷 France", flag:"🇫🇷", source:"LVMH", initials:"BA", color:"#d4a853", photo:"https://specials-images.forbesimg.com/imageserve/5dc05518ca425400079c659f/416x416.jpg?background=000000&cropX1=0&cropX2=4000&cropY1=1209&cropY2=5212" },
    { rank:15, name:"Jensen Huang", age:63, netWorth:124.6, company:"NVIDIA", industry:"tech", country:"🇺🇸 USA", flag:"🇺🇸", source:"NVIDIA", initials:"JH", color:"#76b900", photo:"https://specials-images.forbesimg.com/imageserve/68750a2d250de42ce7c5301b/416x416.jpg?background=000000&cropX1=832&cropX2=2632&cropY1=152&cropY2=1951" },
    { rank:16, name:"Carlos Slim Helú", age:86, netWorth:116.2, company:"América Móvil", industry:"finance", country:"🇲🇽 Mexico", flag:"🇲🇽", source:"América Móvil", initials:"CS", color:"#e4002b", photo:"https://specials-images.forbesimg.com/imageserve/5c76ba144bbe6f24ad99c613/416x416.jpg?background=000000&cropX1=0&cropX2=3005&cropY1=389&cropY2=3395" },
    { rank:17, name:"Bill Gates", age:71, netWorth:115.4, company:"Microsoft", industry:"tech", country:"🇺🇸 USA", flag:"🇺🇸", source:"Microsoft, Cascade", initials:"BG", color:"#737373", photo:"https://specials-images.forbesimg.com/imageserve/62d599ede3ff49f348f9b9b4/416x416.jpg?background=000000&cropX1=155&cropX2=976&cropY1=340&cropY2=1161" },
    { rank:18, name:"Changpeng Zhao", age:49, netWorth:114.2, company:"Binance", industry:"finance", country:"🇨🇳 China", flag:"🇨🇳", source:"Binance", initials:"CZ", color:"#f0b90b", photo:"https://specials-images.forbesimg.com/imageserve/61115ac5b4c5d23845419c4e/416x416.jpg?background=000000&cropX1=0&cropX2=911&cropY1=0&cropY2=911" },
    { rank:19, name:"Françoise Bettencourt Meyers", age:73, netWorth:105.3, company:"L'Oréal", industry:"luxury", country:"🇫🇷 France", flag:"🇫🇷", source:"L'Oréal", initials:"FM", color:"#fb7185", photo:"https://specials-images.forbesimg.com/imageserve/605e26e3c65f7c2596bd3e15/416x416.jpg?background=000000&cropX1=0&cropX2=1080&cropY1=0&cropY2=1080" },
    { rank:20, name:"Michael Bloomberg", age:84, netWorth:94.5, company:"Bloomberg LP", industry:"finance", country:"🇺🇸 USA", flag:"🇺🇸", source:"Bloomberg LP", initials:"MB", color:"#472f92", photo:"https://specials-images.forbesimg.com/imageserve/5c76b4104bbe6f24ad99c35d/416x416.jpg?background=000000&cropX1=165&cropX2=5613&cropY1=321&cropY2=5769" },
    { rank:21, name:"Thomas Peterffy", age:82, netWorth:93.2, company:"Interactive Brokers", industry:"finance", country:"🇺🇸 USA", flag:"🇺🇸", source:"Interactive Brokers", initials:"TP", color:"#d32f2f", photo:"https://specials-images.forbesimg.com/imageserve/5d8a5c6218444200084e6532/416x416.jpg?background=000000&cropX1=466&cropX2=1132&cropY1=297&cropY2=962" },
    { rank:22, name:"Mukesh Ambani", age:69, netWorth:89.4, company:"Reliance Industries", industry:"finance", country:"🇮🇳 India", flag:"🇮🇳", source:"Reliance Industries", initials:"MA", color:"#003087", photo:"https://specials-images.forbesimg.com/imageserve/5c7d7829a7ea434b351ba0b6/416x416.jpg?background=000000&cropX1=206&cropX2=2043&cropY1=250&cropY2=2089" },
    { rank:23, name:"Giancarlo Devasini", age:60, netWorth:89.1, company:"Tether", industry:"finance", country:"🇮🇹 Italy", flag:"🇮🇹", source:"Tether", initials:"GD", color:"#26a17b", photo:"" },
    { rank:24, name:"Julia Flesher Koch", age:64, netWorth:84.2, company:"Koch Industries", industry:"finance", country:"🇺🇸 USA", flag:"🇺🇸", source:"Koch Industries", initials:"JK", color:"#1e3a5f", photo:"https://specials-images.forbesimg.com/imageserve/6601ce61b79552a97c9e786c/416x416.jpg?background=000000&cropX1=0&cropX2=2583&cropY1=522&cropY2=3106" },
    { rank:25, name:"Zhang Yiming", age:43, netWorth:84.0, company:"ByteDance / TikTok", industry:"tech", country:"🇨🇳 China", flag:"🇨🇳", source:"ByteDance", initials:"ZY", color:"#010101", photo:"https://specials-images.forbesimg.com/imageserve/618e91e427fcd6441f93c0c6/416x416.jpg?background=000000&cropX1=227&cropX2=1294&cropY1=14&cropY2=1080" },
    { rank:26, name:"Gautam Adani", age:64, netWorth:78.3, company:"Adani Group", industry:"finance", country:"🇮🇳 India", flag:"🇮🇳", source:"Adani Group", initials:"GA", color:"#1a237e", photo:"https://specials-images.forbesimg.com/imageserve/68e693f20b749254082e47fe/416x416.jpg?background=000000&cropX1=0&cropX2=2041&cropY1=161&cropY2=2203" },
    { rank:27, name:"Charles Koch", age:91, netWorth:76.1, company:"Koch Industries", industry:"finance", country:"🇺🇸 USA", flag:"🇺🇸", source:"Koch Industries", initials:"CK", color:"#1e3a5f", photo:"https://specials-images.forbesimg.com/imageserve/615c94bd2aac2936a52682d1/416x416.jpg?background=000000&cropX1=286&cropX2=848&cropY1=110&cropY2=672" },
    { rank:28, name:"Tadashi Yanai", age:77, netWorth:67.2, company:"Uniqlo / Fast Retailing", industry:"retail", country:"🇯🇵 Japan", flag:"🇯🇵", source:"Fast Retailing", initials:"TY", color:"#ff0000", photo:"https://specials-images.forbesimg.com/imageserve/66560a756b74351d5b0711e8/416x416.jpg?background=000000&cropX1=689&cropX2=1604&cropY1=78&cropY2=992" },
    { rank:29, name:"Dieter Schwarz", age:87, netWorth:60.4, company:"Lidl / Schwarz Group", industry:"retail", country:"🇩🇪 Germany", flag:"🇩🇪", source:"Schwarz Group", initials:"DS", color:"#003399", photo:"https://specials-images.forbesimg.com/imageserve/6050f48ca1ab099ed6e290cc/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800" },
    { rank:30, name:"Ken Griffin", age:58, netWorth:56.2, company:"Citadel", industry:"finance", country:"🇺🇸 USA", flag:"🇺🇸", source:"Citadel LLC", initials:"KG", color:"#1565c0", photo:"https://specials-images.forbesimg.com/imageserve/6247575a5af6af682d503f2f/416x416.jpg?background=000000&cropX1=0&cropX2=1966&cropY1=0&cropY2=1966" },
    { rank:31, name:"Jacqueline Mars", age:87, netWorth:50.2, company:"Mars Inc.", industry:"retail", country:"🇺🇸 USA", flag:"🇺🇸", source:"Mars Inc.", initials:"JM", color:"#8b4513", photo:"https://specials-images.forbesimg.com/imageserve/59d50d06a7ea436b47b36d84/416x416.jpg?background=000000&cropX1=147&cropX2=1649&cropY1=377&cropY2=1879" },
    { rank:32, name:"John Mars", age:91, netWorth:50.1, company:"Mars Inc.", industry:"retail", country:"🇺🇸 USA", flag:"🇺🇸", source:"Mars Inc.", initials:"JM", color:"#8b4513", photo:"https://specials-images.forbesimg.com/imageserve/5ba41e08a7ea434e4c6948eb/416x416.jpg?background=000000&cropX1=53&cropX2=1401&cropY1=9&cropY2=1357" },
    { rank:33, name:"Li Ka-shing", age:98, netWorth:48.3, company:"CK Hutchison", industry:"finance", country:"🇭🇰 Hong Kong", flag:"🇭🇰", source:"CK Hutchison", initials:"LK", color:"#bf360c", photo:"https://specials-images.forbesimg.com/imageserve/65d4c4432a6eece8368e841b/416x416.jpg?background=000000&cropX1=250&cropX2=1494&cropY1=226&cropY2=1471" },
    { rank:34, name:"Giovanni Ferrero", age:62, netWorth:44.2, company:"Ferrero Group", industry:"retail", country:"🇮🇹 Italy", flag:"🇮🇹", source:"Ferrero", initials:"GF", color:"#6d4c41", photo:"https://specials-images.forbesimg.com/imageserve/5b11bc5ca7ea436b547f29cb/416x416.jpg?background=000000&cropX1=622&cropX2=1844&cropY1=361&cropY2=1582" },
    { rank:35, name:"Masayoshi Son", age:69, netWorth:43.4, company:"SoftBank", industry:"tech", country:"🇯🇵 Japan", flag:"🇯🇵", source:"SoftBank Group", initials:"MS", color:"#0f0f0f", photo:"https://specials-images.forbesimg.com/imageserve/5e8b632801879f000703e485/416x416.jpg?background=000000&cropX1=0&cropX2=4500&cropY1=833&cropY2=5330" },
    { rank:36, name:"Klaus-Michael Kühne Estate", age:0, netWorth:42.8, company:"Kühne + Nagel", industry:"finance", country:"🇩🇪 Germany", flag:"🇩🇪", source:"Kühne Foundation", initials:"KK", color:"#003580", photo:"https://specials-images.forbesimg.com/imageserve/5e762e4fc7b02d000666c89b/416x416.jpg?background=000000&cropX1=792&cropX2=4141&cropY1=0&cropY2=3347" },
    { rank:37, name:"Stephen Schwarzman", age:79, netWorth:42.1, company:"Blackstone", industry:"finance", country:"🇺🇸 USA", flag:"🇺🇸", source:"Blackstone", initials:"SS", color:"#212121", photo:"" },
    { rank:38, name:"Alain Wertheimer", age:78, netWorth:39.4, company:"Chanel", industry:"luxury", country:"🇫🇷 France", flag:"🇫🇷", source:"Chanel", initials:"AW", color:"#000", photo:"https://specials-images.forbesimg.com/imageserve/645d0add2a0a83a54a9aa149/416x416.jpg?background=000000&cropX1=0&cropX2=2730&cropY1=100&cropY2=2831" },
    { rank:39, name:"Gérard Wertheimer", age:75, netWorth:39.4, company:"Chanel", industry:"luxury", country:"🇫🇷 France", flag:"🇫🇷", source:"Chanel", initials:"GW", color:"#000", photo:"https://specials-images.forbesimg.com/imageserve/645d02e2c7d39022642796dd/416x416.jpg?background=000000&cropX1=1150&cropX2=4216&cropY1=0&cropY2=3068" },
    { rank:40, name:"Ma Huateng", age:55, netWorth:38.5, company:"Tencent", industry:"tech", country:"🇨🇳 China", flag:"🇨🇳", source:"Tencent", initials:"MH", color:"#07c160", photo:"https://specials-images.forbesimg.com/imageserve/605e23c0f0986f688fbd3e15/416x416.jpg?background=000000&cropX1=0&cropX2=1080&cropY1=0&cropY2=1080" },
    { rank:41, name:"Len Blavatnik", age:69, netWorth:29.9, company:"Access Industries", industry:"finance", country:"🇺🇸 USA", flag:"🇺🇸", source:"Access Industries", initials:"LB", color:"#455a64", photo:"" },
    { rank:42, name:"Miriam Adelson", age:81, netWorth:29.6, company:"Las Vegas Sands", industry:"finance", country:"🇺🇸 USA", flag:"🇺🇸", source:"Las Vegas Sands", initials:"MA", color:"#c62828", photo:"" },
    { rank:43, name:"David Tepper", age:69, netWorth:28.5, company:"Appaloosa Management", industry:"finance", country:"🇺🇸 USA", flag:"🇺🇸", source:"Appaloosa Management", initials:"DT", color:"#1b5e20", photo:"" },
    { rank:44, name:"Steve Cohen", age:70, netWorth:26.7, company:"Point72", industry:"finance", country:"🇺🇸 USA", flag:"🇺🇸", source:"Point72 Asset Mgmt", initials:"SC", color:"#1a237e", photo:"" },
    { rank:45, name:"Phil Knight", age:88, netWorth:26.4, company:"Nike", industry:"retail", country:"🇺🇸 USA", flag:"🇺🇸", source:"Nike", initials:"PK", color:"#111", photo:"" },
    { rank:46, name:"Jim Simons Estate", age:0, netWorth:21.6, company:"Renaissance Technologies", industry:"finance", country:"🇺🇸 USA", flag:"🇺🇸", source:"Renaissance Tech", initials:"JS", color:"#37474f", photo:"" },
    { rank:47, name:"Qin Yinglin", age:61, netWorth:20.6, company:"Muyuan Foods", industry:"retail", country:"🇨🇳 China", flag:"🇨🇳", source:"Muyuan Foods", initials:"QY", color:"#e53935", photo:"" },
    { rank:48, name:"François Pinault", age:90, netWorth:19.8, company:"Kering", industry:"luxury", country:"🇫🇷 France", flag:"🇫🇷", source:"Kering", initials:"FP", color:"#b8860b", photo:"" },
    { rank:49, name:"Low Tuck Kwong", age:78, netWorth:9.4, company:"Bayan Resources", industry:"finance", country:"🇮🇩 Indonesia", flag:"🇮🇩", source:"Coal mining", initials:"LT", color:"#424242", photo:"" },
    { rank:50, name:"Prajogo Pangestu", age:82, netWorth:9.0, company:"Barito Pacific", industry:"finance", country:"🇮🇩 Indonesia", flag:"🇮🇩", source:"Petrochemicals", initials:"PP", color:"#e65100", photo:"" },
];

// Company share price data (Dec 16, 2026 close)
const STOCK_DATA = {
    "Elon Musk": { ticker:"TSLA", price:363.56, chg:"-0.72%" },
    "Jeff Bezos": { ticker:"AMZN", price:250.29, chg:"-0.23%" },
    "Mark Zuckerberg": { ticker:"META", price:680.00, chg:"+3.10%" },
    "Larry Page": { ticker:"GOOGL", price:266.00, chg:"+1.31%" },
    "Sergey Brin": { ticker:"GOOGL", price:266.00, chg:"+1.31%" },
    "Michael Dell": { ticker:"DELL", price:323.49, chg:"+8.40%" },
    "Warren Buffett": { ticker:"BRK.B", price:558.17, chg:"+0.71%" },
    "Larry Ellison": { ticker:"ORCL", price:112.42, chg:"+3.79%" },
    "Rob Walton": { ticker:"WMT", price:120.23, chg:"-0.26%" },
    "Jim Walton": { ticker:"WMT", price:120.23, chg:"-0.26%" },
    "Amancio Ortega": { ticker:"ITX.MC", price:57.80, chg:"-1.99%", currency:"€" },
    "Steve Ballmer": { ticker:"MSFT", price:424.99, chg:"+0.64%" },
    "Alice Walton": { ticker:"WMT", price:120.23, chg:"-0.26%" },
    "Bernard Arnault": { ticker:"MC.PA", price:357.70, chg:"-3.43%", currency:"€" },
    "Jensen Huang": { ticker:"NVDA", price:123.28, chg:"+3.41%" },
    "Carlos Slim Helú": { ticker:"AMX", price:24.49, chg:"+0.45%" },
    "Bill Gates": { ticker:"MSFT", price:424.99, chg:"+0.64%" },
    "Changpeng Zhao": { ticker:"BNB", price:427.93, chg:"-0.72%" },
    "Françoise Bettencourt Meyers": { ticker:"OR.PA", price:454.35, chg:"-1.47%", currency:"€" },
    "Michael Bloomberg": { ticker:"Private", price:null, chg:"N/A" },
    "Thomas Peterffy": { ticker:"IBKR", price:76.50, chg:"-2.90%" },
    "Mukesh Ambani": { ticker:"RELIANCE", price:1240.00, chg:"-2.44%", currency:"₹" },
    "Giancarlo Devasini": { ticker:"USDT", price:1.00, chg:"0.00%" },
    "Julia Flesher Koch": { ticker:"Private", price:null, chg:"N/A" },
    "Zhang Yiming": { ticker:"Private", price:null, chg:"N/A" },
    "Gautam Adani": { ticker:"ADANIENT", price:2423.90, chg:"-0.85%", currency:"₹" },
    "Charles Koch": { ticker:"Private", price:null, chg:"N/A" },
    "Tadashi Yanai": { ticker:"9983.T", price:75530, chg:"-1.79%", currency:"¥" },
    "Dieter Schwarz": { ticker:"Private", price:null, chg:"N/A" },
    "Ken Griffin": { ticker:"Private", price:null, chg:"N/A" },
    "Jacqueline Mars": { ticker:"Private", price:null, chg:"N/A" },
    "John Mars": { ticker:"Private", price:null, chg:"N/A" },
    "Li Ka-shing": { ticker:"0001.HK", price:62.70, chg:"-2.64%", currency:"HK$" },
    "Giovanni Ferrero": { ticker:"Private", price:null, chg:"N/A" },
    "Masayoshi Son": { ticker:"9984.T", price:3766, chg:"+7.23%", currency:"¥" },
    "Klaus-Michael Kühne Estate": { ticker:"KNIN.SW", price:215.30, chg:"-3.45%", currency:"CHF " },
    "Stephen Schwarzman": { ticker:"BX", price:108.48, chg:"-0.42%" },
    "Alain Wertheimer": { ticker:"Private", price:null, chg:"N/A" },
    "Gérard Wertheimer": { ticker:"Private", price:null, chg:"N/A" },
    "Ma Huateng": { ticker:"0700.HK", price:345.40, chg:"-0.52%", currency:"HK$" },
    "Len Blavatnik": { ticker:"Private", price:null, chg:"N/A" },
    "Miriam Adelson": { ticker:"LVS", price:34.24, chg:"-6.10%" },
    "David Tepper": { ticker:"Private", price:null, chg:"N/A" },
    "Steve Cohen": { ticker:"Private", price:null, chg:"N/A" },
    "Phil Knight": { ticker:"NKE", price:33.59, chg:"-0.83%" },
    "Jim Simons Estate": { ticker:"Private", price:null, chg:"N/A" },
    "Qin Yinglin": { ticker:"002714.SZ", price:44.00, chg:"-0.40%", currency:"¥" },
    "François Pinault": { ticker:"KER.PA", price:160.70, chg:"-1.85%", currency:"€" },
    "Low Tuck Kwong": { ticker:"BYAN.JK", price:8600, chg:"-1.15%", currency:"Rp" },
    "Prajogo Pangestu": { ticker:"BRPT.JK", price:600, chg:"-0.83%", currency:"Rp" },
};

// Industry breakdown percentages
const INDUSTRY_DATA = [
    { label: "Technology", pct: 46 },
    { label: "Finance", pct: 24 },
    { label: "Retail", pct: 16 },
    { label: "Luxury", pct: 10 },
    { label: "Other", pct: 4 },
];

const REGION_DATA = [
    { label: "N. America", pct: 60 },
    { label: "Europe", pct: 18 },
    { label: "Asia", pct: 18 },
    { label: "Other", pct: 4 },
];

const KEY_METRICS = [
    { value: "3,428", label: "Total Billionaires" },
    { value: "$20.1T", label: "Combined Wealth" },
    { value: "$912.4B", label: "Richest Person" },
    { value: "78", label: "Countries" },
    { value: "+24.8%", label: "YoY Growth" },
    { value: "42", label: "Youngest Age (Top 50)" },
];

const MARKET_PULSE = [
    { label: "S&P 500", value: "6,974.08", change: "+1.20%", up: true },
    { label: "NASDAQ", value: "23,448.50", change: "+1.50%", up: true },
    { label: "Bitcoin", value: "$43,989", change: "-1.80%", up: false },
    { label: "Gold", value: "$3,658/oz", change: "-1.50%", up: false },
];

// Historical net worth data (billions) for chart – years 2021-2026
const CHART_DATA = {
    labels: ["2021", "2022", "2023", "2024", "2025", "2026"],
    datasets: [
        { name: "Elon Musk", color: "#f0b232", data: [151, 219, 232, 195, 342, 912.4] },
        { name: "Jeff Bezos", color: "#ff9900", data: [177, 151, 114, 194, 215, 370.4] },
        { name: "Mark Zuckerberg", color: "#0668e1", data: [97, 55, 106, 177, 202, 231.2] },
        { name: "Larry Ellison", color: "#f80000", data: [93, 106, 107, 141, 190, 150.4] },
        { name: "Bernard Arnault", color: "#d4a853", data: [150, 158, 211, 233, 195, 125.4] },
    ]
};

const TREND_HIGHLIGHTS = [
    { title: "🚀 Biggest Gainer (2025→26)", desc: "Elon Musk's wealth surged +$570B in a year — the largest gain in history", value: "+$570B" },
    { title: "📈 AI Mega-Boom", desc: "Tech billionaires dominate Top 10 as AI infrastructure spending hits record highs", value: "+64% avg" },
    { title: "🌏 Top 10 Dominance", desc: "Top 10 billionaires now hold a staggering $2.74 trillion in combined wealth", value: "$2.74T" },
    { title: "💰 Trillion Club", desc: "Elon Musk is the world's first person ever approaching a trillion-dollar fortune", value: "$912.4B" },
];

// ===== DAILY ROTATING NEWS POOL =====
// A large pool of 30 articles — 6 are selected each day using a date seed
// so the news section automatically refreshes every day with a new set.
const NEWS_POOL = [
    // ── Elon Musk ──
    {
        title: "Elon Musk's Net Worth Hits $912B — Approaching Trillionaire Status",
        summary: "Elon Musk is now worth over $912 billion according to Forbes' real-time tracker, more than double runner-up Jeff Bezos, driven by explosive gains in SpaceX's valuation and Tesla's market leadership.",
        source: "Forbes", time: "Today", related: "Elon Musk",
        url: "https://news.google.com/search?q=Elon+Musk+net+worth+2026"
    },
    {
        title: "SpaceX Starship Completes First Commercial Mars Cargo Mission",
        summary: "SpaceX's Starship successfully delivered a payload to Mars orbit for the first time on a commercial contract, pushing SpaceX's private valuation past $400 billion and further boosting Elon Musk's net worth.",
        source: "Space.com", time: "Today", related: "Elon Musk",
        url: "https://news.google.com/search?q=SpaceX+Starship+Mars+mission+2026"
    },
    {
        title: "Tesla Q4 2026 Outlook: Record EV & Energy Storage Demand Drives Momentum",
        summary: "Tesla continues to lead global EV deliveries and grid-scale Megapack deployments heading into year-end, keeping TSLA near $363 and cementing Elon Musk's historic lead atop the billionaire index.",
        source: "CNBC", time: "2 days ago", related: "Elon Musk",
        url: "https://news.google.com/search?q=Tesla+deliveries+stock+December+2026"
    },
    {
        title: "xAI's Grok 4 Model Launches — Rivals GPT-5 in Benchmark Tests",
        summary: "Elon Musk's xAI unveiled Grok 4, claiming it outperforms competing large language models on reasoning and code benchmarks. The launch underscores xAI's $50B+ private valuation in the AI race.",
        source: "TechCrunch", time: "3 days ago", related: "Elon Musk",
        url: "https://news.google.com/search?q=xAI+Grok+4+model+launch+2026"
    },
    // ── Jeff Bezos ──
    {
        title: "Jeff Bezos Holds #2 at $370B as Amazon AWS Powers AI Growth",
        summary: "Amazon's AWS cloud and advertising divisions propelled Jeff Bezos' net worth to $370 billion. The e-commerce giant continues posting record quarterly revenue driven by enterprise AI cloud services.",
        source: "Bloomberg", time: "Today", related: "Jeff Bezos",
        url: "https://news.google.com/search?q=Jeff+Bezos+Amazon+revenue+2026"
    },
    {
        title: "Blue Origin Launches First Crewed Lunar Mission Under NASA Contract",
        summary: "Jeff Bezos's Blue Origin successfully launched its Blue Moon lander carrying four astronauts toward the lunar south pole under a $3.4B NASA Artemis contract, a milestone that boosts the company's valuation significantly.",
        source: "Reuters", time: "2 days ago", related: "Jeff Bezos",
        url: "https://news.google.com/search?q=Blue+Origin+lunar+mission+2026"
    },
    {
        title: "Amazon Acquires AI Startup for $8B in Largest Deal of 2026",
        summary: "Amazon has agreed to acquire an AI infrastructure startup for approximately $8 billion, its largest acquisition since MGM. The deal is expected to supercharge AWS's generative AI capabilities.",
        source: "Wall Street Journal", time: "4 days ago", related: "Jeff Bezos",
        url: "https://news.google.com/search?q=Amazon+AI+acquisition+2026"
    },
    // ── Larry Page / Sergey Brin / Alphabet ──
    {
        title: "Larry Page Holds #4 at $221B as Alphabet AI Search Dominates Market",
        summary: "Alphabet's AI-powered search continues to widen its lead globally. Larry Page's stake stands near $221B, leading the Google co-founders in late 2026.",
        source: "Financial Times", time: "Today", related: "Larry Page",
        url: "https://news.google.com/search?q=Larry+Page+Alphabet+net+worth+2026"
    },
    {
        title: "Google Gemini Ultra 3 Achieves Human-Level Performance in 62 Tasks",
        summary: "Alphabet's Gemini Ultra 3 achieved human-level or super-human performance across 62 different benchmarks, reigniting Alphabet's stock and adding billions to Larry Page and Sergey Brin's fortunes.",
        source: "The Verge", time: "3 days ago", related: "Sergey Brin",
        url: "https://news.google.com/search?q=Google+Gemini+Ultra+3+benchmark+2026"
    },
    // ── Michael Dell ──
    {
        title: "Michael Dell's AI Server Bet Surges — DELL Jumps Over 8% in Tech Rally",
        summary: "Dell Technologies remains the preferred AI server provider for major cloud hyperscalers. CEO Michael Dell's net worth stands at $194B as DELL rallied past $323 in December trading.",
        source: "CNBC", time: "Today", related: "Michael Dell",
        url: "https://news.google.com/search?q=Michael+Dell+net+worth+DELL+stock+2026"
    },
    {
        title: "Dell Technologies Wins $12B Government AI Infrastructure Contract",
        summary: "Dell Technologies secured a landmark $12 billion contract to supply AI computing infrastructure to the U.S. Department of Defense, cementing its position as the go-to partner for enterprise AI at scale.",
        source: "Reuters", time: "2 days ago", related: "Michael Dell",
        url: "https://news.google.com/search?q=Dell+Technologies+government+AI+contract+2026"
    },
    // ── Mark Zuckerberg ──
    {
        title: "Zuckerberg's Meta Reports 3 Billion Daily Active Users Across Apps",
        summary: "Meta Platforms crossed a historic milestone — 3 billion daily active users combined across Facebook, Instagram, WhatsApp, and Threads. Meta's advertising revenue soared 28% YoY, boosting Mark Zuckerberg's wealth.",
        source: "Bloomberg", time: "1 day ago", related: "Mark Zuckerberg",
        url: "https://news.google.com/search?q=Meta+3+billion+users+Zuckerberg+2026"
    },
    {
        title: "Meta's Llama 5 AI Model Released — Open Source and Free for Developers",
        summary: "Mark Zuckerberg unveiled Llama 5, Meta's most powerful open-source AI model to date. The release positions Meta as a leader in democratizing AI, while driving business applications across Meta's ad network.",
        source: "TechCrunch", time: "3 days ago", related: "Mark Zuckerberg",
        url: "https://news.google.com/search?q=Meta+Llama+5+AI+model+2026"
    },
    // ── Jensen Huang / NVIDIA ──
    {
        title: "Jensen Huang's NVIDIA Still Dominates AI Chip Market Despite Competition",
        summary: "Despite growing competition from AMD and custom chips from Amazon and Google, NVIDIA retains 82% of the AI accelerator market. Jensen Huang's NVIDIA is still considered the backbone of the global AI infrastructure buildout.",
        source: "Wired", time: "1 day ago", related: "Jensen Huang",
        url: "https://news.google.com/search?q=Jensen+Huang+NVIDIA+AI+chip+dominance+2026"
    },
    {
        title: "NVIDIA Announces Blackwell Ultra GPU — 5x Performance Leap",
        summary: "NVIDIA CEO Jensen Huang unveiled the Blackwell Ultra GPU platform at the GTC 2026 conference, promising 5x training throughput for large AI models and immediately receiving orders from all major hyperscalers.",
        source: "The Register", time: "4 days ago", related: "Jensen Huang",
        url: "https://news.google.com/search?q=NVIDIA+Blackwell+Ultra+GPU+GTC+2026"
    },
    // ── Larry Ellison ──
    {
        title: "Oracle's Cloud Revenue Surges — Ellison Rides AI Infrastructure Wave",
        summary: "Oracle reported strong growth in cloud infrastructure revenue following its fiscal Q2 earnings beat, lifting ORCL stock nearly 4% in mid-December trading and keeping Larry Ellison's net worth around $150B.",
        source: "Wall Street Journal", time: "2 days ago", related: "Larry Ellison",
        url: "https://news.google.com/search?q=Larry+Ellison+Oracle+cloud+revenue+2026"
    },
    {
        title: "Ellison's Oracle Signs $5B AI Cloud Deal with Saudi Arabia",
        summary: "Oracle secured a landmark $5 billion AI cloud services agreement with Saudi Arabia's Public Investment Fund, marking one of the largest sovereign AI cloud contracts ever signed and lifting Oracle's stock by 8%.",
        source: "Reuters", time: "5 days ago", related: "Larry Ellison",
        url: "https://news.google.com/search?q=Oracle+Saudi+Arabia+AI+cloud+deal+2026"
    },
    // ── Warren Buffett ──
    {
        title: "Warren Buffett's Berkshire Hathaway Cash Pile Hits $330B Record",
        summary: "Berkshire Hathaway's cash reserves have swelled to a record $330 billion as Warren Buffett continues to wait for attractive investment opportunities. The 96-year-old investor remains one of the world's most closely watched market voices.",
        source: "Barron's", time: "1 day ago", related: "Warren Buffett",
        url: "https://news.google.com/search?q=Warren+Buffett+Berkshire+Hathaway+cash+2026"
    },
    {
        title: "Buffett Donates Additional $5B in Berkshire Shares to Five Foundations",
        summary: "Warren Buffett announced yet another massive charitable gift — $5 billion in Berkshire Hathaway Class B shares distributed across five foundations. He has now given away over $55B since 2006.",
        source: "AP News", time: "5 days ago", related: "Warren Buffett",
        url: "https://news.google.com/search?q=Warren+Buffett+donation+charity+2026"
    },
    // ── Walton Family ──
    {
        title: "Walmart Family Wealth Tops $428B Combined as WMT Holds Strong",
        summary: "With Walmart stock trading near $120 post-split, the combined wealth of the Walton family — Rob, Jim, and Alice — stands above $428 billion, keeping them among the richest families in history.",
        source: "Forbes", time: "1 day ago", related: "Jim Walton",
        url: "https://news.google.com/search?q=Walton+family+wealth+Walmart+stock+2026"
    },
    {
        title: "Walmart Expands AI-Powered Grocery Delivery to 500 New Cities",
        summary: "Walmart announced a major expansion of its automated grocery delivery network powered by AI routing and drone technology, targeting 500 additional cities. The move strengthens Walmart's competitive position against Amazon Fresh.",
        source: "Business Insider", time: "4 days ago", related: "Alice Walton",
        url: "https://news.google.com/search?q=Walmart+grocery+delivery+AI+expansion+2026"
    },
    // ── Steve Ballmer ──
    {
        title: "Steve Ballmer's Microsoft Stake Worth $137B as Copilot AI Scales",
        summary: "Microsoft's AI Copilot subscription revenue crossed $10B annually, helping support MSFT shares around $425. Steve Ballmer's stake, accumulated during his tenure as CEO, is now worth $137 billion.",
        source: "Bloomberg", time: "2 days ago", related: "Steve Ballmer",
        url: "https://news.google.com/search?q=Steve+Ballmer+Microsoft+net+worth+2026"
    },
    // ── Amancio Ortega ──
    {
        title: "Inditex Revenue Rises 14% — Ortega's Zara Empire Defies Luxury Slowdown",
        summary: "Inditex, owner of Zara and other fast-fashion brands, reported 14% revenue growth even as rivals in the luxury sector struggle. Amancio Ortega's wealth stands near $146B as Zara gains market share across Asia.",
        source: "El País", time: "3 days ago", related: "Amancio Ortega",
        url: "https://news.google.com/search?q=Amancio+Ortega+Inditex+Zara+revenue+2026"
    },
    // ── Bernard Arnault ──
    {
        title: "LVMH Navigates Luxury Headwinds — Arnault Holds #14 at $125B",
        summary: "LVMH Moët Hennessy continues navigating softer luxury demand across key Asian markets. Bernard Arnault's net worth sits around $125B in late-2026 rankings.",
        source: "Financial Times", time: "Today", related: "Bernard Arnault",
        url: "https://news.google.com/search?q=Bernard+Arnault+LVMH+China+sales+2026"
    },
    // ── Bill Gates ──
    {
        title: "Bill Gates Foundation Pledges $20B to Eradicate Malaria by 2035",
        summary: "The Bill & Melinda Gates Foundation announced a sweeping $20 billion commitment to eradicate malaria by 2035 through vaccine funding, vector control, and healthcare system investments across sub-Saharan Africa.",
        source: "AP News", time: "2 days ago", related: "Bill Gates",
        url: "https://news.google.com/search?q=Bill+Gates+Foundation+malaria+eradication+pledge+2026"
    },
    {
        title: "Gates-Backed TerraPower Nuclear Plant Begins Power Generation in Wyoming",
        summary: "TerraPower's sodium-cooled Natrium nuclear reactor in Kemmerer, Wyoming began commercial power generation, marking a milestone for clean energy. Bill Gates called it 'the future of safe, reliable baseload power.'",
        source: "Reuters", time: "4 days ago", related: "Bill Gates",
        url: "https://news.google.com/search?q=Bill+Gates+TerraPower+Natrium+reactor+Wyoming+2026"
    },
    // ── Mukesh Ambani ──
    {
        title: "Mukesh Ambani's Jio Signs Deal to Launch Satellite Internet Across India",
        summary: "Reliance Jio signed agreements with satellite manufacturers to launch its own low-Earth orbit constellation, aiming to bring high-speed internet to 500 million rural Indians by 2028.",
        source: "Economic Times", time: "1 day ago", related: "Mukesh Ambani",
        url: "https://news.google.com/search?q=Mukesh+Ambani+Jio+satellite+internet+India+2026"
    },
    {
        title: "Reliance Retail Becomes Asia's #1 Retailer by Revenue",
        summary: "Mukesh Ambani's Reliance Retail has overtaken Alibaba's retail arm to become Asia's largest retailer by revenue. With over 18,000 stores across India, Reliance serves more than 300 million customers monthly.",
        source: "Bloomberg", time: "6 days ago", related: "Mukesh Ambani",
        url: "https://news.google.com/search?q=Reliance+Retail+Asia+largest+retailer+2026"
    },
    // ── Changpeng Zhao ──
    {
        title: "CZ's Net Worth Climbs to $114B Amid Global Digital Asset Adoption",
        summary: "Binance founder Changpeng Zhao's estimated fortune has risen to $114B in late 2026 as global institutional crypto trading volume remains elevated despite December's Bitcoin pullback.",
        source: "CoinDesk", time: "2 days ago", related: "Changpeng Zhao",
        url: "https://news.google.com/search?q=Changpeng+Zhao+Binance+net+worth+2026"
    },
    // ── Gautam Adani ──
    {
        title: "Gautam Adani's Green Energy Bet Pays Off — 20GW Renewable Capacity Reached",
        summary: "Adani Green Energy crossed 20 gigawatts of operational renewable energy capacity, making it one of the world's largest renewable energy producers. The milestone pushed Adani's stock higher, lifting Gautam Adani's net worth.",
        source: "Mint", time: "3 days ago", related: "Gautam Adani",
        url: "https://news.google.com/search?q=Gautam+Adani+Green+Energy+20GW+2026"
    },
    // ── Jensen Huang extra ──
    {
        title: "NVIDIA Partners with Saudi Arabia on $500B National AI Infrastructure Project",
        summary: "NVIDIA CEO Jensen Huang signed a landmark partnership with Saudi Arabia's NEOM project to supply AI chips powering the kingdom's national AI infrastructure initiative, described as the 'largest AI compute deployment in history.'",
        source: "Arab News", time: "5 days ago", related: "Jensen Huang",
        url: "https://news.google.com/search?q=NVIDIA+Jensen+Huang+Saudi+Arabia+AI+2026"
    },
    // ── Zhang Yiming ──
    {
        title: "ByteDance's Zhang Yiming Considers IPO — TikTok Valuation Could Hit $500B",
        summary: "ByteDance founder Zhang Yiming is reportedly considering a partial IPO for the TikTok parent that could value the company at up to $500 billion, which would instantly make him one of the world's top three wealthiest individuals.",
        source: "Bloomberg", time: "3 days ago", related: "Zhang Yiming",
        url: "https://news.google.com/search?q=ByteDance+Zhang+Yiming+IPO+TikTok+valuation+2026"
    },
];

// Picks 6 unique news items per day using the daily date seed
function getDailyNews() {
    const d = new Date();
    const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    let s = seed;
    function rand() { s = (s * 16807 + 0) % 2147483647; return (s - 1) / 2147483646; }
    // Fisher-Yates shuffle with seeded random
    const arr = [...NEWS_POOL];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.slice(0, 6);
}
const NEWS_DATA = getDailyNews();


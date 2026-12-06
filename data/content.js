/*
  SABA — site content
  -------------------
  Everything the website shows lives in this one file, so you can update
  text without touching the design or code. Later, the same structure can
  be served from a database / CMS for the mobile app.

  Fields marked TODO are waiting for your real details.
  Markets & tourism entries are a STARTER LIST written by Claude — please
  check each one and add the places you know personally.
*/
window.SABA = {
  brand: {
    name: "Saba",
    nameZh: "萨巴",            // TODO: confirm your Chinese name
    since: null,              // TODO: opening year, e.g. 1999 (shows "Serving Guangzhou since 1999")
    tagline: "Our table in China for over 25 years — and your guide to the cities we call home.",
    story: "Our name comes from Saba (سبأ) in Yemen, the ancient land of Sheba. The drawing below shows its ruins.",
    company: "ANDY TRADING LLC", // website owner (New Mexico LLC). IRS letter says "ANDY GENERAL TRADING LLC" — confirm which is correct
    email: "",                // TODO
    whatsapp: "",             // TODO
    wechat: ""                // TODO
  },

  // Put your menu design images in assets/menu/ with these names
  // (or change the file names here). Add or remove lines as needed.
  menu: [
    { file: "assets/menu/menu-1.jpg", title: "Menu — page 1" },
    { file: "assets/menu/menu-2.jpg", title: "Menu — page 2" },
    { file: "assets/menu/menu-3.jpg", title: "Menu — page 3" },
    { file: "assets/menu/menu-4.jpg", title: "Menu — page 4" }
  ],

  branches: [
    {
      city: "guangzhou",
      name: "Saba Guangzhou",
      label: "Original restaurant",
      address: "",            // TODO: full address in English
      addressZh: "",          // TODO: address in Chinese (for taxi drivers)
      phone: "",              // TODO
      hours: "",              // TODO e.g. "Daily 11:00 – 23:00"
      mapQuery: "Saba restaurant Guangzhou"
    },
    {
      city: "yiwu",
      name: "Saba Yiwu",
      label: "Branch",
      address: "",            // TODO
      addressZh: "",          // TODO
      phone: "",              // TODO
      hours: "",              // TODO
      mapQuery: "Saba restaurant Yiwu"
    }
  ],

  cities: {
    guangzhou: {
      name: "Guangzhou",
      nameZh: "广州",
      intro: "Southern China's great trading city on the Pearl River — home of the Canton Fair, wholesale districts for almost everything, and Cantonese food culture.",
      markets: [
        { name: "Canton Fair Complex", zh: "广交会展馆", area: "Pazhou, Haizhu", tag: "Trade fair",
          about: "Venue of the China Import and Export Fair, held every spring and autumn. The biggest meeting point for buyers from around the world.",
          tip: "Hotels near Pazhou fill up fast during the fair — book early." },
        { name: "Xiaobei", zh: "小北", area: "Yuexiu", tag: "Trading hub",
          about: "Busy trading area known for its many Middle Eastern and African traders, cargo agents and halal restaurants.",
          tip: "Good base for shipping agents and export services." },
        { name: "Baima Clothing Market", zh: "白马服装市场", area: "Near Guangzhou Railway Station", tag: "Clothing",
          about: "One of the city's best-known wholesale garment buildings, with mid- to upper-range fashion.",
          tip: "Mornings are quieter; many shops sell wholesale only." },
        { name: "Shisanhang", zh: "十三行", area: "Liwan", tag: "Clothing",
          about: "Historic trading street turned into a huge fast-fashion wholesale district.",
          tip: "Very crowded — keep valuables close." },
        { name: "Yide Road", zh: "一德路", area: "Yuexiu", tag: "Toys & dried goods",
          about: "Long street of wholesale shops for toys, decorations, stationery and dried seafood.",
          tip: "Prices drop for carton quantities." },
        { name: "Zhanxi Road", zh: "站西路", area: "Near Guangzhou Railway Station", tag: "Shoes & watches",
          about: "Wholesale area well known for shoes and watches.",
          tip: "Compare a few shops before ordering." },
        { name: "Hualin Jade Street", zh: "华林玉器街", area: "Liwan", tag: "Jade & jewellery",
          about: "Narrow lanes of jade, gemstone and jewellery traders.",
          tip: "Ask for certificates on expensive pieces." }
      ],
      tourism: [
        { name: "Canton Tower", zh: "广州塔", area: "Haizhu", tag: "Landmark",
          about: "The city's twisted 600 m tower with observation decks and night lights over the Pearl River.",
          tip: "Go just before sunset to see the city by day and night." },
        { name: "Pearl River Night Cruise", zh: "珠江夜游", area: "Pearl River", tag: "Evening",
          about: "Boat trip past the lit-up skyline, bridges and Canton Tower.",
          tip: "Tickets are easy to buy at the piers on the day." },
        { name: "Shamian Island", zh: "沙面", area: "Liwan", tag: "Heritage",
          about: "Quiet island of tree-lined streets and European-style buildings from the 19th century.",
          tip: "Lovely for photos and a slow walk." },
        { name: "Chen Clan Ancestral Hall", zh: "陈家祠", area: "Liwan", tag: "Heritage",
          about: "Richly carved Qing-dynasty academy, now a folk-art museum.",
          tip: "Allow about an hour." },
        { name: "Beijing Road Pedestrian Street", zh: "北京路步行街", area: "Yuexiu", tag: "Shopping street",
          about: "Lively shopping street with glass panels showing the old road layers underneath.",
          tip: "Best in the evening." },
        { name: "Yuexiu Park", zh: "越秀公园", area: "Yuexiu", tag: "Park",
          about: "Large central park with lakes, hills and the Five Rams statue, symbol of the city.",
          tip: "Easy break from the markets nearby." },
        { name: "Baiyun Mountain", zh: "白云山", area: "Baiyun", tag: "Nature",
          about: "Green hills just north of the centre with walking paths, cable car and city views.",
          tip: "Wear comfortable shoes." }
      ]
    },

    yiwu: {
      name: "Yiwu",
      nameZh: "义乌",
      intro: "The world's small-commodities capital in Zhejiang — buyers come from every country for its enormous wholesale markets.",
      markets: [
        { name: "Yiwu International Trade City", zh: "义乌国际商贸城", area: "Futian", tag: "Small commodities",
          about: "The giant wholesale market (also called Futian Market), split into districts by product: toys, jewellery, hardware, stationery, household goods and much more.",
          tip: "Plan by district — you cannot see it all in one day." },
        { name: "Huangyuan Market", zh: "篁园服装市场", area: "Central Yiwu", tag: "Clothing",
          about: "Wholesale market focused on clothing and textiles.",
          tip: "Bring photos of the items you want to source." },
        { name: "International Production Materials Market", zh: "国际生产资料市场", area: "Yiwu", tag: "Materials & machinery",
          about: "Market for raw materials, packaging, machinery and equipment.",
          tip: "Useful if you produce goods, not just buy them." },
        { name: "Binwang Night Market", zh: "宾王夜市", area: "Central Yiwu", tag: "Night market",
          about: "Evening market with clothing, accessories and street food.",
          tip: "Opens in the evening — good after a day at the trade city." }
      ],
      tourism: [
        { name: "Exotic Street", zh: "异国风情街", area: "Central Yiwu", tag: "Food & culture",
          about: "Street of international restaurants and cafés serving the city's many foreign traders.",
          tip: "A taste of home for many visitors." },
        { name: "Xiuhu Park", zh: "绣湖公园", area: "Central Yiwu", tag: "Park",
          about: "Lake park in the old centre, popular for evening walks.",
          tip: "Relaxed spot to unwind after market days." },
        { name: "Fotang Ancient Town", zh: "佛堂古镇", area: "South of Yiwu", tag: "Heritage",
          about: "Old riverside trading town with traditional streets and houses.",
          tip: "Half-day trip by taxi." },
        { name: "Hengdian World Studios", zh: "横店影视城", area: "Dongyang (nearby)", tag: "Day trip",
          about: "Huge film studio park with full-size palaces and historic sets.",
          tip: "Plan a full day." }
      ]
    }
  }
};

/* ===== EDIT THIS FILE to change prices, plans and contacts =====
   All prices and limits below are EXAMPLES. Replace them with yours. */
window.TETA = {
  currency: "₦",
  yearlyMonthsCharged: 10,          // yearly billing = pay for 10 months
  contact: {
    email: "susriter@gmail.com",                      // e.g. "support@yourdomain.com"
    whatsapp: "2347042819602"                    // digits only, with country code, e.g. "2348012345678"
  },
  loginUrl: "https://hosting.teta.dpdns.org/login",
  // bays = how many drive bays light up on the server drawing (out of 12)
  web: [
    { id:"starter",  name:"Starter",  price:1500, bays:2, for:"One personal or portfolio site",
      specs:{ "Websites":"1", "SSD storage":"5 GB", "Email accounts":"5", "Databases":"2", "Free SSL":"Yes", "Backups":"Weekly" } },
    { id:"business", name:"Business", price:3500, bays:6, for:"A company site or a small shop", popular:true,
      specs:{ "Websites":"5", "SSD storage":"25 GB", "Email accounts":"25", "Databases":"15", "Free SSL":"Yes", "Backups":"Daily" } },
    { id:"agency",   name:"Agency",   price:8000, bays:12, for:"Designers looking after client sites",
      specs:{ "Websites":"30", "SSD storage":"80 GB", "Email accounts":"150", "Databases":"60", "Free SSL":"Yes", "Backups":"Daily" } }
  ],
  vps: [
    { id:"vps-1", name:"VPS 1", price:7000,  specs:{ "vCPU":"1", "Memory":"2 GB", "SSD":"40 GB",  "Transfer":"2 TB" } },
    { id:"vps-2", name:"VPS 2", price:13000, specs:{ "vCPU":"2", "Memory":"4 GB", "SSD":"80 GB",  "Transfer":"4 TB" } },
    { id:"vps-4", name:"VPS 4", price:25000, specs:{ "vCPU":"4", "Memory":"8 GB", "SSD":"160 GB", "Transfer":"5 TB" } },
    { id:"vps-8", name:"VPS 8", price:48000, specs:{ "vCPU":"8", "Memory":"16 GB","SSD":"320 GB", "Transfer":"6 TB" } }
  ],
  email: [
    { id:"mail-5",  name:"Team 5",  price:2000, specs:{ "Mailboxes":"5",  "Storage each":"5 GB" } },
    { id:"mail-20", name:"Team 20", price:6500, specs:{ "Mailboxes":"20", "Storage each":"10 GB" } },
    { id:"mail-50", name:"Team 50", price:14000,specs:{ "Mailboxes":"50", "Storage each":"15 GB" } }
  ],
  // yearly domain prices
  domains: { ".com":18000, ".net":21000, ".org":19000, ".online":6000, ".site":6000, ".xyz":5000 }
};

export type ManufacturerRegion =
  | "India"
  | "China"
  | "Japan"
  | "South Korea"
  | "United States & Canada"
  | "Germany, Austria & Switzerland"
  | "Rest of Europe"
  | "Southeast Asia & Australia";

export interface GlobalManufacturer {
  name: string;
  country: string;
  region: ManufacturerRegion;
  segment: string;
  categories: string[];
  priority?: 1 | 2 | 3 | 4 | 5 | 6;
  priorityReason?: string;
  isGoodwin?: boolean;
}

export const GLOBAL_MANUFACTURERS: GlobalManufacturer[] = [
  // A. India
  { name: "Goodwin Batteries", country: "India", region: "India", segment: "Automotive, two-wheeler, inverter & battery solutions", categories: ["Automotive", "Two-Wheeler", "Inverter", "Solar", "Lead-Acid"], isGoodwin: true },
  { name: "Exide Industries", country: "India", region: "India", segment: "Automotive, inverter, industrial", categories: ["Automotive", "Two-Wheeler", "Inverter", "Industrial", "UPS", "Solar", "Lead-Acid"], priority: 1, priorityReason: "Global automotive & domestic market leader" },
  { name: "Amara Raja Energy & Mobility", country: "India", region: "India", segment: "Automotive, two-wheeler, industrial", categories: ["Automotive", "Two-Wheeler", "Industrial", "UPS", "Solar", "Lead-Acid"], priority: 1, priorityReason: "Global automotive & two-wheeler benchmark" },
  { name: "Luminous Power Technologies", country: "India", region: "India", segment: "Inverter, solar, lead-acid", categories: ["Inverter", "Solar", "Lead-Acid"] },
  { name: "Livguard", country: "India", region: "India", segment: "Automotive, inverter, lithium", categories: ["Automotive", "Inverter", "Lithium-Ion"] },
  { name: "Okaya Power", country: "India", region: "India", segment: "Automotive, inverter, solar", categories: ["Automotive", "Inverter", "Solar", "EV"] },
  { name: "Tata AutoComp Systems", country: "India", region: "India", segment: "EV and battery systems", categories: ["Automotive", "EV", "Lithium-Ion"] },
  { name: "HBL Power Systems", country: "India", region: "India", segment: "Industrial, railway, defence", categories: ["Industrial", "Specialty"] },
  { name: "Base Corporation", country: "India", region: "India", segment: "Automotive, two-wheeler", categories: ["Automotive", "Two-Wheeler", "Lead-Acid"] },
  { name: "Eastman Auto & Power", country: "India", region: "India", segment: "Inverter, solar, automotive", categories: ["Inverter", "Solar", "Automotive", "Lead-Acid"] },
  { name: "Indo National (Nippo)", country: "India", region: "India", segment: "Dry-cell batteries", categories: ["Consumer"] },
  { name: "Su-Kam", country: "India", region: "India", segment: "Inverter and energy storage", categories: ["Inverter", "Energy Storage"] },
  { name: "SAB Batteries", country: "India", region: "India", segment: "Automotive and industrial", categories: ["Automotive", "Industrial", "Lead-Acid"] },
  { name: "Trontek", country: "India", region: "India", segment: "Lithium-ion and EV", categories: ["Lithium-Ion", "EV"] },
  { name: "Himadri Speciality Chemical", country: "India", region: "India", segment: "Battery materials", categories: ["Materials"] },
  { name: "Reliance New Energy", country: "India", region: "India", segment: "Lithium-ion and energy storage", categories: ["Lithium-Ion", "Energy Storage", "Solar"] },

  // B. China
  { name: "CATL", country: "China", region: "China", segment: "EV, lithium-ion, energy storage", categories: ["EV", "Lithium-Ion", "Energy Storage"] },
  { name: "BYD", country: "China", region: "China", segment: "Automotive, EV, energy storage", categories: ["Automotive", "EV", "Lithium-Ion", "Energy Storage"] },
  { name: "EVE Energy", country: "China", region: "China", segment: "Lithium-ion, EV, industrial", categories: ["Lithium-Ion", "EV", "Industrial"] },
  { name: "Gotion High-Tech", country: "China", region: "China", segment: "EV and lithium-ion", categories: ["EV", "Lithium-Ion"] },
  { name: "CALB", country: "China", region: "China", segment: "EV battery cells", categories: ["EV", "Lithium-Ion"] },
  { name: "SVOLT Energy", country: "China", region: "China", segment: "EV batteries", categories: ["EV", "Lithium-Ion"] },
  { name: "Sunwoda", country: "China", region: "China", segment: "Lithium-ion, EV, consumer", categories: ["Lithium-Ion", "EV", "Consumer"] },
  { name: "Farasis Energy", country: "China", region: "China", segment: "EV batteries", categories: ["EV", "Lithium-Ion"] },
  { name: "REPT Battero", country: "China", region: "China", segment: "EV and energy storage", categories: ["EV", "Energy Storage", "Lithium-Ion"] },
  { name: "Great Power", country: "China", region: "China", segment: "Lithium-ion and storage", categories: ["Lithium-Ion", "Energy Storage"] },
  { name: "Lishen Battery", country: "China", region: "China", segment: "Lithium-ion", categories: ["Lithium-Ion"] },
  { name: "BAK Battery", country: "China", region: "China", segment: "Lithium-ion", categories: ["Lithium-Ion"] },
  { name: "ATL", country: "China", region: "China", segment: "Consumer lithium-ion", categories: ["Consumer", "Lithium-Ion"] },
  { name: "CosMX", country: "China", region: "China", segment: "Lithium-ion", categories: ["Lithium-Ion", "Consumer"] },
  { name: "Tianneng Battery", country: "China", region: "China", segment: "Lead-acid, lithium, two-wheeler", categories: ["Lead-Acid", "Two-Wheeler", "EV", "Lithium-Ion"], priority: 3, priorityReason: "Two-wheeler & EV battery scale leader" },
  { name: "Chaowei Power", country: "China", region: "China", segment: "Lead-acid, EV, two-wheeler", categories: ["Lead-Acid", "Two-Wheeler", "EV"], priority: 3, priorityReason: "Two-wheeler & EV lead-acid specialist" },
  { name: "Camel Group", country: "China", region: "China", segment: "Automotive lead-acid and lithium", categories: ["Automotive", "Lead-Acid", "Two-Wheeler", "Lithium-Ion"], priority: 2, priorityReason: "High-volume automotive & two-wheeler OEM" },
  { name: "Leoch International", country: "China", region: "China", segment: "Automotive, industrial, UPS", categories: ["Automotive", "Industrial", "UPS", "Lead-Acid"], priority: 4, priorityReason: "Industrial, VRLA & UPS global exporter" },
  { name: "Narada Power", country: "China", region: "China", segment: "Industrial and energy storage", categories: ["Industrial", "Energy Storage", "Solar"], priority: 4, priorityReason: "Industrial & grid-scale storage benchmark" },
  { name: "Hithium", country: "China", region: "China", segment: "Energy storage", categories: ["Energy Storage", "Solar", "Lithium-Ion"] },
  { name: "Hengyang", country: "China", region: "China", segment: "Battery manufacturing", categories: ["Industrial", "Lead-Acid"] },
  { name: "Shoto", country: "China", region: "China", segment: "Industrial and telecom", categories: ["Industrial", "UPS"] },
  { name: "Zhejiang Mustang Battery", country: "China", region: "China", segment: "Dry-cell batteries", categories: ["Consumer"] },
  { name: "Zibo Torch Energy", country: "China", region: "China", segment: "Lead-acid and industrial", categories: ["Lead-Acid", "Industrial"] },

  // C. Japan
  { name: "Panasonic Energy", country: "Japan", region: "Japan", segment: "Automotive, lithium-ion, consumer", categories: ["Automotive", "Lithium-Ion", "Consumer", "EV"] },
  { name: "GS Yuasa", country: "Japan", region: "Japan", segment: "Automotive, motorcycle, industrial", categories: ["Automotive", "Two-Wheeler", "Industrial", "Lead-Acid"], priority: 2, priorityReason: "Gold standard for motorcycle & automotive OEM" },
  { name: "Furukawa Battery", country: "Japan", region: "Japan", segment: "Automotive and industrial", categories: ["Automotive", "Industrial", "Lead-Acid"] },
  { name: "FDK Corporation", country: "Japan", region: "Japan", segment: "Rechargeable and primary batteries", categories: ["Consumer", "Industrial"] },
  { name: "Maxell", country: "Japan", region: "Japan", segment: "Consumer and industrial", categories: ["Consumer", "Industrial"] },
  { name: "Murata Manufacturing", country: "Japan", region: "Japan", segment: "Lithium-ion and electronic batteries", categories: ["Lithium-Ion", "Consumer"] },
  { name: "Toshiba", country: "Japan", region: "Japan", segment: "Industrial and lithium-ion", categories: ["Industrial", "Lithium-Ion"] },
  { name: "ELIIY Power", country: "Japan", region: "Japan", segment: "Lithium-ion energy storage", categories: ["Lithium-Ion", "Energy Storage"] },
  { name: "AESC", country: "Japan", region: "Japan", segment: "EV batteries", categories: ["EV", "Lithium-Ion"] },
  { name: "PEVE", country: "Japan", region: "Japan", segment: "Automotive hybrid batteries", categories: ["Automotive", "EV"] },

  // D. South Korea
  { name: "LG Energy Solution", country: "South Korea", region: "South Korea", segment: "EV, lithium-ion, storage", categories: ["EV", "Lithium-Ion", "Energy Storage"] },
  { name: "Samsung SDI", country: "South Korea", region: "South Korea", segment: "EV and industrial", categories: ["EV", "Industrial", "Lithium-Ion"] },
  { name: "SK On", country: "South Korea", region: "South Korea", segment: "EV batteries", categories: ["EV", "Lithium-Ion"] },
  { name: "Sebang Global Battery", country: "South Korea", region: "South Korea", segment: "Automotive lead-acid", categories: ["Automotive", "Lead-Acid"], priority: 2, priorityReason: "Global automotive export powerhouse" },
  { name: "AtlasBX", country: "South Korea", region: "South Korea", segment: "Automotive batteries", categories: ["Automotive", "Lead-Acid"] },
  { name: "Kokam", country: "South Korea", region: "South Korea", segment: "Lithium-ion", categories: ["Lithium-Ion", "Energy Storage"] },
  { name: "Enertech International", country: "South Korea", region: "South Korea", segment: "Lithium-ion", categories: ["Lithium-Ion", "EV"] },

  // E. United States & Canada
  { name: "Clarios", country: "United States", region: "United States & Canada", segment: "Automotive lead-acid and AGM", categories: ["Automotive", "Lead-Acid"], priority: 1, priorityReason: "World's #1 automotive low-voltage battery OEM" },
  { name: "East Penn Manufacturing", country: "United States", region: "United States & Canada", segment: "Automotive and industrial", categories: ["Automotive", "Industrial", "UPS", "Lead-Acid"], priority: 5, priorityReason: "Vertically integrated industrial manufacturing" },
  { name: "EnerSys", country: "United States", region: "United States & Canada", segment: "Industrial, UPS, telecom", categories: ["Industrial", "UPS", "Lead-Acid"], priority: 5, priorityReason: "Global industrial & reserve power leader" },
  { name: "C&D Technologies", country: "United States", region: "United States & Canada", segment: "Industrial and UPS", categories: ["Industrial", "UPS"] },
  { name: "Stryten Energy", country: "United States", region: "United States & Canada", segment: "Automotive and industrial", categories: ["Automotive", "Industrial", "Lead-Acid"] },
  { name: "Crown Battery", country: "United States", region: "United States & Canada", segment: "Lead-acid and industrial", categories: ["Lead-Acid", "Industrial"] },
  { name: "Concorde Battery", country: "United States", region: "United States & Canada", segment: "Aviation and specialty", categories: ["Specialty", "Lead-Acid"] },
  { name: "Trojan Battery", country: "United States", region: "United States & Canada", segment: "Deep-cycle and golf cart", categories: ["Industrial", "Lead-Acid", "Solar"] },
  { name: "Interstate Batteries", country: "United States", region: "United States & Canada", segment: "Automotive and replacement", categories: ["Automotive", "Lead-Acid"] },
  { name: "Deka Batteries", country: "United States", region: "United States & Canada", segment: "Automotive and industrial", categories: ["Automotive", "Industrial", "Lead-Acid"] },
  { name: "Duracell", country: "United States", region: "United States & Canada", segment: "Consumer batteries", categories: ["Consumer"] },
  { name: "Energizer", country: "United States", region: "United States & Canada", segment: "Consumer batteries", categories: ["Consumer"] },
  { name: "Tesla", country: "United States", region: "United States & Canada", segment: "EV and energy storage", categories: ["EV", "Energy Storage", "Lithium-Ion"] },
  { name: "QuantumScape", country: "United States", region: "United States & Canada", segment: "Solid-state battery technology", categories: ["EV", "Specialty"] },
  { name: "A123 Systems", country: "United States", region: "United States & Canada", segment: "Lithium-ion and industrial", categories: ["Lithium-Ion", "Industrial"] },
  { name: "Dragonfly Energy", country: "United States", region: "United States & Canada", segment: "Lithium and deep-cycle", categories: ["Lithium-Ion", "Energy Storage"] },
  { name: "Electrovaya", country: "Canada", region: "United States & Canada", segment: "Lithium-ion industrial", categories: ["Lithium-Ion", "Industrial"] },
  { name: "Discover Battery", country: "Canada", region: "United States & Canada", segment: "Deep-cycle and industrial", categories: ["Industrial", "Lead-Acid", "Lithium-Ion"] },
  { name: "East Coast Batteries", country: "United States", region: "United States & Canada", segment: "Battery products", categories: ["Automotive", "Industrial"] },

  // F. Germany, Austria & Switzerland
  { name: "VARTA", country: "Germany", region: "Germany, Austria & Switzerland", segment: "Automotive, consumer, industrial", categories: ["Automotive", "Consumer", "Industrial", "Lead-Acid"] },
  { name: "HOPPECKE", country: "Germany", region: "Germany, Austria & Switzerland", segment: "Industrial and traction", categories: ["Industrial", "Lead-Acid"], priority: 5, priorityReason: "European industrial & traction engineering leader" },
  { name: "Banner Batteries", country: "Austria", region: "Germany, Austria & Switzerland", segment: "Automotive and industrial", categories: ["Automotive", "Industrial", "Lead-Acid"], priority: 6, priorityReason: "International automotive OEM & aftermarket" },
  { name: "AKASOL", country: "Germany", region: "Germany, Austria & Switzerland", segment: "Commercial EV batteries", categories: ["EV", "Lithium-Ion"] },
  { name: "CustomCells", country: "Germany", region: "Germany, Austria & Switzerland", segment: "Lithium-ion", categories: ["Lithium-Ion", "Specialty"] },
  { name: "BMZ Group", country: "Germany", region: "Germany, Austria & Switzerland", segment: "Lithium-ion systems", categories: ["Lithium-Ion", "Energy Storage"] },
  { name: "MOLL Batterien", country: "Germany", region: "Germany, Austria & Switzerland", segment: "Automotive lead-acid", categories: ["Automotive", "Lead-Acid"] },
  { name: "FREYR Battery", country: "Switzerland / Norway", region: "Germany, Austria & Switzerland", segment: "Battery technology and manufacturing", categories: ["Lithium-Ion", "Energy Storage"] },
  { name: "Webasto", country: "Germany", region: "Germany, Austria & Switzerland", segment: "Automotive battery systems", categories: ["Automotive", "EV"] },
  { name: "EAS Batteries", country: "Germany", region: "Germany, Austria & Switzerland", segment: "Industrial and lithium-ion", categories: ["Industrial", "Lithium-Ion"] },

  // G. UK, France, Italy & Rest of Europe
  { name: "Saft", country: "France", region: "Rest of Europe", segment: "Industrial, aviation, lithium", categories: ["Industrial", "Lithium-Ion", "Specialty"] },
  { name: "Blue Solutions", country: "France", region: "Rest of Europe", segment: "Solid-state batteries", categories: ["EV", "Specialty"] },
  { name: "FIAMM", country: "Italy", region: "Rest of Europe", segment: "Automotive and industrial", categories: ["Automotive", "Industrial", "Lead-Acid"], priority: 6, priorityReason: "European automotive & industrial standard" },
  { name: "FIB", country: "Italy", region: "Rest of Europe", segment: "Lead-acid and industrial", categories: ["Lead-Acid", "Industrial"] },
  { name: "TAB Batteries", country: "Slovenia", region: "Rest of Europe", segment: "Automotive lead-acid", categories: ["Automotive", "Lead-Acid"] },
  { name: "Monbat", country: "Bulgaria", region: "Rest of Europe", segment: "Automotive and industrial", categories: ["Automotive", "Industrial", "Lead-Acid"] },
  { name: "Mutlu Battery", country: "Turkey", region: "Rest of Europe", segment: "Automotive lead-acid", categories: ["Automotive", "Lead-Acid"], priority: 6, priorityReason: "International automotive export market leader" },
  { name: "ASPILSAN Energy", country: "Turkey", region: "Rest of Europe", segment: "Lithium-ion and industrial", categories: ["Lithium-Ion", "Industrial"] },
  { name: "InoBat", country: "Slovakia", region: "Rest of Europe", segment: "EV batteries", categories: ["EV", "Lithium-Ion"] },
  { name: "ACC", country: "France", region: "Rest of Europe", segment: "EV battery cells", categories: ["EV", "Lithium-Ion"] },
  { name: "Verkor", country: "France", region: "Rest of Europe", segment: "Lithium-ion", categories: ["EV", "Lithium-Ion"] },
  { name: "Nilar", country: "Sweden", region: "Rest of Europe", segment: "Nickel-metal hydride", categories: ["Energy Storage", "Specialty"] },
  { name: "Northvolt", country: "Sweden", region: "Rest of Europe", segment: "Lithium-ion (restructuring status)", categories: ["EV", "Lithium-Ion"] },
  { name: "Voltabox", country: "Germany", region: "Rest of Europe", segment: "Industrial lithium batteries", categories: ["Industrial", "Lithium-Ion"] },
  { name: "Alexander Battery Technologies", country: "UK", region: "Rest of Europe", segment: "Custom battery packs", categories: ["Specialty", "Lithium-Ion"] },

  // H. Southeast Asia & Australia
  { name: "Century Batteries", country: "Australia", region: "Southeast Asia & Australia", segment: "Automotive", categories: ["Automotive", "Lead-Acid"] },
  { name: "Century Yuasa", country: "Australia", region: "Southeast Asia & Australia", segment: "Automotive and industrial", categories: ["Automotive", "Industrial", "Lead-Acid"] },
  { name: "Amaron", country: "Australia / India", region: "Southeast Asia & Australia", segment: "Automotive", categories: ["Automotive", "Two-Wheeler", "Lead-Acid"] },
  { name: "PT Astra Otoparts", country: "Indonesia", region: "Southeast Asia & Australia", segment: "Automotive", categories: ["Automotive", "Lead-Acid"] },
  { name: "GS Battery Indonesia", country: "Indonesia", region: "Southeast Asia & Australia", segment: "Automotive", categories: ["Automotive", "Two-Wheeler", "Lead-Acid"] },
  { name: "Yuasa Battery Malaysia", country: "Malaysia", region: "Southeast Asia & Australia", segment: "Automotive", categories: ["Automotive", "Two-Wheeler", "Lead-Acid"] },
  { name: "Sebang Battery Thailand", country: "Thailand", region: "Southeast Asia & Australia", segment: "Automotive", categories: ["Automotive", "Lead-Acid"] },
  { name: "VinES Energy Solutions", country: "Vietnam", region: "Southeast Asia & Australia", segment: "EV batteries", categories: ["EV", "Lithium-Ion"] },
  { name: "Thai Energy Storage Technology", country: "Thailand", region: "Southeast Asia & Australia", segment: "Lead-acid and industrial", categories: ["Lead-Acid", "Industrial"] },
];

export const REGIONS: ManufacturerRegion[] = [
  "India",
  "China",
  "Japan",
  "South Korea",
  "United States & Canada",
  "Germany, Austria & Switzerland",
  "Rest of Europe",
  "Southeast Asia & Australia",
];

export const CATEGORY_LEADERS = [
  { category: "Automotive Lead-Acid", leaders: ["Clarios", "Exide", "GS Yuasa", "Amara Raja", "Camel", "Sebang"], goodwinFocus: true },
  { category: "Two-Wheeler Batteries", leaders: ["Exide", "Amara Raja", "Tianneng", "Chaowei", "GS Yuasa"], goodwinFocus: true },
  { category: "Industrial Batteries", leaders: ["EnerSys", "HOPPECKE", "Leoch", "Narada", "Saft"], goodwinFocus: true },
  { category: "UPS & Reserve Power", leaders: ["CSB", "Leoch", "Exide", "Amara Raja", "East Penn"], goodwinFocus: true },
  { category: "Solar & Inverter", leaders: ["Exide", "Amara Raja", "Luminous", "Narada", "Hithium"], goodwinFocus: true },
  { category: "Lithium-Ion EV", leaders: ["CATL", "BYD", "LG Energy Solution", "Samsung SDI", "SK On"], goodwinFocus: false },
  { category: "Motorcycle Batteries", leaders: ["GS Yuasa", "Exide", "BS Battery", "Camel", "Tianneng"], goodwinFocus: true },
  { category: "Golf Cart & Traction", leaders: ["Trojan", "Crown", "East Penn", "EnerSys"], goodwinFocus: false },
  { category: "Consumer Dry-Cell", leaders: ["Duracell", "Energizer", "Panasonic", "Maxell", "FDK"], goodwinFocus: false },
];

export const GLOBAL_REFERENCE_DIRECTORIES = [
  { name: "Battery-Tech Network", url: "https://battery-tech.net/", desc: "1,000+ global battery manufacturers, suppliers, recyclers, and technology companies." },
  { name: "Battery Council International (BCI)", url: "https://www.batterycouncil.org/about/battery-council-international/bci-members/", desc: "North American & international lead-acid and automotive battery industry members." },
  { name: "Consortium for Battery Innovation", url: "https://batteryinnovation.org/membership/current-membership/", desc: "Global lead-acid battery manufacturers and R&D industry partners." },
  { name: "Rechargeable Battery Association (PRBA)", url: "https://www.prba.org/membership/membership-directory/", desc: "Global rechargeable battery industry membership directory." },
  { name: "European Battery Alliance (EBA250)", url: "https://www.eba250.com/about-eba250/network/", desc: "European battery manufacturing and supply chain ecosystem." },
  { name: "World Battery Hub", url: "https://manufacturer.worldbatteryhub.com/", desc: "Structured manufacturer profiles and battery chemistry classifications." },
];

export const BENCHMARK_PRIORITIES = [
  { tier: 1, companies: "Exide, Amara Raja, Clarios", focus: "Global & Indian automotive OEM competition" },
  { tier: 2, companies: "GS Yuasa, Camel, Sebang", focus: "Automotive & two-wheeler engineering standards" },
  { tier: 3, companies: "Tianneng, Chaowei", focus: "High-volume two-wheeler & EV lead-acid/lithium" },
  { tier: 4, companies: "Leoch, Narada, CSB", focus: "Industrial VRLA, telecom & UPS reserve power" },
  { tier: 5, companies: "East Penn, EnerSys, HOPPECKE", focus: "Heavy-duty industrial & traction manufacturing" },
  { tier: 6, companies: "Banner, Mutlu, FIAMM", focus: "International automotive aftermarket expansion" },
];

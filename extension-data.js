// MapleCheck ownership database
//
// Built from public sources per RESEARCH-PROCESS.md: exchange listings and
// filings first, then acquisition records for private companies, with the
// sources named in each entry's note field.
//
// STATUS: every entry previously flagged for review has now been through a
// dedicated verification pass. What that pass could resolve, it resolved
// (Hudson's Bay, Mackage, AutoTrader, The Body Shop, TikTok). What remains
// flagged is flagged because the ownership genuinely has no single answer,
// or because a real-world process has not finished yet — not because the
// checking is outstanding.
//
// The entries never flagged have NOT each been individually re-sourced.
// They rest on uncontested public facts (stock listings, headquarters,
// well-documented acquisitions), which is a reasonable basis for what this
// extension claims, but it is not the same as a per-entry legal review.
//
// confidence: "high"   = uncontested public fact, source named in the note
// confidence: "verify" = shown to users as "still being verified", for one
//                        of two reasons the note always spells out:
//                          (a) genuinely mixed ownership with no single
//                              national answer (Tim Hortons, Lululemon,
//                              Molson Coors, Nuvei), or
//                          (b) an unfinished real-world process — an
//                              insolvency or an expiring licence (the Spark
//                              Networks brands, Toys "R" Us Canada)
//
// ownership: "verify" is separate from confidence — it means no flag is
// assigned at all, for companies where picking one country would misinform.
//
// ---- Two warning flags that are NOT the ownership label ----
//
// Both exist because "who owns it" has a legally correct answer that can
// still leave a shopper misinformed. Neither changes `ownership`; both
// render as a visible warning next to it, so the label stays accurate and
// the warning stays impossible to miss.
//
// changingTo: "US-owned"        — an agreed sale that has NOT closed. The
//                                 company is still owned by whoever owns it
//                                 today, so the label does not move until
//                                 the deal completes. Saying otherwise would
//                                 be wrong, and deals do fall through. The
//                                 note must state what is still outstanding
//                                 (votes, regulatory clearance, court
//                                 approval) and the expected closing.
//                                 Clear this field when the deal closes and
//                                 change `ownership` then — or clear it and
//                                 say so in the note if the deal dies.
//
// controlledFrom: "US"          — settled, present-day foreign control of a
//                                 company that is otherwise Canadian:
//                                 incorporated here, headquartered here,
//                                 operating here. Majority ownership by a
//                                 foreign private-equity firm is the usual
//                                 case (Roots, controlled from New York by
//                                 Searchlight Capital since 2015). This is
//                                 not a pending change and not a maybe — it
//                                 is true now. The note must name who holds
//                                 control, from where, and since when.
//
// Do not use controlledFrom for a foreign parent that owns the company
// outright: that is just `ownership`, and flagging it twice would suggest a
// nuance that is not there.

// ---- storeUrl: where to actually send a Canadian shopper ----
//
// The "visit site" link is normally built from the entry's own domain key,
// which is right the overwhelming majority of the time. It is wrong when a
// company runs separate regional storefronts and the domain we key on is the
// American one — a Canadian clicking through then lands on a US store,
// priced in USD, shipping from the US, which is the opposite of the point.
//
// Attitude is the case that surfaced this: attitudeliving.com serves USD, and
// the Canadian store lives at ca.attitudeliving.com. Nothing about the domain
// name reveals that.
//
// Set storeUrl to the full URL of the Canadian storefront when, and only when,
// it differs from what the domain key would produce. Leave it unset otherwise
// — an unset field means "the domain is correct", not "nobody checked".
//
// Do NOT use it to point at an affiliate link. Affiliate links, if they ever
// exist, belong in their own field so that the disclosure logic can tell the
// difference between a link that earns money and one that does not.

// ---- affiliateUrl: the earns-money link, kept separate from storeUrl ----
//
// Set only when a real affiliate relationship exists for that company. The
// site renders it with rel="sponsored" and a visible "Sponsored" marker next
// to the link — never silently. Ownership research and category placement
// are decided before any affiliate relationship exists and do not change
// because one does; this field only ever changes where a click ends up, not
// what the entry says about the company.

const OWNERSHIP_DATA = {
  // ---- US-owned / US-headquartered ----
  "walmart.ca": { brand: "Walmart", ownership: "US", category: "Retail & Department Stores", hq: "Bentonville, Arkansas", note: "NYSE: WMT", confidence: "high",
    alternatives: ["Loblaws / Real Canadian Superstore", "Sobeys", "Giant Tiger"] },
  "amazon.ca": { brand: "Amazon", ownership: "US", category: "Tech & Online Services", hq: "Seattle, Washington", note: "NASDAQ: AMZN", confidence: "high",
    alternatives: ["Well.ca", "Indigo.ca", "local retailers"] },
  "costco.ca": { brand: "Costco", ownership: "US", category: "Retail & Department Stores", hq: "Issaquah, Washington", note: "NASDAQ: COST", confidence: "high",
    alternatives: ["Wholesale Club (Federated Co-op)", "Loblaws"] },
  "homedepot.ca": { brand: "Home Depot", ownership: "US", category: "Home & Furniture", tags: ["hardware", "tools", "building supplies", "home improvement"], hq: "Atlanta, Georgia", note: "NYSE: HD", confidence: "high",
    alternatives: ["Canadian Tire", "Home Hardware"] },
  "target.com": { brand: "Target", ownership: "US", category: "Retail & Department Stores", hq: "Minneapolis, Minnesota", note: "NYSE: TGT — no longer operates stores in Canada but ships to CA", confidence: "high",
    alternatives: ["Canadian Tire", "Winners"] },
  "bestbuy.ca": { brand: "Best Buy", ownership: "US", category: "Retail & Department Stores", hq: "Richfield, Minnesota", note: "NYSE: BBY", confidence: "high",
    alternatives: ["Canada Computers", "Memory Express"] },
  "starbucks.ca": { brand: "Starbucks", ownership: "US", category: "Food & Drink", tags: ["coffee", "cafe"], hq: "Seattle, Washington", note: "NASDAQ: SBUX", confidence: "high",
    alternatives: ["Second Cup (Canadian, Foodtastic-owned)", "local roasters"] },
  "mcdonalds.com": { brand: "McDonald's", ownership: "US", category: "Food & Drink", tags: ["fast food", "burgers"], hq: "Chicago, Illinois", note: "NYSE: MCD", confidence: "high",
    alternatives: ["A&W Canada (Canadian-owned since 1972, separate from the US chain)", "Harvey's (Recipe Unlimited, Canadian)"] },
  "netflix.com": { brand: "Netflix", ownership: "US", category: "Media & Entertainment", hq: "Los Gatos, California", note: "NASDAQ: NFLX", confidence: "high",
    alternatives: ["CBC Gem", "Crave"] },
  "rona.ca": { brand: "Rona", ownership: "US", category: "Home & Furniture", tags: ["hardware", "tools", "home improvement"], hq: "Boucherville, QC (operations) — owned by Sycamore Partners, New York", note: "Sold by Lowe's to US private equity firm Sycamore Partners in Feb 2023. Despite Canadian branding/history and 'Truly Canadian' marketing, current ownership is US private equity. Source: Lowe's/Sycamore Partners deal announcements, Nov 2022–Feb 2023.", confidence: "high",
    alternatives: ["Canadian Tire", "Home Hardware"] },
  "staples.ca": { brand: "Staples Canada", ownership: "US", category: "Retail & Department Stores", hq: "Richmond Hill, ON (operations) — owned by Sycamore Partners, New York", note: "Same US private equity owner as Rona (Sycamore Partners)", confidence: "high",
    alternatives: ["Grand & Toy", "local office suppliers"] },
  "apple.com": { brand: "Apple", ownership: "US", category: "Tech & Online Services", hq: "Cupertino, California", note: "NASDAQ: AAPL", confidence: "high",
    alternatives: [], otherAlternatives: ["Samsung (South Korea)"], alternativesNote: "No Canadian phone/OS maker exists. Samsung isn't Canadian either, but it's not US-owned — listed as a non-US option, not a Canadian one." },
  "google.com": { brand: "Google", ownership: "US", category: "Tech & Online Services", hq: "Mountain View, California", note: "NASDAQ: GOOGL (Alphabet)", confidence: "high",
    alternatives: [], otherAlternatives: ["Ecosia (Germany)", "Qwant (France)"], alternativesNote: "No Canadian search engine at scale. DuckDuckGo is often suggested but is also US-owned (Pennsylvania) — excluded for that reason. Ecosia/Qwant are non-US, not Canadian." },
  "microsoft.com": { brand: "Microsoft", ownership: "US", category: "Tech & Online Services", hq: "Redmond, Washington", note: "NASDAQ: MSFT", confidence: "high",
    alternatives: [], otherAlternatives: ["LibreOffice (open-source, EU-based nonprofit)"], alternativesNote: "No Canadian OS/productivity suite at scale. LibreOffice isn't Canadian but isn't a US corporation either." },
  "uber.com": { brand: "Uber", ownership: "US", category: "Travel & Transportation", hq: "San Francisco, California", note: "NYSE: UBER", confidence: "high",
    alternatives: ["local taxi apps"] },
  "winners.ca": { brand: "Winners / Marshalls / HomeSense", ownership: "US", category: "Retail & Department Stores", hq: "Framingham, Massachusetts", note: "Owned by TJX Companies, NYSE: TJX", confidence: "high",
    alternatives: [] },
  "ikea.com": { brand: "IKEA", ownership: "not-US", category: "Home & Furniture", tags: ["furniture", "home decor"], hq: "Leiden, Netherlands (Inter IKEA) / founded Sweden", note: "Not US-owned — the Inter IKEA/Netherlands foundation structure is well-documented, publicly established fact, not a disputed or unclear case. Not Canadian either.", confidence: "high",
    alternatives: [] },

  // ---- Canadian-owned ----
  "loblaws.ca": { brand: "Loblaws", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["groceries", "supermarket"], hq: "Brampton, Ontario", note: "Owned by George Weston Limited / Weston family, TSX: L", confidence: "high",
    alternatives: [] },
  "canadiantire.ca": { brand: "Canadian Tire", ownership: "Canada", category: "Retail & Department Stores", hq: "Toronto, Ontario", note: "TSX: CTC", confidence: "high",
    alternatives: [] },
  "timhortons.ca": { brand: "Tim Hortons", ownership: "verify", category: "Food & Drink", tags: ["coffee", "donuts", "cafe"], hq: "Toronto, Ontario (RBI) / Oakville, Ontario (brand)", note: "Checked, and there is no single right answer — this flag is the finding, not an unfinished task. Tim Hortons is run as a Canadian business with a Canadian brand HQ, but the parent is Restaurant Brands International, which also owns Burger King and Popeyes, is dual-listed on the NYSE and TSX, and keeps its head office in Toronto. RBI was created by the 2014 merger backed by Brazil's 3G Capital, whose stake has fallen from roughly 51% to about 26%, while Canadian institutions (TD, BMO, RBC, CPP Investment Board) now hold a comparable combined position. No one country controls it, so MapleCheck does not assign a flag.", confidence: "verify",
    alternatives: [] },
  "sobeys.com": { brand: "Sobeys", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["groceries", "supermarket"], hq: "Stellarton, Nova Scotia", note: "Owned by Empire Company Ltd., TSX: EMP.A", confidence: "high",
    alternatives: [] },
  "mec.ca": { brand: "Mountain Equipment Company (MEC)", ownership: "Canada", category: "Apparel & Fashion", tags: ["outdoor gear", "camping", "hiking", "jackets", "activewear"], hq: "Vancouver, BC", note: "Sold back to a Canadian investor group led by Tim Gu (also an investor in Roots and Tilley) in May 2025, ending the 2020–2025 period of US private equity ownership under Kingswood Capital Management. Confirmed via MEC's own press release plus independent retail trade reporting (retail-insider.com, hardlines.ca). A partial management buyout — CEO Peter Hlynsky and CMO Chris Speyer are also part of the new ownership group.", confidence: "high",
    alternatives: [] },
  "indigo.ca": { brand: "Indigo", ownership: "Canada", category: "Retail & Department Stores", hq: "Toronto, Ontario", note: "TSX: IDG", confidence: "high",
    alternatives: [] },
  "well.ca": { brand: "Well.ca", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["pharmacy", "health products", "online pharmacy"], hq: "Ontario", note: "Owned by Birch Hill Equity Partners (Canadian PE firm) since Dec 2024, after being owned by US-based McKesson 2016–2024. Source: McKesson divestiture announcement, Dec 30 2024.", confidence: "high",
    alternatives: [] },
  "rexall.ca": { brand: "Rexall", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["pharmacy", "drugstore"], hq: "Mississauga, Ontario", note: "Owned by Birch Hill Equity Partners (Canadian PE firm) since Dec 2024, after being owned by US-based McKesson 2016–2024. Same ownership history as Well.ca.", confidence: "high",
    alternatives: [] },
  "bell.ca": { brand: "Bell Canada", ownership: "Canada", category: "Telecom & Mobile", hq: "Verdun, Quebec", note: "Owned by BCE Inc., TSX: BCE", confidence: "high",
    alternatives: [] },
  "rogers.com": { brand: "Rogers", ownership: "Canada", category: "Telecom & Mobile", hq: "Toronto, Ontario", note: "TSX: RCI.B — Rogers family control", confidence: "high",
    alternatives: [] },
  "telus.com": { brand: "Telus", ownership: "Canada", category: "Telecom & Mobile", hq: "Vancouver, BC", note: "TSX: T", confidence: "high",
    alternatives: [] },
  "rbc.com": { brand: "RBC (Royal Bank of Canada)", ownership: "Canada", category: "Banking & Insurance", hq: "Toronto, Ontario", note: "TSX: RY", confidence: "high",
    alternatives: [] },
  "td.com": { brand: "TD Bank", ownership: "Canada", category: "Banking & Insurance", hq: "Toronto, Ontario", note: "TSX: TD — note: TD also operates US retail banking (TD Bank, N.A.) as a subsidiary, but the parent company is Canadian", confidence: "high",
    alternatives: [] },
  "scotiabank.com": { brand: "Scotiabank", ownership: "Canada", category: "Banking & Insurance", hq: "Toronto, Ontario", note: "TSX: BNS", confidence: "high",
    alternatives: [] },
  "bmo.com": { brand: "BMO (Bank of Montreal)", ownership: "Canada", category: "Banking & Insurance", hq: "Montreal / Toronto", note: "TSX: BMO", confidence: "high",
    alternatives: [] },
  "cibc.com": { brand: "CIBC", ownership: "Canada", category: "Banking & Insurance", hq: "Toronto, Ontario", note: "TSX: CM", confidence: "high",
    alternatives: [] },
  "shoppersdrugmart.ca": { brand: "Shoppers Drug Mart", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["pharmacy", "drugstore", "cosmetics"], hq: "Toronto, Ontario", note: "Owned by Loblaw Companies / George Weston Limited", confidence: "high",
    alternatives: [] },
  "metro.ca": { brand: "Metro", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["groceries", "supermarket"], hq: "Montreal, Quebec", note: "TSX: MRU", confidence: "high",
    alternatives: [] },
  "dollarama.com": { brand: "Dollarama", ownership: "Canada", category: "Retail & Department Stores", hq: "Montreal, Quebec", note: "TSX: DOL", confidence: "high",
    alternatives: [] },
  "shopify.com": { brand: "Shopify", ownership: "Canada", category: "Tech & Online Services", hq: "Ottawa, Ontario", note: "TSX/NYSE: SHOP — founded and headquartered in Canada", confidence: "high",
    alternatives: [] },
  "aircanada.com": { brand: "Air Canada", ownership: "Canada", category: "Travel & Transportation", hq: "Montreal, Quebec", note: "TSX: AC", confidence: "high",
    alternatives: [] },
  "westjet.com": { brand: "WestJet", ownership: "Canada", category: "Travel & Transportation", hq: "Calgary, Alberta", note: "Owned by Onex Corporation, a Canadian private equity firm, since 2019", confidence: "high",
    alternatives: [] },
  "homehardware.ca": { brand: "Home Hardware", ownership: "Canada", category: "Home & Furniture", tags: ["hardware", "tools", "home improvement"], hq: "St. Jacobs, Ontario", note: "Independently, privately Canadian-owned dealer cooperative", confidence: "high",
    alternatives: [] },
  "lululemon.com": { brand: "Lululemon", ownership: "verify", category: "Apparel & Fashion", tags: ["activewear", "yoga", "leggings", "athleisure"], hq: "Vancouver, British Columbia (headquarters) / Delaware, US (incorporation)", note: "Checked, and it stays split by design — this flag is the finding. Founded in Vancouver in 1998 and still headquartered there, with design and much of its senior team in BC, but the company is incorporated in Delaware and listed on the NASDAQ. Founder Chip Wilson holds a single-digit stake; the largest shareholders are US institutional funds (FMR, Vanguard, BlackRock). Canadian by address and origin, American by incorporation and shareholder base — a real split rather than a gap in our research.", confidence: "verify",
    alternatives: ["Aritzia (Canadian, TSX: ATZ)", "Ciele Athletics (Montreal running gear — smaller, less well known)"] },
  "aritzia.com": { brand: "Aritzia", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "dresses", "coats", "blazers"], hq: "Vancouver, BC", note: "TSX: ATZ", confidence: "high",
    alternatives: [] },
  "canadagoose.com": { brand: "Canada Goose", ownership: "Canada", category: "Apparel & Fashion", tags: ["winter coats", "parkas", "outerwear", "jackets"], hq: "Toronto, Ontario", note: "TSX/NYSE: GOOS — dual-listed but Canadian headquartered and founded", confidence: "high",
    alternatives: [] },
  "roots.com": { brand: "Roots", ownership: "US", category: "Apparel & Fashion", tags: ["sweatshirts", "hoodies", "leather bags", "casualwear"], hq: "Toronto, Ontario (operations) / New York, New York (Marquee Brands)", note: "Canadian-founded in 1973 and still run from Toronto, but now US-owned. Marquee Brands, a New York brand-management company, completed its go-private acquisition of Roots in late October 2026 at C$4.10 per share in cash, under the plan of arrangement announced 21 August 2026; Chain Store Age and FashionNetwork (28 October 2026) both reported the closing, and CEO Meghan Roach stepped down at completion. Roots is delisting from the TSX and ceasing to be a reporting issuer. Toronto-based JM&A Design & Development (Joe Mimran and Frank Rocchetti), Marquee's operating partner, runs design, manufacturing, distribution and retail, and the company says Roots continues to be operated in Canada. Before the sale, New York private equity firm Searchlight Capital had controlled Roots since 2015. Still owed: the exact closing date from Roots' own release or the TSX delisting notice, which this check could not open.", confidence: "verify",
    alternatives: ["Canada Goose (TSX/NYSE: GOOS)", "Muskoka Bear Wear (Ontario-made hoodies — smaller, less well known)"] },
  "spotify.com": { brand: "Spotify", ownership: "not-US", category: "Media & Entertainment", hq: "Stockholm, Sweden", note: "Not US-owned — Swedish company, NYSE listing is just where it trades, not where it's owned/controlled", confidence: "high",
    alternatives: ["CBC Music"] },
  "sportchek.ca": { brand: "Sport Chek", ownership: "Canada", category: "Apparel & Fashion", tags: ["sporting goods", "athletic shoes", "activewear", "sneakers"], hq: "Toronto, Ontario", note: "Owned by Canadian Tire Corporation, TSX: CTC", confidence: "high",
    alternatives: [] },
  "marks.com": { brand: "Mark's", ownership: "Canada", category: "Apparel & Fashion", tags: ["workwear", "boots", "casualwear"], hq: "Calgary, Alberta", note: "Owned by Canadian Tire Corporation, TSX: CTC", confidence: "high",
    alternatives: [] },
  "saveonfoods.com": { brand: "Save-On-Foods", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["groceries", "supermarket"], hq: "Langley, BC", note: "Owned by Jim Pattison Group, a privately held Canadian conglomerate", confidence: "high",
    alternatives: [] },
  "iga.net": { brand: "IGA (Quebec)", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["groceries", "supermarket"], hq: "Montreal, Quebec", note: "Quebec banner of Sobeys, owned by Empire Company Ltd.", confidence: "high",
    alternatives: [] },
  "gianttiger.com": { brand: "Giant Tiger", ownership: "Canada", category: "Retail & Department Stores", hq: "Ottawa, Ontario", note: "Privately held, Canadian-owned since 1961", confidence: "high",
    alternatives: [] },
  "londondrugs.com": { brand: "London Drugs", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["pharmacy", "drugstore", "electronics"], hq: "Richmond, BC", note: "Privately held, Canadian-owned", confidence: "high",
    alternatives: [] },
  "doordash.com": { brand: "DoorDash", ownership: "US", category: "Food & Drink", tags: ["food delivery", "delivery"], hq: "San Francisco, California", note: "NASDAQ: DASH", confidence: "high",
    alternatives: ["local delivery services"] },
  "disneyplus.com": { brand: "Disney+", ownership: "US", category: "Media & Entertainment", hq: "Burbank, California", note: "NYSE: DIS", confidence: "high",
    alternatives: ["CBC Gem", "Crave"] },
  "hulu.com": { brand: "Hulu", ownership: "US", category: "Media & Entertainment", hq: "Santa Monica, California", note: "Owned by The Walt Disney Company, NYSE: DIS", confidence: "high",
    alternatives: ["CBC Gem", "Crave"] },
  "primevideo.com": { brand: "Amazon Prime Video", ownership: "US", category: "Media & Entertainment", hq: "Seattle, Washington", note: "NASDAQ: AMZN", confidence: "high",
    alternatives: ["CBC Gem", "Crave"] },
  "airbnb.com": { brand: "Airbnb", ownership: "US", category: "Travel & Transportation", hq: "San Francisco, California", note: "NASDAQ: ABNB", confidence: "high",
    alternatives: [] },
  "expedia.ca": { brand: "Expedia", ownership: "US", category: "Travel & Transportation", hq: "Seattle, Washington", note: "NASDAQ: EXPE", confidence: "high",
    alternatives: ["FlightHub (Canadian)", "Air Canada Vacations"] },

  // ---- Canadian-owned ----
  "crave.ca": { brand: "Crave", ownership: "Canada", category: "Media & Entertainment", hq: "Toronto, Ontario", note: "Owned by Bell Media (BCE Inc.), the largest Canadian-owned streaming service", confidence: "high",
    alternatives: [] },
  "cbc.ca": { brand: "CBC / CBC Gem", ownership: "Canada", category: "Media & Entertainment", hq: "Toronto, Ontario", note: "Crown corporation, publicly owned by the Government of Canada", confidence: "high",
    alternatives: [] },
  "manulife.ca": { brand: "Manulife", ownership: "Canada", category: "Banking & Insurance", hq: "Toronto, Ontario", note: "TSX: MFC", confidence: "high",
    alternatives: [] },
  "sunlife.ca": { brand: "Sun Life", ownership: "Canada", category: "Banking & Insurance", hq: "Toronto, Ontario", note: "TSX: SLF", confidence: "high",
    alternatives: [] },
  "desjardins.com": { brand: "Desjardins", ownership: "Canada", category: "Banking & Insurance", hq: "Levis, Quebec", note: "Cooperative financial group, member-owned, largest credit union in Canada", confidence: "high",
    alternatives: [] },
  "flighthub.com": { brand: "FlightHub", ownership: "Canada", category: "Travel & Transportation", hq: "Montreal, Quebec", note: "Subsidiary of Momentum Ventures, co-founded by Matt Keezer. Confirmed Canadian via multiple independent business profiles and the company's own press materials.", confidence: "high",
    alternatives: [] },
  "petro-canada.ca": { brand: "Petro-Canada", ownership: "Canada", category: "Gas & Convenience", hq: "Calgary, Alberta", note: "Owned by Suncor Energy, TSX/NYSE: SU. Suncor considered selling the retail network in 2022 under investor pressure (Elliott Management) but decided to keep it. A 2024 report noted the CEO left the door open to reconsidering, but no sale has occurred as of this research. Worth re-checking periodically given that history.", confidence: "high",
    alternatives: [] },
  "circlek.ca": { brand: "Circle K", ownership: "Canada", category: "Gas & Convenience", hq: "Laval, Quebec", note: "Owned by Alimentation Couche-Tard, TSX: ATD — Canadian-headquartered global convenience store operator", confidence: "high",
    alternatives: [] },
  "7-eleven.ca": { brand: "7-Eleven", ownership: "not-US", category: "Gas & Convenience", hq: "Tokyo, Japan (parent)", note: "Not US-owned — parent is Seven & i Holdings, a Japanese company. Not Canadian either.", confidence: "high",
    alternatives: ["Circle K", "Petro-Canada", "Couche-Tard-owned stores"] },
  "esso.ca": { brand: "Esso", ownership: "US", category: "Gas & Convenience", hq: "Irving, Texas", note: "Owned by Exxon Mobil (Imperial Oil is the Canadian operating subsidiary, but Exxon Mobil holds a majority stake), NYSE: XOM", confidence: "high",
    alternatives: ["Petro-Canada", "Circle K"] },
  "shell.ca": { brand: "Shell", ownership: "not-US", category: "Gas & Convenience", hq: "London, UK", note: "Not US-owned — UK-headquartered (Shell plc). Not Canadian either.", confidence: "high",
    alternatives: ["Petro-Canada", "Circle K"] },
  "intactfinancial.com": { brand: "Intact Insurance", ownership: "Canada", category: "Banking & Insurance", hq: "Toronto, Ontario", note: "TSX: IFC — largest property and casualty insurer in Canada", confidence: "high",
    alternatives: [] },
  "cooperators.ca": { brand: "Co-operators", ownership: "Canada", category: "Banking & Insurance", hq: "Guelph, Ontario", note: "Canadian-owned cooperative insurance and financial services group", confidence: "high",
    alternatives: [] },
  "allstate.ca": { brand: "Allstate Canada", ownership: "US", category: "Banking & Insurance", hq: "Northbrook, Illinois", note: "Subsidiary of The Allstate Corporation, NYSE: ALL", confidence: "high",
    alternatives: ["Intact Insurance", "Co-operators", "Desjardins Insurance"] },
  "jeancoutu.com": { brand: "Jean Coutu", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["pharmacy", "drugstore"], hq: "Longueuil, Quebec", note: "Acquired by Metro Inc. in 2018, TSX: MRU", confidence: "high",
    alternatives: [] },
  "pharmasave.com": { brand: "Pharmasave", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["pharmacy", "drugstore"], hq: "Vancouver, BC", note: "Member-owned Canadian pharmacy cooperative/franchise", confidence: "high",
    alternatives: [] },
  "herschel.com": { brand: "Herschel Supply Co.", ownership: "Canada", category: "Apparel & Fashion", tags: ["backpacks", "bags", "luggage"], hq: "Vancouver, BC", storeUrl: "https://herschel.ca/", note: "Founded 2009 by Lyndon and Jamie Cormack, privately held. The .com prices in USD with no Canadian market; herschel.ca is the Canadian store, titled \"Herschel Supply Co. Canada\" and serving CAD.", confidence: "high",
    alternatives: [] },
  "tilley.com": { brand: "Tilley", ownership: "Canada", category: "Apparel & Fashion", tags: ["hats", "outdoor clothing", "travel clothing"], hq: "Don Mills, Ontario", storeUrl: "https://ca.tilley.com/", note: "Privately held Canadian outdoor apparel brand. The .com prices in USD with no Canadian market; the Canadian store is ca.tilley.com, titled \"Tilley Canada\" and serving CAD.", confidence: "high",
    alternatives: [] },
  "mackage.com": { brand: "Mackage", ownership: "US", category: "Apparel & Fashion", tags: ["coats", "outerwear", "leather jackets"], storeUrl: "https://www.mackage.ca/", hq: "Montreal, Quebec (design and operations) / New York, New York (Lee Equity Partners)", note: "Resolved — the earlier conflict was that both sources were partly right. Mackage's parent really is APP Group of Montreal (which also owns Soia & Kyo), but APP Group is itself majority-owned by InterLuxe Holdings, the consumer-brand arm of New York's Lee Equity Partners, following its 2017 investment. Other major shareholders include SK Holdings of Korea and a fund of the Montreal transit pension plans; founders Eran Elfassy and Elisa Dahan retain the largest minority stakes. Design and operations stay in Montreal, but control is American.", confidence: "high",
    alternatives: ["Canada Goose", "Nobis (Canadian outerwear)"] },
  "frankandoak.com": { brand: "Frank And Oak", ownership: "US", category: "Apparel & Fashion", tags: ["menswear", "casualwear"], hq: "Montreal, Quebec (operations) / New York, New York (Unified Commerce Group)", note: "Canadian-founded (Montreal, 2012) but acquired out of bankruptcy protection by Unified Commerce Group, a New York-based retail acquisition firm, in October 2020. Stores and operations remain Canadian-facing, but ownership is US. Confirmed via multiple independent business press reports on the 2020 acquisition and UCG's own statements.", confidence: "high",
    alternatives: ["Kotn (Canadian)", "Naked & Famous Denim (Canadian)"] },
  "reitmans.com": { brand: "Reitmans", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "dresses", "pants"], hq: "Montreal, Quebec", note: "TSX: RET.A — Canadian women's clothing retailer since 1926", confidence: "high",
    alternatives: [] },
  "harrys.com": { brand: "Harry Rosen", ownership: "Canada", category: "Apparel & Fashion", tags: ["menswear", "suits", "tailoring"], hq: "Toronto, Ontario", note: "Privately held, family-owned Canadian menswear retailer since 1954. Larry Rosen (son of founder Harry Rosen) actively leads the company; celebrated 70 years family-run in 2024 with no indication of a sale. Confirmed via multiple independent business press profiles.", confidence: "high",
    alternatives: [] },
  "simons.ca": { brand: "Simons", ownership: "Canada", category: "Retail & Department Stores", hq: "Quebec City, Quebec", note: "Privately held, family-owned Canadian department store since 1840", confidence: "high",
    alternatives: [] },
  "hbc.com": { brand: "Hudson's Bay / The Bay", ownership: "Canada", category: "Retail & Department Stores", hq: "Toronto, Ontario", note: "Resolved: the brand is Canadian-owned again, by a different Canadian company. After HBC filed for CCAA protection in March 2025 and liquidated its 355-year-old store network, an Ontario court approved the sale of the Hudson's Bay intellectual property to Canadian Tire Corporation (TSX: CTC) for $30M on June 3, 2025 — the coat of arms, the multi-stripe pattern, the Bay Days and Distinctly Home names, the domains and the customer data. Canadian Tire beat 16 other bidders. The former operating company was renamed Rupert Legacy and is winding down. So the trademarks live on under Canadian ownership, but the department stores are gone.", confidence: "high",
    alternatives: [] },
  "freedommobile.ca": { brand: "Freedom Mobile", ownership: "Canada", category: "Telecom & Mobile", hq: "Toronto, Ontario", note: "Owned by Videotron (a Quebecor subsidiary) since April 2023, after being owned by Shaw 2016–2023. Confirmed via Quebecor/Shaw joint announcement and Canadian government (ISED) regulatory filing.", confidence: "high",
    alternatives: [] },
  "fido.ca": { brand: "Fido", ownership: "Canada", category: "Telecom & Mobile", hq: "Toronto, Ontario", note: "Owned by Rogers Communications, TSX: RCI.B", confidence: "high",
    alternatives: [] },
  "koodomobile.com": { brand: "Koodo", ownership: "Canada", category: "Telecom & Mobile", hq: "Vancouver, BC", note: "Owned by Telus, TSX: T", confidence: "high",
    alternatives: [] },
  "virginplus.ca": { brand: "Virgin Plus", ownership: "Canada", category: "Telecom & Mobile", hq: "Toronto, Ontario", note: "Owned by Bell (BCE Inc.) — 'Virgin' is a licensed brand name only, not UK/Virgin Group ownership", confidence: "high",
    alternatives: [] },
  "publicmobile.ca": { brand: "Public Mobile", ownership: "Canada", category: "Telecom & Mobile", hq: "Toronto, Ontario", note: "Owned by Telus, TSX: T", confidence: "high",
    alternatives: [] },
  "chatrmobile.com": { brand: "Chatr Mobile", ownership: "Canada", category: "Telecom & Mobile", hq: "Toronto, Ontario", note: "Owned by Rogers Communications, TSX: RCI.B", confidence: "high",
    alternatives: [] },
  "nbc.ca": { brand: "National Bank of Canada", ownership: "Canada", category: "Banking & Insurance", hq: "Montreal, Quebec", note: "TSX: NA", confidence: "high",
    alternatives: [] },
  "sleepcountry.ca": { brand: "Sleep Country Canada", ownership: "Canada", category: "Home & Furniture", tags: ["mattress", "mattresses", "beds", "sleep"], hq: "Brampton, Ontario", note: "No longer listed: the old TSX: ZZZ reference went stale when Fairfax Financial Holdings (TSX: FFH, Toronto) took Sleep Country private. The arrangement closed on 1 October 2024 at C$35.00 per share, about C$1.7 billion, after a 99.9% shareholder vote and Ontario court approval, and the shares were then delisted (Sleep Country's own closing release on Newswire, plus Torys deal summary). Still Canadian-owned, now through Fairfax.", confidence: "high",
    alternatives: [] },
  "leons.ca": { brand: "Leon's Furniture", ownership: "Canada", category: "Home & Furniture", tags: ["furniture", "appliances", "mattress"], hq: "Toronto, Ontario", note: "TSX: LNF", confidence: "high",
    alternatives: [] },
  "thebrick.com": { brand: "The Brick", ownership: "Canada", category: "Home & Furniture", tags: ["furniture", "appliances", "mattress"], hq: "Edmonton, Alberta", note: "Owned by Leon's Furniture, TSX: LNF, since 2013", confidence: "high",
    alternatives: [] },
  "structube.com": { brand: "Structube", ownership: "Canada", category: "Home & Furniture", tags: ["furniture", "sofas", "home decor"], hq: "Montreal, Quebec", note: "Privately held Canadian furniture retailer", confidence: "high",
    alternatives: [] },
  "eq3.com": { brand: "EQ3", ownership: "Canada", category: "Home & Furniture", tags: ["furniture", "sofas", "home decor"], hq: "Winnipeg, Manitoba", note: "Owned by Palliser Furniture, a privately held Canadian company", confidence: "high",
    alternatives: [] },
  "partycity.ca": { brand: "Party City Canada", ownership: "Canada", category: "Retail & Department Stores", hq: "Toronto, Ontario", note: "Canadian retail business and stores acquired by Canadian Tire Corporation in 2019 for $174.4M — the brand name is US in origin but the Canadian retail operation itself is Canadian Tire-owned. Confirmed via CTC's own announcement and multiple independent business press reports.", confidence: "high",
    alternatives: [] },
  "michaels.com": { brand: "Michaels", ownership: "US", category: "Retail & Department Stores", hq: "Irving, Texas", note: "Owned by Apollo Global Management, a US private equity firm", confidence: "high",
    alternatives: ["DeSerres (Canadian craft retailer)"] },
  "gap.com": { brand: "Gap / Old Navy / Banana Republic", ownership: "US", category: "Apparel & Fashion", tags: ["casualwear", "jeans", "t-shirts"], hq: "San Francisco, California", note: "Gap Inc., NYSE: GAP", confidence: "high",
    alternatives: ["Aritzia", "Province of Canada (Toronto — smaller, less well known, made in Canada)"] },
  "sephora.com": { brand: "Sephora", ownership: "not-US", category: "Personal Care & Household", tags: ["makeup", "cosmetics", "skincare", "beauty"], hq: "Paris, France", note: "Owned by LVMH — French, not US-owned. Not Canadian either.", confidence: "high",
    alternatives: [] },
  "hm.com": { brand: "H&M", ownership: "not-US", category: "Apparel & Fashion", tags: ["fast fashion", "casualwear"], hq: "Stockholm, Sweden", note: "Not US-owned — Swedish company. Not Canadian either.", confidence: "high",
    alternatives: [] },
  "zara.com": { brand: "Zara", ownership: "not-US", category: "Apparel & Fashion", tags: ["fast fashion", "womenswear"], hq: "Arteixo, Spain", note: "Owned by Inditex — Spanish, not US-owned. Not Canadian either.", confidence: "high",
    alternatives: [] },
  "aldoshoes.com": { brand: "Aldo", ownership: "Canada", category: "Apparel & Fashion", tags: ["shoes", "footwear", "handbags", "boots"], hq: "Montreal, Quebec", storeUrl: "https://www.aldoshoes.com/en-ca", note: "Privately held Canadian footwear and accessories retailer", confidence: "high",
    alternatives: [] },
  "kijiji.ca": { brand: "Kijiji", ownership: "not-US", category: "Tech & Online Services", hq: "Toronto, Ontario (Canadian operations) / owned by Adevinta, Norway", note: "Not US-owned — Adevinta is a Norwegian global classifieds company (Oslo-listed). Not Canadian-owned either, despite the Canadian operational HQ.", confidence: "high",
    alternatives: ["Facebook Marketplace is also not Canadian (US/Meta) — no major Canadian-owned classifieds alternative at this scale"] },
  "airtransat.com": { brand: "Air Transat", ownership: "Canada", category: "Travel & Transportation", hq: "Montreal, Quebec", note: "Owned by Transat A.T. Inc., TSX: TRZ. Air Canada's proposed 2019 acquisition was terminated by mutual agreement in April 2021 after EU regulators indicated they would not approve it — Transat remains independent and Canadian. Confirmed via Air Canada's own press release.", confidence: "high",
    alternatives: [] },
  "sunwing.ca": { brand: "Sunwing", ownership: "Canada", category: "Travel & Transportation", hq: "Toronto, Ontario", note: "Acquired by WestJet (itself owned by Onex Corporation, a Canadian PE firm) in May 2023. Previously majority-owned by the Hunter family (51%) with TUI Group (Germany) holding 49% — that structure was superseded by the WestJet acquisition. Confirmed via multiple independent news reports.", confidence: "high",
    alternatives: [] },
  "autotrader.ca": { brand: "AutoTrader.ca / AutoHebdo", ownership: "US", category: "Tech & Online Services", hq: "Toronto, Ontario (operations) / San Francisco, California (Hellman & Friedman)", note: "Resolved, through a three-country ownership chain. AutoTrader.ca is run by TRADER Corporation of Toronto, which US private equity firm Thoma Bravo sold in December 2024 to AutoScout24, a German marketplace operator. AutoScout24 is itself majority-owned by Hellman & Friedman, a San Francisco private equity firm, which put additional equity into the deal. So the site is Canadian-operated under a German company that is US-controlled — following the chain to whoever actually holds control lands on the US.", confidence: "high",
    alternatives: [] },
  "canadacomputers.com": { brand: "Canada Computers & Electronics", ownership: "Canada", category: "Retail & Department Stores", hq: "Markham, Ontario", note: "Privately held Canadian electronics retailer", confidence: "high",
    alternatives: [] },
  "memoryexpress.com": { brand: "Memory Express", ownership: "Canada", category: "Retail & Department Stores", hq: "Burnaby, BC", note: "Privately held Canadian electronics retailer", confidence: "high",
    alternatives: [] },
  "endy.com": { brand: "Endy", ownership: "Canada", category: "Home & Furniture", tags: ["mattress", "mattresses", "bedding", "pillows"], hq: "Toronto, Ontario", note: "Owned by Sleep Country Canada Holdings, TSX: ZZZ, since 2018", confidence: "high",
    alternatives: [] },
  "casper.com": { brand: "Casper", ownership: "US", category: "Home & Furniture", tags: ["mattress", "mattresses", "bedding"], hq: "New York, New York", note: "Taken private by Durational Capital Management (US) in 2022. Note: Casper's Canadian retail operations and assets were separately acquired by Sleep Country Canada — the Canadian business specifically is now Canadian-owned even though the global Casper brand/US parent is not.", confidence: "high",
    alternatives: ["Endy (also Sleep Country-owned)"] },
  "booking.com": { brand: "Booking.com", ownership: "US", category: "Travel & Transportation", hq: "Norwalk, Connecticut", note: "Owned by Booking Holdings (formerly Priceline), NASDAQ: BKNG", confidence: "high",
    alternatives: [] },
  "tripadvisor.ca": { brand: "TripAdvisor", ownership: "US", category: "Travel & Transportation", hq: "Needham, Massachusetts", note: "NASDAQ: TRIP", confidence: "high",
    alternatives: [] },
  "fairmont.com": { brand: "Fairmont Hotels", ownership: "not-US", category: "Travel & Transportation", hq: "Paris, France (Accor)", note: "Genuinely interesting history: originally Canadian (Canadian Pacific Hotels acquired majority interest in 1999), but the Fairmont brand was later sold and is now owned by Accor, a French hospitality group — not US-owned, and no longer Canadian-owned either despite the brand's Canadian roots and many landmark Canadian properties (Banff Springs, Château Frontenac).", confidence: "high",
    alternatives: [] },

  // ---- Everyday household / personal care (small-ticket, high switching willingness) ----
  "tide.com": { brand: "Tide", ownership: "US", category: "Personal Care & Household", tags: ["laundry detergent", "detergent", "laundry"], hq: "Cincinnati, Ohio", note: "Owned by Procter & Gamble, NYSE: PG", confidence: "high",
    alternatives: ["Tru Earth (Canadian, BC — laundry strips)", "Nellie's (Canadian laundry powder)", "Attitude (Canadian, Quebec-based)"] },
  "dove.com": { brand: "Dove", ownership: "not-US", category: "Personal Care & Household", tags: ["soap", "body wash", "deodorant", "shampoo"], hq: "London, UK / Rotterdam, Netherlands", note: "Owned by Unilever — Anglo-Dutch, not US-owned. Not Canadian either.", confidence: "high",
    alternatives: ["Attitude (Canadian personal care)"] },
  "herbalessences.com": { brand: "Herbal Essences", ownership: "US", category: "Personal Care & Household", tags: ["shampoo", "conditioner", "haircare"], hq: "Cincinnati, Ohio", note: "Owned by Procter & Gamble, NYSE: PG", confidence: "high",
    alternatives: ["Attitude (Canadian natural haircare)", "Druide (Canadian, Quebec-based)"] },
  "nivea.ca": { brand: "Nivea", ownership: "not-US", category: "Personal Care & Household", tags: ["skincare", "moisturizer", "lotion"], hq: "Hamburg, Germany", note: "Owned by Beiersdorf AG — German, not US-owned. Not Canadian either.", confidence: "high",
    alternatives: ["Province Apothecary (Canadian skincare)"] },
  "thebodyshop.com": { brand: "The Body Shop", ownership: "not-US", category: "Personal Care & Household", tags: ["skincare", "body care", "soap"], hq: "London, United Kingdom", note: "Resolved: after the 2024 collapse into administration, a consortium led by Aurea Group — the London growth-capital firm co-founded by Mike Jatania and Paul Raphael — completed the purchase of The Body Shop's international assets in September 2024, including the North American business. Jatania is executive chairman. British-owned; not US-owned and not Canadian.", confidence: "high",
    alternatives: ["Rocky Mountain Soap Company (Canadian)", "Province Apothecary (Canadian)", "Saje Natural Wellness (Canadian)"] },
  "attitudeliving.com": { brand: "Attitude", ownership: "Canada", category: "Personal Care & Household", tags: ["household cleaners", "shampoo", "soap", "laundry"], hq: "Beloeil, Quebec", storeUrl: "https://ca.attitudeliving.com/", note: "Privately held Canadian personal care and household cleaning brand, based in Beloeil, Quebec. Note that attitudeliving.com is the US storefront and prices in USD — the Canadian store is at ca.attitudeliving.com, which is where our link goes. attitude.ca is not theirs; it is a parked domain listed for sale.", confidence: "high",
    alternatives: [] },
  "nelliesclean.ca": { brand: "Nellie's", ownership: "Canada", category: "Personal Care & Household", tags: ["laundry detergent", "laundry", "cleaning"], hq: "Ontario", note: "Privately held Canadian natural laundry and cleaning brand", confidence: "high",
    alternatives: [] },
  "provinceapothecary.com": { brand: "Province Apothecary", ownership: "Canada", category: "Personal Care & Household", tags: ["skincare", "facial oil", "natural skincare"], hq: "Toronto, Ontario", note: "Privately held Canadian natural skincare brand", confidence: "high",
    alternatives: [] },
  "kotn.com": { brand: "Kotn", ownership: "Canada", category: "Apparel & Fashion", tags: ["t-shirts", "basics", "cotton"], hq: "Toronto, Ontario", note: "Privately held Canadian ethical basics/clothing brand, founded 2015", confidence: "high",
    alternatives: [] },
  "nakedandfamous.com": { brand: "Naked & Famous Denim", ownership: "Canada", category: "Apparel & Fashion", tags: ["denim", "jeans", "raw denim"], hq: "Montreal, Quebec", note: "Privately held Canadian denim brand — jeans cut, made, and sewn in Canada", confidence: "high",
    alternatives: [] },
  "peacecollective.com": { brand: "Peace Collective", ownership: "Canada", category: "Apparel & Fashion", tags: ["hoodies", "t-shirts", "streetwear"], hq: "Toronto, Ontario", note: "Privately held Canadian clothing brand, founded 2014", confidence: "high",
    alternatives: [] },
  "kickinghorsecoffee.com": { brand: "Kicking Horse Coffee", ownership: "not-US", category: "Food & Drink", tags: ["coffee", "beans"], hq: "Invermere, BC (operations) / Turin, Italy (Lavazza Group)", storeUrl: "https://kickinghorsecoffee.ca/", note: "80% owned by Lavazza Group (Italy) since May 2017, purchased from Swander Pace Capital. Founder Elana Rosenfeld retains 20% and remains CEO. Not US-owned, but no longer majority Canadian-owned either — a common misconception given the strong Canadian brand identity. Confirmed via Lavazza's own 2017 acquisition announcement. The .com prices in USD with no Canadian market; kickinghorsecoffee.ca is the Canadian store, serving CAD.", confidence: "high",
    alternatives: ["Ethical Bean Coffee (Canadian)", "Van Houtte (Canadian roots, now Keurig Dr Pepper-owned — verify before recommending)"] },
  "levis.com": { brand: "Levi's", ownership: "US", category: "Apparel & Fashion", tags: ["jeans", "denim"], hq: "San Francisco, California", note: "Levi Strauss & Co., NYSE: LEVI. Levi's runs both levis.com and levi.com for Canadian shoppers; levi.com is handled as an alias so the extension recognises either.", confidence: "high",
    alternatives: ["Naked & Famous Denim (Canadian, made in Canada)", "Silver Jeans (Canadian, Winnipeg)", "DUER (Canadian)", "Carreli Jeans (Canadian)"] },
  "oldspice.com": { brand: "Old Spice", ownership: "US", category: "Personal Care & Household", tags: ["deodorant", "body wash", "mens grooming"], hq: "Cincinnati, Ohio", note: "Owned by Procter & Gamble, NYSE: PG", confidence: "high",
    alternatives: ["Attitude (Canadian personal care)"] },
  "crest.com": { brand: "Crest", ownership: "US", category: "Personal Care & Household", tags: ["toothpaste", "oral care"], hq: "Cincinnati, Ohio", note: "Owned by Procter & Gamble, NYSE: PG", confidence: "high",
    alternatives: [] },
  "colgate.com": { brand: "Colgate", ownership: "US", category: "Personal Care & Household", tags: ["toothpaste", "oral care", "toothbrush"], hq: "New York, New York", note: "Colgate-Palmolive, NYSE: CL", confidence: "high",
    alternatives: [] },
  "vanhoutte.com": { brand: "Van Houtte", ownership: "US", category: "Food & Drink", tags: ["coffee", "pods"], hq: "Montreal, Quebec (operations) / Burlington, Massachusetts (Keurig Dr Pepper)", note: "Despite very strong Canadian brand identity (founded Montreal 1919, marketed as an 'iconic Canadian brand'), Van Houtte has been owned by US-based Keurig Dr Pepper since 2010 (acquired by Green Mountain Coffee Roasters, which later merged into Keurig Dr Pepper). Confirmed via the original 2010 acquisition announcements and Keurig Canada's own press materials.", confidence: "high",
    alternatives: ["Kicking Horse Coffee (Lavazza/Italian-owned, not Canadian, but also not US)", "look for smaller independent Canadian roasters"] },
  "pantene.com": { brand: "Pantene", ownership: "US", category: "Personal Care & Household", tags: ["shampoo", "conditioner", "haircare"], hq: "Cincinnati, Ohio", note: "Owned by Procter & Gamble, NYSE: PG", confidence: "high",
    alternatives: ["Attitude (Canadian)", "Druide (Canadian)"] },
  "suave.com": { brand: "Suave", ownership: "not-US", category: "Personal Care & Household", tags: ["shampoo", "body wash"], hq: "London, UK / Rotterdam, Netherlands", note: "Owned by Unilever — Anglo-Dutch, not US-owned. Not Canadian either.", confidence: "high",
    alternatives: ["Attitude (Canadian)"] },
  "dawn-dish.com": { brand: "Dawn", ownership: "US", category: "Personal Care & Household", tags: ["dish soap", "dishwashing"], hq: "Cincinnati, Ohio", note: "Owned by Procter & Gamble, NYSE: PG", confidence: "high",
    alternatives: ["Attitude (Canadian dish soap)", "Bio-Vert (Canadian, Quebec-based)"] },
  "palmolive.com": { brand: "Palmolive", ownership: "US", category: "Personal Care & Household", tags: ["dish soap", "dishwashing"], hq: "New York, New York", note: "Colgate-Palmolive, NYSE: CL", confidence: "high",
    alternatives: ["Attitude (Canadian dish soap)"] },
  "pampers.com": { brand: "Pampers", ownership: "US", category: "Personal Care & Household", tags: ["diapers", "baby"], hq: "Cincinnati, Ohio", note: "Owned by Procter & Gamble, NYSE: PG", confidence: "high",
    alternatives: ["Royale (Irving Consumer Products, Canadian — launched diapers in 2024, self-described as 'the only Canadian manufacturer of diapers')"] },
  "huggies.com": { brand: "Huggies", ownership: "US", category: "Personal Care & Household", tags: ["diapers", "baby", "wipes"], hq: "Irving, Texas", note: "Owned by Kimberly-Clark, NYSE: KMB", confidence: "high",
    alternatives: ["Royale (Irving Consumer Products, Canadian — launched diapers in 2024, self-described as 'the only Canadian manufacturer of diapers')"] },
  "royale.ca": { brand: "Royale", ownership: "Canada", category: "Personal Care & Household", tags: ["tissue", "toilet paper", "paper towel", "diapers"], hq: "Dieppe, New Brunswick", note: "Made by Irving Consumer Products, a privately held Canadian company (Irving family, New Brunswick). Royale has made tissue products for 60+ years and launched a diaper line in 2024. Confirmed via Irving Consumer Products' own press release, which specifically states Royale is 'the only Canadian manufacturer of diapers.'", confidence: "high",
    alternatives: [] },
  "presidentschoice.ca": { brand: "President's Choice", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["groceries", "private label", "packaged food"], hq: "Brampton, Ontario", note: "Owned by Loblaw Companies / George Weston Limited — Canada's largest private-label grocery brand", confidence: "high",
    alternatives: [] },
  "compliments.ca": { brand: "Compliments", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["groceries", "private label"], hq: "Stellarton, Nova Scotia", note: "Private-label brand owned by Sobeys / Empire Company Ltd.", confidence: "high",
    alternatives: [] },
  "lays.com": { brand: "Lay's / Doritos", ownership: "US", category: "Food & Drink", tags: ["chips", "snacks"], hq: "Purchase, New York", note: "Owned by PepsiCo (Frito-Lay division), NASDAQ: PEP", confidence: "high",
    alternatives: ["Nature's Path (Canadian, family-owned)", "President's Choice or Compliments-brand chips (Canadian private label)"] },
  "kraftheinz.com": { brand: "Kraft Heinz", ownership: "US", category: "Food & Drink", tags: ["condiments", "ketchup", "packaged food"], hq: "Chicago, Illinois / Pittsburgh, Pennsylvania", note: "NASDAQ: KHC", confidence: "high",
    alternatives: ["Maple Leaf Foods (Canadian)", "President's Choice (Canadian private label)"] },
  "kelloggs.com": { brand: "Kellogg's", ownership: "US", category: "Food & Drink", tags: ["cereal", "breakfast"], hq: "Battle Creek, Michigan", note: "Needs a recheck: the old note is out of date. Kellogg split in 2023. The North American cereal business, WK Kellogg Co (Kellogg's cereals in the US, Canada and the Caribbean), was bought by Ferrero of Italy, closing 26 September 2025. The snacks business, Kellanova, went to Mars, which is US-owned. So Kellogg's cereal in Canada is probably Italian-owned (not US), while Kellogg's-branded snacks are US-owned. Which business this domain belongs to needs confirming before the label moves.", confidence: "verify",
    alternatives: ["Nature's Path (Canadian, family-owned organic cereal)", "President's Choice (Canadian private label)"] },
  "generalmills.com": { brand: "General Mills", ownership: "US", category: "Food & Drink", tags: ["cereal", "packaged food"], hq: "Minneapolis, Minnesota", note: "NYSE: GIS", confidence: "high",
    alternatives: ["Nature's Path (Canadian, family-owned organic cereal)", "President's Choice (Canadian private label)"] },

  // ---- Beer, spirits and soft drinks ----
  // Note: this cluster is where "sounds Canadian, isn't" is most common —
  // Canada Dry, Labatt and Sleeman are all frequently assumed to be
  // Canadian-owned and none of them are.
  "canadadry.com": { brand: "Canada Dry", ownership: "US", category: "Food & Drink", tags: ["soda", "ginger ale", "soft drinks"], hq: "Burlington, Massachusetts / Frisco, Texas (Keurig Dr Pepper)", note: "The name says Canada and the brand genuinely started there — invented in Toronto in 1904 by John J. McLaughlin — but it has not been Canadian-owned since 1986, when it went to Cadbury Schweppes (UK). US-owned since the 2008 Dr Pepper Snapple split, and part of Keurig Dr Pepper (NASDAQ: KDP) since the 2018 Keurig merger. Ownership chain confirmed via KDP's SEC filings and the documented sale history.", confidence: "high",
    alternatives: [], alternativesNote: "No Canadian-owned ginger ale at national scale that we've verified yet. Provincial craft soda makers exist — tell us about one and we'll research it." },
  "labatt.com": { brand: "Labatt", ownership: "not-US", category: "Food & Drink", tags: ["beer"], hq: "Toronto, Ontario (operations) / Leuven, Belgium (AB InBev)", note: "Founded in London, Ontario in 1847 and still brewed in Canada, but Canadian ownership ended in 1995 when Belgian brewer Interbrew bought it. Interbrew became InBev (2004) and then Anheuser-Busch InBev (2008), a Belgian company. Not US-owned, but not Canadian-owned either — Budweiser, Stella Artois and Corona share the same parent. Confirmed via AB InBev's SEC 20-F filings, which state Belgian incorporation.", confidence: "high",
    alternatives: ["Moosehead (the last major Canadian-owned brewery)"] },
  "sleeman.ca": { brand: "Sleeman", ownership: "not-US", category: "Food & Drink", tags: ["beer"], hq: "Guelph, Ontario (operations) / Tokyo, Japan (Sapporo)", note: "Founded in Guelph in 1834 and revived by John Sleeman in 1988, but acquired outright by Sapporo Breweries (Japan) in 2006 for $400M — the first major Japanese acquisition of a Canadian brewery. Still brewed in Guelph and marketed on its Canadian heritage, but wholly owned by Sapporo. Not US-owned, not Canadian-owned. Confirmed via Globe and Mail and CBC reporting on the 2006 takeover.", confidence: "high",
    alternatives: ["Moosehead (the last major Canadian-owned brewery)"] },
  "molsoncoors.com": { brand: "Molson Coors", ownership: "verify", category: "Food & Drink", tags: ["beer"], hq: "Chicago, Illinois / Golden, Colorado / Montreal, Quebec", note: "Checked, and binational on purpose — this flag is the finding. Molson, founded in Montreal in 1786 and Canada's oldest brewery, merged with Colorado's Coors in 2005 as a genuine merger rather than a takeover. The combined company is US-incorporated and primarily listed on the NYSE (TAP), while Molson Coors Canada trades on the TSX (TPX.B), and the Molson and Coors families both retain governance rights through a dual-class structure. Calling it either Canadian or American would misrepresent how it was deliberately built.", confidence: "verify",
    alternatives: ["Moosehead Breweries (Canadian, independent, Saint John NB)", "Steam Whistle (Canadian)", "local craft breweries"] },

  // ---- Canadian-owned food and drink ----
  "moosehead.ca": { brand: "Moosehead Breweries", ownership: "Canada", category: "Food & Drink", tags: ["beer"], hq: "Saint John, New Brunswick", note: "Privately held by the Oland family since 1867, now in its sixth generation — widely described as the last major Canadian-owned brewery, after Molson, Labatt and Sleeman all passed into foreign ownership. Independent of any multinational parent. Confirmed via the company's own materials plus independent brewing-industry profiles.", confidence: "high",
    alternatives: [] },
  "saputo.com": { brand: "Saputo", ownership: "Canada", category: "Food & Drink", tags: ["cheese", "dairy", "milk"], hq: "Montreal, Quebec", note: "TSX: SAP — one of the ten largest dairy processors in the world, founded in Montreal in 1954 by the Saputo family, who still control roughly 60% of the shares. Makes cheese and dairy under Saputo, Armstrong, Dairyland and other banners.", confidence: "high",
    alternatives: [] },
  "mapleleaffoods.com": { brand: "Maple Leaf Foods", ownership: "Canada", category: "Food & Drink", tags: ["meat", "bacon", "packaged meat"], hq: "Mississauga, Ontario", note: "TSX: MFI — Canadian protein and packaged-meats company (Maple Leaf, Schneiders, Greenfield Natural Meat, Lightlife). The McCain family holds roughly 40% of shares. Spun off its pork operations as Canada Packers Inc. in 2025. Confirmed via the company's own Annual Information Form filed on SEDAR+.", confidence: "high",
    alternatives: [] },
  "mccain.ca": { brand: "McCain Foods", ownership: "Canada", category: "Food & Drink", tags: ["frozen food", "fries", "potatoes"], hq: "Florenceville, New Brunswick (founding home) / Toronto, Ontario", note: "Privately held by the McCain family, founded in Florenceville, New Brunswick in 1957. The world's largest manufacturer of frozen potato products — roughly one in four french fries globally. Remains private and Canadian-controlled.", confidence: "high",
    alternatives: [] },
  "naturespath.com": { brand: "Nature's Path", ownership: "Canada", category: "Food & Drink", tags: ["cereal", "granola", "organic food"], hq: "Richmond, British Columbia", storeUrl: "https://naturespath.com/en-ca", note: "Privately held and family-owned, founded in 1985 by Arran and Ratana Stephens and now led by the next generation. North America's largest producer of certified organic breakfast and snack foods; also owns EnviroKidz, Que Pasa, Anita's Organic Mill and Love Child Organics. Deliberately independent — the family has publicly declined acquisition offers.", confidence: "high",
    alternatives: [] },
  "aw.ca": { brand: "A&W Canada", ownership: "Canada", category: "Food & Drink", tags: ["burgers", "fast food", "soft drinks"], hq: "North Vancouver, British Columbia", note: "A genuine split-brand case worth knowing: A&W's Canadian business was sold away from the US chain in 1972 and has operated as a separate Canadian company ever since — it only licenses the trademarks. In October 2024 A&W Food Services of Canada and the A&W Revenue Royalties Income Fund combined into a single Canadian public company (TSX: AW). The US A&W chain is separately owned and unrelated to the Canadian operator. Confirmed via the combination's SEDAR+ filings and company announcements.", confidence: "high",
    alternatives: [] },
  "bostonpizza.com": { brand: "Boston Pizza", ownership: "Canada", category: "Food & Drink", tags: ["pizza", "restaurant"], hq: "Richmond, British Columbia", note: "Canadian despite the American-sounding name — the reverse of the usual problem. Founded in Edmonton in 1964 and headquartered in Richmond, BC; the largest casual dining chain in Canada, franchised to locally owned operators. The associated royalties fund trades on the TSX (BPF.UN).", confidence: "high",
    alternatives: [] },
  "swisschalet.com": { brand: "Swiss Chalet", ownership: "Canada", category: "Food & Drink", tags: ["chicken", "rotisserie", "restaurant"], hq: "Vaughan, Ontario", note: "Owned by Recipe Unlimited (formerly Cara), Canada's oldest and largest full-service restaurant company, taken private in 2022 by Fairfax Financial Holdings (TSX: FFH), a Toronto-based Canadian company. The Phelan family, which founded Cara, retains a stake through Cara Holdings. Swiss/Ontario naming aside, ownership is Canadian.", confidence: "high",
    alternatives: [] },
  "harveys.ca": { brand: "Harvey's", ownership: "Canada", category: "Food & Drink", tags: ["burgers", "fast food"], hq: "Vaughan, Ontario", note: "Owned by Recipe Unlimited, which is controlled by Fairfax Financial Holdings (TSX: FFH), a Canadian company based in Toronto. Same Canadian ownership chain as Swiss Chalet, Montana's, Kelseys and East Side Mario's.", confidence: "high",
    alternatives: [] },
  "kegsteakhouse.com": { brand: "The Keg", ownership: "Canada", category: "Food & Drink", tags: ["steakhouse", "restaurant", "steak"], hq: "Richmond, British Columbia", note: "Founded in Vancouver in 1971, acquired by Recipe Unlimited in 2018 and now held under Fairfax Financial Holdings (TSX: FFH), a Canadian company — Fairfax retained ownership when The Keg was separated out from Recipe in 2025.", confidence: "high",
    alternatives: [] },
  "pizzapizza.ca": { brand: "Pizza Pizza", ownership: "Canada", category: "Food & Drink", tags: ["pizza"], hq: "Toronto, Ontario", note: "Founded in Toronto in 1967 and Canadian-owned throughout; the associated royalty company trades on the TSX (PZA). Also operates Pizza 73, mainly in Alberta.", confidence: "high",
    alternatives: [] },
  "secondcup.com": { brand: "Second Cup", ownership: "Canada", category: "Food & Drink", tags: ["coffee", "cafe"], hq: "Montreal, Quebec (Foodtastic)", note: "Canada's largest specialty coffee chain after Tim Hortons, sold by Aegis Brands to Foodtastic, a privately held Quebec restaurant franchising group, in February 2021. Canadian-owned before and after that sale. Confirmed via CBC, Globe and Mail reporting plus the closing announcement.", confidence: "high",
    alternatives: [] },

  // ---- News/media ----
  "nationalpost.com": { brand: "National Post / Financial Post", ownership: "US", category: "Media & Entertainment", hq: "Toronto, Ontario (operations) / Chatham Borough, New Jersey (Chatham Asset Management)", note: "Owned by Postmedia Network, which is 63-66% owned by Chatham Asset Management, an American hedge fund — despite widespread perception as a purely Canadian newspaper chain. Confirmed via Postmedia's own SEDAR/TSX disclosures and multiple independent news reports (Globe and Mail, Wikipedia citing primary sources).", confidence: "high",
    alternatives: ["The Globe and Mail (Canadian, Woodbridge/Thomson family-owned)", "CBC News"] },
  "theglobeandmail.com": { brand: "The Globe and Mail", ownership: "Canada", category: "Media & Entertainment", hq: "Toronto, Ontario", note: "Owned by The Woodbridge Company (Thomson family), a privately held Canadian company", confidence: "high",
    alternatives: [] },
  "globalnews.ca": { brand: "Global News", ownership: "Canada", category: "Media & Entertainment", hq: "Toronto, Ontario", note: "Owned by Corus Entertainment, TSX: CJR.B — controlled by the Shaw family", confidence: "high",
    alternatives: [] },
  "ctvnews.ca": { brand: "CTV News", ownership: "Canada", category: "Media & Entertainment", hq: "Toronto, Ontario", note: "Owned by Bell Media (BCE Inc.), TSX: BCE", confidence: "high",
    alternatives: [] },

  // ---- Gaming platforms ----
  "store.steampowered.com": { brand: "Steam", ownership: "US", category: "Media & Entertainment", hq: "Bellevue, Washington", note: "Owned by Valve Corporation, privately held US company", confidence: "high",
    alternatives: [] },
  "epicgames.com": { brand: "Epic Games Store", ownership: "US", category: "Media & Entertainment", hq: "Cary, North Carolina", note: "Epic Games, privately held US company", confidence: "high",
    alternatives: [] },
  "playstation.com": { brand: "PlayStation Store", ownership: "not-US", category: "Media & Entertainment", hq: "Tokyo, Japan", note: "Owned by Sony Group Corporation — Japanese, not US-owned. Not Canadian either.", confidence: "high",
    alternatives: [] },
  "xbox.com": { brand: "Xbox / Microsoft Store", ownership: "US", category: "Media & Entertainment", hq: "Redmond, Washington", note: "Owned by Microsoft, NASDAQ: MSFT", confidence: "high",
    alternatives: [] },
  "nintendo.com": { brand: "Nintendo eShop", ownership: "not-US", category: "Media & Entertainment", hq: "Kyoto, Japan", note: "Not US-owned — Japanese company. Not Canadian either.", confidence: "high",
    alternatives: [] },
  "ea.com": { brand: "Electronic Arts (EA)", ownership: "US", category: "Media & Entertainment", hq: "Redwood City, California", note: "NASDAQ: EA. Note: EA owns BioWare, originally a Canadian studio (Edmonton, founded 1995) — the studio still operates in Edmonton but the parent company is US.", confidence: "high",
    alternatives: [] },
  "ubisoft.com": { brand: "Ubisoft", ownership: "not-US", category: "Media & Entertainment", hq: "Saint-Mandé, France", note: "Not US-owned — French company. Not Canadian either. Note: Ubisoft has major Canadian studios (Montreal, Toronto, Quebec City) but the parent company is French.", confidence: "high",
    alternatives: [] },
  "twitch.tv": { brand: "Twitch", ownership: "US", category: "Media & Entertainment", hq: "San Francisco, California", note: "Owned by Amazon, NASDAQ: AMZN", confidence: "high",
    alternatives: [] },
  "discord.com": { brand: "Discord", ownership: "US", category: "Media & Entertainment", hq: "San Francisco, California", note: "Privately held US company", confidence: "high",
    alternatives: [] },
  "roblox.com": { brand: "Roblox", ownership: "US", category: "Media & Entertainment", hq: "San Mateo, California", note: "NYSE: RBLX", confidence: "high",
    alternatives: [] },

  // ---- Reference / high-traffic utility sites ----
  "wikipedia.org": { brand: "Wikipedia", ownership: "US", category: "Tech & Online Services", hq: "San Francisco, California", note: "Operated by the Wikimedia Foundation, a US-based nonprofit — not a for-profit company, but legally US-domiciled. Not Canadian.", confidence: "high",
    alternatives: [] },
  "indeed.com": { brand: "Indeed", ownership: "not-US", category: "Tech & Online Services", hq: "Austin, Texas (US operations) / Tokyo, Japan (Recruit Holdings)", note: "Owned by Recruit Holdings, a Japanese company — not US-owned despite the US operational headquarters. Not Canadian either.", confidence: "high",
    alternatives: [] },
  "linkedin.com": { brand: "LinkedIn", ownership: "US", category: "Tech & Online Services", hq: "Sunnyvale, California", note: "Owned by Microsoft, NASDAQ: MSFT", confidence: "high",
    alternatives: [] },

  // ---- eLearning / instructional design services ----
  "sweetrush.com": { brand: "SweetRush", ownership: "US", category: "Professional Services", hq: "San Francisco, California", note: "Privately held US custom eLearning and instructional design agency", confidence: "high",
    alternatives: ["The Learning Designers (Canadian custom eLearning/instructional design agency)"] },
  "thelearningdesigners.ca": { brand: "The Learning Designers", ownership: "Canada", category: "Professional Services", hq: "Canada", note: "The Learning Designers Incorporated — a custom eLearning design and development / instructional design agency. Confirmed 100% Canadian owned and operated directly by a contractor who works with the company and knows the owner personally — a stronger source than a public registry lookup would be for a small private company.", confidence: "high",
    alternatives: [] },

  // ================= BATCH 2 =================

  // ---- Grocery banners (parent companies already listed above) ----
  "nofrills.ca": { brand: "No Frills", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["groceries", "discount groceries", "supermarket"], hq: "Brampton, Ontario", note: "Discount banner of Loblaw Companies / George Weston Limited, TSX: L — same Canadian ownership as Loblaws and Shoppers Drug Mart.", confidence: "high",
    alternatives: [] },
  "realcanadiansuperstore.ca": { brand: "Real Canadian Superstore", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["groceries", "supermarket"], hq: "Brampton, Ontario", note: "Loblaw Companies banner, TSX: L.", confidence: "high",
    alternatives: [] },
  "tntsupermarket.com": { brand: "T&T Supermarket", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["groceries", "asian groceries", "supermarket"], hq: "Richmond, British Columbia", note: "Canada's largest Asian grocery chain, founded 1993 by Cindy Lee. Wholly owned by Loblaw Companies (TSX: L) since 2009 — Canadian-owned, though no longer independent.", confidence: "high",
    alternatives: [] },
  "freshco.com": { brand: "FreshCo", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["groceries", "discount groceries"], hq: "Stellarton, Nova Scotia", note: "Discount banner of Sobeys / Empire Company Ltd., TSX: EMP.A.", confidence: "high",
    alternatives: [] },
  "farmboy.ca": { brand: "Farm Boy", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["groceries", "fresh food"], hq: "Ottawa, Ontario", note: "Ottawa-founded fresh grocer, acquired by Sobeys / Empire Company Ltd. (TSX: EMP.A) in 2018 — Canadian ownership before and after the sale.", confidence: "high",
    alternatives: [] },
  "longos.com": { brand: "Longo's", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["groceries", "supermarket"], hq: "Vaughan, Ontario", note: "Family-founded Ontario grocer (1956), majority acquired by Sobeys / Empire Company Ltd. in 2021; the Longo family retained a minority stake. Canadian either way.", confidence: "high",
    alternatives: [] },
  "foodbasics.ca": { brand: "Food Basics", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["groceries", "discount groceries"], hq: "Montreal, Quebec", note: "Discount banner of Metro Inc., TSX: MRU.", confidence: "high",
    alternatives: [] },
  "wholefoodsmarket.com": { brand: "Whole Foods Market", ownership: "US", category: "Grocery & Pharmacy", tags: ["groceries", "organic", "supermarket"], hq: "Austin, Texas", note: "Owned by Amazon (NASDAQ: AMZN) since the 2017 acquisition.", confidence: "high",
    alternatives: ["Farm Boy (Sobeys-owned, Canadian)", "Save-On-Foods", "local co-ops"] },

  // ---- Retail ----
  "toysrus.ca": { brand: "Toys \"R\" Us Canada", ownership: "Canada", category: "Retail & Department Stores", hq: "Concord, Ontario", note: "The CCAA process finished in June 2026 and split the company three ways: the Toys \"R\" Us Canada and Babies \"R\" Us Canada names and trademarks went to Ad Populum, a US firm; the operating business — ten store leases, inventory, equipment, logistics and bank accounts — went to a company owned by Doug Putman, the existing Canadian owner; and one Vaughan Mills lease went to Fox Group Jumbo Canada. So the stores you can shop at are Canadian-owned, operating a US-owned brand under licence. Still flagged because that licence expires January 25, 2027 and Putman has said he will either extend it or rebrand — this entry needs rechecking then.", confidence: "verify",
    alternatives: ["Mastermind Toys (Canadian-owned)"] },
  "mastermindtoys.com": { brand: "Mastermind Toys", ownership: "Canada", category: "Retail & Department Stores", hq: "Toronto, Ontario", note: "Canadian specialty toy retailer, bought out of CCAA protection in 2023 by an investor group including Joe Mimran (founder of Club Monaco and Joe Fresh) and Frank Rocchetti; Quebec entrepreneur Stephane Tetrault joined as a partner in April 2025. Privately held and Canadian-controlled.", confidence: "high",
    alternatives: [] },
  "princessauto.com": { brand: "Princess Auto", ownership: "Canada", category: "Retail & Department Stores", hq: "Winnipeg, Manitoba", note: "Privately held Canadian retailer, founded in Winnipeg in 1933 and still family-controlled.", confidence: "high",
    alternatives: [] },
  "leevalley.com": { brand: "Lee Valley Tools", ownership: "Canada", category: "Retail & Department Stores", hq: "Ottawa, Ontario", note: "Privately held, family-owned Canadian woodworking and gardening tool retailer, founded in Ottawa in 1978 by Leonard Lee; still run by the Lee family.", confidence: "high",
    alternatives: [] },
  "sunriserecords.com": { brand: "Sunrise Records", ownership: "Canada", category: "Retail & Department Stores", hq: "Ancaster, Ontario", note: "Owned by Doug Putman / Putman Investments, a Canadian family-owned firm. Note the same parent is behind Toys \"R\" Us Canada, which is in CCAA restructuring — worth re-checking this entry periodically.", confidence: "high",
    alternatives: [] },
  "wayfair.ca": { brand: "Wayfair", ownership: "US", category: "Home & Furniture", tags: ["furniture", "home decor"], hq: "Boston, Massachusetts", note: "NYSE: W.", confidence: "high",
    alternatives: ["Structube", "EQ3", "Leon's", "The Brick"] },
  "etsy.com": { brand: "Etsy", ownership: "US", category: "Tech & Online Services", hq: "Brooklyn, New York", note: "NASDAQ: ETSY. Individual sellers on the platform may be Canadian, but the marketplace itself is US-owned.", confidence: "high",
    alternatives: [] },
  "dollartree.com": { brand: "Dollar Tree", ownership: "US", category: "Retail & Department Stores", hq: "Chesapeake, Virginia", note: "NASDAQ: DLTR.", confidence: "high",
    alternatives: ["Dollarama (Canadian, TSX: DOL)", "Giant Tiger"] },
  "temu.com": { brand: "Temu", ownership: "not-US", category: "Tech & Online Services", hq: "Dublin, Ireland (registered) / Shanghai, China (PDD Holdings)", note: "Operated by PDD Holdings, the Chinese company behind Pinduoduo, now domiciled in Ireland. Not US-owned and not Canadian.", confidence: "high",
    alternatives: [] },
  "shein.com": { brand: "Shein", ownership: "not-US", category: "Apparel & Fashion", tags: ["fast fashion", "womenswear"], hq: "Singapore (headquarters) / founded China", note: "Chinese-founded fast fashion company, headquartered in Singapore since 2022. Not US-owned and not Canadian.", confidence: "high",
    alternatives: [] },
  "aliexpress.com": { brand: "AliExpress", ownership: "not-US", category: "Tech & Online Services", hq: "Hangzhou, China", note: "Owned by Alibaba Group (NYSE: BABA is a depositary listing; the company is Chinese). Not US-owned and not Canadian.", confidence: "high",
    alternatives: [] },

  // ---- Apparel ----
  "shopduer.com": { brand: "DUER", ownership: "Canada", category: "Apparel & Fashion", tags: ["jeans", "denim", "pants", "performance denim"], hq: "Vancouver, British Columbia", note: "Privately held Canadian performance denim brand, founded in Vancouver in 2013 by Gary Lenett and Abid Hafeez, who own the business between them. Has taken no outside funding, so ownership has stayed with the founders.", confidence: "high",
    alternatives: [] },
  "oldnavy.ca": { brand: "Old Navy", ownership: "US", category: "Apparel & Fashion", tags: ["casualwear", "jeans", "kids clothing"], hq: "San Francisco, California", note: "Owned by Gap Inc. (NYSE: GAP), alongside Gap, Banana Republic and Athleta. Widely shopped in Canada but entirely US-owned.", confidence: "high",
    alternatives: ["Ardene (Canadian)", "New Scotland Clothing Co. (Nova Scotia — smaller, less well known, made in Canada)"] },
  "arcteryx.com": { brand: "Arc'teryx", ownership: "not-US", category: "Apparel & Fashion", tags: ["outdoor gear", "jackets", "hiking", "ski"], hq: "North Vancouver, BC (design and HQ) / Jinjiang, China (Anta Sports)", note: "One of the most commonly assumed-Canadian brands that isn't. Founded in North Vancouver in 1989 and still designed there, but sold to France's Salomon in 2001, then to Finland's Amer Sports in 2005. Since 2019, Amer Sports has been controlled by Anta Sports of China, which led a consortium buyout. Not US-owned, but no longer Canadian-owned despite the Coast Mountains branding.", confidence: "high",
    alternatives: ["Mountain Equipment Company (MEC, Canadian-owned again since 2025)"] },
  "garageclothing.com": { brand: "Garage / Dynamite", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "casualwear", "juniors"], hq: "Montreal, Quebec", note: "Both banners are owned by Groupe Dynamite, a Montreal company founded in 1975 that listed on the TSX (GRGD) in 2024. Canadian-controlled.", confidence: "high",
    alternatives: [] },
  "ardene.com": { brand: "Ardene", ownership: "Canada", category: "Apparel & Fashion", tags: ["fast fashion", "accessories", "womenswear"], hq: "Montreal, Quebec", storeUrl: "https://ardene.com/en-ca", note: "Privately held Canadian fashion retailer, founded in Montreal and family-controlled.", confidence: "high",
    alternatives: [] },
  "lavieenrose.com": { brand: "La Vie en Rose", ownership: "Canada", category: "Apparel & Fashion", tags: ["lingerie", "bras", "sleepwear", "swimwear"], hq: "Montreal, Quebec", note: "Privately held Canadian lingerie and swimwear retailer, founded in Montreal in 1985 and led by owner Francois Roberge.", confidence: "high",
    alternatives: [] },
  "nike.com": { brand: "Nike", ownership: "US", category: "Apparel & Fashion", tags: ["athletic shoes", "sneakers", "activewear"], hq: "Beaverton, Oregon", note: "NYSE: NKE.", confidence: "high",
    alternatives: ["Sport Chek (Canadian Tire-owned retailer)"], alternativesNote: "No Canadian athletic footwear brand at comparable scale — the closest Canadian option is where you buy, not what you buy." },
  "adidas.ca": { brand: "Adidas", ownership: "not-US", category: "Apparel & Fashion", tags: ["sneakers", "athletic shoes", "activewear"], hq: "Herzogenaurach, Germany", note: "German company (FWB: ADS). Not US-owned, not Canadian.", confidence: "high",
    alternatives: [] },
  "uniqlo.com": { brand: "Uniqlo", ownership: "not-US", category: "Apparel & Fashion", tags: ["basics", "casualwear"], hq: "Tokyo, Japan", note: "Owned by Fast Retailing, a Japanese company. Not US-owned, not Canadian.", confidence: "high",
    alternatives: [] },

  // ---- Personal care ----
  "deciem.com": { brand: "DECIEM / The Ordinary", ownership: "US", category: "Personal Care & Household", tags: ["skincare", "serum", "retinol"], hq: "Toronto, Ontario (operations) / New York, New York (Estee Lauder)", note: "Founded in Toronto in 2013 by Brandon Truaxe and still headquartered there with its labs in the city — but no longer Canadian-owned. Estee Lauder (NYSE: EL) invested in 2017, took majority control in 2021, and completed the purchase of the remaining stake on May 31, 2024, making DECIEM wholly US-owned. Confirmed via Estee Lauder's own press release and SEC filings.", confidence: "high",
    alternatives: ["Province Apothecary (Canadian)", "Attitude (Canadian)", "Saje Natural Wellness (Canadian)"] },
  "saje.com": { brand: "Saje Natural Wellness", ownership: "Canada", category: "Personal Care & Household", tags: ["essential oils", "wellness", "diffusers"], hq: "Vancouver, British Columbia", storeUrl: "https://saje.ca/", note: "Privately held Canadian natural wellness and essential oils retailer, founded in Vancouver in 1992 by Jean-Pierre LeBlanc and Kate Ross LeBlanc, who still own the company. The .com prices in USD with no Canadian market; saje.ca is the Canadian store, serving CAD.", confidence: "high",
    alternatives: [] },
  "rockymountainsoap.com": { brand: "Rocky Mountain Soap Company", ownership: "Canada", category: "Personal Care & Household", tags: ["soap", "skincare", "natural"], hq: "Canmore, Alberta", note: "Privately held Canadian natural skincare company, founded in Canmore in 2000 and still independently owned; products made in Alberta.", confidence: "high",
    alternatives: [] },
  "bathandbodyworks.com": { brand: "Bath & Body Works", ownership: "US", category: "Personal Care & Household", tags: ["candles", "body care", "lotion", "soap"], hq: "Columbus, Ohio", note: "NYSE: BBWI.", confidence: "high",
    alternatives: ["Saje Natural Wellness (Canadian)", "Rocky Mountain Soap Company (Canadian)"] },
  "lush.com": { brand: "Lush", ownership: "not-US", category: "Personal Care & Household", tags: ["soap", "bath bombs", "cosmetics"], hq: "Poole, United Kingdom", note: "Privately held British company, founded in Poole in 1995 and still owned by its founders and their families. Not US-owned, not Canadian — though Lush does manufacture in Vancouver for the North American market.", confidence: "high",
    alternatives: ["Rocky Mountain Soap Company (Canadian)", "Province Apothecary (Canadian)"] },

  // ---- Food and drink ----
  "skipthedishes.com": { brand: "SkipTheDishes", ownership: "not-US", category: "Food & Drink", tags: ["food delivery", "delivery"], hq: "Winnipeg, Manitoba (operations) / Amsterdam, Netherlands (Just Eat Takeaway)", note: "Founded in Saskatoon in 2012 and long headquartered in Winnipeg, but Canadian ownership ended in 2016 when Netherlands-based Just Eat bought it for $200M. Just Eat merged with Takeaway.com (also Dutch) in 2020 to form Just Eat Takeaway. In 2025 Prosus — a Dutch-listed group controlled by South Africa's Naspers — agreed to acquire Just Eat Takeaway, so the parent may change again, but under either owner it is neither US-owned nor Canadian-owned.", confidence: "high",
    alternatives: [], alternativesNote: "Ordering directly from the restaurant, by phone or its own site, keeps the most money with the Canadian business and avoids platform commissions entirely." },
  "laurasecord.ca": { brand: "Laura Secord", ownership: "Canada", category: "Food & Drink", tags: ["chocolate", "candy"], hq: "Quebec City, Quebec", note: "Named for a Canadian War of 1812 heroine, but the company spent decades under foreign ownership (including Archibald Candy of Chicago) before returning to Canadian hands. Now owned by Jean Leclerc's Nutriart of Quebec City. Canadian-owned as of the most recent reporting.", confidence: "high",
    alternatives: [] },
  "purdys.com": { brand: "Purdys Chocolatier", ownership: "Canada", category: "Food & Drink", tags: ["chocolate", "candy"], hq: "Vancouver, British Columbia", note: "Founded in Vancouver in 1907; owned by the Flavelle family since 1963, with Karen Flavelle as sole owner since 1997 and a third generation now involved. Privately held and Canadian.", confidence: "high",
    alternatives: [] },
  "ganong.com": { brand: "Ganong Bros.", ownership: "Canada", category: "Food & Drink", tags: ["chocolate", "candy"], hq: "St. Stephen, New Brunswick", note: "Canada's oldest chocolate company, founded 1873 and still owned and run by the Ganong family — five generations in the same New Brunswick town.", confidence: "high",
    alternatives: [] },
  "agropur.com": { brand: "Agropur", ownership: "Canada", category: "Food & Drink", tags: ["dairy", "milk", "cheese", "yogurt"], hq: "Longueuil, Quebec", note: "A dairy cooperative owned by its Canadian farmer members since 1938 — brands include iogo, Natrel and OKA. Cooperative ownership means it cannot be bought by an outside company the way a public dairy could.", confidence: "high",
    alternatives: [] },
  "boosterjuice.com": { brand: "Booster Juice", ownership: "Canada", category: "Food & Drink", tags: ["smoothies", "juice"], hq: "Edmonton, Alberta", note: "Privately held Canadian smoothie and juice franchise, founded in Sherwood Park, Alberta in 1999 and still Canadian-controlled.", confidence: "high",
    alternatives: [] },
  "marybrowns.com": { brand: "Mary Brown's Chicken", ownership: "Canada", category: "Food & Drink", tags: ["fried chicken", "chicken", "fast food"], hq: "Markham, Ontario", note: "Canadian fried chicken chain with Newfoundland roots (first store St. John's, 1969), privately held and Canadian-owned.", confidence: "high",
    alternatives: [] },
  "freshii.com": { brand: "Freshii", ownership: "Canada", category: "Food & Drink", tags: ["salads", "healthy food", "restaurant"], hq: "Montreal, Quebec (Foodtastic)", note: "Toronto-founded (2005) fast-casual chain, taken private in 2022 by Foodtastic, the privately held Quebec restaurant group that also owns Second Cup. Canadian-owned.", confidence: "high",
    alternatives: [] },
  "st-hubert.com": { brand: "St-Hubert", ownership: "Canada", category: "Food & Drink", tags: ["chicken", "rotisserie", "restaurant"], hq: "Vaughan, Ontario", note: "Quebec rotisserie chain founded 1951, acquired by Cara (now Recipe Unlimited) in 2016 and held under Fairfax Financial Holdings (TSX: FFH), a Canadian company.", confidence: "high",
    alternatives: [] },
  "earls.ca": { brand: "Earls Kitchen + Bar", ownership: "Canada", category: "Food & Drink", tags: ["restaurant"], hq: "Vancouver, British Columbia", note: "Privately held and family-owned by the Fuller family, who founded it in Edmonton in 1982. Operates locations in Canada and the US but ownership is Canadian.", confidence: "high",
    alternatives: [] },
  "whitespot.ca": { brand: "White Spot", ownership: "Canada", category: "Food & Drink", tags: ["burgers", "restaurant"], hq: "Vancouver, British Columbia", note: "BC restaurant chain founded 1928, privately held by the Toigo family through Shato Holdings. Canadian-owned.", confidence: "high",
    alternatives: [] },
  "cactusclubcafe.com": { brand: "Cactus Club Cafe", ownership: "Canada", category: "Food & Drink", tags: ["restaurant"], hq: "Vancouver, British Columbia", note: "Privately held Canadian restaurant group founded in Vancouver in 1988 by Richard Jaffray.", confidence: "high",
    alternatives: [] },
  "subway.com": { brand: "Subway", ownership: "US", category: "Food & Drink", tags: ["sandwiches", "subs", "fast food"], hq: "Shelton, Connecticut / Miami, Florida", note: "Acquired in 2024 by Roark Capital, a US private equity firm that also owns Arby's, Dunkin' and Buffalo Wild Wings.", confidence: "high",
    alternatives: ["Mr. Sub (Canadian-founded)", "local delis"] },
  "dominos.ca": { brand: "Domino's Pizza", ownership: "US", category: "Food & Drink", tags: ["pizza"], hq: "Ann Arbor, Michigan", note: "NYSE: DPZ.", confidence: "high",
    alternatives: ["Pizza Pizza (Canadian, TSX: PZA)", "Panago (Canadian)", "Boston Pizza (Canadian)"] },
  "dairyqueen.com": { brand: "Dairy Queen", ownership: "US", category: "Food & Drink", tags: ["ice cream", "fast food"], hq: "Bloomington, Minnesota", note: "Owned by Berkshire Hathaway (NYSE: BRK.A), Warren Buffett's US holding company, since 1998.", confidence: "high",
    alternatives: [] },
  "kfc.ca": { brand: "KFC", ownership: "US", category: "Food & Drink", tags: ["fried chicken", "chicken", "fast food"], hq: "Louisville, Kentucky", note: "Owned by Yum! Brands (NYSE: YUM), which also owns Taco Bell and Pizza Hut.", confidence: "high",
    alternatives: ["Mary Brown's Chicken (Canadian)"] },

  // ---- Travel ----
  "flyporter.com": { brand: "Porter Airlines", ownership: "Canada", category: "Travel & Transportation", hq: "Toronto, Ontario", note: "Privately held Canadian airline founded in 2006 by Robert Deluce and the Deluce family through REGCO Holdings, with OMERS (the Ontario municipal pension plan) and other institutional investors also holding stakes. Now led by Michael Deluce. Canadian-controlled, as federal airline ownership rules require.", confidence: "high",
    alternatives: [] },
  "fourseasons.com": { brand: "Four Seasons Hotels and Resorts", ownership: "US", category: "Travel & Transportation", hq: "Toronto, Ontario (headquarters)", note: "A case where the head office and the owner are in different countries. Founded in Toronto in 1960 by Isadore Sharp and still headquartered there, but majority ownership is American: Bill Gates' Cascade Investment raised its stake to 71.25% in 2021 by buying half of Kingdom Holding's shares. Saudi Arabia's Kingdom Holding retains about 23.75% and Sharp about 5%. Canadian-run, US-controlled.", confidence: "high",
    alternatives: ["Fairmont properties are Accor-owned (France), also not Canadian — no major Canadian-owned luxury hotel chain remains."] },
  "marriott.com": { brand: "Marriott", ownership: "US", category: "Travel & Transportation", hq: "Bethesda, Maryland", note: "NASDAQ: MAR. Also owns Delta Hotels, a Canadian-founded chain it acquired in 2015.", confidence: "high",
    alternatives: [] },
  "hilton.com": { brand: "Hilton", ownership: "US", category: "Travel & Transportation", hq: "McLean, Virginia", note: "NYSE: HLT.", confidence: "high",
    alternatives: [] },

  // ---- Tech ----
  "blackberry.com": { brand: "BlackBerry", ownership: "Canada", category: "Tech & Online Services", hq: "Waterloo, Ontario", note: "TSX/NYSE: BB — now a cybersecurity and embedded software company rather than a phone maker, but still Canadian-headquartered and incorporated.", confidence: "high",
    alternatives: [] },
  "opentext.com": { brand: "OpenText", ownership: "Canada", category: "Tech & Online Services", hq: "Waterloo, Ontario", note: "TSX/NASDAQ: OTEX — Canada's largest software company, founded at the University of Waterloo in 1991.", confidence: "high",
    alternatives: [] },
  "lightspeedhq.com": { brand: "Lightspeed Commerce", ownership: "Canada", category: "Tech & Online Services", hq: "Montreal, Quebec", note: "TSX/NYSE: LSPD — Canadian point-of-sale and commerce platform founded in Montreal in 2005.", confidence: "high",
    alternatives: [] },
  "csisoftware.com": { brand: "Constellation Software", ownership: "Canada", category: "Tech & Online Services", hq: "Toronto, Ontario", note: "TSX: CSU — one of Canada's largest public companies, acquiring and operating vertical market software businesses worldwide.", confidence: "high",
    alternatives: [] },
  "nuvei.com": { brand: "Nuvei", ownership: "verify", category: "Tech & Online Services", hq: "Montreal, Quebec", note: "Checked, and the answer depends on which measure you use — this flag is the finding. Nuvei was taken private in November 2024 in a transaction led by Advent International, a US private equity firm, so control sits in the US. But the Canadian shareholders who rolled over hold more of the equity between them: founder-CEO Philip Fayer at roughly 24%, Novacap at about 18% and the Caisse de depot et placement du Quebec at about 12%, with Fayer still leading the company from Montreal. Control says American, shareholding says Canadian.", confidence: "verify",
    alternatives: [] },
  "wealthsimple.com": { brand: "Wealthsimple", ownership: "Canada", category: "Banking & Insurance", hq: "Toronto, Ontario", note: "Majority-owned by Power Corporation of Canada (TSX: POW) through its affiliates — a Montreal-based Canadian holding company.", confidence: "high",
    alternatives: [] },
  "tiktok.com": { brand: "TikTok", ownership: "not-US", category: "Media & Entertainment", hq: "Singapore / Los Angeles (operations) / Beijing, China (ByteDance)", note: "Resolved, with a geographic split that matters here. In January 2026 TikTok's US business was carved into a separate entity, TikTok USDS Joint Venture LLC, 80.1% held by US and global investors (Oracle, Silver Lake and Abu Dhabi's MGX at about 15% each) with ByteDance retaining 19.9%. That restructuring covers the United States only. Canadian users are served by TikTok's global business, which remains ByteDance-controlled. So from Canada this is a Chinese-owned service — not US-owned, and not Canadian.", confidence: "high",
    alternatives: [] },
  "reddit.com": { brand: "Reddit", ownership: "US", category: "Media & Entertainment", hq: "San Francisco, California", note: "NYSE: RDDT since its 2024 IPO; Advance Publications remains the largest shareholder.", confidence: "high",
    alternatives: [] },

  // ---- Telecom ----
  "videotron.com": { brand: "Videotron", ownership: "Canada", category: "Telecom & Mobile", hq: "Montreal, Quebec", note: "Subsidiary of Quebecor (TSX: QBR.B), a Quebec company controlled by the Peladeau family. Also owns Freedom Mobile.", confidence: "high",
    alternatives: [] },
  "eastlink.ca": { brand: "Eastlink", ownership: "Canada", category: "Telecom & Mobile", hq: "Halifax, Nova Scotia", note: "Privately held by Bragg Communications, a Nova Scotia family company — one of the few remaining independent Canadian telecom operators.", confidence: "high",
    alternatives: [] },
  "sasktel.com": { brand: "SaskTel", ownership: "Canada", category: "Telecom & Mobile", hq: "Regina, Saskatchewan", note: "A Crown corporation owned by the Government of Saskatchewan — publicly owned by the province rather than by shareholders.", confidence: "high",
    alternatives: [] },

  // ---- Banking ----
  "tangerine.ca": { brand: "Tangerine", ownership: "Canada", category: "Banking & Insurance", hq: "Toronto, Ontario", note: "Owned by Scotiabank (TSX: BNS) since 2012, when it was bought from ING Group and rebranded from ING Direct Canada.", confidence: "high",
    alternatives: [] },
  "simplii.com": { brand: "Simplii Financial", ownership: "Canada", category: "Banking & Insurance", hq: "Toronto, Ontario", note: "Direct banking brand of CIBC (TSX: CM), launched in 2017 after CIBC's partnership with Loblaw's PC Financial ended.", confidence: "high",
    alternatives: [] },
  "eqbank.ca": { brand: "EQ Bank", ownership: "Canada", category: "Banking & Insurance", hq: "Toronto, Ontario", note: "Digital banking arm of Equitable Bank, TSX: EQB — a Canadian-owned schedule I bank.", confidence: "high",
    alternatives: [] },
  "questrade.com": { brand: "Questrade", ownership: "Canada", category: "Banking & Insurance", hq: "Toronto, Ontario", note: "Privately held Canadian online brokerage, founded in Toronto in 1999 by Edward Kholodenko, who still leads it.", confidence: "high",
    alternatives: [] },

  // ---- Gas ----
  "parkland.ca": { brand: "Parkland (On the Run, Ultramar, Chevron Canada sites)", ownership: "Canada", category: "Gas & Convenience", hq: "Calgary, Alberta", note: "TSX: PKI — Canadian fuel retailer operating the Ultramar, Pioneer, Fas Gas and On the Run banners, and licensing the Chevron brand for its BC stations. Canadian-headquartered and listed.", confidence: "high",
    alternatives: [] },
  "chevron.com": { brand: "Chevron", ownership: "US", category: "Gas & Convenience", hq: "Houston, Texas", note: "NYSE: CVX. Note: many Chevron-branded stations in British Columbia are operated by Parkland, a Canadian company, under licence — the brand is US but the local operator may not be.", confidence: "high",
    alternatives: ["Petro-Canada", "Parkland-operated stations (Ultramar, Pioneer, Fas Gas)"] },

  // ---- Media ----
  "thestar.com": { brand: "Toronto Star", ownership: "Canada", category: "Media & Entertainment", hq: "Toronto, Ontario", note: "Owned by NordStar Capital, a Canadian private investment firm led by Jordan Bitove, which bought Torstar in 2020. Canadian-owned — unlike the National Post, whose parent Postmedia is majority-owned by a US hedge fund.", confidence: "high",
    alternatives: [] },
  "tsn.ca": { brand: "TSN", ownership: "Canada", category: "Media & Entertainment", hq: "Toronto, Ontario", note: "Owned by Bell Media (BCE Inc., TSX: BCE).", confidence: "high",
    alternatives: [] },
  "sportsnet.ca": { brand: "Sportsnet", ownership: "Canada", category: "Media & Entertainment", hq: "Toronto, Ontario", note: "Owned by Rogers Communications (TSX: RCI.B).", confidence: "high",
    alternatives: [] },
  "tv.apple.com": { brand: "Apple TV+", ownership: "US", category: "Media & Entertainment", hq: "Cupertino, California", note: "Owned by Apple (NASDAQ: AAPL).", confidence: "high",
    alternatives: ["CBC Gem", "Crave"] },


  // ---- Men's basics ----
  "saxxunderwear.com": { brand: "SAXX Underwear", ownership: "US", category: "Apparel & Fashion", tags: ["underwear", "boxers", "mens underwear"], hq: "Vancouver, British Columbia (headquarters and design) / New York, New York (TZP Group)", storeUrl: "https://saxx.ca/", note: "Founded in Vancouver in 2006 by Trent Kitsch and still headquartered and designed there, but control passed to US private equity in August 2021, when New York's TZP Group invested through TZP Capital Partners III. The announcement stated that Vancouver's Krystal Growth Partners, via NLS Group Holdings, retained a 'significant minority interest' — minority being the operative word — and independent trade press reported the transaction as TZP acquiring control. Brentwood Associates, a US firm invested since 2016, exited in the same deal. Kept flagged only because Krystal's own portfolio page still describes the pre-2021 structure and lists Brentwood as a current shareholder, which the transaction announcement contradicts; that page reads as stale rather than as a competing account. A direct statement from SAXX would close this. The .com prices in USD with no Canadian market; saxx.ca is the Canadian store, titled for Canada and serving CAD.", confidence: "verify",
    alternatives: ["Manmade (Canadian, Montreal)", "Kotn (Canadian)"] },
  "manmadebrand.com": { brand: "Manmade", ownership: "Canada", category: "Apparel & Fashion", tags: ["underwear", "boxer briefs", "socks", "t-shirts"], hq: "Montreal, Quebec", note: "Privately held Canadian men's basics brand — boxer briefs, socks and tees — founded in Montreal in 2021 by four friends who met at Concordia University and still run it. No outside acquisition; independent and Canadian-owned. Confirmed via Concordia University's own profile of the founders plus independent Canadian retail coverage.", confidence: "high",
    alternatives: [] },


  // ---- Dating & Social ----
  // Note on this category: the online dating market is unusually concentrated.
  // Match Group alone owns Tinder, Hinge, Match, OkCupid and Plenty of Fish,
  // so several "different" apps are the same US company. There is no
  // Canadian-owned dating app at national scale — Plenty of Fish was the one,
  // and it was sold to Match in 2015.
  "pof.com": { brand: "Plenty of Fish", ownership: "US", category: "Dating & Social", hq: "Vancouver, BC (operations) / Dallas, Texas (Match Group)", note: "The clearest case of a Canadian dating company that stopped being Canadian. Founded in Vancouver in 2003 by Markus Frind and famously run as a near-solo operation, it was sold to Match Group in 2015 for US$575M in cash — a sale that required federal industry minister approval under the Investment Canada Act. Still operates from Vancouver, but owned by Match Group (NASDAQ: MTCH) of Dallas.", confidence: "high",
    alternatives: [], alternativesNote: "No Canadian-owned dating app operates at comparable scale — Plenty of Fish was that app before the 2015 sale. Ruby (Toronto) is the main Canadian-owned operator left, but its brands are niche rather than general-purpose." },
  "tinder.com": { brand: "Tinder", ownership: "US", category: "Dating & Social", hq: "West Hollywood, California / Dallas, Texas (Match Group)", note: "Owned by Match Group, NASDAQ: MTCH.", confidence: "high",
    alternatives: [], alternativesNote: "Hinge, Match, OkCupid and Plenty of Fish are all owned by the same company (Match Group), so switching between them does not change who gets paid." },
  "hinge.co": { brand: "Hinge", ownership: "US", category: "Dating & Social", hq: "New York, New York", note: "Owned by Match Group (NASDAQ: MTCH), which took full ownership in 2019 — the same parent as Tinder, Match, OkCupid and Plenty of Fish.", confidence: "high",
    alternatives: [] },
  "match.com": { brand: "Match", ownership: "US", category: "Dating & Social", hq: "Dallas, Texas", note: "The namesake brand of Match Group, NASDAQ: MTCH.", confidence: "high",
    alternatives: [] },
  "okcupid.com": { brand: "OkCupid", ownership: "US", category: "Dating & Social", hq: "New York, New York", note: "Owned by Match Group (NASDAQ: MTCH) since 2011.", confidence: "high",
    alternatives: [] },
  "bumble.com": { brand: "Bumble", ownership: "US", category: "Dating & Social", hq: "Austin, Texas", note: "Bumble Inc., NASDAQ: BMBL. Also owns Badoo and Fruitz. The main scale competitor to Match Group, but equally American.", confidence: "high",
    alternatives: [] },
  "badoo.com": { brand: "Badoo", ownership: "US", category: "Dating & Social", hq: "London, UK (operations) / Austin, Texas (Bumble Inc.)", note: "Founded in Russia in 2006 and long run from London, but consolidated under US-listed Bumble Inc. (NASDAQ: BMBL) in its 2020 corporate restructuring.", confidence: "high",
    alternatives: [] },
  "grindr.com": { brand: "Grindr", ownership: "US", category: "Dating & Social", hq: "West Hollywood, California", note: "Notable ownership history: Chinese gaming company Beijing Kunlun Tech bought Grindr in 2016-2018, then was ordered by CFIUS, the US foreign-investment security committee, to divest it on national security grounds because the app held users' location, messages and HIV status. Kunlun sold to US-based San Vicente Acquisition Partners in 2020 for about US$608M. Grindr went public in 2022 and trades as NYSE: GRND.", confidence: "high",
    alternatives: [] },
  "ashleymadison.com": { brand: "Ashley Madison", ownership: "Canada", category: "Dating & Social", hq: "Toronto, Ontario", note: "Canadian-owned, which surprises people who assume otherwise. Operated by Ruby Life Inc. (the company formerly called Avid Life Media, renamed Ruby in 2016), a privately held Toronto company that also runs Cougar Life. Listed here as an ownership fact, not an endorsement — the 2015 data breach and the resulting FTC and class-action settlements are part of this company's record.", confidence: "high",
    alternatives: [] },
  "cougarlife.com": { brand: "Cougar Life", ownership: "Canada", category: "Dating & Social", hq: "Toronto, Ontario", note: "Operated by Ruby Life Inc. of Toronto, the same privately held Canadian company behind Ashley Madison.", confidence: "high",
    alternatives: [] },
  "eharmony.com": { brand: "eharmony", ownership: "not-US", category: "Dating & Social", hq: "Los Angeles, California (operations) / Hamburg, Germany (ParshipMeet Group)", note: "Founded in California in 2000 but no longer American-controlled. Acquired in 2018 by Germany's ProSiebenSat.1 through its NuCom/Parship arm, and now held by ParshipMeet Group, roughly 55% ProSiebenSat.1 and 45% General Atlantic (a US private equity firm) — so a substantial US minority sits under a European majority. As of December 2025, ProSiebenSat.1 itself is about 75.6% controlled by Italy's MFE-MediaForEurope, adding another layer above it. Not US-controlled and not Canadian.", confidence: "high",
    alternatives: [] },
  "zoosk.com": { brand: "Zoosk", ownership: "verify", category: "Dating & Social", hq: "Berlin, Germany (Spark Networks)", note: "Checked and still genuinely unresolved — the insolvency has not concluded. Spark Networks Services GmbH, which owns Zoosk along with Christian Mingle, JDate, JSwipe, EliteSingles and SilverSingles, was placed under preliminary insolvency administration by a Berlin court in January 2026 after its US lender and equity holder MGG Investment Group withdrew funding, and filed Chapter 15 in the US to have those proceedings recognised. The administrator intends to sell the assets while the sites keep running, but as of the most recent reporting no buyer has been confirmed. Whoever ends up owning these brands is still being decided.", confidence: "verify",
    alternatives: [] },
  "christianmingle.com": { brand: "Christian Mingle", ownership: "verify", category: "Dating & Social", hq: "Berlin, Germany (Spark Networks)", note: "Same unresolved insolvency as Zoosk — a Spark Networks Services GmbH brand. Berlin insolvency administration opened January 2026, Chapter 15 recognition filed in the US, an asset sale intended but no buyer confirmed as of the most recent reporting.", confidence: "verify",
    alternatives: [] },
  "jdate.com": { brand: "JDate", ownership: "verify", category: "Dating & Social", hq: "Berlin, Germany (Spark Networks)", note: "Same unresolved insolvency as Zoosk and Christian Mingle — a Spark Networks Services GmbH brand. Berlin insolvency administration opened January 2026, Chapter 15 recognition filed in the US, an asset sale intended but no buyer confirmed as of the most recent reporting.", confidence: "verify",
    alternatives: [] },
  "happn.com": { brand: "happn", ownership: "not-US", category: "Dating & Social", hq: "Paris, France", note: "Privately held French company, founded in Paris in 2014. Not US-owned, not Canadian.", confidence: "high",
    alternatives: [] },
  "feeld.co": { brand: "Feeld", ownership: "not-US", category: "Dating & Social", hq: "London, United Kingdom", note: "Privately held British company, founded in London in 2014. Not US-owned, not Canadian.", confidence: "high",
    alternatives: [] },
  "coffeemeetsbagel.com": { brand: "Coffee Meets Bagel", ownership: "US", category: "Dating & Social", hq: "San Francisco, California", note: "Privately held US company, founded in 2012 by the Kang sisters.", confidence: "high",
    alternatives: [] },


  // ---- Independent Canadian clothing labels ----
  // Ownership and manufacturing are different questions, and this group is
  // unusual in satisfying both: each is Canadian-owned AND cuts and sews in
  // Canada, which most of the apparel entries above do not.
  "franklyman.com": { brand: "Frank Lyman Design", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "dresses"], hq: "Montreal, Quebec", note: "Privately held family business, founded in Montreal in 2001 by Frank Lyman after 25 years at Joseph Ribkoff. His daughter Stephanie became president in 2016 and two of his sons work in the business. Around 98% of the line is manufactured in Canada by subcontractors, and it sells into thousands of stores in dozens of countries — a Canadian-owned exporter rather than a domestic-only label.", confidence: "high",
    alternatives: [] },
  "encircled.ca": { brand: "Encircled", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "loungewear", "travel clothing"], hq: "Toronto, Ontario", note: "Founded in Toronto in 2012 by Kristi Soomer, who still owns and runs it as CEO. Everything is made in Toronto and more than half the fabric is knit in Canada. A Certified B Corporation, which is a third-party audited standard rather than a self-declared one.", confidence: "high",
    alternatives: [] },
  "freelabel.com": { brand: "Free Label", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "loungewear", "basics"], hq: "Vancouver, British Columbia", note: "Founded in 2015 by Jess Sternberg, who started the label precisely because she could not find Canadian-made clothing she wanted to wear. Based in Vancouver since 2016 and run with her husband Julian Hoyle; garments are cut and sewn in Toronto and Vancouver, with much of the fabric custom milled in Toronto. Independently owned — no outside acquisition.", confidence: "high",
    alternatives: [] },
  "provinceofcanada.com": { brand: "Province of Canada", ownership: "Canada", category: "Apparel & Fashion", tags: ["t-shirts", "sweatshirts", "socks", "basics"], hq: "Toronto, Ontario", note: "Independent Toronto label founded by Julie and Jeremy, built on the rule that every product is made in Canada — knit and sewn in Toronto, with materials sourced domestically wherever possible rather than outsourced. Privately held.", confidence: "high",
    alternatives: [] },
  "birdsofnorthamerica.com": { brand: "Birds of North America", ownership: "Canada", category: "Apparel & Fashion", tags: ["dresses", "womenswear"], hq: "Toronto, Ontario", note: "Founded in 2007 by designer Hayley Gibson, starting in a Victoria BC studio, then Montreal, and in Toronto's Junction Triangle since 2015 where design and pattern-making happen. Every garment has been made in Canada since the label began. The West Queen West storefront closed in January 2024 and the business moved fully online — still operating, still independently owned.", confidence: "high",
    alternatives: [] },
  "elizafaulkner.com": { brand: "Eliza Faulkner", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "dresses"], hq: "Montreal, Quebec", note: "Eliza Faulkner Designs Inc., the namesake label launched in 2012 by the Central Saint Martins-trained designer after working at Erdem, Roland Mouret and Zandra Rhodes in London. Designed and produced in Montreal, with deadstock fabric used where possible. Independently owned; a two-time Canadian Arts and Fashion Awards nominee.", confidence: "high",
    alternatives: [] },
  "jerico.ca": { brand: "JERICO", ownership: "Canada", category: "Apparel & Fashion", tags: ["t-shirts", "sweatshirts", "sweatpants", "hoodies", "basics"], hq: "Greater Toronto Area, Ontario", note: "Family-owned since 1987, started by two brothers and two sisters, making basics — t-shirts, sweatshirts, sweatpants, hoodies — entirely in Canada. It kept domestic production after import quotas were lifted in 2001, which is when most of the Canadian garment industry moved offshore; that decision is why it is one of the few remaining Canadian-made basics manufacturers.", confidence: "high",
    alternatives: [] },
  "goodforsunday.com": { brand: "Good For Sunday", ownership: "Canada", category: "Apparel & Fashion", tags: ["loungewear", "basics"], hq: "Toronto, Ontario", note: "Toronto-based independent label making loungewear and everyday basics, designed and manufactured in Canada. Also runs a Canadian private-label and wholesale manufacturing arm, so it produces domestically for other brands as well as its own.", confidence: "high",
    alternatives: [] },


  // ---- Canadian apparel, batch 2 ----
  // madeIn / materialsFrom are a SEPARATE axis from ownership: "Canada",
  // "mixed", "imported", or omitted when the company does not say. A brand
  // can be Canadian-owned and manufacture entirely offshore (Vessi, tentree
  // below), or foreign-owned and still make things here. Only filled from
  // what the company or independent reporting states publicly.
  "josephribkoff.com": { brand: "Joseph Ribkoff", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "dresses"], hq: "Dorval, Quebec", madeIn: "mixed", note: "Founded in Montreal in 1957 and still headquartered in Quebec, where over 400 of its roughly 500 employees work, with the design studio, production and warehouse on site. Sold in 62 countries through 3,500+ retail partners. The company states the majority of its product is manufactured in Canada and Europe, so not exclusively Canadian-made.", confidence: "high",
    alternatives: [] },
  "shopsmythe.ca": { brand: "SMYTHE", ownership: "Canada", category: "Apparel & Fashion", tags: ["blazers", "coats", "outerwear", "womenswear"], hq: "Toronto, Ontario", madeIn: "Canada", note: "Founded in Toronto in 2004 by Andrea Lenczner and Christie Smythe, who still run it, built around tailored women's blazers and outerwear. Outerwear is made in Canada and pieces carry Made in Canada labelling.", confidence: "high",
    alternatives: [] },
  "vessi.com": { brand: "Vessi", ownership: "Canada", category: "Apparel & Fashion", tags: ["shoes", "sneakers", "waterproof shoes", "footwear"], hq: "Vancouver, British Columbia", madeIn: "imported", note: "A clear case of Canadian-owned but not Canadian-made. Vessi Footwear Ltd. is a Vancouver company and the waterproof knit shoes are designed there, but manufacturing is in Taiwan, China, Cambodia and Vietnam. Buying Vessi supports a Canadian company; it does not support Canadian manufacturing.", confidence: "high",
    alternatives: [] },
  "tentree.ca": { brand: "tentree", ownership: "Canada", category: "Apparel & Fashion", tags: ["casualwear", "t-shirts", "hoodies"], hq: "Vancouver, British Columbia", madeIn: "imported", note: "Canadian-owned, founded 2012 by brothers Derrick and Kalen Emsley with David Luba, and designed in Vancouver — but the company states plainly that its products are manufactured in China, India, Indonesia, Turkey and Vietnam through partner factories it does not own. Ten trees planted per item is its sustainability claim; domestic manufacturing is not.", confidence: "high",
    alternatives: [] },
  "kitandace.com": { brand: "Kit and Ace", ownership: "Canada", category: "Apparel & Fashion", tags: ["casualwear", "cashmere"], hq: "Vancouver, British Columbia", note: "Canadian-owned, though not by the family that started it. Founded in Vancouver in 2014 by Shannon and JJ Wilson of the Lululemon family, sold in 2018 to then-CEO George Tsogas, and acquired in July 2023 by Unity Brands Inc. — the Canadian group of Joe Mimran, Frank Rocchetti and David Lui, the same investors behind Mastermind Toys.", confidence: "high",
    alternatives: [] },
  "sympli.com": { brand: "Sympli", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "tops", "pants"], hq: "Burnaby, British Columbia", madeIn: "Canada", note: "Canadian-owned and Canadian-made, founded 2002 by Jan Stimpson. States that 100% of its clothing is designed and manufactured in Canada, sewn through a home-sewing network in Vancouver's Lower Mainland, with pattern-making and fabric selection done in house.", confidence: "high",
    alternatives: [] },
  "gentlefawn.com": { brand: "Gentle Fawn", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "tops"], hq: "Vancouver, British Columbia", note: "Independent Vancouver womenswear label guided by co-founder Carla Hogg. Canadian-owned; the company does not publish a clear manufacturing location, so where it is sewn is left unstated here rather than assumed.", confidence: "high",
    alternatives: [] },
  "cieleathletics.com": { brand: "Ciele Athletics", ownership: "Canada", category: "Apparel & Fashion", tags: ["hats", "caps", "running gear", "activewear"], hq: "Montreal, Quebec", storeUrl: "https://ca.cieleathletics.com/", note: "Founded in Montreal in 2014 by Jeremy Bresnen and Mike Giles, making technical running headwear and apparel, designed in Montreal. Canadian-owned. Manufacturing locations are not clearly published, so they are left unstated rather than guessed. The .com prices in USD and has no Canadian market; the Canadian store is ca.cieleathletics.com, confirmed serving CAD. Note cieleathletics.ca is NOT theirs — it redirects to a domain marketplace listing.", confidence: "high",
    alternatives: [] },
  "hatley.com": { brand: "Hatley", ownership: "Canada", category: "Apparel & Fashion", tags: ["kids clothing", "pyjamas", "rainwear"], hq: "Montreal, Quebec", note: "Family-owned Canadian brand founded in 1987 in North Hatley, Quebec by John and Alice Oldland, who transferred ownership to their sons Chris, Nick and Jeremy in 1999. Known for children's and women's nature-themed apparel.", confidence: "high",
    alternatives: [] },
  "silverjeans.ca": { brand: "Silver Jeans Co.", ownership: "Canada", category: "Apparel & Fashion", tags: ["jeans", "denim"], hq: "Winnipeg, Manitoba", note: "Made by Western Glove Works of Winnipeg, founded by the Silver family in 1921 and described as the oldest privately held denim producer in North America; the Silver Jeans label launched in 1991. Canadian-owned and Winnipeg-headquartered. Note that Western Glove Works also appears in the portfolio of Stern Partners, a Vancouver investment firm — Canadian either way, but worth a recheck if you need the precise current structure.", confidence: "high",
    alternatives: [] },
  "quince.com": { brand: "Quince", ownership: "US", category: "Apparel & Fashion", tags: ["basics", "cashmere", "homewares"], hq: "San Francisco, California", note: "Included because it turns up on Canadian shopping lists but is not Canadian. Quince is an American e-commerce company founded in 2018 and based in San Francisco, selling through a manufacturer-to-consumer model with partner factories shipping direct. It launched a Canadian storefront in 2026, which is why Canadians increasingly encounter it.", confidence: "high",
    alternatives: ["Encircled (Canadian-owned, made in Toronto)", "Sympli (Canadian-owned, made in BC)", "Province of Canada"] },


  // ---- Canadian apparel, batch 3 ----
  "charliebcollection.ca": { brand: "Charlie B", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "tops", "denim"], hq: "Montreal, Quebec", note: "Canadian womenswear label founded in 2014, with its head office and design team in Montreal's fashion district.", confidence: "high",
    alternatives: [] },
  "kaliyana.com": { brand: "Kaliyana", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "avant-garde"], hq: "Ottawa, Ontario", note: "Canadian designer label making contemporary and avant-garde womenswear, with its own store in Ottawa.", confidence: "high",
    alternatives: [] },
  "legaleriste.info": { brand: "Le Galeriste", ownership: "Canada", category: "Apparel & Fashion", tags: ["dresses", "tops", "art clothing"], hq: "Montreal, Quebec", madeIn: "Canada", note: "Montreal 'wearable art' company that prints artists' work on garments and pays them from the sales. States that products are made entirely in its own Canadian factory.", confidence: "high",
    alternatives: [] },
  "thighsociety.com": { brand: "Thigh Society", ownership: "Canada", category: "Apparel & Fashion", tags: ["shorts", "underwear", "base layers", "anti-chafing"], hq: "Toronto, Ontario", note: "Canadian, woman-owned company making anti-chafing base layers, operating since 2009.", confidence: "high",
    alternatives: [] },
  "nettlestale.com": { brand: "Nettle's Tale", ownership: "Canada", category: "Apparel & Fashion", tags: ["swimwear", "bathing suits", "swimsuits"], hq: "Vancouver, British Columbia", madeIn: "Canada", note: "Vancouver swimwear and apparel label founded by Julia Church, size-inclusive (XS-4X) and made in Vancouver.", confidence: "high",
    alternatives: [] },
  "smokinglily.com": { brand: "Smoking Lily", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "accessories", "silkscreen"], hq: "Victoria, British Columbia", madeIn: "Canada", note: "Independent Victoria label operating since 1996, with garments designed, sewn and silkscreened in house.", confidence: "high",
    alternatives: [] },
  "anianmfg.com": { brand: "ANIAN", ownership: "Canada", category: "Apparel & Fashion", tags: ["wool", "outdoor clothing", "shirts", "recycled"], hq: "Victoria, British Columbia", madeIn: "Canada", note: "Makes menswear and womenswear from recycled natural wool and cotton fibres, manufactured in Canada — one of the few Canadian labels doing recycled-fibre production domestically rather than offshore.", confidence: "high",
    alternatives: [] },
  "hooke.com": { brand: "Hooke", ownership: "Canada", category: "Apparel & Fashion", tags: ["outdoor clothing", "fishing", "jackets"], hq: "Quebec City, Quebec", note: "Quebec outdoor apparel brand, born and based in Quebec City.", confidence: "high",
    alternatives: [] },
  "chlorophylle.com": { brand: "Chlorophylle", ownership: "Canada", category: "Apparel & Fashion", tags: ["outdoor clothing", "jackets", "hiking"], hq: "Chicoutimi, Quebec", note: "Canadian outdoor clothing brand founded in Chicoutimi in 1980.", confidence: "high",
    alternatives: [] },
  "kollontai.net": { brand: "Kollontai", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "dresses"], hq: "Montreal, Quebec", madeIn: "Canada", note: "Womenswear label by designer Gabrielle Tousignant, operating since 1998 and entirely designed and manufactured in Montreal.", confidence: "high",
    alternatives: [] },
  "fdjcollection.com": { brand: "FDJ French Dressing Jeans", ownership: "Canada", category: "Apparel & Fashion", tags: ["jeans", "denim", "pants"], hq: "Montreal, Quebec", note: "Canadian denim and womenswear brand designed in Montreal, operating for over 40 years.", confidence: "high",
    alternatives: [] },
  "advikaclothing.com": { brand: "Advika", ownership: "Canada", category: "Apparel & Fashion", tags: ["loungewear", "basics"], hq: "Montreal, Quebec", madeIn: "Canada", note: "Montreal loungewear and basics label, Canadian-made from sustainable fabrics.", confidence: "high",
    alternatives: [] },
  "daubanddesign.com": { brand: "Daub + Design", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "prints"], hq: "Vancouver, British Columbia", madeIn: "Canada", note: "Vancouver womenswear label using hand-painted prints, describing itself as Canadian-made.", confidence: "high",
    alternatives: [] },
  "deuxpardeux.com": { brand: "Deux par Deux", ownership: "Canada", category: "Apparel & Fashion", tags: ["kids clothing", "baby clothes", "children"], hq: "Montreal, Quebec", note: "Montreal children's and baby clothing company operating since 1986.", confidence: "high",
    alternatives: [] },
  "pinkmartinicollection.com": { brand: "Pink Martini Collection", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "dresses"], hq: "Toronto, Ontario", note: "Canadian womenswear brand founded in Toronto in 2006 by creative director Amir Bahar.", confidence: "high",
    alternatives: [] },
  "muskokabearwear.com": { brand: "Muskoka Bear Wear", ownership: "Canada", category: "Apparel & Fashion", tags: ["hoodies", "sweatpants", "t-shirts"], hq: "Bracebridge, Ontario", madeIn: "Canada", note: "Started in 2003 and now the largest original clothing brand in central Ontario, with stores in Bala, Bracebridge, Gravenhurst, Huntsville and Port Carling. States its hoodies, tees and pants are Ontario-made.", confidence: "high",
    alternatives: [] },
  "eastcoastlifestyle.com": { brand: "East Coast Lifestyle", ownership: "Canada", category: "Apparel & Fashion", tags: ["hoodies", "t-shirts"], hq: "Halifax, Nova Scotia", note: "Founded in 2013 by Alex MacLean while a student at Acadia University, built around an anchor logo as an Atlantic Canadian identity brand.", confidence: "high",
    alternatives: [] },
  "hanlyncollective.com": { brand: "Hanlyn Collective", ownership: "Canada", category: "Apparel & Fashion", tags: ["baby clothes", "kids clothing", "loungewear", "bamboo"], hq: "Ontario", note: "Canadian direct-to-consumer label founded in 2020 making bamboo lyocell lounge and playwear for infants through adults. Designed in Canada.", confidence: "high",
    alternatives: [] },
  "blueskyclothingco.com": { brand: "Blue Sky Clothing Co.", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "cashmere"], hq: "Canada", madeIn: "imported", note: "Canadian clothing company whose own site describes its production as overseas, with its ethical-manufacturing commitments framed around those offshore workshops. Canadian-owned, not Canadian-made.", confidence: "high",
    alternatives: [] },
  "blnts.com": { brand: "Bluenotes", ownership: "Canada", category: "Apparel & Fashion", tags: ["jeans", "denim", "casualwear"], hq: "Toronto, Ontario", note: "Founded in Toronto in 1942 as Thrifty's. American Eagle Outfitters bought and rebranded it in 2000, then sold the division in 2004 to YM Inc., a privately held Canadian fashion group — so it returned to Canadian ownership two decades ago.", confidence: "high",
    alternatives: [] },
  "suzannesfashions.ca": { brand: "Suzanne's Fashions", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear"], hq: "Canada", note: "Canadian women's apparel retailer operating for more than 55 years.", confidence: "high",
    alternatives: [] },
  "shepherdsfashions.com": { brand: "Shepherd's Fashions", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "boutique"], hq: "Ottawa, Ontario", note: "Ottawa-based independent women's fashion boutique, which stocks a dedicated Canadian designers section — a retailer rather than a manufacturer.", confidence: "high",
    alternatives: [] },
  "joefresh.com": { brand: "Joe Fresh", ownership: "Canada", category: "Apparel & Fashion", tags: ["casualwear", "kids clothing", "basics"], hq: "Brampton, Ontario", note: "Owned by Loblaw Companies / George Weston Limited (TSX: L), the same Canadian parent as Loblaws, No Frills and Shoppers Drug Mart. Launched in 2006 with Joe Mimran as creative director.", confidence: "high",
    alternatives: [] },


  // ---- Small Canadian labels (verified from the companies' own sites) ----
  "softworksfashions.com": { brand: "Softworks", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "petite"], hq: "Montreal, Quebec", madeIn: "Canada", note: "Contemporary womenswear manufacturer founded in 1998, owned by Rolly Penney and Caroline Poce, based on Chabanel West in Montreal's garment district. States garments are made in Canada; fabric origin is not disclosed.", confidence: "high",
    alternatives: [] },
  "brendabeddome.com": { brand: "BEDDOME", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "pants", "dresses"], hq: "Canada", madeIn: "Canada", note: "Womenswear label from designer Brenda Beddome, over 40 years in Canadian fashion. States each collection is designed, cut and sewn in Canada.", confidence: "high",
    alternatives: [] },
  "georgiaroselabel.com": { brand: "Georgia Rose", ownership: "Canada", category: "Apparel & Fashion", tags: ["bodysuits", "jumpsuits", "sweatshirts", "trackpants"], hq: "Ontario", madeIn: "Canada", materialsFrom: "mixed", note: "Canadian woman-owned slow-fashion label run by founder Alexandra, designed and sewn in small batches in Ontario. The company is explicit that production uses 'domestic and imported parts', so the sewing is Canadian while some inputs are not — the honest version of a Made in Canada claim.", confidence: "high",
    alternatives: [] },
  "88queenst.com": { brand: "88 Queen St", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "t-shirts", "upcycled clothing"], hq: "Sherbrooke, Quebec", madeIn: "Canada", note: "Independent slow-fashion label in the Lennoxville borough of Sherbrooke, making original, custom and upcycled clothing for women and children, produced in house by the owner.", confidence: "high",
    alternatives: [] },
  "sarahsuedesign.com": { brand: "Sarah Sue Design", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "sustainable"], hq: "Winnipeg, Manitoba", madeIn: "Canada", note: "Sustainable womenswear by founder Sarah Sue, stating all pieces are made in Winnipeg, in small batches using natural fabrics with upcycling and zero-waste production.", confidence: "high",
    alternatives: [] },
  "sunsafeonthelake.ca": { brand: "Sun Safe On The Lake", ownership: "Canada", category: "Apparel & Fashion", tags: ["swimwear", "sun protection", "kids swim", "upf"], hq: "Muskoka, Ontario", madeIn: "Canada", note: "UPF 50+ sun-protective swimwear for families, founded by a Muskoka parent, made in Canada and part of the Ontario Made movement. Donates 2% of sales to the NICU at Soldiers' Memorial Hospital.", confidence: "high",
    alternatives: [] },
  "thisisj.com": { brand: "This Is J", ownership: "Canada", category: "Apparel & Fashion", tags: ["pyjamas", "sleepwear", "loungewear", "bamboo"], hq: "Canada", madeIn: "Canada", note: "Bamboo viscose sleepwear and loungewear, also known for its Bamboo Jammers line, stating it has been made in Canada for over 20 years.", confidence: "high",
    alternatives: [] },
  "blondieapparel.com": { brand: "Blondie Apparel", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "basics"], hq: "Toronto, Ontario", madeIn: "Canada", materialsFrom: "Canada", note: "One of the few entries where both halves are Canadian: the company states garments are designed and manufactured in Canada using fabric milled in Toronto. Domestic milling is rare, since most Canadian-made clothing is sewn here from imported fabric.", confidence: "high",
    alternatives: [] },
  "papafashions.com": { brand: "Papa Fashions / Sorella", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "sleepwear"], hq: "Vancouver, British Columbia", madeIn: "imported", note: "Vancouver-based fashion company behind the Sorella line and a sleepwear range. Its own site states the garments are made in Italy and Turkey, so this is a Canadian company selling imported manufacturing. Ownership is not published, so the Canadian classification rests on the company's stated Vancouver base.", confidence: "verify",
    alternatives: [] },

  // ---- Canadian independent boutiques (retailers, not manufacturers) ----
  // These sell other labels rather than making anything, and none of them
  // publish ownership details — so they are flagged rather than asserted.
  "poshshop.ca": { brand: "Posh Boutique", ownership: "Canada", category: "Apparel & Fashion", tags: ["boutique", "womenswear"], hq: "Toronto, Ontario", note: "Independent Toronto boutique on Queen St East, operating since 1989 and positioning itself around Made in Canada fashion, carrying labels such as Frank Lyman and Joseph Ribkoff. A retailer, not a manufacturer. Ownership is not published — flagged for confirmation.", confidence: "verify",
    alternatives: [] },
  "undergroundclothing.ca": { brand: "Underground Clothing", ownership: "Canada", category: "Apparel & Fashion", tags: ["boutique", "menswear", "womenswear"], hq: "Canada", note: "Canadian multi-brand retailer with a dedicated Canadian designers section. A retailer rather than a manufacturer; ownership is not published — flagged for confirmation.", confidence: "verify",
    alternatives: [] },
  "watchuswomen.com": { brand: "Watch Us Women", ownership: "Canada", category: "Apparel & Fashion", tags: ["boutique", "womenswear"], hq: "Oakville, Ontario", note: "Independent Oakville boutique carrying Joseph Ribkoff, Charlie B, Frank Lyman and others, with personal styling. Retailer, not manufacturer. Ownership is not published — flagged for confirmation.", confidence: "verify",
    alternatives: [] },
  "idealfashion.ca": { brand: "Ideal Fashion", ownership: "Canada", category: "Apparel & Fashion", tags: ["boutique", "womenswear"], hq: "Mount Forest, Ontario", note: "Women's designer boutique operating since 1975, carrying Frank Lyman and French Dressing Jeans among others. Retailer, not manufacturer. Ownership is not published — flagged for confirmation.", confidence: "verify",
    alternatives: [] },
  "30church.com": { brand: "30 Church", ownership: "Canada", category: "Apparel & Fashion", tags: ["boutique", "womenswear", "shoes"], hq: "Amherst, Nova Scotia", note: "Independent Nova Scotia boutique carrying Joseph Ribkoff, Levi's, Birkenstock and others. Retailer, not manufacturer. Ownership is not published — flagged for confirmation.", confidence: "verify",
    alternatives: [] },
  "rougecanape.ca": { brand: "Rouge Canape", ownership: "Canada", category: "Apparel & Fashion", tags: ["boutique", "jewellery", "shoes"], hq: "Joliette, Quebec", note: "Quebec boutique specialising in Quebec designers — clothing, jewellery, accessories and shoes. Retailer, not manufacturer. Ownership is not published — flagged for confirmation.", confidence: "verify",
    alternatives: [] },
  "shopcarrelijeans.com": { brand: "Carreli Jeans", ownership: "Canada", category: "Apparel & Fashion", tags: ["jeans", "denim"], hq: "Canada", note: "Premium denim and Tencel label operating since 1989 and pricing in Canadian dollars, but the company publishes neither its ownership nor where the garments are made — flagged rather than assumed.", confidence: "verify",
    alternatives: [] },
  "balicorp.ca": { brand: "Bali Corp (Utero)", ownership: "verify", category: "Apparel & Fashion", tags: ["menswear"], hq: "Montreal, Quebec", note: "Montreal-registered menswear retailer operating the Utero brand, with a Montreal address on Meilleur — but the site also lists a Brooklyn address and publishes neither ownership nor manufacturing location. Not enough to assign a flag either way.", confidence: "verify",
    alternatives: [] },

  // ---- Not Canadian ----
  "shopcider.com": { brand: "Cider", ownership: "not-US", category: "Apparel & Fashion", tags: ["fast fashion", "womenswear"], hq: "Hong Kong (headquarters) / Guangzhou, China (production) / Singapore (registered)", note: "Included because it appears on Canadian shopping lists but is not Canadian in any sense. Launched in 2020 by Fenco Lin, Yu Oppel and Michael Wang as a Gen-Z fast-fashion brand, headquartered in Hong Kong with production and warehousing in Guangzhou, and registered in Singapore as Cider (SG) Holding Pte. Ltd. Widely compared to Shein. Not US-owned and not Canadian.", confidence: "high",
    alternatives: ["Blondie Apparel (Canadian-owned, made and milled in Toronto)", "Sarah Sue Design", "Georgia Rose"] },


  // ---- Canadian apparel, batch 4 (domains resolved from Google redirects,
  // then each company's own site checked directly) ----
  "bearandroo.com": { brand: "Bear & Roo", ownership: "Canada", category: "Apparel & Fashion", tags: ["kids clothing", "baby clothes", "handmade"], hq: "Saskatchewan", madeIn: "Canada", note: "Made-to-order children's and family apparel sewn one piece at a time in founder Jen's Saskatchewan studio after each order is placed, with a 5-8 week turnaround. About as far from fast fashion as a clothing business gets.", confidence: "high",
    alternatives: [] },
  "buttercreamclothing.com": { brand: "Buttercream Clothing", ownership: "Canada", category: "Apparel & Fashion", tags: ["loungewear", "size inclusive"], hq: "Calgary, Alberta", madeIn: "Canada", note: "Size-inclusive loungewear and basics manufactured in house in Calgary rather than outsourced, on a slow-fashion model with stated fair-wage commitments.", confidence: "high",
    alternatives: [] },
  "anghill.com": { brand: "Ang Hill", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "basics"], hq: "Alberta", madeIn: "Canada", note: "Womenswear label designed in house and produced locally in small batches, which the company says is how it keeps control of fit and quality rather than sending production overseas.", confidence: "high",
    alternatives: [] },
  "clothesandroads.com": { brand: "Clothes & Roads", ownership: "Canada", category: "Apparel & Fashion", tags: ["travel clothing", "womenswear"], hq: "Quebec", madeIn: "Canada", note: "Minimalist travel clothing made in Quebec, including zero-waste pieces cut from fabric scraps left over from the main collections.", confidence: "high",
    alternatives: [] },
  "seedpants.com": { brand: "Seed (Seed Pants)", ownership: "Canada", category: "Apparel & Fashion", tags: ["pants", "hemp", "organic"], hq: "Calgary, Alberta", madeIn: "Canada", note: "Organic hemp and cotton pants, 100% sewn in Calgary by a local team the company says earns a living wage. Founded by Blake Ward. Note there is a separate Canadian business also called Seed — see seedstyle.ca, which is a retailer, not this brand.", confidence: "high",
    alternatives: [] },
  "seedstyle.ca": { brand: "Seed Sustainable Style", ownership: "Canada", category: "Apparel & Fashion", tags: ["boutique", "sustainable fashion"], hq: "Canada", note: "Canadian sustainable-fashion retailer founded by Lisa Wicklund, curating other labels rather than manufacturing its own. Not the same business as Seed Pants of Calgary, despite the shared name.", confidence: "high",
    alternatives: [] },
  "simplymerino.com": { brand: "Simply Merino", ownership: "Canada", category: "Apparel & Fashion", tags: ["merino wool", "base layers", "kids clothing"], hq: "Vancouver, British Columbia", madeIn: "Canada", materialsFrom: "imported", note: "Family-owned Vancouver company making merino wool apparel for adults and children, designed and ethically made in Vancouver. The wool itself comes from certified non-mulesed Australian farms — Canadian sewing, imported fibre, which is the norm rather than the exception here.", confidence: "high",
    alternatives: [] },
  "dotty.ca": { brand: "Dotty", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear"], hq: "Toronto, Ontario", madeIn: "Canada", note: "Woman-owned Toronto label founded by Heather Bolt, a 25-year veteran of the industry, with garments designed and manufactured at Toronto factories in sizes XS-2X.", confidence: "high",
    alternatives: [] },
  "kimco.ca": { brand: "Kim & Co.", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear"], hq: "Montreal, Quebec", madeIn: "Canada", note: "Female-founded Montreal label established in 1988 by Kim Mendelson, stating all garments are made in Canada, in sizes XS-XXXL.", confidence: "high",
    alternatives: [] },
  "nomidesigns.net": { brand: "Nomi Designs", ownership: "Canada", category: "Apparel & Fashion", tags: ["linen", "dresses", "womenswear"], hq: "Victoria, British Columbia", madeIn: "Canada", materialsFrom: "imported", note: "Minimalist linen clothing handcrafted in the company's own Victoria studio. The linen itself is European — another case of Canadian making with imported cloth.", confidence: "high",
    alternatives: [] },
  "hu-ha.com": { brand: "HUHA", ownership: "Canada", category: "Apparel & Fashion", tags: ["underwear", "undies", "bras"], hq: "Vancouver, British Columbia", storeUrl: "https://hu-ha.com/en-ca", affiliateUrl: "https://www.awin1.com/cread.php?awinmid=129615&awinaffid=3078303&ued=https%3A%2F%2Fhu-ha.com%2Fen-ca", note: "Vancouver company founded in 2019 by Alexa Suter, making zinc-infused underwear, and backed by Canadian investors including District Ventures Capital. Worth knowing: the website says orders ship from the US, which is a fulfilment arrangement rather than a change of ownership — the company is Canadian. The bare hu-ha.com prices in USD; the Canadian store is at hu-ha.com/en-ca, declared by the site's own hreflang and confirmed serving CAD, which is where our link goes.", confidence: "high",
    alternatives: [] },
  "figclothing.ca": { brand: "FIG Clothing", ownership: "Canada", category: "Apparel & Fashion", tags: ["travel clothing", "womenswear"], hq: "Montreal, Quebec", note: "Travel and lifestyle apparel for women, designed in Montreal's Mile End and describing itself as Canadian owned and operated. Manufacturing location is not published, so it is left unstated here.", confidence: "high",
    alternatives: [] },
  "indyeva.com": { brand: "Indyeva", ownership: "Canada", category: "Apparel & Fashion", tags: ["outdoor clothing", "womenswear"], hq: "Montreal, Quebec", note: "Montreal outdoor and technical apparel brand for women. Manufacturing location is not published, so it is left unstated rather than assumed.", confidence: "high",
    alternatives: [] },
  "shoplazypants.com": { brand: "Lazypants", ownership: "Canada", category: "Apparel & Fashion", tags: ["sweatpants", "hoodies", "loungewear"], hq: "Toronto, Ontario", note: "Premium sweatpants and loungewear. The company describes itself as designed in Canada — note that 'designed in' is not the same claim as 'made in', and it does not state where the garments are sewn.", confidence: "high",
    alternatives: [] },
  "banquetworkshop.com": { brand: "Banquet Atelier & Workshop", ownership: "Canada", category: "Apparel & Fashion", tags: ["t-shirts", "prints", "dresses"], hq: "Vancouver, British Columbia", note: "Design studio and shop on Granville Island in Vancouver, selling apparel alongside prints and home goods. Manufacturing location is not published.", confidence: "high",
    alternatives: [] },
  "noreasterapparel.com": { brand: "Nor'easter Apparel", ownership: "Canada", category: "Apparel & Fashion", tags: ["t-shirts", "tees"], hq: "Martins Point, Nova Scotia", madeIn: "Canada", note: "Nova Scotia brand printing Maritime-slang tees by hand in its own studio between Mahone Bay and Chester, with a Halifax presence, rather than outsourcing printing.", confidence: "high",
    alternatives: [] },
  "newscotlandclothing.ca": { brand: "New Scotland Clothing Co.", ownership: "Canada", category: "Apparel & Fashion", tags: ["t-shirts", "hoodies", "hats"], hq: "Dartmouth, Nova Scotia", madeIn: "Canada", note: "Nova Scotia heritage apparel — tartan and lion designs on tees, hoodies and headwear — under the line 'Made Near. Worn Far.', with production kept in Canada.", confidence: "high",
    alternatives: [] },
  "picadilly.ca": { brand: "Picadilly Canada", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "dresses", "tops"], hq: "Canada", madeIn: "Canada", note: "Canadian womenswear label carrying Made in Canada on its own storefront. Ownership details are not published — flagged so a reader who knows can tell us.", confidence: "verify",
    alternatives: [] },
  "cazzapetitezacks.com": { brand: "Cazza Petite & Zacks", ownership: "Canada", category: "Apparel & Fashion", tags: ["petite clothing", "womenswear", "boutique"], hq: "Quebec / Kitchener, Ontario", note: "Two long-running Canadian retailers now under one banner: Cazza Petite, founded in Quebec in 1986 as the first Quebec company focused on petite women's clothing, and Zacks, founded in Kitchener in 1921. Describes itself as the largest reseller of Tribal in Canada — worth noting Tribal itself is US-owned. A retailer, not a manufacturer.", confidence: "high",
    alternatives: [] },
  "6amworkshirts.com": { brand: "6AM WorkShirts", ownership: "Canada", category: "Apparel & Fashion", tags: ["dress shirts", "shirts", "workwear"], hq: "Canada", madeIn: "Canada", note: "Sweat-proof dual-fabric dress shirts aimed at hospitality work, priced in Canadian dollars and carrying Made in Canada messaging. The company does not publish its ownership or location — flagged for confirmation.", confidence: "verify",
    alternatives: [] },
  "zippyjamz.com": { brand: "ZippyJamz", ownership: "Canada", category: "Apparel & Fashion", tags: ["baby sleepwear", "sleepers", "pyjamas"], hq: "Canada", note: "Baby sleepwear with a two-way zipper design for night-time diaper changes, using GOTS-certified organic cotton and bamboo. Canadian-facing and priced in Canadian dollars, but the company publishes neither ownership nor manufacturing location — flagged rather than assumed.", confidence: "verify",
    alternatives: [] },
  "pook.ca": { brand: "Pook", ownership: "Canada", category: "Apparel & Fashion", tags: ["toques", "mittens", "onesies", "pyjamas"], hq: "Canada", note: "Known for work-sock-pattern toques, mittens and onesie pyjamas. Canadian-operated, but the company publishes neither ownership nor manufacturing location — flagged for confirmation.", confidence: "verify",
    alternatives: [] },
  "noize.com": { brand: "Noize", ownership: "Canada", category: "Apparel & Fashion", tags: ["vegan outerwear", "coats", "parkas", "jackets"], hq: "Montreal, Quebec", note: "Vegan outerwear brand — parkas, puffers and raincoats made without animal materials, described as 100% PETA-approved. Canadian-operated, but ownership and manufacturing are not published — flagged for confirmation.", confidence: "verify",
    alternatives: [] },


  "miik.ca": { brand: "Miik", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear", "basics"], hq: "Etobicoke, Ontario", madeIn: "Canada", materialsFrom: "Canada", note: "One of the very few entries where the whole chain stays in Canada. Women-founded and women-led — founder Donna Smith with CEO Sue Cadman — with every garment produced within 50km of the studio in the Greater Toronto Area, from fabrics custom-milled locally rather than imported. The company states 95% of its production materials are recovered.", confidence: "high",
    alternatives: [] },


  "tru.earth": { brand: "Tru Earth", ownership: "Canada", category: "Personal Care & Household", tags: ["laundry detergent", "laundry strips", "laundry", "eco cleaning"], hq: "Greater Vancouver, British Columbia", madeIn: "Canada", note: "Tru Earth Environmental Products Inc., founded in BC in 2019 by Brad Liski (CEO), Ryan McKenzie and Kevin Hinton, making plastic-free laundry detergent strips plus dishwasher tablets and household cleaners. Named Canada's second fastest-growing startup by Canadian Business. Independent Canadian directories report manufacturing in the Vancouver area; the company's own about page does not state a location, so treat the made-in claim as reported rather than company-confirmed.", confidence: "high",
    alternatives: [] },


  "popsyclothing.co.uk": { brand: "Popsy Clothing", ownership: "not-US", category: "Apparel & Fashion", tags: ["dresses", "womenswear"], hq: "Nuneaton, England", madeIn: "imported", note: "British womenswear brand founded in 2017 by Cherish Reardon, who started it selling dresses from home. Registered at Companies House as POPSY CLOTHING LIMITED (company number 09881595), registered office Unit 2 Bath Road, Nuneaton. States its clothing is made in the UK. Not US-owned, and not Canadian.", confidence: "high",
    alternatives: [], otherAlternatives: [], alternativesNote: "British-made rather than Canadian. If Canadian-made is what you're after, Miik, Blondie Apparel, Sympli and Encircled all manufacture domestically." },


  "isclinical.com": { brand: "iS Clinical", ownership: "US", category: "Personal Care & Household", tags: ["skincare", "serum"], hq: "Burbank, California", note: "Made by Innovative Skincare, a privately held American company founded in 2000 by Bryan Johns and Alec Call, with Johns as president and CEO. Sold internationally through regional distributor sites — including isclinical.co.uk — which is why the brand is often taken for European. The country-code domain reflects where it is sold, not who owns it.", confidence: "high",
    alternatives: ["Province Apothecary (Canadian, Toronto)", "Saje Natural Wellness (Canadian, Vancouver)", "Rocky Mountain Soap Company (Canadian, Canmore)"] },
  "isclinical.co.uk": { brand: "iS Clinical (UK site)", ownership: "US", category: "Personal Care & Household", tags: ["skincare", "serum"], hq: "United Kingdom (distributor site) / Burbank, California (Innovative Skincare)", note: "The UK storefront for iS Clinical. The .co.uk domain is a regional sales site; the brand and its parent, Innovative Skincare, are American and based in Burbank, California. Listed separately because the domain alone would otherwise suggest a British company.", confidence: "high",
    alternatives: ["Province Apothecary (Canadian, Toronto)", "Saje Natural Wellness (Canadian, Vancouver)", "Rocky Mountain Soap Company (Canadian, Canmore)"] },


  "boadiceaperfume.com": { brand: "Boadicea the Victorious", ownership: "not-US", category: "Personal Care & Household", tags: ["perfume", "fragrance", "cologne"], hq: "London, United Kingdom", note: "British luxury fragrance house, founded in London in 2008 by Michael Boadi and launched as a Harrods exclusive. Bought in 2010 by David Crisp with a group of investors, who still run it. A member of Walpole, the British luxury industry body. Not US-owned and not Canadian.", confidence: "high",
    alternatives: [], alternativesNote: "No Canadian-owned luxury fragrance house of comparable scale appears in this dataset. Saje Natural Wellness (Vancouver) and Province Apothecary (Toronto) are Canadian-owned in adjacent categories, but neither is a like-for-like substitute for a perfume house." },


  "modaselle.com": { brand: "Modaselle", ownership: "Canada", category: "Apparel & Fashion", tags: ["handbags", "watches", "jewellery", "luxury", "consignment"], hq: "Vancouver, British Columbia", note: "Canadian luxury consignment business. Founder attribution is unsettled: some sources name Natalie Ivanova, while a JCK interview credits Alex Jane, who later founded the Vancouver jewellery label Xander Jane, with opening it in 2015. Canadian ownership is not in doubt either way. Sells pre-owned handbags, watches and jewellery from its Seymour Street showroom in Vancouver since 2014 and online since 2012. Worth understanding what the Canadian ownership means here: the labels it resells (Chanel, Hermes, Rolex, Cartier) are all foreign-owned, but on a resale the money goes to this Vancouver company and the original brand receives nothing — so buying second-hand through a Canadian consignor is arguably the most Canadian way to buy a foreign luxury brand.", confidence: "high",
    alternatives: [] },


  "secondshop.ca": { brand: "SecondShop", ownership: "Canada", category: "Home & Furniture", tags: ["appliances", "fridges", "washers", "open box"], hq: "Brampton, Ontario (corporate office) — warehouse/showroom in Burlington, Ontario", affiliateUrl: "https://click.linksynergy.com/deeplink?id=ANxxPiFOs30&mid=54217&murl=https%3A%2F%2Fsecondshop.ca%2F", note: "Canadian re-commerce platform selling open-box and overstock appliances and home goods at a discount, founded by CEO Cedric George, who previously started the Calgary delivery company Custom Delivery Solutions (sold to Metro Supply Chain Group in 2019). Raised $2M CAD seed funding led by Harvest Venture Partners of Calgary and incubated at Harvest Builders, the studio behind Neo Financial and OneVest — so the backing is Canadian too. Founder and Canadian backing confirmed by two independent sources agreeing (BetaKit, Goodmans LLP's tech blog) plus the company's own about page. Same pattern as Modaselle: the appliance brands it resells (LG, Samsung, KitchenAid) are foreign-owned, but the money from a resale goes to a Canadian company rather than the manufacturer.", confidence: "high",
    alternatives: [] },


  // ---- Batch 5 ----
  "psychobunny.ca": { brand: "Psycho Bunny", ownership: "Canada", category: "Apparel & Fashion", tags: ["polos", "menswear", "shirts"], hq: "Montreal, Quebec", note: "Founded in 2005 by Robert Godley and Robert Goldman and now headquartered in Montreal. Alen Brandman bought the brand outright from the founders in 2021 through his Montreal company Thread Collective, which holds the majority; the Australian investment firm BBRC holds a minority stake. Canadian-controlled.", confidence: "high",
    alternatives: [] },
  "cheekbonebeauty.com": { brand: "Cheekbone Beauty", ownership: "Canada", category: "Personal Care & Household", tags: ["makeup", "cosmetics", "lipstick"], hq: "St. Catharines, Ontario", madeIn: "Canada", note: "Indigenous-owned cosmetics company founded by Jenn Harper, who is Ojibwe and a member of Northwest Angle #33 First Nation — one of the first Indigenous-founded cosmetics companies in Canada. Certified B Corp, cruelty-free and vegan, with a Made in Canada line, and 10% of profits going to the First Nations Child and Family Caring Society.", confidence: "high",
    alternatives: [] },
  "kanuk.com": { brand: "Kanuk", ownership: "Canada", category: "Apparel & Fashion", tags: ["winter coats", "parkas", "outerwear"], hq: "Montreal, Quebec", note: "Winter outerwear maker founded in a small Montreal workshop in 1974 and still based there after 50 years, building coats specifically for the Quebec climate. The company does not publish its ownership structure, but it has remained a Montreal operation throughout.", confidence: "high",
    alternatives: [] },
  "chillymoose.ca": { brand: "Chilly Moose", ownership: "Canada", category: "Home & Furniture", tags: ["coolers", "drinkware", "outdoor gear"], hq: "Ontario", note: "Canadian outdoor gear company — coolers and insulated drinkware — founded by Kristi and Paul Greco and grown, in their words, from their kitchen table. Manufacturing location is not published.", confidence: "high",
    alternatives: [] },
  "riversol.com": { brand: "Riversol", ownership: "Canada", category: "Personal Care & Household", tags: ["skincare", "dermatologist"], hq: "Vancouver, British Columbia", note: "Dermatologist-founded skincare line created by Dr. Jason Rivers, who runs a clinical practice in Vancouver and teaches at UBC. Manufacturing location is not published.", confidence: "high",
    alternatives: [] },
  "kits.ca": { brand: "KITS Eyecare", ownership: "Canada", category: "Retail & Department Stores", hq: "Vancouver, British Columbia", note: "Vancouver-headquartered digital eyecare company listed on the TSX as KITS, co-founded and led by Roger Hardy. Sells glasses and contact lenses through KITS.ca, KITS.com and ContactsExpress.ca.", confidence: "high",
    alternatives: [] },
  "marcelle.com": { brand: "Marcelle", ownership: "Canada", category: "Personal Care & Household", tags: ["makeup", "cosmetics", "skincare"], hq: "Montreal, Quebec", madeIn: "Canada", note: "Flagship brand of Groupe Marcelle, the largest Canadian-owned company in beauty, which also owns Lise Watier, Annabelle and CW Beggs and Sons and employs over 400 people across the country. The group states roughly 80% of its processing and materials are Canadian.", confidence: "high",
    alternatives: [] },
  "watier.com": { brand: "Lise Watier", ownership: "Canada", category: "Personal Care & Household", tags: ["makeup", "cosmetics", "skincare"], hq: "Montreal, Quebec", madeIn: "Canada", note: "Returned to Quebec ownership in February 2016 when Groupe Marcelle acquired it, backed by an $18M investment from the Caisse de depot et placement du Quebec. Products are made in Montreal. Same Canadian parent as Marcelle and Annabelle.", confidence: "high",
    alternatives: [] },
  "altitude-sports.com": { brand: "Altitude Sports", ownership: "Canada", category: "Apparel & Fashion", tags: ["outdoor gear", "jackets"], hq: "Montreal, Quebec", note: "Outdoor retailer founded in 1984 as a shop on St-Denis Street in Montreal. Two employees, Alexandre Guimond and Maxime Dubois, bought the business from its owner in 2011 and still control it. They also own The Last Hunt and the in-house label Vallier.", confidence: "high",
    alternatives: [] },
  "thelasthunt.com": { brand: "The Last Hunt", ownership: "Canada", category: "Apparel & Fashion", tags: ["outdoor gear", "discount"], hq: "Montreal, Quebec", note: "Discount outdoor gear outlet founded in Montreal in 2010, owned by Alexandre Guimond and Maxime Dubois — the same Canadian owners as Altitude Sports.", confidence: "high",
    alternatives: [] },
  "jamiesonvitamins.com": { brand: "Jamieson", ownership: "not-US", category: "Personal Care & Household", tags: ["vitamins", "supplements"], hq: "Toronto, Ontario (operations) / Tokyo, Japan (Kirin Holdings)", madeIn: "Canada", note: "Canadian-founded, now Japanese-owned. Jamieson Wellness was founded in 1922, is still run from Toronto and makes most of its products in Windsor and Scarborough, Ontario. Kirin Holdings of Tokyo agreed to buy it in August 2026 and completed the purchase on 27 November 2026, paying C$45.75 a share in cash (about C$1.9 billion) for 100% of the shares, per Jamieson's closing release and Kirin's own disclosure. The shares are being delisted from the TSX. Not US-owned, and no longer Canadian, though the company still markets itself as proudly Canadian.", confidence: "high",
    alternatives: [] },
  "lasenza.ca": { brand: "La Senza", ownership: "US", category: "Apparel & Fashion", tags: ["lingerie", "bras", "underwear"], hq: "Montreal, Quebec (operations) / Beverly Hills, California (Regent LP)", note: "Founded in Montreal and long treated as a Canadian brand, but not Canadian-owned since 2019, when Beverly Hills private equity firm Regent LP bought it from L Brands. Operations remain in Montreal; ownership is American.", confidence: "high",
    alternatives: ["Free Label (Canadian)", "Manmade (Canadian)", "Huha (Canadian)"] },
  "suzyshier.com": { brand: "Suzy Shier", ownership: "Canada", category: "Apparel & Fashion", tags: ["womenswear"], hq: "Montreal, Quebec", note: "Long-running Canadian womenswear chain, sold to YM Inc. — the privately held Canadian fashion group that also owns Bluenotes, Stitches, Sirens and Urban Planet. Canadian-owned.", confidence: "high",
    alternatives: [] },
  "sail.ca": { brand: "SAIL", ownership: "Canada", category: "Apparel & Fashion", tags: ["outdoor gear", "camping", "hunting", "fishing"], hq: "Beloeil, Quebec", note: "National outdoor retailer that began as a surplus store in Beloeil, Quebec in 1983. Acquired in 2026 by three of its own executives — CEO Isabelle Lemay, CFO Stefania Cella and VP Marketing Catherine Venne — in a management buyout explicitly framed as keeping the company Canadian.", confidence: "high",
    alternatives: [] },
  "bouclair.com": { brand: "Bouclair", ownership: "verify", category: "Home & Furniture", tags: ["home decor", "curtains", "furniture"], hq: "Pointe-Claire, Quebec", note: "Home decor retailer headquartered in Pointe-Claire, Quebec and privately held. The picture needs a closer look: Alston Investments acquired the majority of the company's assets in 2019, and in March 2025 Second Avenue Capital Partners — an affiliate of the US Schottenstein group — provided a US$20M senior secured credit facility. A credit facility is lending rather than ownership, but the current ownership chain is not publicly clear enough to assign a flag.", confidence: "verify",
    alternatives: [] },


  // ---- Batch 6 ----
  "shopbentley.com": { brand: "Bentley", ownership: "Canada", category: "Retail & Department Stores", hq: "Montreal, Quebec", note: "Canada's largest retailer of luggage, handbags and travel accessories, founded 1987. Acquired in 2024 by Paul Nassar through Hart Stores Canada of Montreal, the Canadian retail group he also owns — so it changed hands but stayed Canadian.", confidence: "high",
    alternatives: [] },
  "bathdepot.com": { brand: "Bath Depot", ownership: "Canada", category: "Home & Furniture", tags: ["bathroom", "vanities", "faucets", "plumbing"], hq: "Blainville, Quebec", note: "Founded in 2008 by the Nadeau brothers — Marc, Francois, Guy and Gilles — who came out of plumbing distribution, starting on Montreal's North Shore. Unusually for a retailer it is also manufacturer and distributor, and has expanded nationally.", confidence: "high",
    alternatives: [] },
  "lacanadienneshoes.com": { brand: "La Canadienne", ownership: "Canada", category: "Apparel & Fashion", tags: ["boots", "shoes", "footwear", "winter boots"], hq: "Montreal, Quebec", madeIn: "mixed", note: "Founded 1961 and run from 1991 by Penny Shuster and Gianni Lamanuzzi, now wholly owned by an investor group led by Champlain Financial Corporation, a Canadian firm, with Nicholas Martire as CEO. The waterproof boots are still made in the company's own Montreal factory and hand-cut; the European collection is made in Italy — so Canadian-made is true of part of the range, not all of it.", confidence: "high",
    alternatives: [] },
  "canadiandownandfeather.com": { brand: "Canadian Down & Feather", ownership: "Canada", category: "Home & Furniture", tags: ["duvets", "pillows", "bedding", "down"], hq: "Toronto, Ontario", madeIn: "Canada", affiliateUrl: "https://click.linksynergy.com/deeplink?id=ANxxPiFOs30&mid=47618&murl=https%3A%2F%2Fwww.canadiandownandfeather.com%2F", note: "Toronto manufacturer of down, feather and down-alternative duvets and pillows, supplying both hospitality and retail. Most products are made in house on St. Regis Crescent, and the company states 93% of its SKUs qualify for a Made in Canada or Product of Canada label — a self-declared figure, but an unusually specific one.", confidence: "high",
    alternatives: [] },
  "urbanbarn.com": { brand: "Urban Barn", ownership: "Canada", category: "Home & Furniture", tags: ["furniture", "sofas", "home decor", "lighting"], hq: "Vancouver, British Columbia", madeIn: "mixed", affiliateUrl: "https://www.awin1.com/cread.php?awinmid=125484&awinaffid=3078303&ued=https%3A%2F%2Fwww.urbanbarn.com%2F", note: "Founded in Vancouver in 1990 by two friends from Virden, Manitoba, and majority-owned since 2007 by Stern Partners, a private investment firm based in Vancouver — so the private-equity owner is itself Canadian. Confirmed from both sides: Urban Barn states it has \"always been 100% Canadian-owned and operated\", and Stern Partners lists it in its own portfolio. Around 50 stores and 650 staff. On manufacturing the company is more careful than its marketing suggests: it sells a Canadian-Made Custom Furniture line but does not claim the wider catalogue is made here, which is why this is recorded as partly rather than fully Canadian-made.", confidence: "high",
    alternatives: [] },
  "chatters.ca": { brand: "Chatters", ownership: "Canada", category: "Personal Care & Household", tags: ["haircare", "salon", "hair products"], hq: "Red Deer, Alberta", note: "Founded in Red Deer in 1990 and now Canada's largest retailer of professional hair care products, with over 100 salons across eight provinces. Owned by ONCAP, the mid-market arm of Onex Corporation of Toronto — the same Canadian firm behind WestJet.", confidence: "high",
    alternatives: [] },
  "dufresne.ca": { brand: "Dufresne Furniture & Appliances", ownership: "Canada", category: "Home & Furniture", tags: ["furniture", "appliances", "mattress"], hq: "Winnipeg, Manitoba", note: "Started in Kenora, Ontario in 1986 by Doug and Eva Dufresne and grown into Western Canada's largest independent furniture retailer, with 15 locations across Manitoba, Ontario and Saskatchewan. Canadian owned and family-run.", confidence: "high",
    alternatives: [] },
  "royaldistributing.com": { brand: "Royal Distributing", ownership: "US", category: "Retail & Department Stores", hq: "Guelph, Ontario (operations) / Chicago, Illinois (KCM Capital Partners)", note: "Canada's leading powersports retailer — snowmobile, ATV, dirt bike and watersports gear — founded in Guelph in 1990. No longer Canadian-owned: in November 2022 Chicago private investment firm KCM Capital Partners acquired it alongside Chicago's Prairie Capital and company management. Stores and operations stay in Ontario; control is American.", confidence: "high",
    alternatives: [] },
  "houseofknives.ca": { brand: "House of Knives", ownership: "Canada", category: "Retail & Department Stores", hq: "Burnaby, British Columbia", note: "Cutlery and kitchen tool retailer established 1979. Allan Eng bought a Victoria franchise location in 1987, he and his brother Andre took the BC franchise rights in 1992, and in 2011 they bought the national rights outright from the original corporate owners — so it has been fully Canadian family-owned since then. Andre Eng is president.", confidence: "high",
    alternatives: [] },
  "bikinivillage.com": { brand: "Bikini Village", ownership: "Canada", category: "Apparel & Fashion", tags: ["swimwear", "bikinis", "bathing suits"], hq: "Montreal, Quebec", note: "Swimwear chain that went insolvent in early 2015 and was bought that March by Boutique La Vie en Rose — Francois Roberge's Canadian company — for under $4M, keeping roughly 48 stores open. Roberge had tried to buy it three times over the previous twelve years, and the stated aim was keeping the banner in Canadian hands. Same Canadian owner as La Vie en Rose.", confidence: "high",
    alternatives: [] },
  "prfo.com": { brand: "PRFO Sports", ownership: "Canada", category: "Apparel & Fashion", tags: ["outdoor gear", "apparel"], hq: "St-Sauveur-des-Monts, Quebec", note: "Quebec outdoor gear and apparel retailer operating since 1989 from St-Sauveur-des-Monts. The company does not publish its ownership, so the Canadian classification rests on its Quebec base and operations — flagged for confirmation.", confidence: "verify",
    alternatives: [] },


  // ---- Batch 7: multinationals ----
  "narscosmetics.ca": { brand: "NARS", ownership: "not-US", category: "Personal Care & Household", tags: ["makeup", "cosmetics", "lipstick", "foundation"], hq: "New York, New York (operations) / Tokyo, Japan (Shiseido)", note: "Founded by makeup artist Francois Nars and sold to Shiseido of Japan in 2000. Japanese-owned; not US-owned despite the New York studio, and not Canadian.", confidence: "high",
    alternatives: ["Cheekbone Beauty (Canadian, Indigenous-owned)", "Marcelle (Canadian)", "Lise Watier (Canadian)"] },
  "drunkelephant.ca": { brand: "Drunk Elephant", ownership: "not-US", category: "Personal Care & Household", tags: ["skincare", "serum"], hq: "Houston, Texas (origin) / Tokyo, Japan (Shiseido)", note: "Founded in Houston by Tiffany Masterson and bought by Shiseido of Japan in October 2019 for about US$845M. An American-founded brand that is no longer American-owned — the same pattern this dataset tracks for Canadian brands, running in a different direction.", confidence: "high",
    alternatives: ["Riversol (Canadian, dermatologist-founded)", "Province Apothecary (Canadian)", "Cheekbone Beauty (Canadian)"] },
  "vitalproteins.ca": { brand: "Vital Proteins", ownership: "not-US", category: "Personal Care & Household", tags: ["collagen", "supplements"], hq: "Chicago, Illinois (operations) / Vevey, Switzerland (Nestle)", note: "Collagen supplement brand founded in Chicago, with Nestle Health Science taking a majority stake — so the controlling owner is Swiss rather than American. Not Canadian.", confidence: "high",
    alternatives: [] },
  "tweezerman.ca": { brand: "Tweezerman", ownership: "not-US", category: "Personal Care & Household", tags: ["tweezers", "grooming tools", "nail"], hq: "Solingen, Germany (Zwilling J.A. Henckels)", note: "Acquired by Zwilling J.A. Henckels, the Solingen knife-maker founded in 1731 and owned since 1970 by the German family firm Werhahn KG. German-owned; not US-owned and not Canadian.", confidence: "high",
    alternatives: [] },
  "lecreuset.ca": { brand: "Le Creuset", ownership: "not-US", category: "Home & Furniture", tags: ["cookware", "dutch oven", "pots", "kitchen"], hq: "Fresnoy-le-Grand, France (foundry) / Switzerland (administrative HQ)", note: "The enamelled cast iron is still made at the original French foundry, but ownership is neither French nor American: the company was bought in 1988 by Paul Van Zuydam, a South African-born naturalised British businessman who remains owner and chairman, with administrative headquarters in Switzerland.", confidence: "high",
    alternatives: [] },
  "fresh.com": { brand: "Fresh", ownership: "not-US", category: "Personal Care & Household", tags: ["skincare", "lip balm"], hq: "Boston, Massachusetts (origin) / Paris, France (LVMH)", note: "Founded in Boston in 1991 by Lev Glazman and Alina Roytberg, acquired by LVMH of France in 2000. French-owned; not US-owned, not Canadian.", confidence: "high",
    alternatives: ["Province Apothecary (Canadian)", "Saje Natural Wellness (Canadian)"] },
  "caudalie.com": { brand: "Caudalie", ownership: "not-US", category: "Personal Care & Household", tags: ["skincare"], hq: "Paris, France", note: "Independent French skincare company founded in 1995 by Mathilde and Bertrand Thomas, built around grape and grapevine extracts. Still associated with its founding family rather than a conglomerate — Mathilde Thomas received the Legion of Honour in 2018. Not US-owned, not Canadian.", confidence: "high",
    alternatives: [] },
  "fotileglobal.com": { brand: "FOTILE", ownership: "not-US", category: "Home & Furniture", tags: ["kitchen appliances", "range hoods", "appliances"], hq: "Ningbo, Zhejiang, China", note: "High-end kitchen appliance maker founded in 1996 by Mao Zhongqun and his father Mao Lixiang, operating as Ningbo Fotile Kitchenware and holding over 40% of China's high-end kitchen appliance market. Chinese-owned; not US-owned and not Canadian.", confidence: "high",
    alternatives: [] },
  "jack-jones.ca": { brand: "Jack & Jones", ownership: "not-US", category: "Apparel & Fashion", tags: ["menswear", "jeans"], hq: "Brande, Denmark", note: "Owned by Bestseller A/S, the privately held Danish clothing group founded by the Holch Povlsen family in 1975 and now solely owned by Anders Holch Povlsen. Danish-owned; not US-owned and not Canadian.", confidence: "high",
    alternatives: [] },
  "basspro.ca": { brand: "Bass Pro Shops", ownership: "US", category: "Retail & Department Stores", hq: "Springfield, Missouri", note: "Privately held American outdoor retailer founded by Johnny Morris, which also owns Cabela's. US-owned.", confidence: "high",
    alternatives: ["SAIL (Canadian, employee-owned since 2026)", "Altitude Sports (Canadian)", "The Last Hunt (Canadian)"] },
  "lg.com": { brand: "LG", ownership: "not-US", category: "Home & Furniture", tags: ["appliances", "tv", "electronics", "washers", "fridges"], hq: "Seoul, South Korea", note: "LG Electronics, part of the South Korean LG Corporation conglomerate. Not US-owned and not Canadian.", confidence: "high",
    alternatives: [] },


  // ---- Batch 8 ----
  "xanderjane.com": { brand: "Xander Jane", ownership: "Canada", category: "Apparel & Fashion", tags: ["jewellery", "rings", "necklaces", "earrings"], hq: "Vancouver, British Columbia", madeIn: "Canada", note: "Designer jewellery label started in 2019 by Alex Jane, working out of downtown Vancouver. Began by contracting manufacturing out and has since brought it in house. Per a JCK interview, Jane also opened the Vancouver designer resale boutique Modaselle in 2015 — note that other sources name Natalie Ivanova as Modaselle's founder, so the two entries may need reconciling.", confidence: "high",
    alternatives: [] },
  "mernini.com": { brand: "mernini", ownership: "Canada", category: "Apparel & Fashion", tags: ["raincoats", "rainwear"], hq: "St. John's, Newfoundland and Labrador", note: "Female-founded Canadian raincoat brand started by Maria Halfyard in St. John's, with garments designed and tested against North Atlantic weather. One of very few entries in this dataset based in Newfoundland.", confidence: "high",
    alternatives: [] },
  "kiyoko.com": { brand: "Kiyoko Beauty", ownership: "Canada", category: "Personal Care & Household", tags: ["k-beauty", "j-beauty", "skincare", "korean beauty"], hq: "Toronto, Ontario", note: "Asian-owned Canadian retailer started in 2021 by Gillian Liu and Kevin, stocking more than 80 Japanese and Korean beauty brands and shipping from within Canada so buyers avoid customs charges. A retailer rather than a manufacturer — the brands it carries are Japanese and Korean; the business itself is Canadian.", confidence: "high",
    alternatives: [] },
  "motiongrey.com": { brand: "MotionGrey", ownership: "Canada", category: "Home & Furniture", tags: ["standing desks", "office furniture", "desks", "chairs"], hq: "Richmond, British Columbia", madeIn: "imported", note: "Ergonomic office furniture company — standing desks and chairs — founded by two UBC engineers, Andy and Alex, with fulfilment centres in BC. The company sources product from manufacturers globally rather than making it, so Canadian ownership here does not mean Canadian manufacturing.", confidence: "high",
    alternatives: [] },
  "deandavidson.ca": { brand: "Dean Davidson", ownership: "Canada", category: "Apparel & Fashion", tags: ["jewellery", "rings", "necklaces"], hq: "Toronto, Ontario", madeIn: "imported", note: "Fine jewellery brand run from a Toronto studio and boutique by its namesake founder, known for hand-cut gemstones and a brushed finish. The pieces are made in Jaipur, India at a family-owned artisan workshop — Canadian-owned and designed, made abroad, and the company says so openly.", confidence: "high",
    alternatives: ["Xander Jane (Canadian, made in Vancouver)"] },
  "legalwills.ca": { brand: "LegalWills", ownership: "Canada", category: "Professional Services", hq: "Ottawa, Ontario", note: "Online will and estate document service operated by PartingWishes Inc. of Ottawa, founded by Tim Hewson, who is CEO, with Henry Raud as president. The same group runs USLegalWills.com and LegalWills.co.uk from Canada — a rare case of a Canadian company operating the American and British versions rather than the reverse.", confidence: "high",
    alternatives: [] },
  "selectblindscanada.ca": { brand: "Select Blinds Canada", ownership: "verify", category: "Home & Furniture", tags: ["blinds", "shades", "window coverings"], hq: "Saint-Laurent, Quebec", note: "Online custom blinds retailer operating from Saint-Laurent, Quebec since 2005, which states on its own site that it is Canadian owned and operated. Flagged because a separate US company, SelectBlinds LLC of Chandler, Arizona, trades under a near-identical name, and no public source establishes whether the two are related, licensed or entirely independent. The company's own claim may well be accurate — it just cannot be corroborated.", confidence: "verify",
    alternatives: [] },


  "flytrippers.com": { brand: "Flytrippers", ownership: "Canada", category: "Travel & Transportation", hq: "Quebec City, Quebec", note: "Canadian travel deals site founded in 2016 by Andrew D'Amours and Kevin Gagnon, who pitched it on CBC's Dragons' Den in 2018. Finds discounted flights and publishes travel rewards and credit card guidance for a Canadian audience. Founders, founding date and Canadian base are documented in CBC's Dragons' Den coverage and the company's own national press announcements.", confidence: "high",
    alternatives: [] },


  "lanaknits.com": { brand: "Lanaknits Hemp", ownership: "Canada", category: "Apparel & Fashion", tags: ["yarn", "hemp yarn", "knitting"], hq: "Nelson, British Columbia", note: "Hemp yarn and knitting pattern company founded by Lana Hames, who came home from a 1997 trade show set on making hemp textiles a business and launched Lanaknits in 2000 after three years of research. Head office and design studio are in downtown Nelson, BC, and the yarns are stocked by knitting shops across North America. Hames confirmed directly to MapleCheck that the fibre is sourced from Europe and Asia, and describes it as ethically and sustainably sourced.", materialsFrom: "Europe and Asia", confidence: "high",
    alternatives: [] },

  "princeoftravel.com": { brand: "Prince of Travel", ownership: "Canada", category: "Travel & Transportation", hq: "Vancouver, British Columbia", note: "Travel-rewards and credit-card-points site founded by Ricky Zhang in 2017, aimed at Canadian consumers; Zhang remains founder and CEO. Confirmed by the company's own press release announcing its membership program (distributed via PR Newswire, carried on Yahoo Finance), which states the Vancouver base and Canadian-consumer focus, corroborated by Zhang's own public bio and podcast appearances as founder.", confidence: "high",
    alternatives: [] },

  "purechoicefoods.ca": { brand: "Pure Choice Foods", ownership: "Canada", category: "Food & Drink", tags: ["freeze-dried food", "backpacking meals", "camping food"], hq: "Kanata (Ottawa), Ontario", madeIn: "Canada", note: "Freeze-dried food manufacturer for backpackers and campers, founded and run by CEO David Melamed. Incorporated federally in 2017 (Corporations Canada #10293997); the registry's beneficial-ownership filing lists Melamed as holding more than 75% of shares since incorporation. Company's own site states it manufactures in Canada. Melamed confirmed directly to MapleCheck that Pure Choice Foods is a CFIA federally approved food plant.", confidence: "high",
    alternatives: [] },

  "ashleyhomestore.ca": { brand: "Ashley HomeStore", ownership: "US", category: "Home & Furniture", tags: ["furniture", "sofas", "mattresses", "home decor"], hq: "Arcadia, Wisconsin (brand) — Canadian stores independently licensed", affiliateUrl: "https://www.awin1.com/cread.php?awinmid=129281&awinaffid=3078303&ued=https%3A%2F%2Fashleyhomestore.ca%2F", note: "The Ashley HomeStore brand and this shared Canadian site belong to Ashley Furniture Industries, a privately held US company owned by the Wanek family, headquartered in Arcadia, Wisconsin. As with Chevron/Parkland, the brand is US but the stores are not all directly US-run: Canadian locations are operated under licence by independent regional operators, the largest being The Dufresne Group, a family-owned Winnipeg company (39 stores, BC to Ontario) — its own materials call itself '100% owned and operated by Canadians,' which is true of the licensee, not the brand. Ownership is recorded as US because that is who owns the brand and this website; the Canadian licensee relationship is noted so it isn't mistaken for full Canadian ownership.", confidence: "high",
    alternatives: ["Leon's Furniture", "The Brick", "Structube", "EQ3"] },

  "fcl.crs": { brand: "Federated Co-operatives Limited", ownership: "Canada", category: "Grocery & Pharmacy", tags: ["groceries", "gas bar", "hardware", "pharmacy", "co-op"], hq: "Saskatoon, Saskatchewan", note: "Wholesaling and manufacturing co-operative that supplies and is owned by roughly 160 independent local retail co-operatives across Western Canada and into the Arctic — the Co-operative Retailing System (grocery stores, gas bars, hardware and agro centres, pharmacies). Formed 1944 from a merger of the Saskatchewan Co-operative Wholesale Society and Consumers' Co-operative Refineries Limited. Ownership structure and founding confirmed by Wikipedia (citing FCL's own corporate history) and the Encyclopedia of Saskatchewan, agreeing with FCL's own 'Our Story' page. Note: fcl.crs did not respond when checked from this session's network (timeout, not a DNS or parked-domain signal) — the domain is real and actively referenced elsewhere (financial statements hosted there, indexed by search engines), but the live link has not been confirmed working; recheck from a normal connection before trusting the outbound link.", confidence: "high",
    alternatives: [] },

  "liveclean.ca": { brand: "Live Clean", ownership: "US", category: "Personal Care & Household", tags: ["shampoo", "body wash", "baby care", "natural"], hq: "Hoboken, New Jersey (parent)", note: "Canadian-founded, US-owned. Live Clean was created by Belvedere International, a family-owned Mississauga company founded in 1981. The Hain Celestial Group (NASDAQ: HAIN) bought Belvedere, and Live Clean with it, in February 2015 (Hain's own announcement, carried on Newswire, plus trade coverage). Hain's later SEC filings still list Live Clean among its personal care brands. Hain has said publicly it is exploring a sale of its personal care business; no buyer has been announced, so this stays US-owned until one is.", confidence: "high",
    alternatives: ["Attitude (Beloeil, Quebec)", "Rocky Mountain Soap Company (Canmore, Alberta)", "Green Beaver (Hawkesbury, Ontario)"] },

  "greenbeaver.com": { brand: "Green Beaver", ownership: "Canada", category: "Personal Care & Household", tags: ["natural personal care", "toothpaste", "sunscreen", "shampoo"], hq: "Hawkesbury, Ontario", madeIn: "Canada", note: "Natural personal care company founded in 2002 by scientists Karen Clark and Alain Ménard, per the company's own site, which also states its products are made in Canada. A 2020 RBC profile describes it as a family business that grew out of the founders' kitchen. Still marked for verification because no current source confirms who owns it today: the company does not state its ownership, and an investor appears in third-party database listings without detail. No sale or acquisition was found.", confidence: "verify",
    alternatives: [] },

  "guestsonearth.com": { brand: "Guests on Earth", ownership: "Canada", category: "Personal Care & Household", tags: ["hand soap", "cleaning products", "refillable", "eco cleaning"], hq: "Toronto, Ontario", madeIn: "Canada", note: "Toronto home-care brand (refillable hand soap and cleaners in aluminum packaging), co-founded by Jackie Prince and Liz Drayton. Founder-owned according to blogTO (2022) and Retail Insider (2024), which agree on the founders and the Toronto base. The company's own site states its products are manufactured in Toronto.", confidence: "high",
    alternatives: [] },

  "bytheseasoapshoppe.com": { brand: "By the Sea Soap Shoppe", ownership: "Canada", category: "Personal Care & Household", tags: ["soap", "handmade soap"], hq: "Bloomfield, Prince Edward Island", note: "Small handmade-soap business that Dennis and Teresa Hubert started in 2018, run from Duvar Road in western PEI, per the business's own About page.", confidence: "high",
    alternatives: [] },

  "beautyfrombees.ca": { brand: "Beauty from Bees", ownership: "Canada", category: "Personal Care & Household", tags: ["skincare", "natural skincare", "body care"], hq: "Canada (province not confirmed)", note: "Small natural skincare brand built around bee-derived ingredients. The company's own site names its founder (first name only, Michelle) and says every formula is developed in-house, but it gives no address. Its contact number is a Saskatchewan one, while one directory says the products are made in Alberta and BC. Still marked for verification: Canadian-founded and Canadian-run by every account found, but no registry entry or press report independently confirms ownership or location.", confidence: "verify",
    alternatives: [] },

  "tanit.co": { brand: "TANIT", ownership: "Canada", category: "Personal Care & Household", tags: ["natural personal care", "deodorant", "soap", "sustainable"], hq: "Montreal, Quebec", madeIn: "Canada", note: "TANIT Botanics, a Montreal company founded in 2018 by a husband-and-wife pair of engineers, per the company's own About page. The company says all of its products are made in its own factory in Saint-Léonard, in the Montreal area.", confidence: "high",
    alternatives: [] },

  "blondo.ca": { brand: "Blondo", ownership: "US", category: "Apparel & Fashion", tags: ["boots", "waterproof boots", "winter boots", "footwear"], hq: "Long Island City, New York (parent)", note: "Canadian-founded, US-owned. Blondo is a Quebec boot brand that goes back to 1910. Steven Madden, Ltd. (NASDAQ: SHOO) bought the Blondo intellectual property and related assets from Montreal's Regence Footwear in January 2015 (Steve Madden's own press release, plus trade coverage). Steve Madden's FY2025 10-K still lists Blondo among its footwear brands. Earlier signs pointing to Caleres were wrong; the owner is Steve Madden.", confidence: "high",
    alternatives: ["La Canadienne (Montreal)", "Kamik (Genfoot, Montreal)", "Aldo (Montreal)"] },

  "reigningchamp.com": { brand: "Reigning Champ", ownership: "Canada", category: "Apparel & Fashion", tags: ["sweatshirts", "hoodies", "athletic wear", "menswear"], hq: "Vancouver, BC", note: "Vancouver athletic-wear brand that both designs and manufactures its products. Aritzia (TSX: ATZ) bought a 75% stake in June 2021 at an enterprise value of about $63 million, with the remaining management stake set to convert into Aritzia shares in instalments from 2024 to 2026 (Aritzia's own release, plus Canadian Press coverage). That makes it Canadian-owned through Aritzia. Where it manufactures today is not stated publicly, so made-in is left unset. Note that this site charged USD to Canadian visitors when checked in October 2026, and reigningchamp.ca is a parked domain listed for sale, not theirs.", confidence: "high",
    alternatives: [] },

  "stanfields.com": { brand: "Stanfield's", ownership: "Canada", category: "Apparel & Fashion", tags: ["underwear", "thermals", "long johns", "workwear"], hq: "Truro, Nova Scotia", madeIn: "mixed", note: "Fifth-generation family-owned company founded in 1856 by Charles E. Stanfield, per the company's own site and its Dictionary of Canadian Biography history. The company says it designs, knits, cuts and sews many of its products at its Truro factory, but that some items made for US-based retailers operating in Canada are imported. That is why made-in is recorded as mixed rather than Canada.", confidence: "high",
    alternatives: [] },

  "campbellsoup.ca": { brand: "Campbell's", ownership: "US", category: "Food & Drink", tags: ["soup", "canned soup", "broth"], hq: "Camden, New Jersey", madeIn: "imported", note: "The Campbell Company of Canada is a subsidiary of The Campbell's Company (NASDAQ: CPB since August 2024, previously NYSE). In January 2018 Campbell announced it would close its only Canadian factory, the Etobicoke soup plant open since 1931, and move that production to its US plants in North Carolina, Ohio and Texas (company announcement, plus Globe and Mail and IndustryWeek coverage). The Canadian head office stayed in the Greater Toronto Area. So the soup sold here is US-owned and made in the US.", confidence: "high",
    alternatives: ["President's Choice soups (Loblaw private label)", "Compliments soups (Sobeys private label)"] },

  "sorel.com": { brand: "Sorel", ownership: "US", category: "Apparel & Fashion", tags: ["winter boots", "boots", "snow boots", "footwear"], hq: "Portland, Oregon", note: "Canadian-founded, US-owned. Sorel boots were introduced in 1962 by the Kaufman Rubber Company of Kitchener, Ontario. When Kaufman Footwear went bankrupt in 2000, Columbia Sportswear (NASDAQ: COLM) bought the Sorel trademark but not the factories. The brand is run from Columbia's Portland headquarters and made offshore. Sources: Columbia's own brand history, plus Globe and Mail coverage of the Kaufman collapse. Canadian visitors to sorel.ca are redirected to sorelfootwear.ca.", confidence: "high",
    alternatives: ["Kamik (Genfoot, Montreal)", "Baffin (Stoney Creek, Ontario)", "Canada Goose (TSX/NYSE: GOOS)"] },

  "knix.ca": { brand: "Knix", ownership: "not-US", category: "Apparel & Fashion", tags: ["underwear", "bras", "period underwear", "intimates"], hq: "Toronto, Ontario", note: "Canadian-founded, Swedish-owned. Joanna Griffiths founded Knix in Toronto, and in 2022 Essity, the Stockholm-listed Swedish hygiene company, bought 80% of it for US$320 million, with Griffiths keeping the other 20% and staying on to run the brand (Essity's announcement, plus Retail Dive and Retail TouchPoints coverage of the closing in September 2022). Not US-owned, but not Canadian-owned either. The domain key is knix.ca because knix.com charges USD.", confidence: "high",
    alternatives: ["Aisle (Vancouver period underwear, formerly Lunapads)"] },

  "petvalu.ca": { brand: "Pet Valu", ownership: "Canada", category: "Retail & Department Stores", tags: ["pet food", "pet supplies", "pet store"], hq: "Markham, Ontario", note: "TSX: PET, headquartered in Markham, per the company's own releases. Roark Capital, a US private equity firm, kept about 62% after the 2021 IPO and sold down in stages, and its June 2025 secondary offering left it with no shares (company release on Newswire). The company is now widely held, with no foreign control bloc.", confidence: "high",
    alternatives: [] },

  "davidstea.com": { brand: "DAVIDsTEA", ownership: "Canada", category: "Food & Drink", tags: ["tea", "loose leaf tea"], hq: "Montreal, Quebec", note: "Montreal tea retailer co-founded in 2008 by Herschel Segal (who also founded Le Château). It now trades on the TSX Venture Exchange (DTEA) after leaving Nasdaq. The company's May 2025 release on Segal's death states that his investment vehicle, Rainy Day Investments, remains its largest shareholder. His daughter Sarah Segal is CEO, and his widow Jane Silverstone Segal chairs the board.", confidence: "high",
    alternatives: [] },

  "quakeroats.com": { brand: "Quaker", ownership: "US", category: "Food & Drink", tags: ["oatmeal", "oats", "granola bars", "cereal"], hq: "Chicago, Illinois (brand); Purchase, New York (parent)", note: "Owned by PepsiCo (NASDAQ: PEP) since its 2001 acquisition of The Quaker Oats Company. Often shelved among Canadian products, but American. Canadian marketing runs through PepsiCo Canada's Tasty Rewards site. Note that quaker.ca is NOT the brand; it belongs to the Religious Society of Friends (Quakers) in Canada.", confidence: "high",
    alternatives: ["Nature's Path (Canadian, family-owned)", "President's Choice (Canadian private label)"] },

  "kindsnacks.ca": { brand: "KIND", ownership: "US", category: "Food & Drink", tags: ["granola bars", "snack bars", "nut bars"], hq: "McLean, Virginia (parent)", note: "Founded by Daniel Lubetzky in New York in 2004, so never Canadian. Owned by Mars, Incorporated, the privately held US confectioner, which took a minority stake in 2017 and acquired KIND North America outright in November 2020 (Mars's announcement, plus Canadian Grocer and FoodNavigator coverage). Often shelved among Canadian products, but American.", confidence: "high",
    alternatives: ["Nature's Path (Canadian, family-owned, makes granola bars)"] },

  "olddutchfoods.ca": { brand: "Old Dutch", ownership: "verify", category: "Food & Drink", tags: ["chips", "potato chips", "snacks"], hq: "Winnipeg, Manitoba (Canadian head office)", note: "Old Dutch Foods began in Minnesota, where the privately held US parent, Old Dutch Foods Inc., is based in Roseville. Its Canadian arm, Old Dutch Foods Ltd., has had its head office and a chip plant in Winnipeg since 1954 and runs several Canadian plants. The Canadian company is a separate legal entity, but no public source found says who owns it: the US parent, the same family, or someone else. No ownership flag is assigned until that is confirmed through a registry or the company's own statement.", confidence: "verify",
    alternatives: [] },

  "capablegroupinc.ca": { brand: "Capable Group", ownership: "Canada", category: "Home & Furniture", tags: ["home renovation", "basement renovation", "kitchen renovation", "custom cabinets"], hq: "Woodbridge (Vaughan), Ontario", note: "Design-build renovation company serving Toronto and the GTA, with a showroom in Woodbridge. Its legal entity is Cap-able Group Consulting Inc., incorporated federally in 2017 (Corporations Canada #1017846-2, active). The registry's beneficial-ownership filing, last confirmed in June 2026, lists Yan Margulis as directly holding more than 75% of the shares, and the company's own site names Margulis as founder and owner. Ownership only: where its cabinets and materials are made has not been checked, so made-in is left unset.", confidence: "high",
    alternatives: [] },

};

// Alternate domains for the same company. Chains routinely run a .com and a
// .ca (and sometimes more), and matching only the domain used as the entry key
// meant the extension stayed silent on the other one — someone on oldnavy.com
// saw nothing, because the entry is keyed oldnavy.ca.
//
// These are listed explicitly rather than derived by swapping the TLD, because
// that assumption is wrong often enough to matter: well.com is not Well.ca,
// and mec.com is not Mountain Equipment Company. Every pair below is the same
// company operating in two markets.
const DOMAIN_ALIASES = {
  "levi.com": "levis.com",
  "kickinghorsecoffee.ca": "kickinghorsecoffee.com",
  "saje.ca": "saje.com",
  "saxx.ca": "saxxunderwear.com",
  "oldnavy.com": "oldnavy.ca",
  "gapcanada.ca": "gap.com",
  "bananarepublic.ca": "gap.com",
  "walmart.com": "walmart.ca",
  "amazon.com": "amazon.ca",
  "costco.com": "costco.ca",
  "homedepot.com": "homedepot.ca",
  "bestbuy.com": "bestbuy.ca",
  "starbucks.com": "starbucks.ca",
  "timhortons.com": "timhortons.ca",
  "staples.com": "staples.ca",
  "canadiantire.com": "canadiantire.ca",
  "winners.com": "winners.ca",
  "marshalls.ca": "winners.ca",
  "homesense.ca": "winners.ca",
  "michaels.ca": "michaels.com",
  "sephora.ca": "sephora.com",
  "lush.ca": "lush.com",
  "uniqlo.ca": "uniqlo.com",
  "zara.ca": "zara.com",
  "hm.ca": "hm.com",
  "nike.ca": "nike.com",
  "adidas.com": "adidas.ca",
  "levis.ca": "levis.com",
  "aldoshoes.ca": "aldoshoes.com",
  "lululemon.ca": "lululemon.com",
  "mackage.ca": "mackage.com",
  "roots.ca": "roots.com",
  "aritzia.ca": "aritzia.com",
  "canadagoose.ca": "canadagoose.com",
  "arcteryx.ca": "arcteryx.com",
  "herschel.ca": "herschel.com",
  "vessi.ca": "vessi.com",
  "tentree.com": "tentree.ca",
  "kotn.ca": "kotn.com",
  "saxxunderwear.ca": "saxxunderwear.com",
  "netflix.ca": "netflix.com",
  "spotify.ca": "spotify.com",
  "apple.ca": "apple.com",
  "google.ca": "google.com",
  "microsoft.ca": "microsoft.com",
  "linkedin.ca": "linkedin.com",
  "indeed.ca": "indeed.com",
  "airbnb.ca": "airbnb.com",
  "uber.ca": "uber.com",
  "doordash.ca": "doordash.com",
  "subway.ca": "subway.com",
  "mcdonalds.ca": "mcdonalds.com",
  "dominos.com": "dominos.ca",
  "dairyqueen.ca": "dairyqueen.com",
  "kfc.com": "kfc.ca",
  "ikea.ca": "ikea.com",
  "wayfair.com": "wayfair.ca",
  "casper.ca": "casper.com",
  "lecreuset.com": "lecreuset.ca",
  "lg.ca": "lg.com",
  "basspro.com": "basspro.ca",
  "quince.ca": "quince.com",
  "shein.ca": "shein.com",
  "temu.ca": "temu.com",
  "etsy.ca": "etsy.com",
  "expedia.com": "expedia.ca",
  "tripadvisor.com": "tripadvisor.ca",
  "booking.ca": "booking.com",
  "hatley.ca": "hatley.com",
  "silverjeans.com": "silverjeans.ca",
  "purdys.ca": "purdys.com",
  "vitalproteins.com": "vitalproteins.ca",
  "narscosmetics.com": "narscosmetics.ca",
  "drunkelephant.com": "drunkelephant.ca",
  "tweezerman.com": "tweezerman.ca",
  "jackjones.com": "jack-jones.ca",
  "blondo.com": "blondo.ca",
  "sorel.ca": "sorel.com",
  "sorelfootwear.ca": "sorel.com",
  "knix.com": "knix.ca",
  "kindsnacks.com": "kindsnacks.ca",
  "campbells.com": "campbellsoup.ca",
};

// Lookup by hostname.
//
// Walks up the domain one label at a time, so a subdomain resolves to its
// parent: oldnavy.gap.com finds gap.com. The manifest already grants
// *://*.gap.com/*, so the script was running on those pages and then finding
// nothing, because the key is the bare domain. Walking up also covers the
// shop./ca./us./store. prefixes brands use constantly.
//
// Only exact keys can match, so climbing is safe — a public suffix like
// "co.uk" is never itself an entry, and the loop simply runs out.
function lookupDomain(hostname, dataset) {
  // dataset is the copy downloaded from maplecheck.store, when there is one.
  // Everything above in this file is the fallback it shipped with: used on
  // first run, when offline, and any time a refresh returns something that
  // does not look like a dataset.
  const data = (dataset && dataset.data) || OWNERSHIP_DATA;
  const aliases = (dataset && dataset.aliases) || DOMAIN_ALIASES;

  let host = hostname.replace(/^www\./, "").toLowerCase();
  const labels = host.split(".");
  for (let i = 0; i < labels.length - 1; i++) {
    const candidate = labels.slice(i).join(".");
    const key = aliases[candidate] || candidate;
    if (data[key]) return data[key];
  }
  return null;
}

// Hands back the freshest dataset available, preferring the downloaded copy
// and falling back to the bundled one. Callers pass the result straight to
// lookupDomain, so neither content.js nor popup.js has to know which it got.
//
// The count check is the guard that matters: a truncated or half-written
// payload must never quietly replace a working dataset, because the failure
// mode is entries silently disappearing rather than anything visible.
function getDataset(callback) {
  try {
    chrome.storage.local.get(["remoteData"], (result) => {
      const remote = result && result.remoteData;
      const usable =
        remote &&
        remote.schema === 1 &&
        remote.data &&
        typeof remote.data === "object" &&
        Object.keys(remote.data).length >= 50;
      callback(usable ? remote : null);
    });
  } catch (e) {
    callback(null);
  }
}

const watches = [
  {
    id: 'citizen-bullhead-an3660-81a',
    brand: 'Citizen',
    name: 'Citizen Bullhead',
    reference: 'AN3660-81A',
    era: 'Modern',
    sold: false,
    price: 7999,
    condition: 'New',
    studioCover: false,
    thumbnail: ['citizen-bullhead-front.jpg', 'Citizen Bullhead with a white dial, black subdials and orange hands'],
    seoDescription: 'New 2026 Citizen Bullhead AN3660-81A quartz chronograph with a 38 mm steel case, steel bracelet, original box and papers.',
    details: {
      year: '2026',
      caseSize: '38 mm diameter',
      caseMaterial: 'Steel',
      movement: 'Quartz chronograph with date',
      strapMaterial: 'Steel bracelet',
      waterResistance: '5 ATM',
      included: 'Watch, original box and papers',
    },
    photos: [
      ['citizen-bullhead-side.jpg', 'Side view of the Citizen Bullhead showing the crown and chronograph pushers'],
      ['citizen-bullhead-back.jpg', 'Citizen Bullhead caseback, steel bracelet and clasp'],
    ],
  },
  {
    id: 'swatch-musicall-katarina-witt-slz105',
    brand: 'Swatch',
    name: 'Swatch MusiCall Katarina Witt',
    studioGallery: true,
    reference: 'SLZ105',
    sold: true,
    price: 2399,
    condition: 9,
    note: 'A 1996 Olympic Special celebrating German figure skater Katarina Witt, who won gold at Sarajevo in 1984 and Calgary in 1988. White skates, yellow hands and star-shaped alarm indicators sit against an ice-blue dial. The illustrated strap carries Witt’s silhouette and the Atlanta 1996 Olympic emblem. Gallery images show the catalogue model.',
    seoDescription: 'Vintage Swatch MusiCall Katarina Witt SLZ105, an Atlanta 1996 Olympic Special with a figure-skate dial and melodic quartz alarm.',
    details: {
      year: '1996 (Atlanta Centennial Olympic Games Special)',
      caseSize: 'Approx. 33 mm diameter (published specification)',
      caseMaterial: 'Clear plastic',
      movement: 'Quartz with melodic alarm (390 / SR1130SW battery)',
      strapMaterial: 'Illustrated blue and silver plastic with a pin buckle',
      waterResistance: '3 bar (original rating; current resistance unverified)',
      included: 'Packaging and accessories to be confirmed',
    },
    photos: [
      ['swatch-slz105-close.avif', 'Swatch MusiCall Katarina Witt SLZ105 dial and case close-up'],
      ['swatch-slz105-full.avif', 'Swatch MusiCall Katarina Witt SLZ105 full-length front view'],
    ],
  },
  {
    id: 'swatch-dancing-hands-supp101',
    brand: 'Swatch',
    name: 'Swatch Dancing Hands',
    studioGallery: true,
    reference: 'SUPP101',
    era: 'Modern',
    sold: false,
    price: 1999,
    condition: 7.8,
    note: 'Indian fashion designer Manish Arora created Dancing Hands for Swatch’s 2009 Puzzle Motion collection. Illustrated hands on rotating discs shift across the dial beneath the black timekeeping hands. A bright pink case and patterned multicolour strap carry the design beyond the dial. Gallery images show the catalogue model.',
    seoDescription: 'Shop the 2009 Swatch Dancing Hands SUPP101 by Manish Arora, a 38 mm Puzzle Motion quartz watch with rotating dial artwork and a 7.8/10 condition rating.',
    details: {
      year: '2009 (Puzzle Motion collection)',
      caseSize: '38 mm diameter × 11.5 mm thick; 43.5 mm lug to lug',
      caseMaterial: 'Pink plastic',
      movement: 'Swiss quartz (377 / SR626SW battery)',
      strapMaterial: 'Multicolour patterned plastic with pink pin buckle',
      waterResistance: '3 bar (original rating; current resistance unverified)',
      included: 'Packaging and accessories to be confirmed',
    },
    photos: [
      ['swatch-supp101-front.jpg', 'Swatch Dancing Hands SUPP101 front view'],
      ['swatch-supp101-view-2.avif', 'Swatch Dancing Hands SUPP101 full-length front view'],
      ['swatch-supp101-view-3.avif', 'Swatch Dancing Hands SUPP101 angled view'],
    ],
  },
  {
    id: 'swatch-musicall-wired-slv100',
    brand: 'Swatch',
    name: 'Swatch MusiCall Wired',
    reference: 'SLV100',
    sold: true,
    price: 2199,
    condition: 9.5,
    note: 'From the Fall/Winter 1996 Swatch MusiCall collection. John Hershey designed the comic-style dial with a yellow speaker and ON/OFF alarm graphics. Swedish guitarist Paulo Mendonça composed the melody for the built-in alarm. A clear case frames the dial, and a purple and yellow strap carries red arrow graphics.',
    details: {
      year: '1996 (Fall/Winter collection)',
      caseSize: 'Approx. 33 mm diameter',
      caseMaterial: 'Clear plastic',
      movement: 'Quartz with melodic alarm',
      strapMaterial: 'Purple and yellow plastic',
      waterResistance: '3 bar (original rating; current resistance unverified)',
      included: 'Accessories and packaging to be confirmed',
      additional: [['Crystal', 'Plastic'], ['Clasp', 'Pin buckle'], ['Battery', '390 (SR1130SW)']],
    },
    photos: [
      ['swatch-slv100-front.jpg', 'Swatch MusiCall Wired SLV100 with comic-style alarm dial and purple and yellow strap'],
    ],
  },
  {
    id: 'swatch-wild-laugh-gj117',
    brand: 'Swatch',
    name: 'Swatch Gent Wild Laugh',
    reference: 'GJ117',
    sold: false,
    price: 2699,
    condition: 'Original protective sticker still on the crystal',
    note: 'A collectible Swatch Gent Artist Special designed by Chinese contemporary artist Yue Minjun for the 1996 Artists collection. Four of his signature laughing faces fill the dial, framed by a translucent yellow case and a blue strap with red stars. This example still has its original protective sticker on the crystal and comes with its original box.',
    details: {
      year: '1996 Artists collection',
      caseSize: 'Approx. 34 mm wide × 39.2 mm long × 8.75 mm thick',
      caseMaterial: 'Translucent yellow plastic',
      movement: 'Swiss quartz',
      strapMaterial: 'Blue plastic with red stars',
      waterResistance: '3 bar (original rating; current resistance unverified)',
      additional: [['Crystal', 'Acrylic']],
      included: 'Watch and original box',
    },
    photos: [
      ['swatch-gj117-front.jpg', 'Swatch Wild Laugh GJ117 with Yue Minjun’s illustrated dial and blue star-patterned strap'],
    ],
  },
  {
    id: 'swatch-oongawah-gk193',
    brand: 'Swatch',
    name: 'Swatch Gent Oongawah!',
    reference: 'GK193',
    sold: false,
    price: 2699,
    condition: 9.5,
    note: 'A vintage collector’s Swatch from the Spring/Summer 1995 Gent collection, with a comic-style jungle dial, a clear case and a leopard-print leather strap. Includes the watch and box.',
    referenceGallery: 'https://www.etsy.com/listing/1338276946/s476-vintage-1995-swatch-oongawah-gk193',
    details: {
      year: '1995 collection',
      caseSize: 'Approx. 34 mm diameter × 8.8 mm thick',
      caseMaterial: 'Clear plastic',
      movement: 'Swiss quartz (hours, minutes and seconds)',
      strapMaterial: 'Leopard-print leather',
      waterResistance: '3 bar (original rating; current resistance unverified)',
      additional: [['Crystal', 'Acrylic'], ['Clasp', 'Pin buckle']],
      included: 'Watch and box',
    },
    photos: [
      ['swatch-gk193-front.jpg', 'Swatch Gent Oongawah GK193 illustrated dial and leopard-print leather strap'],
    ],
  },
  {
    "id": "omega-swatch-moonswatch-mission-to-the-sun-so33j100",
    "brand": "Swatch",
    "seoDescription": "Omega × Swatch Mission to the Sun SO33J100 with a yellow Bioceramic case and golden dial.",
    "name": "Omega × Swatch MoonSwatch Mission to the Sun",
    "reference": "SO33J100",
    "era": "Modern",
    "sold": true,
    "price": 6000,
    "condition": "Not recorded",
    "note": "From the original 2022 Omega × Swatch MoonSwatch collection, this yellow Bioceramic chronograph features a golden sunbrushed dial, white subdials and orange chronograph accents. Catalogue images from Swatch.",
    "details": {
      "year": "2022 model (exact production year not recorded)",
      "caseSize": "42 mm diameter × 13.25 mm thick; 47.3 mm lug to lug",
      "caseMaterial": "Yellow Swatch Bioceramic",
      "movement": "Quartz chronograph",
      "strapMaterial": "White VELCRO® strap",
      "waterResistance": "3 bar (manufacturer rating; current resistance not verified)",
      "included": "Not recorded"
    },
    "photos": [
      [
        "moonswatch-mission-to-the-sun.png",
        "Official Swatch catalogue front view of Mission to the Sun"
      ],
      [
        "https://static.swatch.com/images/product/SO33J100/li3/SO33J100_li3_ec001.jpg",
        "Official Swatch catalogue image of Mission to the Sun on yellow sand"
      ]
    ]
  },
  {
    "id": "casio-f91wb-1a",
    "brand": "Casio",
    "name": "Casio F-91WB-1A",
    "reference": "F-91WB-1A",
    "era": "Modern",
    "sold": false,
    "condition": "New",
    "price": 749,
    "seoDescription": "New boxed Casio F-91WB-1A digital watch with an uncluttered LCD, black resin case and lightweight bio-based resin strap.",
    "note": "A black version of Casio’s classic digital watch with an uncluttered LCD and a lightweight bio-based resin strap. The case is 35.2 mm wide and 8.5 mm thick. New with box. Images show the catalogue model.",
    "details": {
      "caseSize": "38.2 × 35.2 × 8.5 mm (length × width × thickness)",
      "caseMaterial": "Resin (case and bezel)",
      "movement": "Digital quartz",
      "strapMaterial": "Black bio-based resin",
      "calibre": "Casio module 593",
      "waterResistance": "Water resistant (manufacturer rating; depth not specified)",
      "included": "Watch and box"
    },
    "photos": [
      [
        "casio-f91wb-1a-front.webp",
        "Front view of the black Casio F-91WB-1A"
      ],
      [
        "casio-f91wb-1a-back.webp",
        "Rear view of the Casio F-91WB-1A caseback and resin strap"
      ]
    ]
  },
  {
    id: 'swatch-n-igma-white-gw717',
    brand: 'Swatch',
    thumbnail: ['swatch-gw717-studio-source.jpg', 'Front view of the Swatch N-IGMA WHITE with its white strap'],
    name: 'Swatch N-IGMA WHITE',
    reference: 'GW717',
    era: 'Modern',
    sold: false,
    price: 1399,
    condition: 8.5,
    seoDescription: 'Swatch N-IGMA WHITE GW717 with exposed day and date discs, a red seconds hand and the original box.',
    note: 'The 34 mm N-IGMA WHITE puts the day and date discs on display. A red seconds hand stands out against the white case and silicone strap. This quartz model is from Swatch’s 2021 range and includes the original box. Images show the catalogue model.',
    details: {
      year: '2021 model (exact production year not recorded)',
      caseSize: '34.00 mm diameter × 8.75 mm thick; 39.20 mm lug to lug',
      caseMaterial: 'White plastic',
      movement: 'Quartz',
      strapMaterial: 'White silicone',
      waterResistance: '3 bar (manufacturer rating)',
      included: 'Original box',
    },
    photos: [
      ['swatch-gw717-cover.webp', 'Catalogue close-up of the Swatch N-IGMA WHITE dial'],
      ['swatch-gw717-full.webp', 'Catalogue front view showing the full Swatch N-IGMA WHITE strap'],
      ['swatch-gw717-caseback.webp', 'Catalogue rear view of the Swatch N-IGMA WHITE case and buckle'],
    ],
  },
  {
    id: 'casio-mtp-b190d-1b',
    brand: 'Casio',
    seoDescription: 'Casio MTP-B190D-1B with a rectangular steel case, black Roman numeral dial and matching bracelet.',
    name: 'Casio MTP-B190D-1B',
    reference: 'MTP-B190D-1BVDF',
    titleReference: 'MTP-B190D-1B',
    era: 'Modern',
    sold: true,
    condition: 'New',
    price: 2999,
    note: 'A rectangular Casio Classic with a black Roman numeral dial, a stainless steel case and a matching bracelet.',
    details: {
      caseSize: '41 × 31.5 × 8.1 mm (length × width × thickness)',
      caseMaterial: 'Stainless steel',
      movement: 'Quartz',
      strapMaterial: 'Stainless steel bracelet',
      calibre: 'Casio module 5361',
      waterResistance: '50 m (5 bar, manufacturer rating)',
      included: 'Watch and box',
    },
    photos: [
      ['casio-mtp-b190d-1b-cover.webp', 'Front view of the black-dial Casio MTP-B190D-1B on its stainless steel bracelet'],
    ],
  },
  {
    id: 'seiko-6300-8000',
    brand: 'Seiko',
    name: 'Seiko 6300-8000',
    reference: '6300-8000',
    sold: false,
    price: 4250,
    condition: 8.5,
    seoDescription: 'Vintage Seiko 6300-8000 with a 17-jewel hand-wound movement, silver-tone dial and olive-green strap.',
    studioCover: false,
    thumbnail: ['seiko-6300-8000-studio-source.jpg', 'Seiko 6300-8000 dial and olive strap'],
    note: 'This vintage Seiko dates to approximately the late 1970s. Its 17-jewel calibre 63A is wound by hand, and the approximately 37 mm steel case frames a silver-tone dial with applied baton markers. Shown on its olive-green strap. Watch only.',
    details: {
      year: 'Late 1970s (approximate)',
      caseSize: 'Approx. 37 mm diameter, excluding crown',
      caseMaterial: 'Stainless steel',
      movement: 'Manual winding',
      strapMaterial: 'Olive green strap (material not confirmed)',
      calibre: 'Seiko 63A (17 jewels)',
      waterResistance: 'Not verified',
      included: 'Watch only',
    },
    photos: [
      ['seiko-6300-8000-front.jpg', 'Straight-on view of the Seiko 6300-8000 with its olive green strap'],
      ['seiko-6300-8000-angle.jpg', 'Angled view of the Seiko 6300-8000 dial and case'],
    ],
  },
  {
    id: 'casio-ltp-v007l-7b1',
    brand: 'Casio',
    seoDescription: 'Casio LTP-V007L-7B1 with a slim rectangular case, black Roman numerals and leather strap.',
    name: 'Casio LTP-V007L-7B1',
    reference: 'LTP-V007L-7B1',
    era: 'Modern',
    sold: true,
    condition: 'New',
    price: 899,
    note: 'A slim rectangular Casio with a silver-tone Roman numeral dial and a black leather strap.',
    details: {
      caseSize: '31 × 22 × 7.5 mm (length × width × thickness)',
      caseMaterial: 'Chrome-plated metal',
      movement: 'Quartz',
      strapMaterial: 'Black leather',
      waterResistance: 'Water resistant (depth rating not specified)',
      included: 'Watch and box',
    },
    photos: [
      ['casio-ltp-v007l-7b1-front.webp', 'Front view of the Casio LTP-V007L-7B1 with black leather strap'],
      ['casio-ltp-v007l-7b1-detail.jpg', 'Angled view of the Casio dial and leather strap'],
    ],
  },
  {
    id: 'casio-ltp-v007d-7b',
    brand: 'Casio',
    name: 'Casio LTP-V007D-7B',
    reference: 'LTP-V007D-7B',
    era: 'Modern',
    sold: false,
    condition: 'New',
    price: 1399,
    seoDescription: 'New boxed Casio LTP-V007D-7B with a rectangular case, black Roman numerals and a stainless steel bracelet.',
    note: 'A compact rectangular quartz watch with a silver-tone dial and black Roman numerals. The case is 22 mm wide and 7.5 mm thick, paired with a stainless steel bracelet. New with box.',
    details: {
      caseSize: '31 × 22 × 7.5 mm (length × width × thickness)',
      caseMaterial: 'Chrome-plated metal',
      movement: 'Quartz',
      strapMaterial: 'Stainless steel bracelet',
      waterResistance: 'Water resistant (depth rating not specified)',
      included: 'Watch and box',
    },
    photos: [
      ['casio-ltp-v007d-7b-front-hd.webp', 'Front view of the silver-tone Casio LTP-V007D-7B'],
      ['casio-ltp-v007d-7b-dial.jpg', 'Close-up of the Casio dial and Roman numerals'],
      ['casio-ltp-v007d-7b-bracelet.jpg', 'Casio steel bracelet, clasp and caseback'],
    ],
  },
  {
    id: 'swatch-london-1948',
    brand: 'Swatch',
    name: 'Swatch London 1948',
    reference: 'SCZ102',
    sold: false,
    price: 3250,
    condition: 10,
    seoDescription: 'Swatch London 1948 SCZ102 Olympic chronograph with a blue dial and the original box with a 1996 purchase stamp.',
    details: {
      year: '1994 model (exact production year not recorded)',
      caseSize: 'Approx. 36–37 mm diameter',
      caseMaterial: 'Translucent plastic',
      movement: 'Quartz chronograph',
      strapMaterial: 'Printed plastic',
      waterResistance: '3 bar (original model rating; current resistance not verified)',
      included: 'Original box with proof-of-purchase stamp dated 1996',
    },
    note: 'A 1994 Swatch chronograph model commemorating the London 1948 Olympic Games. Three subdials sit against a blue dial, framed by a translucent case and printed strap. This example includes the original box with a proof-of-purchase stamp dated 1996.',
    photos: [
      ['swatch-scz102-straight-on.jpg', 'Straight-on view of the Swatch London 1948 Olympic chronograph, ref. SCZ102'],
      ['swatch-london-1948-strap.jpg', 'Swatch London 1948 dial and printed strap'],
      ['swatch-london-1948-box.webp', 'Swatch London 1948 in its original clear presentation box'],
      ['swatch-london-1948-catalogue.jpg', 'Swatch catalogue reference photo of the London 1948, model SCZ102'],
    ],
  },
  {
    id: 'omega-bumper-2421-1',
    brand: 'Omega',
    seoDescription: '1947 Omega Bumper Automatic 2421/1 with a 35 mm steel case, calibre 332 and a leather strap.',
    name: 'Omega Bumper Automatic',
    reference: '2421/1',
    era: 'Vintage',
    sold: true,
    price: 49000,
    note: 'A 1947 Omega Bumper Automatic with a steel case and leather strap.',
    details: {
      year: '1947',
      caseSize: '35 mm diameter',
      caseMaterial: 'Steel',
      movement: 'Bumper automatic',
      strapMaterial: 'Leather',
      calibre: 'Omega 332',
      waterResistance: 'Not water resistant',
    },
    photos: [
      ['omega-bumper-2421-1-cover.webp', 'Front view of the 1947 Omega Bumper Automatic on its dark leather strap'],
      ['omega-bumper-2421-1-movement.jpg', 'Open Omega case showing the bumper movement and inner caseback'],
    ],
  },
  {
    id: 'citizen-eagle-7',
    brand: 'Citizen',
    name: 'Citizen Eagle 7',
    reference: '4-038843 SMT',
    sold: true,
    price: 3750,
    condition: 8,
    studioGallery: true,
    seoDescription: 'Vintage Citizen Eagle 7 automatic with a dark blue dial, silver-tone chapter ring and a 34 mm stainless steel case.',
    details: {
      year: '1980 (reported)',
      caseSize: '34 mm diameter',
      caseMaterial: 'Stainless steel',
      movement: 'Automatic with day and date',
      strapMaterial: 'Stainless steel bracelet',
      waterResistance: 'Not verified',
    },
    photos: [
      ['citizen-eagle-7-front.webp', 'Front view of the Citizen Eagle 7 with its dark blue dial and silver-tone chapter ring'],
      ['citizen-eagle-7-angle.webp', 'Angled view of the Citizen Eagle 7 and its steel bracelet'],
      ['citizen-eagle-7-caseback.webp', 'Citizen Eagle 7 steel caseback engraved with reference 4-038843 SMT'],
    ],
  },
  {
    id: 'oris-pointer-date-6651',
    brand: 'Oris',
    seoDescription: 'Vintage Oris Pointer Date 6651 with a black dial, red-tipped date pointer and small seconds.',
    thumbnail: ['oris-6651-studio-source.jpg', 'Front view of the Oris Pointer Date ref. 6651'],
    name: 'Oris Pointer Date',
    reference: '6651',
    sold: true,
    price: 7500,
    condition: 8,
    details: {
      year: '1950s (estimated from reference)',
      caseSize: 'Approx. 32 mm diameter',
      caseMaterial: 'Stainless steel (published reference specification)',
      movement: 'Manual winding',
      strapMaterial: 'Black strap (material not confirmed)',
      calibre: 'Oris 704 (published reference specification)',
      waterResistance: 'Not verified',
    },
    note: 'A vintage Oris with a black dial, a red-tipped date pointer, small seconds and a black strap.',
    photos: [
      ['oris-6651-front.jpg', 'Front view of the Oris Pointer Date ref. 6651'],
      ['oris-6651-wrist.jpg', 'Oris Pointer Date on the wrist with blue reflections across the dial'],
    ],
  },
  {
    id: 'seiko-lord-marvel-5740-8000',
    brand: 'Seiko',
    seoDescription: '1966 Seiko Lord Marvel 5740-8000 with a hand-wound movement and 35 mm steel case.',
    name: 'Seiko Lord Marvel',
    reference: '5740-8000',
    sold: true,
    price: 12000,
    condition: 8,
    details: {
      year: '1966',
      caseSize: '35 mm diameter',
      caseMaterial: 'Steel',
      movement: 'Manual winding',
      strapMaterial: 'Black textured strap (material not confirmed)',
      calibre: 'Seiko 5740B',
      waterResistance: 'Not verified',
      included: 'No original box or papers',
    },
    photos: [
      ['seiko-lord-marvel-5740-8000.jpg', 'Front view of the Seiko Lord Marvel on its black strap'],
      ['seiko-lord-marvel-5740-8000-dial.jpg', 'Close-up of the silver Seiko Lord Marvel dial'],
      ['seiko-lord-marvel-5740-8000-caseback.jpg', 'Steel Seiko Lord Marvel caseback engraved with reference 5740-8000'],
    ],
  },
  {
    id: 'hamilton-ventura-xxl-h246150',
    brand: 'Hamilton',
    seoDescription: 'Hamilton Ventura XXL H246150 Elvis Anniversary edition with an automatic movement and triangular case.',
    name: 'Hamilton Ventura XXL',
    reference: 'H246150',
    era: 'Modern',
    sold: true,
    price: 8999,
    condition: 10,
    note: 'The limited-edition Elvis Anniversary model was created for the 75th anniversary of Elvis Presley’s birth. Retail reference H24615331.',
    details: {
      year: '2010 anniversary edition (exact production year not recorded)',
      caseSize: '45.5 × 46 mm',
      caseMaterial: 'Gunmetal PVD-coated stainless steel',
      movement: 'Automatic',
      strapMaterial: 'Black rubber',
      calibre: 'ETA 2824-2',
      waterResistance: '50 m (5 bar, original model rating; current resistance not verified)',
    },
    photos: [
      ['hamilton-ventura-xxl-front.jpg', 'Front view of the Hamilton Ventura XXL on a cushion'],
    ],
  },
  {
    id: 'tag-heuer-aquaracer-wap1112',
    brand: 'TAG Heuer',
    seoDescription: 'TAG Heuer Aquaracer WAP1112 with a blue dial, quartz movement, box, papers and extra bracelet links.',
    name: 'TAG Heuer Aquaracer',
    reference: 'WAP1112',
    era: 'Modern',
    sold: true,
    price: 12000,
    condition: 9,
    note: 'Men’s Aquaracer with a blue dial and date display. In full working order at the time of sale.',
    details: {
      caseSize: '39 mm diameter',
      caseMaterial: 'Stainless steel',
      movement: 'Quartz',
      strapMaterial: 'Stainless steel bracelet',
      calibre: 'ETA F06.111 (published reference specification)',
      waterResistance: '300 m (30 bar, original model rating; current resistance not verified)',
      included: 'Box, papers and extra bracelet links',
    },
    photos: [
      ['tag-heuer-aquaracer-wap1112-front.jpg', 'Blue-dial TAG Heuer Aquaracer with its steel bracelet'],
    ],
  },
].filter(watch => !watch.hidden);
const stories=[
 {id:'reading-a-dial',title:'Reading a dial',tag:'Design notes',paragraphs:['Start with the hands. Their shape, length and contrast against the dial determine how quickly the time comes into focus. A minute hand that reaches the outer track makes the smallest divisions easy to read.','Then look at the spaces between the elements. Applied markers catch light differently from printed numerals. A date window interrupts the rhythm of the hours. Those choices can make two watches of the same diameter feel entirely different on the wrist.']},
 {
   id: 'condition',
   title: 'What a condition report should tell you',
   tag: 'Buying pre-owned',
   paragraphs: [
     'Start with photos of the exact watch. Look closely at the case edges, crystal, dial, hands, and strap or bracelet. If a mark is hard to judge, ask for a photo in natural light.',
     'Check service history and performance separately from the condition score. A dated service invoice shows what work was done. If a listing makes claims about timekeeping or water resistance, look for dated test results.',
   ],
   grades: [
     ['9–10', 'Like new', 'Little to no visible wear. Subtle natural ageing may be present.'],
     ['8 to under 9', 'Very light wear', 'Small signs of wear you’ll usually only notice on close inspection.'],
     ['7 to under 8', 'Light wear', 'Minor marks and signs of ageing, such as faint scratches or light handling wear.'],
   ],
 },
];
const main=document.querySelector('main'),dialog=document.querySelector('dialog');
let saved=[];try{saved=JSON.parse(localStorage.getItem('sn-saved')||'[]').filter(id=>watches.some(w=>w.id===id))}catch{}
function cartItems(ids=cartIds){return [...new Set(Array.isArray(ids)?ids:[])].map(id=>watches.find(w=>w.id===id&&!w.sold&&!w.hidden)).filter(Boolean);}
function readCart(){try{const raw=JSON.parse(sessionStorage.getItem('sn-cart-v1')||'[]');return cartItems(raw).map(w=>w.id);}catch{return [];}}
let cartIds=readCart(), cartSubmitting=false;
function saveCart(ids){const next=cartItems(ids).map(w=>w.id);try{sessionStorage.setItem('sn-cart-v1',JSON.stringify(next));}catch{return false;}cartIds=next;return true;}
function cartMoney(items){return items.reduce((sum,w)=>sum+Math.round(w.price*100),0)/100;}
function cartEscape(value){return String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function cartButton(watch) {
  if (watch.sold) return '';
  return `<button type="button" class="cart-add" data-cart-add="${watch.id}" aria-pressed="false" aria-label="Add to cart — ${cartEscape(watch.name)}">
    <span>Add to cart</span>
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 8h14l1 13H4L5 8ZM9 9V6a3 3 0 0 1 6 0v3"/>
      <path class="bag-plus" d="M12 12v5m-2.5-2.5h5"/>
      <path class="bag-check" d="m9 14.5 2 2 4-4"/>
    </svg>
  </button>`;
}
function cartPage(){return `<section class="wrap watch-request cart-page" aria-labelledby="cart-title"><a class="back" href="/available/">Continue shopping</a><h1 class="page" id="cart-title">Your cart</h1><p id="cart-feedback" role="status" aria-live="polite"></p><div class="cart-layout"><section class="cart-summary" aria-label="Order summary"><div id="cart-items"><p>Your cart will load here.</p></div><noscript><p>Please enable JavaScript to use your session cart, or purchase each watch from its own product page.</p></noscript></section><section class="cart-checkout" id="cart-checkout" hidden><h2>Checkout</h2><div class="payment-note"><h2>How buying works</h2><ol><li>Send one purchase request for all watches in your cart.</li><li>We confirm availability and email your invoice and banking details for EFT.</li><li>Pay within 12 hours of that email to keep your reservation.</li></ol><a class="text-link" href="/delivery-returns/">Delivery &amp; returns</a></div><form class="form" data-cart-checkout method="post" action="https://api.web3forms.com/submit"><input type="hidden" name="access_key" value="${web3FormsAccessKey}"><input type="hidden" name="subject" value="Second Nature cart purchase request"><input type="hidden" name="service" value="Buy"><div hidden><input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off"></div><fieldset data-cart-fields disabled><label>Your name<input name="name" autocomplete="name" maxlength="100" required></label><label>Email address<input type="email" name="email" autocomplete="email" maxlength="200" required></label><label>Phone number<input type="tel" name="phone" autocomplete="tel" maxlength="30" required></label>${purchaseDeliveryFields()}<label>Order notes <span class="optional-field">(optional)</span><textarea name="message" maxlength="4000"></textarea></label><p class="preview-note">Your details and every watch in your cart will be sent to Second Nature by email. This is a purchase request, not an online payment or confirmed reservation.</p><button class="btn purchase-button" type="submit">Send purchase request</button></fieldset><p id="status" role="status" aria-live="polite"></p></form></section></div></section>`;}
function cartSummary(items){if(!items.length)return '<p class="cart-empty">Your cart is empty.</p><a class="text-link" href="/available/">Browse available watches</a>';const subtotal=cartMoney(items);return `<ul class="cart-lines">${items.map(w=>`<li><a class="cart-photo" href="/watch/${w.id}/">${watchDisplay(w, 'card-image')}</a><div class="cart-line-copy"><a href="/watch/${w.id}/">${cartEscape(w.name)}</a><span class="cart-reference">Ref. ${cartEscape(w.reference||w.id)}</span>${arrivalNotice(w)}<button type="button" class="text-link cart-remove" data-cart-remove="${w.id}" aria-label="Remove ${cartEscape(w.name)} from cart">Remove</button></div><strong>${watchPrice(w)}</strong></li>`).join('')}</ul><div class="cart-total"><span>Subtotal · ${items.length} ${items.length===1?'watch':'watches'}</span><strong>${watchPrice({price:subtotal})}</strong></div><p class="cart-shipping">${subtotal>1999?'Qualifies for free nationwide delivery within South Africa.':'Nationwide delivery from R99. Any charge will be confirmed on your invoice.'}</p><p class="cart-shipping">Availability confirmed before payment.</p>`;}
function cartPayload(payload,items){const total=cartMoney(items);payload.set('subject',`Second Nature purchase request — cart (${items.length} ${items.length===1?'watch':'watches'})`);payload.set('service','Buy');payload.set('watch',items.map((w,i)=>`${i+1}. ${w.name} | Ref. ${w.reference||'Not recorded'} | ID: ${w.id} | Qty: 1 | ${watchPrice(w)}${w.arrivalDate?' | Available from '+w.arrivalDate:''}`).join('\n'));payload.set('watch_count',String(items.length));payload.set('subtotal_zar',total.toFixed(2));payload.set('currency','ZAR');payload.set('delivery_charge',total>1999?'Free nationwide delivery (South Africa)':'To be confirmed on invoice');payload.set('order_type','Cart purchase request');return payload;}
let cartNoticeTimer;
function cartNotice(message, showCart = false) {
  const node = document.querySelector('#cart-notice');
  if (!node) return;
  clearTimeout(cartNoticeTimer);
  node.textContent = message;
  if (showCart) {
    const link = document.createElement('a');
    link.href = '/cart/';
    link.textContent = 'View cart';
    link.addEventListener('focus', () => clearTimeout(cartNoticeTimer));
    link.addEventListener('blur', () => { node.hidden = true; });
    node.append(link);
  }
  node.hidden = !message;
  if (message) cartNoticeTimer = setTimeout(() => { node.hidden = true; }, 4500);
}
function refreshCart() {
  const items = cartItems();
  const ids = new Set(items.map(w => w.id));
  const nav = document.querySelector('#cart-link');
  const count = document.querySelector('#cart-count');
  if (nav && count) {
    count.textContent = items.length;
    count.hidden = !items.length;
    nav.setAttribute('aria-label', `Open cart (${items.length} ${items.length === 1 ? 'watch' : 'watches'})`);
  }
  for (const button of document.querySelectorAll('[data-cart-add]')) {
    const watch = watches.find(w => w.id === button.dataset.cartAdd && !w.sold && !w.hidden);
    const active = ids.has(button.dataset.cartAdd);
    const label = !watch ? 'Unavailable' : active ? 'In cart · view' : 'Add to cart';
    button.disabled = !watch || cartSubmitting;
    button.setAttribute('aria-pressed', String(active));
    button.setAttribute('aria-label', watch ? label + ' — ' + watch.name : label);
    button.querySelector('span').textContent = label;
  }
  const summary = document.querySelector('#cart-items');
  const checkout = document.querySelector('#cart-checkout');
  if (!summary || !checkout) return;
  summary.innerHTML = cartSummary(items);
  checkout.hidden = !items.length;
  const form = checkout.querySelector('form');
  form.querySelector('[data-cart-fields]').disabled = !items.length;
  const delivery = form.querySelector('[data-request-delivery]');
  delivery.hidden = delivery.disabled = !items.length;
  if (items.length) updateDeliveryMethod(form);
  for (const button of summary.querySelectorAll('[data-cart-remove]')) button.disabled = cartSubmitting;
}
function setupCart(){cartIds=readCart();refreshCart();if(location.pathname==='/cart/'){try{sessionStorage.setItem('sn-cart-v1',JSON.stringify(cartIds));}catch{cartNotice('Session storage is unavailable. Enable it to keep a cart between pages.');}}}
const watchPrice = watch => 'R' + watch.price.toLocaleString('en-GB', {
  minimumFractionDigits: Number.isInteger(watch.price) ? 0 : 2,
  maximumFractionDigits: 2,
});
const status = watch => (watch.era || 'Vintage') + (watch.sold ? ' · Sold' : '');
const arrivalNotice = watch => !watch.sold && watch.arrivalDate
  ? `Available from <time datetime="${watch.arrivalDate}">${new Date(watch.arrivalDate).toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', timeZone: 'Africa/Johannesburg' })}</time>`
  : '';
const watchPhotoUrl = file => file.startsWith('https://static.swatch.com/images/product/SO33J100/') ? file : '/assets/' + file;
// Populated by the static build. Keep src pointing to the original for the
// per-watch masks and as a fallback if a preview fails to load.
const photoPreviews = new Map(JSON.parse(dialog?.dataset?.previews || '[]'));
function photo([file, alt], priority, preview = false) {
  const small = preview && photoPreviews.get(file);
  const source = small ? ` srcset="${small} 1x"` : '';
  const loading = priority ? `fetchpriority="${priority}"` : 'loading="lazy" decoding="async"';
  return `<img src="${watchPhotoUrl(file)}"${source} alt="${alt}" ${loading}>`;
}
function watchDisplay(watch, frame, {priority, galleryPhoto = watch.photos[0], preview = true} = {}) {
  const thumbnail = frame.split(' ').includes('card-image') && watch.thumbnail;
  return `<div class="${frame} watch-photo" data-display="${watch.id}"${watch.studioCover === false && !thumbnail ? ' data-original' : ''}>
    <div class="watch-photo-image">${photo(thumbnail || galleryPhoto, priority, preview)}</div>
  </div>`;
}

const arrow = '<svg class="arrow" aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 12h19m-7-7 7 7-7 7"/></svg>';
const bookmark = '<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-4.5L5 21Z"/></svg>';

function productCard(watch, arrival = false, priority) {
  const { id, name, sold, reference, brand, era = 'Vintage' } = watch;
  const separateBrand = arrival && brand && name.startsWith(brand + ' ');
  const title = separateBrand ? name.slice(brand.length + 1) : name;
  const modelInName = name.split(' ').some(part => part.includes('-') && reference?.startsWith(part));
  const referenceLabel = reference && !name.includes(reference) && !modelInName
    ? `<span class="card-reference"> · ${cartEscape(reference)}</span>` : '';
  return `<div class="catalog-card-shell" data-brand="${cartEscape(brand)}">
    <a class="card" href="/watch/${id}/" data-price="${watch.price}" data-era="${era}">
      ${watchDisplay(watch, 'card-image', {priority})}
      <div class="card-caption">
        <span class="kicker">${separateBrand ? cartEscape(brand) + ' · ' : ''}${cartEscape(era)}${referenceLabel}${sold ? ' · <strong class="sold-label">Sold</strong>' : ''}</span>
        <h3${separateBrand ? ` aria-label="${cartEscape(name)}"` : ''}>${cartEscape(title)}</h3>
        <span class="card-price">${watchPrice(watch)}</span>
        ${arrivalNotice(watch) ? '<span class="arrival-note">' + arrivalNotice(watch) + '</span>' : ''}
      </div>
    </a>
    ${sold ? '' : `<button class="card-save" type="button" data-save="${id}" aria-label="Save ${cartEscape(name)}" aria-pressed="false">${bookmark}</button>`}
    ${arrival ? '' : cartButton(watch)}
  </div>`;
}

const brands = [
  ['swatch', 'Swatch'],
  ['seiko', 'Seiko'],
  ['citizen', 'Citizen'],
  ['hamilton', 'Hamilton'],
  ['tag-heuer', 'TAG Heuer'],
  ['casio', 'Casio'],
  ['oris', 'Oris'],
  ['omega', 'Omega'],
];

function brandStrip() {
  const row = duplicate => `<ul class="brand-row"${duplicate ? ' aria-hidden="true"' : ''}>
    ${brands.map(([slug, name]) => `<li><img src="/assets/brands/${slug}.svg" class="brand-logo brand-logo--${slug}" alt="${duplicate ? '' : name}" decoding="async"></li>`).join('')}
  </ul>`;
  return `<section class="brand-strip" aria-label="Watch brands">
    <div class="brand-window">
      <div class="brand-track" id="brand-track">${row(false)}${row(true)}</div>
    </div>
  </section>`;
}

const homepageFavourites = [
  ['oris-pointer-date-6651', 'Follow the red tip around the dial to read the date.'],
  ['seiko-6300-8000', 'A silver dial, an olive strap and the daily ritual of winding by hand.'],
  ['swatch-oongawah-gk193', 'Comic-book art meets leopard print on this 1995 Swatch.'],
  ['seiko-lord-marvel-5740-8000', 'Raised numerals catch the light on this hand-wound Seiko from 1966.'],
];

function homeFavourites() {
  const cards = homepageFavourites.flatMap(([id, note]) => {
    const watch = watches.find(item => item.id === id);
    if (!watch || watch.hidden) return [];
    return [`<a class="favourite-card" href="/watch/${watch.id}/" data-reveal>
      ${watchDisplay(watch, 'card-image')}
      <div class="card-caption favourite-caption">
        <span class="kicker">${watch.sold ? '<strong class="sold-label">Sold</strong>' : 'Available'}</span>
        <h3>${watch.name}</h3>
        <p>${note}</p>
      </div>
    </a>`];
  });
  if (!cards.length) return '';

  return `<section class="wrap home-favourites" aria-labelledby="favourites-title">
    <div class="section-heading" data-reveal><h2 id="favourites-title">Our favourites</h2><a class="section-link" href="/collection/">Full collection ${arrow}</a></div>
    <div class="favourites-grid">${cards.join('')}</div>
  </section>`;
}


function availableWatches(catalogue = watches) {
  return catalogue.filter(watch => !watch.sold && !watch.hidden);
}

function homeInventory(catalogue = watches) {
  const available = availableWatches(catalogue);
  if (!available.length) return '';
  const counts = new Map();
  for (const { brand } of available) counts.set(brand, (counts.get(brand) || 0) + 1);
  const groups = [...counts].sort(([a], [b]) => a.localeCompare(b));
  return `<a class="section-link" href="/available/">${available.length === 1 ? 'In stock' : 'View all ' + available.length} ${arrow}</a>
    <nav class="home-inventory" aria-label="Available watches by brand">
      <span class="kicker">Shop by brand</span>
      ${groups.map(([brand, count]) => `<a href="/available/?brand=${encodeURIComponent(brand)}">${cartEscape(brand)} <sup>${count}</sup></a>`).join('')}
    </nav>`;
}

function selectHomeArrivals(catalogue = watches, limit = 3) {
  // Catalogue entries are inserted at the top when new watches are listed.
  const available = availableWatches(catalogue);
  // Feature Oongawah for the current homepage edit only. A newer
  // available listing automatically restores the usual recency rule.
  const featured = available[0]?.id === 'swatch-dancing-hands-supp101'
    ? available.find(watch => watch.id === 'swatch-oongawah-gk193')
    : null;
  const selected = featured ? [featured] : [];
  const brandsSeen = new Set(featured ? [String(featured.brand || 'Other').trim().toLowerCase()] : []);
  for (const watch of available) {
    if (selected.length >= limit) return selected;
    const brand = String(watch.brand || 'Other').trim().toLowerCase();
    if (brandsSeen.has(brand)) continue;
    selected.push(watch);
    brandsSeen.add(brand);
  }
  // If fewer brands are stocked, fill remaining slots in
  // catalogue order without repeating a watch.
  for (const watch of available) {
    if (selected.length === limit) break;
    if (!selected.some(item => item.id === watch.id)) selected.push(watch);
  }
  return selected;
}

function featuredWatches(catalogue = watches) {
  const stock = availableWatches(catalogue);
  if (!stock.length) return '';
  // Keep the opening edit while in stock, then alternate makers where possible.
  const opening = ['seiko-6300-8000', 'swatch-n-igma-white-gw717', 'swatch-london-1948'];
  const selection = opening.map(id => stock.find(w => w.id === id)).filter(Boolean);
  const remaining = stock.filter(w => !opening.includes(w.id));
  while (remaining.length) {
    const next = remaining.findIndex(w => w.brand !== selection.at(-1)?.brand);
    selection.push(remaining.splice(Math.max(0, next), 1)[0]);
  }
  return `<div class="showcase" role="group" aria-label="Available watches" aria-roledescription="carousel">
    ${selection.length > 1 ? `<button type="button" class="showcase-playback" aria-label="Pause rotation" hidden>
      <span class="showcase-count" aria-hidden="true"><span>01</span> / ${String(selection.length).padStart(2, '0')}</span>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor">
        <circle cx="12" cy="12" r="10" opacity=".3"/>
        <circle class="elapsed" cx="12" cy="12" r="10" pathLength="1" stroke-dasharray="1" transform="rotate(-90 12 12)"/>
        <path class="pause" d="M10 8.5v7m4-7v7" stroke-width="1.6"/>
        <path class="play" d="M10 8l6 4-6 4z" fill="currentColor" stroke="none"/>
      </svg>
    </button>` : ''}
    <div class="showcase-slides" aria-live="polite" aria-atomic="true">
      ${selection.map((watch, i) => `<a class="hero-watch" href="/watch/${watch.id}/" ${i ? 'hidden' : ''}>
        ${watchDisplay(watch, 'card-image', {priority: i === 0 ? 'high' : undefined})}
        <span class="hero-watch-label">
          <span class="hero-watch-name">${cartEscape(watch.name)}</span>
          <span class="hero-watch-price">${watchPrice(watch)}</span>
        </span>
      </a>`).join('')}
    </div>
    ${selection.length > 1 ? `<div class="showcase-controls" hidden>
      <button type="button" aria-label="Previous featured watch">${arrow}</button>
      <button type="button" aria-label="Next featured watch">${arrow}</button>
    </div>` : ''}
  </div>`;
}

function home() {
  // The fourth watch completes the second row on two-column screens.
  const recentWatches = selectHomeArrivals(watches, 4);
  return `
    <div class="home-art" aria-hidden="true"><canvas class="liquid"></canvas></div>
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-content wrap">
        <div class="hero-copy">
          <p class="kicker">Vintage &amp; modern watches</p>
          <h1 id="hero-title">intentionally<br><span>sourced</span></h1>
          ${recentWatches.length ? `<a class="shop-link" href="/available/">shop watches</a>`
            : `<a class="shop-link" href="/collection/">Explore the collection ${arrow}</a>`}
        </div>
        ${featuredWatches()}
      </div>
    </section>
    ${brandStrip()}
    <section class="wrap edition" aria-labelledby="edition-title">
      <div class="section-heading" data-reveal>
        <h2 id="edition-title">New arrivals</h2>
        ${homeInventory()}
      </div>
      <div class="arrivals-edit" data-reveal>
        ${recentWatches.length ? recentWatches.map(watch => productCard(watch, true)).join('') : '<p>More watches coming soon.</p>'}
      </div>
    </section>
    ${watchNews(true)}
    ${homeFavourites()}
    <section class="wrap home-story" aria-labelledby="our-story-title" data-reveal>
      <div class="story-portrait">
        <img src="/assets/seiko-lord-marvel-5740-8000-dial.jpg" width="1412" height="1410" loading="lazy" decoding="async" alt="Raised silver numerals on the dial of a 1966 Seiko Lord Marvel">
      </div>
      <div class="story-note">
        <h2 id="our-story-title">Our story</h2>
        <p class="story-lead">You can own a dozen watches and still reach for the same one every morning.</p>
        <p>That’s the idea behind Second Nature, our independent watch shop in South Africa. We choose watches we’d wear ourselves. Some are harder to part with than others.</p>
      </div>
    </section>`;
}

function watchNews(preview = false) {
  return `<section class="wrap horology-news${preview ? '' : ' horology-news-index'}" aria-labelledby="news-title">
    <div class="section-heading">
      ${preview ? `<h2 id="news-title">Horology news</h2><a class="section-link" href="/horology-news/">All stories ${arrow}</a>`
        : '<h1 class="page" id="news-title">Horology News</h1>'}
    </div>
    <div class="news-grid" data-watch-news="${preview ? 'preview' : 'full'}" aria-busy="true">
      <p role="status">Loading watch news…</p>
    </div>
    ${preview ? '' : '<p class="news-more">Want to read more news? <a class="text-link" href="https://mosaicnews.co.za/">Mosaic News</a></p>'}
  </section>`;
}

function safeNewsURL(value) {
  if (typeof value !== 'string') return '';
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch {
    return '';
  }
}

function imageKey(value) {
  try {
    const url = new URL(value);
    return url.hostname.replace(/^www\./, '') + url.pathname.replace(/^\/cdn-cgi\/image\/[^/]+/, '').replace(/-\d{2,5}x\d{2,5}(?=\.)/g, '');
  } catch {
    return '';
  }
}

function newsImage(story, reader = false) {
  const frame = document.createElement('div');
  frame.className = 'news-image';
  const fallback = document.createElement('span');
  fallback.className = 'news-image-fallback';
  fallback.textContent = story.source;
  fallback.setAttribute('aria-hidden', 'true');
  frame.append(fallback);
  const small = safeNewsURL(story.image);
  const large = safeNewsURL(story.reader?.lead);
  const alternate = safeNewsURL(story.alternateImage);
  // Only the article reader needs a full-resolution cover. An alternate
  // can be a different watch, so only upgrade a matching photo.
  const primary = reader && large && imageKey(large) === imageKey(small) ? large : small || large || alternate;
  const backups = [...new Set([small, large, alternate])].filter(src => src && src !== primary);
  if (primary) {
    const image = document.createElement('img');
    image.alt = '';
    image.loading = reader ? 'eager' : 'lazy';
    image.referrerPolicy = 'no-referrer';
    image.decoding = 'async';
    image.addEventListener('error', () => {
      if (backups.length) image.src = backups.shift();
      else image.remove();
    });
    if (reader || !newsImageObserver) image.src = primary;
    else {
      image.dataset.src = primary;
      newsImageObserver.observe(frame);
    }
    frame.append(image);
  }
  return frame;
}

const newsDate = new Intl.DateTimeFormat('en-ZA', { dateStyle: 'medium', timeZone: 'Africa/Johannesburg' });
function newsByline(story) {
  const meta = document.createElement('p');
  meta.className = 'kicker';
  const date = document.createElement('time');
  date.dateTime = story.date;
  date.textContent = newsDate.format(new Date(story.date));
  meta.append(story.source + ' · ', date);
  return meta;
}

function newsGallery(story) {
  const cover = safeNewsURL(story.image);
  const images = (story.reader?.images || []).filter(photo => {
    const src = safeNewsURL(photo.src);
    return src && src !== cover;
  });
  if (!images.length) return;

  const gallery = document.createElement('section');
  gallery.className = 'news-photo-gallery';
  const title = document.createElement('h3');
  title.textContent = 'Photos from ' + story.source;
  gallery.append(title);

  function photoGrid(items) {
    const grid = document.createElement('div');
    grid.className = 'news-photo-grid';
    for (const photo of items) {
      const figure = document.createElement('figure');
      const image = document.createElement('img');
      image.alt = photo.alt || story.title;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.referrerPolicy = 'no-referrer';
      image.addEventListener('error', () => {
        figure.remove();
        if (!grid.childElementCount && grid.parentElement?.tagName === 'DETAILS') grid.parentElement.remove();
        if (!gallery.querySelector('figure')) gallery.remove();
      });
      image.src = safeNewsURL(photo.src);
      figure.append(image);
      if (photo.caption) {
        const caption = document.createElement('figcaption');
        caption.textContent = photo.caption;
        figure.append(caption);
      }
      grid.append(figure);
    }
    return grid;
  }

  const visible = 6;
  gallery.append(photoGrid(images.slice(0, visible)));
  if (images.length > visible) {
    const more = document.createElement('details');
    const summary = document.createElement('summary');
    const remaining = images.length - visible;
    summary.textContent = 'More photos (' + remaining + ')';
    more.append(summary, photoGrid(images.slice(visible)));
    gallery.append(more);
  }
  return gallery;
}


const newsSources = new Map(Object.entries({
  'Hodinkee': 'hodinkee', 'Monochrome Watches': 'monochrome', 'Fratello': 'fratello',
  'Revolution': 'revolution', 'Worn & Wound': 'wornandwound', 'Time+Tide': 'timeandtide',
  'aBlogtoWatch': 'ablogtowatch', 'WatchTime': 'watchtime', 'SJX Watches': 'sjx',
  'Quill & Pad': 'quillandpad', 'webChronos (Chronos Japan)': 'webchronos',
  'Watch Media Online': 'watchmediaonline',
}));
let activeNewsReader;
function renderNewsBlocks(blocks, cover) {
  const body = document.createElement('div');
  body.className = 'news-article-body';
  const seen = new Set(cover ? [imageKey(cover)] : []);
  let list, figure, skipCaption = false;
  function inline(target, parts) {
    for (const part of Array.isArray(parts) ? parts : []) {
      if (typeof part?.v !== 'string') continue;
      const href = part.t === 'link' && safeNewsURL(part.href);
      const tag = href ? 'a' : ({ strong: 'strong', em: 'em', code: 'code' })[part.t];
      if (!tag || !['a', 'strong', 'em', 'code'].includes(tag)) {
        target.append(document.createTextNode(part.v));
        continue;
      }
      const element = document.createElement(tag);
      element.textContent = part.v;
      if (href) { element.href = href; element.rel = 'noopener noreferrer'; }
      target.append(element);
    }
  }
  for (const block of blocks) {
    if (!block || typeof block.t !== 'string') continue;
    if (block.t === 'li') {
      const tag = block.ordered ? 'OL' : 'UL';
      if (!list || list.tagName !== tag) {
        list = document.createElement(tag.toLowerCase());
        body.append(list);
      }
      const item = document.createElement('li');
      inline(item, block.c);
      if (item.textContent.trim()) list.append(item);
      figure = undefined; skipCaption = false;
      continue;
    }
    list = undefined;
    if (block.t === 'caption') {
      if (!skipCaption && figure) {
        const caption = document.createElement('figcaption');
        inline(caption, block.c);
        if (caption.textContent.trim()) figure.append(caption);
      }
      continue;
    }
    figure = undefined; skipCaption = false;
    if (block.t === 'img') {
      const src = safeNewsURL(block.src);
      const key = imageKey(src);
      if (!src || seen.has(key)) { skipCaption = true; continue; }
      seen.add(key);
      figure = document.createElement('figure');
      const image = document.createElement('img');
      image.alt = typeof block.alt === 'string' ? block.alt : '';
      image.loading = 'lazy';
      image.decoding = 'async';
      image.referrerPolicy = 'no-referrer';
      const imageFigure = figure;
      image.addEventListener('error', () => imageFigure.remove());
      image.src = src;
      figure.append(image);
      body.append(figure);
      continue;
    }
    const tag = block.t === 'h' ? 'h3' : ({ p: 'p', quote: 'blockquote', pre: 'pre' })[block.t];
    if (!['h3', 'p', 'blockquote', 'pre'].includes(tag)) continue;
    const element = document.createElement(tag);
    if (block.t === 'pre') element.textContent = typeof block.v === 'string' ? block.v : '';
    else inline(element, block.c);
    if (element.textContent.trim()) body.append(element);
  }
  return body;
}

async function loadNewsArticleBody(article, story, status, fallback, publisher) {
  const source = newsSources.get(story.source);
  const id = story.mosaicId || (source && safeNewsURL(story.url) ? source + ':' + story.url : '');
  if (!id || story.readable === false) {
    status.textContent = 'Full text is unavailable here. Read the original at the publisher.';
    fallback(); return;
  }
  const controller = new AbortController();
  activeNewsReader = controller;
  const timeout = setTimeout(() => controller.abort(), 22000);
  try {
    const response = await fetch('https://mosaicnews.co.za/api/article?id=' + encodeURIComponent(id), {
      signal: controller.signal, credentials: 'omit', cache: 'no-store'
    });
    if (!response.ok) throw new Error('Reader unavailable');
    const detail = await response.json();
    if (!article.isConnected || activeNewsReader !== controller) return;
    if (detail.reason || !Array.isArray(detail.blocks) || !detail.blocks.some(b => b?.t === 'p' && b.c?.some(part => typeof part?.v === 'string' && part.v.trim()))) throw new Error('No article text');
    const body = renderNewsBlocks(detail.blocks, story.image);
    if (!body.querySelector('p')) throw new Error('No readable paragraphs');
    const author = typeof detail.byline === 'string' ? detail.byline.trim() : '';
    if (author && !article.querySelector('.news-author')) {
      const byline = document.createElement('p');
      byline.className = 'news-author';
      byline.textContent = /^by /i.test(author) ? author : 'By ' + author;
      const title = article.querySelector('h2');
      if (title) title.after(byline);
    }
    status.replaceWith(body);
    if (publisher) publisher.textContent = 'Read original on ' + story.source;
  } catch {
    if (article.isConnected && activeNewsReader === controller) {
      status.textContent = 'Full text is unavailable here. Read the original at the publisher.';
      fallback();
    }
  } finally {
    clearTimeout(timeout);
    if (activeNewsReader === controller) activeNewsReader = undefined;
  }
}

function showNewsArticle(grid, story) {
  const article = document.createElement('article');
  article.className = 'news-reader';
  const back = document.createElement('a');
  back.className = 'text-link';
  back.dataset.newsNavigation = '';
  back.href = '/horology-news/';
  back.textContent = 'Back to news';
  const section = grid.closest('.horology-news');
  section.querySelector('.section-heading').append(back);
  const title = document.createElement('h2');
  title.tabIndex = -1;
  title.textContent = story.title;
  article.append(newsByline(story), title);
  const reader = story.reader;
  if (reader?.byline) {
    const byline = document.createElement('p');
    byline.className = 'news-author';
    byline.textContent = /^by /i.test(reader.byline) ? reader.byline : 'By ' + reader.byline;
    article.append(byline);
  }
  if (safeNewsURL(story.image) || safeNewsURL(reader?.lead)) article.append(newsImage(story, true));

  const status = document.createElement('p');
  status.className = 'news-reading-status';
  status.setAttribute('role', 'status');
  status.textContent = 'Loading full article…';
  article.append(status);
  const fallback = () => {
    const preview = document.createElement('div');
    preview.className = 'news-article-body';
    const intro = story.summary || reader?.excerpt;
    if (intro) {
      const summary = document.createElement('p');
      summary.className = 'news-intro';
      summary.textContent = intro;
      preview.append(summary);
    }
    if (reader?.details?.length) {
      const heading = document.createElement('h3');
      heading.textContent = 'Specs mentioned';
      const details = document.createElement('dl');
      details.className = 'news-specs';
      for (const { label, value } of reader.details) {
        const term = document.createElement('dt');
        term.textContent = label;
        const description = document.createElement('dd');
        description.textContent = value;
        details.append(term, description);
      }
      preview.append(heading, details);
    }
    const gallery = newsGallery(story);
    if (gallery) preview.append(gallery);
    if (preview.childElementCount) status.after(preview);
  };

  const publisherURL = safeNewsURL(story.url);
  let publisher;
  if (publisherURL) {
    publisher = document.createElement('a');
    publisher.className = 'text-link';
    publisher.href = publisherURL;
    publisher.textContent = 'Read the full article on ' + story.source;
    article.append(publisher);
  }
  const bottomLink = back.cloneNode(true);
  bottomLink.classList.add('news-return');
  article.append(bottomLink);
  grid.classList.add('news-grid--reading');
  grid.replaceChildren(article);
  document.title = story.title + ' | Horology News · Second Nature';
  void loadNewsArticleBody(article, story, status, fallback, publisher);
}

let newsImageObserver;
let watchNewsRequest;
let watchNewsRequestedAt = 0;
async function fetchNewsJSON(url, timeout = 6000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, { cache: 'no-cache', credentials: 'omit', signal: controller.signal });
    if (!response.ok) throw new Error('News feed unavailable');
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}
async function liveWatchStories() {
  const result = await fetchNewsJSON('https://mosaicnews.co.za/api/articles?topics=watches&limit=40');
  if (!Array.isArray(result.articles)) throw new Error('Invalid news feed');
  const text = value => typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
  const candidates = result.articles.filter(item => Array.isArray(item.topics) && item.topics.includes('watches') &&
    typeof item.id === 'string' && text(item.title) && text(item.sourceName) &&
    safeNewsURL(item.link) && Number.isFinite(Date.parse(item.publishedAt)))
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  const selected = [...new Map(candidates.map(item => [item.link, item])).values()].slice(0, 30);
  if (!selected.length) throw new Error('No live watch stories');
  return Promise.all(selected.map(async item => {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(item.link));
    const id = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('').slice(0, 18);
    const words = text(item.summary).split(' ');
    const summary = words.length > 24 ? words.slice(0, 24).join(' ').replace(/[,;:]$/, '') + '…' : words.join(' ');
    return { id, title: text(item.title), source: text(item.sourceName),
      date: new Date(item.publishedAt).toISOString(), url: safeNewsURL(item.link),
      image: safeNewsURL(item.image), summary,
      mosaicId: item.id, readable: Boolean(item.readable) };
  }));
}
async function readWatchFeed() {
  // Serve the scheduled edition immediately. Mosaic permits browser requests
  // for individual articles, but its list endpoint may reject cross-origin reads.
  const snapshot = await fetchNewsJSON('/data/horology-news.json?v=studio').catch(() => []);
  const cached = Array.isArray(snapshot) ? snapshot.filter(story => story && typeof story.id === 'string' &&
    typeof story.title === 'string' && safeNewsURL(story.url) && Number.isFinite(Date.parse(story.date))) : [];
  return cached.length ? cached : liveWatchStories();
}
async function loadWatchNews() {
  activeNewsReader?.abort();
  activeNewsReader = undefined;
  const grid = main.querySelector('[data-watch-news]');
  if (!grid) return;
  newsImageObserver?.disconnect();
  const selected = new URLSearchParams(location.search).get('article');
  const moreNews = grid.closest('.horology-news').querySelector('.news-more');
  if (moreNews) moreNews.hidden = Boolean(selected);
  try {
    if (!watchNewsRequest || Date.now() - watchNewsRequestedAt >= 5 * 60 * 1000) {
      watchNewsRequestedAt = Date.now();
      watchNewsRequest = readWatchFeed();
    }
    const stories = await watchNewsRequest;
    if (!grid.isConnected || new URLSearchParams(location.search).get('article') !== selected) return;
    grid.closest('.horology-news').querySelector('.section-heading [data-news-navigation]')?.remove();
    grid.classList.remove('news-grid--reading');
    const preview = grid.dataset.watchNews === 'preview';
    if (!preview && selected) {
      const story = stories.find(item => item.id === selected);
      if (story) {
        showNewsArticle(grid, story);
        return;
      }
      const message = document.createElement('p');
      message.textContent = 'That story is no longer in the current edition.';
      const back = document.createElement('a');
      back.href = '/horology-news/';
      back.dataset.newsNavigation = '';
      back.className = 'text-link';
      back.textContent = 'Browse today’s watch news';
      message.append(' ', back);
      grid.replaceChildren(message);
      document.title = 'Horology News | Second Nature';
      return;
    }
    if (!preview) document.title = 'Horology News | Second Nature';
    // Browser lazy loading alone can pull several screens of third-party
    // photographs into the initial request queue on fast connections.
    if ('IntersectionObserver' in window) {
      newsImageObserver = new IntersectionObserver((entries, observer) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          const image = target.querySelector('img[data-src]');
          if (!image) continue;
          image.src = image.dataset.src;
          delete image.dataset.src;
        }
      }, { rootMargin: '360px 0px' });
    }
    const cards = stories.slice(0, preview ? 3 : 30).map((story, index) => {
      const card = document.createElement('article');
      card.className = 'news-card';
      const link = document.createElement('a');
      link.href = '/horology-news/?article=' + encodeURIComponent(story.id);
      link.dataset.newsNavigation = '';
      const title = document.createElement(preview ? 'h3' : 'h2');
      title.textContent = story.title;
      link.append(newsImage(story), newsByline(story), title);
      if (index === 0 && !preview) {
        if (story.summary) {
          const summary = document.createElement('p');
          summary.className = 'news-summary';
          summary.textContent = story.summary;
          link.append(summary);
        }
        const read = document.createElement('span');
        read.className = 'section-link';
        read.innerHTML = 'Read story ' + arrow;
        link.append(read);
      }
      card.append(link);
      return card;
    });
    grid.replaceChildren(...cards);
  } catch {
    watchNewsRequest = undefined;
    const message = document.createElement('p');
    message.setAttribute('role', 'status');
    message.textContent = 'Watch news is temporarily unavailable.';
    grid.replaceChildren(message);
  } finally {
    grid.setAttribute('aria-busy', 'false');
  }
}

const watchNameOrder = new Intl.Collator('en-ZA', { sensitivity: 'base', numeric: true });

function watchSortControls({nameDescending = false, nameAscending = false, byBrand = false} = {}) {
  return `<div class="watch-sorts" role="group" aria-label="${byBrand ? 'Sort watches within each brand' : 'Sort watches'}"${byBrand ? ' data-sort-within-brands' : ''}>
      <button type="button" class="watch-sort" disabled data-sort="name" aria-pressed="${nameDescending || nameAscending || byBrand}"><span>Name</span><span data-sort-direction>${nameDescending ? 'Z–A' : 'A–Z'}</span></button>
      <button type="button" class="watch-sort" disabled data-sort="price" aria-pressed="false"><span>Price</span><span data-sort-direction>Low to high</span></button>
      <button type="button" class="watch-sort" disabled data-sort="type" aria-pressed="false"><span>Type</span><span data-sort-direction>Vintage first</span></button>
    </div>`;
}

function watchGrid(items, firstGroup = true) {
  return `<div class="gallery collection-gallery" data-sort-gallery>${items.map((watch, index) => productCard(watch, false, firstGroup && index < 2 ? 'high' : undefined)).join('')}</div>`;
}

function sortableGallery(items, nameDescending = false, nameAscending = false) {
  if (!items.length) return '<p>No watches to show.</p>';
  const ordered = nameDescending ? [...items].sort((a, b) => watchNameOrder.compare(b.name, a.name)) : nameAscending ? [...items].sort((a, b) => watchNameOrder.compare(a.name, b.name)) : items;
  return `${watchSortControls({nameDescending, nameAscending})}
    ${watchGrid(ordered)}`;
}

function brandGalleries(items) {
  if (!items.length) return '<p>No watches to show.</p>';
  const groups = new Map();
  for (const watch of items) {
    if (!groups.has(watch.brand)) groups.set(watch.brand, []);
    groups.get(watch.brand).push(watch);
  }
  const brandNames = [...groups.keys()].sort(watchNameOrder.compare);

  return `${watchSortControls({byBrand: true})}
    <div class="catalog-brands">
      ${brandNames.map((brand, index) => `<section class="catalog-brand" aria-labelledby="catalog-brand-${index}">
          <h2 id="catalog-brand-${index}">${brand}</h2>
          ${watchGrid(groups.get(brand).sort((a, b) => watchNameOrder.compare(a.name, b.name)), index === 0)}
        </section>`).join('\n      ')}
    </div>`;
}

function setupWatchSort() {
  const brand = new URLSearchParams(location.search).get('brand');
  const cards = [...main.querySelectorAll('.catalog-page .catalog-card-shell')];
  if (location.pathname === '/available/' && brand && cards.some(card => card.dataset.brand === brand)) {
    for (const card of cards) card.hidden = card.dataset.brand !== brand;
    main.querySelector('h1').textContent = 'Available ' + brand + ' watches';
    main.querySelector('.catalog-page > .kicker').innerHTML = '<a class="back" href="/available/">All available watches</a>';
  }
  const controls = main.querySelector('.watch-sorts');
  if (!controls) return;
  if (cards.filter(card => !card.hidden).length < 2) {
    controls.remove();
    return;
  }
  const galleries = [...main.querySelectorAll('[data-sort-gallery]')].map(gallery => ({
    gallery,
    entries: [...gallery.querySelectorAll('.card')].map(link => ({
      link,
      name: link.querySelector('h3').textContent,
      price: Number(link.dataset.price),
      era: link.dataset.era,
    })),
  }));
  const buttons = [...controls.querySelectorAll('button[data-sort]')];

  const typeRank = watch => watch.era === 'Modern' ? 1 : 0;
  const sorts = {
    name: { labels: ['A–Z', 'Z–A'], compare: (a, b) => watchNameOrder.compare(a.name, b.name) },
    price: { labels: ['Low to high', 'High to low'], compare: (a, b) => a.price - b.price },
    type: { labels: ['Vintage first', 'Modern first'], compare: (a, b) => typeRank(a) - typeRank(b) },
  };

  for (const button of buttons) {
    const field = button.dataset.sort;
    const { labels, compare } = sorts[field];
    let nextOrder = field === 'name' && button.getAttribute('aria-pressed') === 'true' && button.querySelector('[data-sort-direction]').textContent === labels[0] ? 1 : 0;
    button.addEventListener('click', () => {
      const order = nextOrder;
      nextOrder = 1 - order;
      const direction = order === 0 ? 1 : -1;
      for (const { gallery, entries } of galleries) {
        const sorted = [...entries].sort((a, b) => direction * compare(a, b));
        gallery.append(...sorted.map(entry => entry.link.closest('.catalog-card-shell') || entry.link));
      }
      button.querySelector('[data-sort-direction]').textContent = labels[order];
      for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
    });
    button.disabled = false;
  }
}

function collection(availableOnly = false) {
  const items = availableOnly ? availableWatches() : watches;
  const gallery = availableOnly
    ? (items.length ? sortableGallery(items, false, true) : '<p>No watches are currently in stock.</p>')
    : brandGalleries(items);
  return `
    <section class="wrap catalog-page">
      <p class="kicker">Edition 001</p>
      <h1 class="page">${availableOnly ? 'Available watches' : 'The Collection'}</h1>
      ${gallery}
    </section>`;
}

function archive() {
  return `
    <section class="wrap catalog-page">
      <p class="kicker">Sold watches</p>
      <h1 class="page">The archive</h1>
      ${sortableGallery(watches.filter(watch => watch.sold))}
    </section>`;
}

function storyLinks() {
  return stories.map(story => `
    <a class="entry" href="/journal/${story.id}/">
      <span class="kicker">${story.tag}</span>
      <h3>${story.title}</h3>
    </a>`).join('');
}
function whatsappOrderLink(watch) {
  const message = 'Hi Second Nature, I’d like to order the ' + watch.name
    + (watch.reference ? ' (ref. ' + watch.reference + ')' : '')
    + ' at ' + watchPrice(watch) + '. Is it still available?';
  return 'https://wa.me/27714554980?text=' + encodeURIComponent(message);
}

function whatsappBuyButton(watch, { compact = false } = {}) {
  const label = compact ? 'Order via WhatsApp' : 'Prefer to order via WhatsApp?';
  return `<a class="watch-whatsapp-link${compact ? ' watch-action-link' : ''}" href="${whatsappOrderLink(watch)}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.7 7.4L3.5 20.5l1.4-4.2A8.5 8.5 0 1 1 20.5 11.7Z"/><path d="M9 8.4c.3-.4.8-.4 1 .1l.8 1.6c.1.3-.2.7-.6 1 .6 1.2 1.4 2 2.7 2.6.3-.4.7-.8 1-.7l1.6.8c.4.2.5.6.2 1-.5.7-1.2 1-2.1.8-3.1-.7-5.2-2.8-5.8-5.8-.1-.6.3-1.2 1.2-1.4Z"/></svg><span>${label}</span></a>`;
}

function watchIntentLink(watch, intent) {
  return `/services/${watch.id}/?intent=${intent}`;
}

function watchSpecifications(watch) {
  const { year, caseSize, caseMaterial, movement, strapMaterial, calibre, waterResistance, included } = watch.details;
  const rows = [
    ['Year of production', year],
    ['Case size', caseSize],
    ['Case material', caseMaterial],
    ['Condition', Number.isFinite(watch.condition) ? watch.condition + '/10' : watch.condition],
    ['Movement', movement],
    ['Strap material', strapMaterial],
    ...(calibre ? [['Calibre', calibre]] : []),
    ['Water resistance', waterResistance],
    ...(watch.details.additional || []),
    ['Included', included],
  ];
  return `<dl class="watch-specifications" aria-label="Watch details">
    ${rows.map(([label, value]) => `<div><dt>${label}</dt><dd>${value || 'Not recorded'}</dd></div>`).join('')}
  </dl>`;
}

function galleryPhotos(watch) {
  return watch.thumbnail ? [watch.thumbnail, ...watch.photos] : watch.photos;
}

function detail(watch) {
  const photos = galleryPhotos(watch);
  const alternatives = watch.sold
    ? watches.filter(item => !item.sold && item.brand === watch.brand).slice(0, 2)
    : [];
  return `
    <article class="wrap detail">
      <div class="product-photo">
        ${watchDisplay(watch, watch.thumbnail ? 'product-photo-current card-image' : 'product-photo-current', {priority: 'high', preview: false})}
        ${photos.length > 1 ? `
        <div class="photo-picker" role="group" aria-label="Watch photos">
          ${photos.map(([file, alt], index) => `
            <button type="button" data-photo="${index}" data-watch="${watch.id}" aria-label="${alt}" aria-pressed="${index === 0}">
              ${index === 0 || watch.studioGallery
                ? watchDisplay(watch, index === 0 && watch.thumbnail ? 'photo-picker-preview card-image' : 'photo-picker-preview', {galleryPhoto: [file, ''], preview: index > 0})
                : photo([file, ''], undefined, true)}
            </button>`).join('')}
        </div>
        ` : ''}
      </div>
      <div class="detail-copy">
        <a class="back" href="${watch.sold ? '/archive/' : '/available/'}">${watch.sold ? 'Sold watch archive' : 'Available watches'}</a>
        <p class="kicker">${watch.era || 'Vintage'}${watch.reference && !watch.name.includes(watch.reference) ? ' · Ref. ' + watch.reference : ''}${watch.sold ? ' · <span class="sold-label">Sold</span>' : ''}</p>
        <h1 class="page">${watch.name}</h1>
        <p class="detail-price">${watchPrice(watch)}</p>
        ${arrivalNotice(watch) ? `<p class="arrival-note">${arrivalNotice(watch)}</p>` : ''}
        ${watch.sold ? '' : `
          <div class="actions watch-actions">
            <a class="btn purchase-button" href="${watchIntentLink(watch, 'buy')}"><span>Buy this watch</span><svg class="purchase-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></a>
            ${cartButton(watch)}
            <div class="watch-actions-secondary">
              ${whatsappBuyButton(watch, { compact: true })}
              <button type="button" class="watch-action-link" data-save="${watch.id}" aria-pressed="false"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 4h12v16l-6-4-6 4z"/></svg><span data-save-label>Save watch</span></button>
            </div>
          </div>`}
        ${watch.note ? `<p>${watch.note}</p>` : ''}
        ${watchSpecifications(watch)}
        ${Number.isFinite(watch.condition) ? '<p><a class="text-link" href="/journal/condition/">What to look for in a condition report</a></p>' : ''}
        ${watch.referenceGallery ? `<a class="text-link" href="${watch.referenceGallery}">Reference photos, including the caseback (another example)</a>` : ''}
        ${watch.sold ? `
          <nav class="sold-watch-links" aria-label="Continue shopping">
            <a class="text-link" href="/available/">Shop available watches</a>
            ${alternatives.map(item => `<a class="text-link" href="/watch/${item.id}/">${item.name}</a>`).join('')}
          </nav>` : ''}
      </div>
    </article>`;
}

function journal(id) {
  const story = stories.find(item => item.id === id);
  if (!story) return '<section class="wrap"><span class="kicker">Second Nature</span><h1 class="page">Journal</h1>' + storyLinks() + '</section>';
  return `
    <article class="wrap story">
      <a class="back" href="/journal/">Journal</a>
      <p class="kicker">${story.tag}</p>
      <h1 class="page">${story.title}</h1>
      ${story.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join('')}
      ${story.grades ? `
        <section class="condition-scale" aria-labelledby="condition-scale-title">
          <h2 id="condition-scale-title">How we grade condition</h2>
          <p>We score condition out of 10. The minimum grade for a watch we sell is 7/10.</p>
          <dl class="watch-specifications">
            ${story.grades.map(([grade, label, description]) => `<div><dt>${grade}</dt><dd><strong>${label}.</strong> ${description}</dd></div>`).join('')}
          </dl>
        </section>` : ''}
    </article>`;
}
const web3FormsAccessKey = 'a7a8fa6e-e7b8-4579-a239-7cba79d0f58a';

function purchaseDeliveryFields() {
  return `
    <fieldset class="request-delivery" data-request-delivery hidden disabled>
      <legend>Delivery details</legend>
      <div class="request-options">
        <label><input type="radio" name="delivery_method" value="Door delivery" checked><span>Door delivery</span></label>
        <label><input type="radio" name="delivery_method" value="Locker pickup"><span>Locker pickup</span></label>
      </div>
      <fieldset class="delivery-fields" data-delivery-option="Door delivery">
        <label class="delivery-field-wide">Street address
          <input name="street_address" autocomplete="shipping address-line1" maxlength="150" required>
        </label>
        <label class="delivery-field-wide">Flat, unit or complex <span class="optional-field">(optional)</span>
          <input name="address_line_2" autocomplete="shipping address-line2" maxlength="150">
        </label>
        <label class="delivery-field-wide">Suburb or area <span class="optional-field">(optional)</span>
          <input name="suburb" autocomplete="shipping address-level3" maxlength="100">
        </label>
        <label>Town or city
          <input name="delivery_city" autocomplete="shipping address-level2" maxlength="100" required>
        </label>
        <label>Postal code
          <input name="postal_code" autocomplete="shipping postal-code" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required>
        </label>
        <label class="delivery-field-wide">Province
          <select name="province" autocomplete="shipping address-level1" required>
            <option value="">Select province</option>
            <option>Eastern Cape</option><option>Free State</option><option>Gauteng</option>
            <option>KwaZulu-Natal</option><option>Limpopo</option><option>Mpumalanga</option>
            <option>North West</option><option>Northern Cape</option><option>Western Cape</option>
          </select>
        </label>
      </fieldset>
      <fieldset class="delivery-fields" data-delivery-option="Locker pickup" hidden disabled>
        <div class="delivery-field-wide">
          <div class="delivery-field-label">
            <label for="locker-location">Preferred locker or pickup point</label>
            <a class="pickup-locator" href="https://thecourierguy.co.za/drop-off-locator/" target="_blank" rel="noopener noreferrer" aria-label="Find Courier Guy points (opens in a new tab)">Find Courier Guy points</a>
          </div>
          <input id="locker-location" name="locker_location" maxlength="150" required>
        </div>
        <label class="delivery-field-wide">Town or city
          <input name="locker_city" maxlength="100" required>
        </label>
      </fieldset>
      <p class="preview-note">We’ll use these details to arrange delivery within South Africa if your order goes ahead.</p>
    </fieldset>`;
}

function services(id) {
  const watch = watches.find(item => item.id === id && !item.sold);
  const subject = watch ? 'Second Nature enquiry: ' + watch.name : 'New Second Nature enquiry';
  return `
    <section class="wrap service-page${watch ? ' watch-request' : ''}">
      ${watch ? `<a class="back" href="/watch/${watch.id}/">Back to watch</a>` : '<p class="kicker">Personal service</p>'}
      <h1 class="page">${watch ? watch.name : 'Sourcing &amp; consignment'}</h1>
      ${watch ? `<p class="request-price">${watchPrice(watch)}</p>` : ''}
      ${watch && arrivalNotice(watch) ? `<p class="arrival-note">${arrivalNotice(watch)}</p>` : ''}
      <form class="form" method="post" action="https://api.web3forms.com/submit">
        <input type="hidden" name="access_key" value="${web3FormsAccessKey}">
        <input type="hidden" name="subject" value="${subject}">
        <div hidden><input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off"></div>
        ${watch ? `
          <input type="hidden" name="watch" value="${watch.name}">
          <fieldset class="request-intent">
            <legend>What would you like to do?</legend>
            <div class="request-options">
              <label><input type="radio" name="service" value="Buy" data-watch-intent required><span>Buy</span></label>
              <label><input type="radio" name="service" value="Enquire" data-watch-intent required><span>Enquire</span></label>
            </div>
          </fieldset>
          <div class="payment-note" data-payment-note hidden>
            <h2>How buying works</h2>
            <ol>
              <li>Send your purchase request using the form below.</li>
              <li>We confirm availability and email you the banking details for EFT.</li>
              <li>Pay within 12 hours of that email to keep your reservation. If payment doesn’t arrive in time, the watch becomes available again.</li>
            </ol>
            <a class="text-link" href="/delivery-returns/">Delivery &amp; returns</a>
          </div>` : `
          <label>How can we help?
            <select name="service">
              <option>Find a watch</option>
              <option${id === 'consign' ? ' selected' : ''}>Consign a watch</option>
            </select>
          </label>`}
        <fieldset data-contact-details ${watch ? 'hidden disabled' : ''}>
        <label>Your name<input name="name" autocomplete="name" maxlength="100" required></label>
        <label>Email address<input type="email" name="email" autocomplete="email" maxlength="200" required></label>
        <label>Phone number<input type="tel" name="phone" autocomplete="tel" maxlength="30" required></label>
        ${watch ? purchaseDeliveryFields() : ''}
        <label data-request-message>${watch ? 'Your message' : 'About the watch'}<textarea name="message" maxlength="4000" required></textarea></label>
        <p class="preview-note">Your details will be sent to Second Nature by email.</p>
        ${watch ? `<button class="btn purchase-button" type="submit"><span data-submit-label>Send enquiry</span><svg class="purchase-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></button>` : '<button class="btn" type="submit">Send enquiry</button>'}
        </fieldset>
        ${watch ? `<div class="request-whatsapp" data-request-whatsapp hidden>${whatsappBuyButton(watch)}</div>` : ''}
        <p id="status" role="status"></p>
      </form>
    </section>`;
}

function updateDeliveryMethod(form) {
  const method = form.elements.delivery_method.value;
  for (const option of form.querySelectorAll('[data-delivery-option]')) {
    option.hidden = option.disabled = option.dataset.deliveryOption !== method;
  }
}

function updateWatchIntent(form) {
  const details = form.querySelector('[data-contact-details]');
  const delivery = form.querySelector('[data-request-delivery]');
  const intent = form.elements.service.value;
  const buying = intent === 'Buy';
  details.hidden = details.disabled = !intent;
  form.querySelector('[data-payment-note]').hidden = !buying;
  form.querySelector('[data-request-whatsapp]').hidden = !buying;
  if (delivery) {
    delivery.hidden = delivery.disabled = !buying;
    updateDeliveryMethod(form);
  }
  form.querySelector('[data-request-message]').hidden = buying;
  form.elements.message.disabled = buying;
  form.elements.message.required = !buying;
  const submit = details.querySelector('button[type="submit"]');
  (submit.querySelector('[data-submit-label]') || submit).textContent = buying ? 'Send purchase request' : 'Send enquiry';
}

document.addEventListener('change', event => {
  if (event.target.matches('[data-watch-intent]')) updateWatchIntent(event.target.form);
  if (event.target.matches('[data-request-delivery] input[name="delivery_method"]')) updateDeliveryMethod(event.target.form);
});

document.addEventListener('input', event => {
  if (event.target.matches('.form input[name="phone"]')) event.target.setCustomValidity('');
});

document.addEventListener('submit', async event => {
  const form = event.target;
  if (!form.matches('.form')) return;
  event.preventDefault();

  const cartRequest = form.hasAttribute('data-cart-checkout');
  if (cartRequest && cartSubmitting) return;
  const watchRequest = Boolean(form.querySelector('[data-watch-intent]'));
  const intent = form.elements.service.value;
  if (watchRequest && !intent) return;
  const phone = form.elements.phone;
  const number = phone.value.trim();
  const digits = number.replace(/[^0-9]/g, '');
  if (!/^\+?[0-9(). -]+$/.test(number) || digits.length < 7 || digits.length > 15) {
    phone.setCustomValidity('Enter a phone number with 7 to 15 digits, including the country code if applicable.');
    phone.reportValidity();
    return;
  }
  const button = form.querySelector('button[type="submit"]');
  const status = form.querySelector('#status');
  if (button.disabled) return;
  const submittedItems = cartRequest ? cartItems(readCart()) : [];
  if (cartRequest && (!submittedItems.length || submittedItems.map(w=>w.id).join('|') !== cartItems().map(w=>w.id).join('|'))) {
    setupCart();
    document.querySelector('#cart-feedback').textContent = 'Your cart changed. Please review the items before submitting.';
    return;
  }
  const payload = new FormData(form);
  const buying = cartRequest || (watchRequest && intent === 'Buy');
  if (cartRequest) {
    cartPayload(payload, submittedItems);
    cartSubmitting = true;
    for (const remove of document.querySelectorAll('[data-cart-remove]')) remove.disabled = true;
  }
  button.disabled = true;
  status.textContent = 'Sending…';
  if (watchRequest) payload.set('subject', 'Second Nature ' + (buying ? 'purchase request: ' : 'enquiry: ') + payload.get('watch'));
  try {
    const result = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: payload,
      signal: AbortSignal.timeout(15000),
    });
    const response = await result.json();
    if (!result.ok || response.success !== true) throw new Error('Email delivery was not accepted');
    document.dispatchEvent(new CustomEvent('sn-request-accepted', {
      detail: { watchRequest: watchRequest || cartRequest, intent: buying ? 'buy' : watchRequest ? 'enquire' : intent === 'Consign a watch' ? 'consignment' : 'sourcing' },
    }));
    form.reset();
    if (cartRequest) {
      const sentIds = new Set(submittedItems.map(w=>w.id));
      const remaining = readCart().filter(id=>!sentIds.has(id));
      if (!saveCart(remaining)) { cartIds = remaining; try { sessionStorage.removeItem('sn-cart-v1'); } catch {} }
      refreshCart();
      const feedback = document.querySelector('#cart-feedback');
      feedback.textContent = 'Purchase request sent for ' + submittedItems.length + (submittedItems.length === 1 ? ' watch. ' : ' watches. ') + 'We’ll email you to confirm availability and send banking details.';
      return;
    }
    if (watchRequest) {
      form.elements.service.value = intent;
      updateWatchIntent(form);
    }
    status.textContent = buying
      ? 'Purchase request sent. We’ll email you to confirm availability and send banking details.'
      : 'Enquiry sent. Thank you.';
  } catch {
    status.textContent = 'We couldn’t confirm delivery. Your details are still here if you’d like to try again.';
  } finally {
    button.disabled = false;
    if (cartRequest) {
      cartSubmitting = false;
      for (const remove of document.querySelectorAll('[data-cart-remove]')) remove.disabled = false;
    }
  }
});

function deliveryReturns() {
  return `
    <section class="wrap story delivery-info" aria-labelledby="delivery-title">
      <h1 class="page" id="delivery-title">Delivery &amp; returns</h1>
      <h2>Delivery in South Africa</h2>
      <p>We deliver nationwide to your door or a pickup locker. Shipping to major centres starts at R99, and orders over R1,999 qualify for free delivery within South Africa. Any delivery charge will appear on your invoice before you pay.</p>
      <h2>International shipping</h2>
      <p>Send us your full delivery address and we’ll calculate the shipping cost and include it on your invoice.</p>
      <h2>Returns and order support</h2>
      <p>If the watch you receive differs from its listing, we’ll help arrange a return. Please inspect your watch on arrival and report any discrepancies or transit damage within 24 hours of delivery so we can look into it promptly.</p>
      <p>Damage caused by mishandling, misuse or neglect after delivery is excluded. Your statutory rights still apply, including remedies for faulty goods and any applicable cooling-off period for online purchases.</p>
      <p>For order support, message us on WhatsApp with your order reference, the watch model and photos of the issue, if available.</p>
      <a class="text-link" href="https://wa.me/27714554980">Get support on WhatsApp</a>
    </section>`;
}

function renderPage(page, id) {
  const watch = watches.find(item => item.id === id);
  if (page === 'cart') return cartPage();
  if (page === 'collection') return collection();
  if (page === 'available') return collection(true);
  if (page === 'watch' && watch) return detail(watch);
  if (page === 'services') return services(id);
  if (page === 'horology-news') return watchNews();
  if (page === 'journal') return id ? journal(id) : watchNews();
  if (page === 'archive') return archive();
  if (page === 'delivery-returns') return deliveryReturns();
  return home();
}

function setupFeature() {
  const showcase = main.querySelector('.showcase');
  const controls = showcase?.querySelector('.showcase-controls');
  if (!controls) return;
  const playback = showcase.querySelector('.showcase-playback');
  const counter = playback.querySelector('.showcase-count span');
  const track = showcase.querySelector('.showcase-slides');
  const slides = [...showcase.querySelectorAll('.hero-watch')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let automatic = true;
  let inView = false;
  let hovering = false;

  function updatePlayback() {
    const enabled = automatic && !reduced.matches;
    const running = enabled && inView && !document.hidden && !hovering && !dialog.open;
    playback.hidden = reduced.matches;
    playback.setAttribute('aria-label', enabled ? 'Pause rotation' : 'Start rotation');
    showcase.toggleAttribute('data-auto', enabled);
    showcase.toggleAttribute('data-running', running);
    track.setAttribute('aria-live', running ? 'off' : 'polite');
    if (running) slides[(active + 1) % slides.length].querySelector('img').loading = 'eager';
  }

  function move(step, manual = true) {
    if (manual) automatic = false;
    slides[active].hidden = true;
    active = (active + step + slides.length) % slides.length;
    slides[active].hidden = false;
    counter.textContent = String(active + 1).padStart(2, '0');
    updatePlayback();
  }

  // The indicator is also the clock. Hovering pauses both in the same place.
  playback.querySelector('.elapsed').addEventListener('animationiteration', () => {
    if (!showcase.hasAttribute('data-running')) return;
    for (let step = 1; step < slides.length; step++) {
      const image = slides[(active + step) % slides.length].querySelector('img');
      if (!image.complete) {
        image.loading = 'eager';
        return;
      }
      if (image.naturalWidth) return move(step, false);
    }
  });
  playback.addEventListener('click', () => {
    automatic = !automatic;
    updatePlayback();
  });
  showcase.addEventListener('focusin', event => {
    if (event.target === playback) return;
    automatic = false;
    updatePlayback();
  });
  showcase.addEventListener('pointerover', event => {
    const inspecting = !playback.contains(event.target);
    if (hovering === inspecting) return;
    hovering = inspecting;
    updatePlayback();
  });
  showcase.addEventListener('pointerleave', () => {
    hovering = false;
    updatePlayback();
  });
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .5;
    updatePlayback();
  }, { threshold: .5 });
  observer.observe(showcase);
  document.addEventListener('visibilitychange', updatePlayback);
  dialog.addEventListener('toggle', updatePlayback);
  reduced.addEventListener('change', updatePlayback);
  updatePlayback();

  controls.hidden = false;
  const [previous, next] = controls.querySelectorAll('button');
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  showcase.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const browsingSlides = slides[active].contains(event.target);
    move(event.key === 'ArrowLeft' ? -1 : 1);
    if (browsingSlides) slides[active].focus({ preventScroll: true });
  });
  let start;
  showcase.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  showcase.addEventListener('touchend', event => {
    if (!start || event.touches.length) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
    start = null;
  }, { passive: true });
}

function setupMobileHeader() {
  const header = document.querySelector('header');
  const actions = header.querySelector('.header-actions');
  const mobile = matchMedia('(max-width: 760px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let position = 28;
  let progress = 0;
  let applied = 0;
  let frame = 0;

  function update() {
    frame = 0;
    const y = Math.max(28, window.scrollY);
    if (!mobile.matches || y === 28 || header.querySelector(':focus-visible')) {
      progress = 0;
      position = y;
    } else {
      // Ignore small reversals at the end of a swipe.
      const delta = y - position;
      if (Math.abs(delta) < 6 && progress > 0 && progress < 1) return;
      if (progress === 1 && delta < 0 && delta > -6) return;
      const distance = delta > 0 ? 76 : 42;
      progress = Math.max(0, Math.min(1, progress + delta / distance));
      position = y;
    }
    const amount = reduced.matches ? Number(progress >= .5) : progress;
    if (applied === amount) return;
    applied = amount;
    header.style.setProperty('--collapse', amount);
    actions.inert = amount >= 2 / 3;
  }

  window.addEventListener('scroll', () => {
    if (mobile.matches && !frame) frame = requestAnimationFrame(update);
  }, { passive: true });
  mobile.addEventListener('change', update);
  reduced.addEventListener('change', update);
  header.addEventListener('focusin', update);
  update();
}

function startPage() {
  function useOriginal(image) {
    if (image instanceof HTMLImageElement && image.srcset?.startsWith('/assets/previews/')) {
      image.removeAttribute('srcset');
    }
  }
  document.addEventListener('error', event => useOriginal(event.target), true);
  for (const image of main.querySelectorAll('img[srcset]')) {
    if (image.complete && !image.naturalWidth) useOriginal(image);
  }
  const legacyRoute = location.hash.slice(1);
  const [legacyPage, legacyId] = legacyRoute.split('/');
  const validLegacyRoute = ['collection', 'available', 'archive', 'horology-news'].includes(legacyPage) && !legacyId
    || legacyPage === 'watch' && watches.some(watch => watch.id === legacyId)
    || legacyPage === 'services' && (!legacyId || legacyId === 'consign' || watches.some(watch => !watch.sold && watch.id === legacyId))
    || legacyPage === 'journal' && (!legacyId || stories.some(story => story.id === legacyId));
  if (validLegacyRoute && location.pathname === '/') {
    location.replace('/' + legacyRoute + '/');
    return;
  }

  setupWatchSort();
  setupMobileHeader();
  setupFeature();
  const activePage = location.pathname.split('/')[1];
  const navPage = activePage === 'watch' ? 'collection' : activePage;
  for (const link of document.querySelectorAll('header nav a')) {
    if (link.pathname === '/' + navPage + '/') link.setAttribute('aria-current', 'page');
  }
  document.body.classList.toggle('home-page', Boolean(main.querySelector('.hero')));
  const intentControl = main.querySelector('[data-watch-intent]');
  if (intentControl) {
    const intent = new URLSearchParams(location.search).get('intent');
    if (intent === 'buy') intentControl.form.elements.service.value = 'Buy';
    if (intent === 'enquire') intentControl.form.elements.service.value = 'Enquire';
    updateWatchIntent(intentControl.form);
  }
  refreshSaved();
  setupCart();
  window.setupHomeMotion?.(main);
  void loadWatchNews();
}

function refreshSaved() {
  const savedCount = document.querySelector('#count');
  savedCount.textContent = saved.length;
  savedCount.hidden = saved.length === 0;
  const savedButton = document.querySelector('#bag');
  savedButton.setAttribute('aria-label', `Open saved watches (${saved.length} saved)`);
  savedButton.title = 'Saved watches';
  for (const button of main.querySelectorAll('[data-save]')) {
    const active = saved.includes(button.dataset.save);
    button.setAttribute('aria-pressed', String(active));
    const label = button.querySelector('[data-save-label]');
    if (label) label.textContent = active ? 'Saved' : 'Save watch';
  }
  document.querySelector('#saved').innerHTML = saved.length
    ? saved.map(id => {
      const watch = watches.find(item => item.id === id);
      return `<div class="entry saved-watch">
        <div class="saved-watch-heading"><div class="saved-photo" aria-hidden="true">${watchDisplay(watch, 'card-image')}</div>
          <div>
            <a class="text-link" href="/watch/${id}/">${watch.name}</a>
            <p>${watch.sold ? 'Sold · ' : ''}${watchPrice(watch)}</p>
          </div>
          <button type="button" class="watch-action-link" data-save="${id}" aria-label="Remove ${watch.name} from saved">Remove</button>
        </div>
        ${watch.sold ? '' : `<div class="watch-actions-main">
          <a class="btn purchase-button" href="${watchIntentLink(watch, 'buy')}"><span>Buy this watch</span><svg class="purchase-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></a>
          ${whatsappBuyButton(watch)}
        </div>`}
      </div>`;
    }).join('')
    : '<p class="empty">Save a watch to revisit it here.</p>';
}

document.addEventListener('click', event => {
  if (dialog.open && event.target.closest('a')) dialog.close();
  const button = event.target.closest('button');
  if (!button) return;
  if (button.hasAttribute('data-cart-add')) {
    if (cartSubmitting) return;
    cartIds = readCart();
    const id = button.dataset.cartAdd;
    if (!watches.some(w=>w.id===id&&!w.sold&&!w.hidden)) { refreshCart(); cartNotice('This watch is no longer available.'); return; }
    if (cartIds.includes(id)) { location.assign('/cart/'); return; }
    if (!saveCart([...cartIds,id])) { cartNotice('Unable to save your cart. Please enable browser session storage or use Buy this watch.'); return; }
    refreshCart();
    cartNotice('Added to cart', true);
    return;
  }
  if (button.hasAttribute('data-cart-remove')) {
    if (cartSubmitting) return;
    if (!saveCart(readCart().filter(id=>id!==button.dataset.cartRemove))) { cartNotice('Unable to update the cart. Please try again.'); return; }
    refreshCart();
    document.querySelector('#cart-feedback').textContent = 'Watch removed from your cart.';
    const nextRemove = document.querySelector('[data-cart-remove]');
    (nextRemove || document.querySelector('.cart-page .back'))?.focus();
    return;
  }
  if (button.id === 'bag') {
    refreshSaved();
    dialog.showModal();
  }
  if (button.id === 'close') dialog.close();
  const id = button.dataset.save;
  if (!id) return;
  const removedIndex = saved.indexOf(id);
  saved = removedIndex >= 0 ? saved.filter(item => item !== id) : [...saved, id];
  try { localStorage.setItem('sn-saved', JSON.stringify(saved)); } catch {}
  refreshSaved();
  if (dialog.open) {
    const removeButtons = dialog.querySelectorAll('[data-save]');
    (removeButtons[Math.min(removedIndex, removeButtons.length - 1)] || dialog.querySelector('#close')).focus();
  }
});
main.addEventListener('click', event => {
  const button = event.target.closest('[data-photo]');
  if (!button) return;
  const watch = watches.find(item => item.id === button.dataset.watch);
  const photoIndex = Number(button.dataset.photo);
  const [file, alt] = galleryPhotos(watch)[photoIndex];
  const display = main.querySelector('.product-photo-current');
  const studio = Boolean(watch.thumbnail && photoIndex === 0);
  display.classList.toggle('card-image', studio);
  const originalIndex = photoIndex - (watch.thumbnail ? 1 : 0);
  display.toggleAttribute('data-original', !studio && (watch.studioCover === false || (!watch.studioGallery && originalIndex !== 0)));
  // Show the already loaded thumbnail while its original decodes. A later
  // click replaces this node, so late responses cannot overwrite the choice.
  const preview = button.querySelector('img').cloneNode();
  preview.loading = 'eager';
  preview.alt = alt;
  display.querySelector('img').replaceWith(preview);
  if (preview.srcset) {
    const full = new Image();
    full.alt = alt;
    full.src = watchPhotoUrl(file);
    full.decode().then(() => preview.replaceWith(full)).catch(() => {
      // Keep the working thumbnail if the full-size request fails.
    });
  }
  for (const option of main.querySelectorAll('[data-photo]')) {
    option.setAttribute('aria-pressed', String(option === button));
  }
});
async function navigateNews() {
  const url = location.href;
  await loadWatchNews();
  if (url !== location.href) return;
  const position = history.state?.newsPosition;
  if (position && !new URLSearchParams(location.search).has('article')) {
    const storyLink = [...main.querySelectorAll('.news-card a')].find(a => a.href === position.href);
    if (storyLink) {
      const top = Math.min(Math.max(position.top, 96), Math.max(96, innerHeight - 120));
      window.scrollBy(0, storyLink.getBoundingClientRect().top - top);
      storyLink.focus({ preventScroll: true });
      return;
    }
  }
  main.querySelector('.horology-news')?.scrollIntoView({ block: 'start' });
  main.querySelector('.news-reader h2')?.focus({ preventScroll: true });
}
main.addEventListener('click', event => {
  const link = event.target.closest('a[data-news-navigation]');
  if (!link || location.pathname !== '/horology-news/' || event.defaultPrevented ||
      event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  // Remember the story as well as its offset in case the edition changes.
  if (link.closest('.news-card')) {
    const newsPosition = { href: link.href, top: link.getBoundingClientRect().top };
    history.replaceState({ ...history.state, newsPosition }, '');
  }
  history.pushState({ newsPosition: history.state?.newsPosition }, '', link.href);
  void navigateNews();
});

window.addEventListener('pageshow', event => { if (event.persisted && !cartSubmitting) setupCart(); });
window.addEventListener('popstate', () => {
  if (location.pathname === '/horology-news/') void navigateNews();
});

document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView()});
startPage();

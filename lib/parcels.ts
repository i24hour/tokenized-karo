import type { LandUse } from "@/lib/land-use";

export const UNITS_PER_ACRE = 1000;
export const SQM_PER_ACRE = 4046.8564224;
export const SQM_PER_UNIT = SQM_PER_ACRE / UNITS_PER_ACRE;

export type Parcel = {
  slug: string;
  name: string;
  plotNo: string;
  state: string;
  stateCode: string;
  district: string;
  locality: string;
  use: LandUse;
  acres: number;
  /** Directory value of one acre, in rupees. */
  acrePriceInr: number;
  /** Units still open in the sample edition, before a purchase on this device. */
  available: number;
  lat: number;
  lon: number;
  summary: string;
  record: string;
  soil: string;
  water: string;
  access: string;
  featured: boolean;
  openedOn: string;
};

export const parcels: readonly Parcel[] = [
  {
    slug: "alibaug-salt-wind",
    name: "Alibaug Salt-Wind",
    plotNo: "TK-MH-RAI-0160",
    state: "Maharashtra",
    stateCode: "MH",
    district: "Raigad",
    locality: "Revdanda road",
    use: "coastal",
    acres: 1.6,
    acrePriceInr: 2_40_00_000,
    available: 980,
    lat: 18.66,
    lon: 73.02,
    summary:
      "A coastal acre and a half behind the Revdanda road, listed so a person can hold a measured piece of the Raigad shore.",
    record:
      "The ground sits east of the creek road, with a low casuarina break on the windward side. After the monsoon the laterite firms up and the village road is the way in. The directory treats the whole field as one parcel and cuts it into equal units.",
    soil: "Laterite that sheds water once the rain stops.",
    water: "A seasonal creek to the east. No bore is written on this record.",
    access: "Village road off the Revdanda road, about eight kilometres from Alibaug town.",
    featured: true,
    openedOn: "2026-02-11",
  },
  {
    slug: "nashik-vine-row",
    name: "Nashik Vine Row",
    plotNo: "TK-MH-NAS-0840",
    state: "Maharashtra",
    stateCode: "MH",
    district: "Nashik",
    locality: "Dindori road",
    use: "orchard",
    acres: 8.4,
    acrePriceInr: 45_00_000,
    available: 6200,
    lat: 20.05,
    lon: 73.85,
    summary:
      "Vine rows on the Dindori side of Nashik, a large parcel for people who want units in a working grape belt.",
    record:
      "The rows run north–south on a gentle rise, with a packing shed at the lower corner that is not part of the unit count. The directory prices the land as orchard, not as a winery, and divides only the planted ground.",
    soil: "Black soil over a murum subsoil, the mix the local vines are used to.",
    water: "A lined farm pond and drip lines already in the rows.",
    access: "A tar approach from the Dindori road, then a farm track to the gate.",
    featured: false,
    openedOn: "2026-03-04",
  },
  {
    slug: "nagpur-orange-block",
    name: "Nagpur Orange Block",
    plotNo: "TK-MH-NAG-0500",
    state: "Maharashtra",
    stateCode: "MH",
    district: "Nagpur",
    locality: "Katol road",
    use: "orchard",
    acres: 5,
    acrePriceInr: 35_00_000,
    available: 4100,
    lat: 21.2,
    lon: 78.95,
    summary:
      "Five acres of orange trees on the Katol road, split so the block can be held in small equal units.",
    record:
      "The trees are in a square block with a bullock path down the middle. The directory lists the orchard as it stands: no promise of a particular harvest, only the ground and the trees on it.",
    soil: "Medium black soil, deep enough for citrus.",
    water: "A borewell at the north-east corner, shared with the neighbouring block by an old written arrangement.",
    access: "Direct frontage on a district road branching off the Katol road.",
    featured: false,
    openedOn: "2026-03-18",
  },
  {
    slug: "sarjapur-belt",
    name: "Sarjapur Belt Plot",
    plotNo: "TK-KA-BLR-0075",
    state: "Karnataka",
    stateCode: "KA",
    district: "Bengaluru Rural",
    locality: "Sarjapur–Attibele road",
    use: "residential",
    acres: 0.75,
    acrePriceInr: 5_20_00_000,
    available: 210,
    lat: 12.9,
    lon: 77.78,
    summary:
      "Three-quarters of an acre on the Sarjapur belt, where a full plot is dear and a unit is the way in.",
    record:
      "The parcel is a residential rectangle between two compounds, with a short approach from the Sarjapur–Attibele road. The directory price follows what land along this belt is asked for, divided into 750 units.",
    soil: "Red loam, thin on the ridge and deeper toward the rear boundary.",
    water: "Municipal supply does not reach the gate. A bore is marked, yield untested in this edition.",
    access: "A thirty-foot approach road, then the parcel on the left.",
    featured: false,
    openedOn: "2026-01-22",
  },
  {
    slug: "kodagu-cardamom",
    name: "Kodagu Cardamom Slope",
    plotNo: "TK-KA-KOD-0420",
    state: "Karnataka",
    stateCode: "KA",
    district: "Kodagu",
    locality: "Madikeri taluk",
    use: "orchard",
    acres: 4.2,
    acrePriceInr: 55_00_000,
    available: 2800,
    lat: 12.42,
    lon: 75.78,
    summary:
      "A cardamom slope above Madikeri, shade trees included, listed as one parcel of equal units.",
    record:
      "The slope faces east and stays damp into December. Cardamom grows under the older shade trees; the directory does not separate the timber from the crop land.",
    soil: "Forest loam, dark and full of leaf mould.",
    water: "A perennial stream along the lower boundary. No pump is listed.",
    access: "An estate jeep track from the Madikeri–Bhagamandala road, usable except in the heaviest rain.",
    featured: false,
    openedOn: "2026-04-09",
  },
  {
    slug: "alappuzha-backwater",
    name: "Alappuzha Backwater Strip",
    plotNo: "TK-KL-ALP-0110",
    state: "Kerala",
    stateCode: "KL",
    district: "Alappuzha",
    locality: "Punnamada",
    use: "coastal",
    acres: 1.1,
    acrePriceInr: 1_80_00_000,
    available: 640,
    lat: 9.55,
    lon: 76.48,
    summary:
      "A narrow strip by the Punnamada backwaters, coconut along the bund, units sold across the width of the land.",
    record:
      "The parcel runs from the bund road down to the water. Coconut is the standing crop. Flood years reach the lower third; the record says so plainly rather than calling the whole strip dry land.",
    soil: "Sandy loam over clay, typical of the kayal edge.",
    water: "The backwater is the boundary. A household well sits by the road.",
    access: "Bund road from Punnamada, wide enough for a small car.",
    featured: false,
    openedOn: "2026-05-02",
  },
  {
    slug: "wayanad-pepper",
    name: "Wayanad Pepper Terrace",
    plotNo: "TK-KL-WAY-0330",
    state: "Kerala",
    stateCode: "KL",
    district: "Wayanad",
    locality: "Mananthavady",
    use: "orchard",
    acres: 3.3,
    acrePriceInr: 40_00_000,
    available: 2500,
    lat: 11.72,
    lon: 76.1,
    summary:
      "Pepper trained on silver oak, on a terrace outside Mananthavady, divided into units of equal ground.",
    record:
      "Three terraces step down from the road. Pepper vines use the oak as standards. The directory lists the terraces together because they share one approach and one water tank.",
    soil: "Laterite with a good depth of organic soil on the upper terrace.",
    water: "A masonry tank filled from a spring above the parcel.",
    access: "A concrete lane off the Mananthavady–Kattikkulam road.",
    featured: false,
    openedOn: "2026-05-19",
  },
  {
    slug: "nilgiris-verge",
    name: "Nilgiris Verge",
    plotNo: "TK-TN-NIL-0200",
    state: "Tamil Nadu",
    stateCode: "TN",
    district: "Nilgiris",
    locality: "Coonoor upper slope",
    use: "forest-edge",
    acres: 2,
    acrePriceInr: 70_00_000,
    available: 740,
    lat: 11.4,
    lon: 76.75,
    summary:
      "Two acres on the upper slope at Coonoor, where tea gives way to shola and the record stops at the forest line.",
    record:
      "The parcel is the cultivated verge, not the reserved forest beside it. Eucalyptus and a few old pear trees stand on the holding. Anything beyond the marked line is outside this directory entry.",
    soil: "Hill soil, acidic, shallow on the ridge.",
    water: "A spring-fed pipe from above, shared with two neighbours on written turns.",
    access: "A hairpin lane above Coonoor. Small vehicles only.",
    featured: false,
    openedOn: "2026-06-07",
  },
  {
    slug: "ecr-kilometre-92",
    name: "ECR Kilometre 92",
    plotNo: "TK-TN-CGL-0090",
    state: "Tamil Nadu",
    stateCode: "TN",
    district: "Chengalpattu",
    locality: "Beyond Mamallapuram",
    use: "coastal",
    acres: 0.9,
    acrePriceInr: 3_10_00_000,
    available: 360,
    lat: 12.68,
    lon: 80.02,
    summary:
      "Just under an acre off the East Coast Road past Mamallapuram, inland of the dune, priced as coastal ground.",
    record:
      "The parcel does not touch the beach. It sits one plot back from the service lane, which is why the directory can list it without pretending it is shorefront. Casuarina on the next plot breaks the wind.",
    soil: "Coastal sand over a harder pan.",
    water: "A bore is marked. Salinity is a known risk this close to the sea, and the record says so.",
    access: "Service lane off ECR, around kilometre 92.",
    featured: false,
    openedOn: "2026-02-28",
  },
  {
    slug: "shamshabad-fringe",
    name: "Shamshabad Fringe",
    plotNo: "TK-TS-RAN-0125",
    state: "Telangana",
    stateCode: "TS",
    district: "Rangareddy",
    locality: "Airport fringe",
    use: "residential",
    acres: 1.25,
    acrePriceInr: 2_80_00_000,
    available: 800,
    lat: 17.25,
    lon: 78.4,
    summary:
      "An acre and a quarter on the Shamshabad fringe, residential ground within reach of the airport road.",
    record:
      "The parcel is outside the airport boundary and outside the no-build strip. It is open farmland today, listed as residential because the surrounding layout has already turned that way.",
    soil: "Red sandy loam.",
    water: "A community bore on the approach road. No well inside the parcel.",
    access: "A laid gravel road connecting to the Shamshabad approach.",
    featured: false,
    openedOn: "2026-07-01",
  },
  {
    slug: "yarada-rise",
    name: "Yarada Rise",
    plotNo: "TK-AP-VIS-0140",
    state: "Andhra Pradesh",
    stateCode: "AP",
    district: "Visakhapatnam",
    locality: "Yarada hill approach",
    use: "coastal",
    acres: 1.4,
    acrePriceInr: 1_20_00_000,
    available: 1100,
    lat: 17.75,
    lon: 83.1,
    summary:
      "A rise on the Yarada approach, looking toward the bay, listed as coastal land rather than a built house.",
    record:
      "The ground slopes toward the road. There is no structure on it. The view is part of why the acre is priced above inland Visakhapatnam farmland, and the record does not pretend otherwise.",
    soil: "Red gravel on a rocky rise.",
    water: "No source on the parcel. Tanker supply is what the lane uses.",
    access: "Hill road toward Yarada, a short climb from the last bus stop.",
    featured: false,
    openedOn: "2026-07-16",
  },
  {
    slug: "salcete-coconut",
    name: "Salcete Coconut Line",
    plotNo: "TK-GA-SGO-0060",
    state: "Goa",
    stateCode: "GA",
    district: "South Goa",
    locality: "Cavelossim hinterland",
    use: "coastal",
    acres: 0.6,
    acrePriceInr: 7_50_00_000,
    available: 140,
    lat: 15.25,
    lon: 74.05,
    summary:
      "Six-tenths of an acre of coconut behind Cavelossim, a small parcel with very little left open.",
    record:
      "The trees are in two lines with a clear middle. The parcel is hinterland, not a beach plot, which the directory states because the price is still a coastal price. Open units are few because most of this edition is already spoken for.",
    soil: "Sandy loam, quick to drain.",
    water: "An open well at the rear, sweet through the last listed summer.",
    access: "A village lane off the Cavelossim road, then a gate in the compound wall.",
    featured: true,
    openedOn: "2026-01-09",
  },
  {
    slug: "jaisalmer-dune-margin",
    name: "Jaisalmer Dune Margin",
    plotNo: "TK-RJ-JSM-1800",
    state: "Rajasthan",
    stateCode: "RJ",
    district: "Jaisalmer",
    locality: "Sam road",
    use: "agricultural",
    acres: 18,
    acrePriceInr: 12_00_000,
    available: 15200,
    lat: 26.9,
    lon: 71.05,
    summary:
      "Eighteen acres on the Sam road margin, the largest parcel in the directory and the cheapest unit.",
    record:
      "This is scrub and dune-edge ground, not irrigated wheat. The directory lists it as agricultural because that is its revenue character, and prices the acre for what desert margin land asks, not for what a canal district asks.",
    soil: "Desert sand with a thin crust. Shifting on the western edge.",
    water: "No well. The nearest tank is a village structure two kilometres off.",
    access: "A track off the Sam road, firm enough for a jeep outside the monsoon gusts.",
    featured: true,
    openedOn: "2026-08-03",
  },
  {
    slug: "aravalli-shelf",
    name: "Aravalli Shelf",
    plotNo: "TK-RJ-UDR-0250",
    state: "Rajasthan",
    stateCode: "RJ",
    district: "Udaipur",
    locality: "Sajjangarh approach",
    use: "farmhouse",
    acres: 2.5,
    acrePriceInr: 1_10_00_000,
    available: 900,
    lat: 24.55,
    lon: 73.75,
    summary:
      "Two and a half acres on a shelf below Sajjangarh, the size of a farmhouse plot, sold by the unit.",
    record:
      "The shelf is flat enough to build on and looks back toward the lakes. There is no house yet. The directory lists the use as farmhouse because that is the holding people ask for on this approach, not because a building exists.",
    soil: "Thin red soil over Aravalli rock. Foundations would meet stone quickly.",
    water: "A bore drilled in 2024, modest yield, noted as seasonal.",
    access: "Paved approach toward Sajjangarh, then a private turn of about eighty metres.",
    featured: false,
    openedOn: "2026-04-21",
  },
  {
    slug: "kutch-white-rann",
    name: "Kutch White Rann Edge",
    plotNo: "TK-GJ-KUT-1200",
    state: "Gujarat",
    stateCode: "GJ",
    district: "Kutch",
    locality: "Banni edge, Bhuj",
    use: "agricultural",
    acres: 12,
    acrePriceInr: 15_00_000,
    available: 9400,
    lat: 23.55,
    lon: 69.7,
    summary:
      "Twelve acres at the edge of Banni, grass and salt in the soil, a wide parcel with a low unit price.",
    record:
      "The land is grazing character, white with salt in a dry year and briefly green after rain. It is not Rann-front tourist ground. The directory keeps it in the agricultural list and describes the salt plainly.",
    soil: "Saline sandy loam. Cropping would need a crop that tolerates it.",
    water: "No sweet well. Rain is the water.",
    access: "A fair-weather track from the Bhuj–Banni road.",
    featured: false,
    openedOn: "2026-08-20",
  },
  {
    slug: "sanand-corridor",
    name: "Sanand Corridor",
    plotNo: "TK-GJ-AMD-0220",
    state: "Gujarat",
    stateCode: "GJ",
    district: "Ahmedabad",
    locality: "Sanand GIDC approach",
    use: "commercial",
    acres: 2.2,
    acrePriceInr: 3_40_00_000,
    available: 700,
    lat: 22.95,
    lon: 72.35,
    summary:
      "Just over two acres on the Sanand approach, commercial ground beside a corridor that is already building.",
    record:
      "The parcel fronts a widening road used by the industrial estate. It is vacant, level, and listed as commercial for that frontage. The directory does not claim a conversion order beyond the use written here.",
    soil: "Filled loam over black cotton soil. The fill is recent and noted.",
    water: "Industrial supply runs in the road. A connection is not included.",
    access: "Direct frontage on the Sanand approach road.",
    featured: false,
    openedOn: "2026-09-02",
  },
  {
    slug: "kasauli-pine-shelf",
    name: "Kasauli Pine Shelf",
    plotNo: "TK-HP-SOL-0130",
    state: "Himachal Pradesh",
    stateCode: "HP",
    district: "Solan",
    locality: "Lower Mall approach",
    use: "farmhouse",
    acres: 1.3,
    acrePriceInr: 1_60_00_000,
    available: 480,
    lat: 30.9,
    lon: 76.96,
    summary:
      "A pine shelf on the way up to Kasauli, small, steep at the edges, and listed as a farmhouse holding.",
    record:
      "The usable flat is the middle of the parcel. The two edges fall away into pine. Anyone buying units should read that the whole acreage is not level ground. The directory counts the slope as part of the parcel because it is part of the holding.",
    soil: "Hill loam and pine needle, with rock outcrops on the lower edge.",
    water: "An IPH connection is marked at the lane. Pressure in summer is uneven.",
    access: "A narrow motorable lane below the Lower Mall. Parking for one small car at the gate.",
    featured: false,
    openedOn: "2026-06-23",
  },
  {
    slug: "doon-floor",
    name: "Doon Floor Plot",
    plotNo: "TK-UK-DEH-0085",
    state: "Uttarakhand",
    stateCode: "UK",
    district: "Dehradun",
    locality: "Pondha valley side",
    use: "residential",
    acres: 0.85,
    acrePriceInr: 2_20_00_000,
    available: 390,
    lat: 30.3,
    lon: 78,
    summary:
      "Under an acre on the Pondha side of the Doon valley, residential ground on the valley floor.",
    record:
      "The parcel is level, which is the point of valley-floor land, and it sits off a laid road that has filled in over the last decade. Orchards still surround it. The use on this record is residential.",
    soil: "Deep alluvial loam.",
    water: "A private bore, good yield, electricity required to lift it.",
    access: "Blacktop lane connecting toward Pondha, then a gate.",
    featured: false,
    openedOn: "2026-09-14",
  },
  {
    slug: "ludhiana-wheat-square",
    name: "Ludhiana Wheat Square",
    plotNo: "TK-PB-LDH-0650",
    state: "Punjab",
    stateCode: "PB",
    district: "Ludhiana",
    locality: "Mullanpur road",
    use: "agricultural",
    acres: 6.5,
    acrePriceInr: 55_00_000,
    available: 5100,
    lat: 30.9,
    lon: 75.85,
    summary:
      "A wheat square off the Mullanpur road, six and a half acres of canal-country farmland in equal units.",
    record:
      "The field is a near-square with a watercourse along the south bund. Wheat and a fodder cut are the recent use. The directory lists the land, not a share of any coming harvest.",
    soil: "Alluvial loam, long cultivated.",
    water: "Canal turnout on the south bund, plus a bore for the weeks the canal is shut.",
    access: "A farm road from the Mullanpur road, wide enough for a tractor and a car.",
    featured: true,
    openedOn: "2026-10-01",
  },
  {
    slug: "darjeeling-second-flush",
    name: "Darjeeling Second Flush",
    plotNo: "TK-WB-DAR-0750",
    state: "West Bengal",
    stateCode: "WB",
    district: "Darjeeling",
    locality: "Lebong fringe",
    use: "tea",
    acres: 7.5,
    acrePriceInr: 22_00_000,
    available: 6000,
    lat: 27.03,
    lon: 88.25,
    summary:
      "Seven and a half acres of tea on the Lebong fringe, a garden slope divided into units rather than sold as a whole estate.",
    record:
      "The bushes are mature and the slope faces south-east, the aspect the gardens around here prefer. A leaf shed at the bottom is excluded from the acreage. The directory is not offering a factory, a mark, or a labour line — only this section of planted land.",
    soil: "Hill loam, well drained, acidic.",
    water: "Natural rainfall is the irrigation. A jhora runs at the foot, used for the shed that is not in this parcel.",
    access: "Estate road from the Lebong cart road. Steep, and slow in cloud.",
    featured: false,
    openedOn: "2026-04-02",
  },
  {
    slug: "brahmaputra-garden",
    name: "Brahmaputra Garden",
    plotNo: "TK-AS-DIB-0900",
    state: "Assam",
    stateCode: "AS",
    district: "Dibrugarh",
    locality: "Mancotta side",
    use: "tea",
    acres: 9,
    acrePriceInr: 18_00_000,
    available: 7200,
    lat: 27.45,
    lon: 94.9,
    summary:
      "Nine acres of Assam tea on the Mancotta side of Dibrugarh, flat garden land in a large unit count.",
    record:
      "Unlike a hill garden, this section is level and planted in long lines. The directory lists one section of a wider garden, with its own boundaries, and does not include the factory or the labour lines down the road.",
    soil: "Deep alluvial soil, slightly acidic, the classic tea floor.",
    water: "High rainfall. Drains run between the lines. Flood is a risk in the lowest corner and is marked.",
    access: "Garden road from the Mancotta approach, metalled.",
    featured: false,
    openedOn: "2026-10-12",
  },
  {
    slug: "gurugram-south-farmhouse",
    name: "Gurugram South Farmhouse",
    plotNo: "TK-HR-GGN-0200",
    state: "Haryana",
    stateCode: "HR",
    district: "Gurugram",
    locality: "Sohna road farm belt",
    use: "farmhouse",
    acres: 2,
    acrePriceInr: 9_00_00_000,
    available: 260,
    lat: 28.35,
    lon: 77.05,
    summary:
      "Two acres in the Sohna road farm belt, the dearest unit in the directory, with little of it still open.",
    record:
      "The parcel is walled on three sides and open to a farm lane on the fourth. There is a tube well and a small outhouse, both inside the acreage. The price is a south-Gurugram farmhouse price, which is why a single unit is still a serious sum.",
    soil: "Sandy loam, brought to level.",
    water: "A deep tube well with a submersible, working at the last inspection of this record.",
    access: "Farm lane off a sector road south of Sohna road. The lane is private and shared.",
    featured: false,
    openedOn: "2026-01-30",
  },
  {
    slug: "indore-super-corridor",
    name: "Indore Super Corridor",
    plotNo: "TK-MP-IND-0180",
    state: "Madhya Pradesh",
    stateCode: "MP",
    district: "Indore",
    locality: "Super Corridor, north",
    use: "commercial",
    acres: 1.8,
    acrePriceInr: 2_60_00_000,
    available: 1000,
    lat: 22.75,
    lon: 75.85,
    summary:
      "Just under two acres on the north side of Indore’s Super Corridor, commercial frontage divided into units.",
    record:
      "The depth of the plot is greater than its road frontage. It is vacant. The directory lists it as commercial because of the corridor, and the price follows recent asking rates along this stretch.",
    soil: "Black cotton soil. Any structure here needs a foundation that respects it.",
    water: "Corridor supply is in the road. No bore on the parcel.",
    access: "Service road of the Super Corridor, north side.",
    featured: false,
    openedOn: "2026-10-28",
  },
  {
    slug: "puri-marine-rear",
    name: "Puri Marine Rear",
    plotNo: "TK-OD-PUR-0070",
    state: "Odisha",
    stateCode: "OD",
    district: "Puri",
    locality: "Baliapanda",
    use: "coastal",
    acres: 0.7,
    acrePriceInr: 1_40_00_000,
    available: 410,
    lat: 19.82,
    lon: 85.75,
    summary:
      "Seven-tenths of an acre in Baliapanda, behind the marine drive, close to Puri without being on the sand.",
    record:
      "The parcel is rear land: you cross a lane from the marine-drive side to reach it. That setback is why it is listed below a true beach plot. Coconut and a boundary wall are the only improvements.",
    soil: "Coastal sand, stabilised by the wall and the trees.",
    water: "Municipal pipeline in the lane. Pressure is poor in the pilgrim season.",
    access: "Lane behind the marine drive at Baliapanda.",
    featured: false,
    openedOn: "2026-11-06",
  },
  {
    slug: "malihabad-mango",
    name: "Malihabad Mango Row",
    plotNo: "TK-UP-LKO-0480",
    state: "Uttar Pradesh",
    stateCode: "UP",
    district: "Lucknow",
    locality: "Malihabad mango belt",
    use: "orchard",
    acres: 4.8,
    acrePriceInr: 38_00_000,
    available: 3600,
    lat: 26.95,
    lon: 80.75,
    summary:
      "A mango row in Malihabad, old trees on nearly five acres, units in a belt known for the fruit rather than for layouts.",
    record:
      "The trees are uneven in age, which is how these orchards are. The directory lists the land and the standing trees together. It does not sell a season’s dashehari crop as a separate thing.",
    soil: "Alluvial loam, deep, good for mango.",
    water: "A bore and flood irrigation channels between the rows.",
    access: "Orchard road off the Malihabad–Kakori road.",
    featured: false,
    openedOn: "2026-11-18",
  },
];

export function tokens(parcel: Parcel): number {
  return Math.round(parcel.acres * UNITS_PER_ACRE);
}

export function unitPrice(parcel: Parcel): number {
  return Math.round(parcel.acrePriceInr / UNITS_PER_ACRE);
}

export function parcelValue(parcel: Parcel): number {
  return unitPrice(parcel) * tokens(parcel);
}

export function getParcel(slug: string): Parcel | undefined {
  return parcels.find((parcel) => parcel.slug === slug);
}

export function parcelBySlug(slug: string): Parcel {
  const parcel = getParcel(slug);
  if (!parcel) {
    throw new Error(`Missing parcel ${slug}`);
  }
  return parcel;
}

export function featuredParcels(): Parcel[] {
  return parcels.filter((parcel) => parcel.featured);
}

export type StateEntry = {
  code: string;
  name: string;
  count: number;
  acres: number;
};

export function listStates(): StateEntry[] {
  const entries = new Map<string, StateEntry>();
  for (const parcel of parcels) {
    const current = entries.get(parcel.stateCode) ?? {
      code: parcel.stateCode,
      name: parcel.state,
      count: 0,
      acres: 0,
    };
    current.count += 1;
    current.acres += parcel.acres;
    entries.set(parcel.stateCode, current);
  }
  return [...entries.values()].sort((a, b) => a.name.localeCompare(b.name, "en"));
}

export function directoryStats(): {
  parcels: number;
  states: number;
  acres: number;
  cheapest: number;
  dearest: number;
} {
  const prices = parcels.map((parcel) => unitPrice(parcel));
  return {
    parcels: parcels.length,
    states: new Set(parcels.map((parcel) => parcel.stateCode)).size,
    acres: parcels.reduce((sum, parcel) => sum + parcel.acres, 0),
    cheapest: Math.min(...prices),
    dearest: Math.max(...prices),
  };
}

/* Kamux Smart Check-in: DEMO vehicle database.
   Stands in for Kamux's own database of vehicles and common problems per model, model year and engine.
   All data here is example data written for the BIPKamux-2 student demo, not real Kamux data.

   profiles: common problems per model family (matched on make, VIN model code and model year)
   vehicles: the demo cars (registration data + which profile they use)
   wmi:      World Manufacturer Identifier table for decoding the first 3 characters of a VIN
   families: model codes per manufacturer and whether the VIN records the model year
   countries: country of manufacture from the first two VIN characters */
window.KMX_DB={
version:'demo-2026-12',
profiles:[
 {
  id: "audi-a3-8v-etron",
  make: "Audi",
  model: "A3 Sportback e-tron (8V)",
  wmi: ["WAU","TRU"],
  modelCodes: ["8V"],
  years: [2014,2020],
  engine: "1.4 TFSI e-tron, plug-in hybrid",
  fuel: "phev",
  key: "Audi 1.4 TFSI e-tron",
  issues: [
   {
    k: "etron-sys",
    w: 9,
    p: "Hybrid system / HV battery fault",
    sym: "Hybrid warning or very low electric range",
    sec: "Interior",
    t: "After start-up, does the car switch to ready without a hybrid system warning, and does it show an electric range?",
    how: "Start the car and check the instrument panel. Take a photo of the range display.",
    cat: "technical",
    cost: [800,4000],
    photo: true
   },
   {
    k: "etron-charge",
    w: 8,
    p: "Charging socket / charging cable fault",
    sym: "Charging does not start, flap or socket damaged",
    sec: "Exterior",
    t: "Does charging start when you plug in the charging cable, and is the charging socket undamaged?",
    how: "Plug in the cable at the showroom charger for one minute. Check that the charging light comes on.",
    cat: "technical",
    cost: [200,1200]
   },
   {
    k: "stronic",
    w: 7,
    p: "S tronic gearbox judder",
    sym: "Shudder or jerk when pulling away",
    sec: "Test drive",
    t: "Does the car pull away smoothly, without shuddering or jerking?",
    how: "Drive off gently 3 times, once in petrol mode if possible.",
    cat: "technical",
    cost: [800,2500]
   },
   {
    k: "coolant",
    w: 5,
    p: "Coolant pump / thermostat leak",
    sym: "Low coolant, pink crust near hoses",
    sec: "Engine bay",
    t: "Is the coolant at or above MIN, with no pink or white crust near the hoses?",
    how: "Check the coolant tank with a cold engine. Take a photo.",
    cat: "technical",
    cost: [250,700],
    photo: true
   }
  ],
  more: [
   {
    p: "Carbon deposits (direct injection)",
    sym: "Rough idle, misfires when cold",
    cost: [300,900]
   }
  ]
 },
 {
  id: "vw-golf7-14tsi",
  make: "Volkswagen",
  model: "Golf 7 (AU / 5G)",
  wmi: ["WVW"],
  modelCodes: ["AU","5G"],
  years: [2012,2020],
  engine: "1.4 TSI, petrol",
  fuel: "petrol",
  key: "VW 1.4 TSI (103 kW)",
  issues: [
   {
    k: "coolant",
    w: 8,
    p: "Coolant leak (pump / thermostat housing)",
    sym: "Low coolant, pink or white crust",
    sec: "Engine bay",
    t: "Is the coolant at or above MIN, with no pink or white crust near the hoses?",
    how: "Check the coolant tank with a cold engine. Take a photo.",
    cat: "technical",
    cost: [250,700],
    photo: true
   },
   {
    k: "wastegate",
    w: 7,
    p: "Turbo wastegate rattle",
    sym: "Rattle when lifting off the throttle",
    sec: "Test drive",
    t: "When you lift off the accelerator at low speed, is the engine bay free of a metallic rattle?",
    how: "Accelerate gently to 40 km/h, then lift off. Listen with the window open.",
    cat: "technical",
    cost: [400,1500]
   },
   {
    k: "act",
    w: 6,
    p: "Cylinder deactivation (ACT) roughness",
    sym: "Shaking at steady low speed",
    sec: "Test drive",
    t: "Does the engine run smoothly at a steady 50–70 km/h, without shaking or juddering?",
    how: "Hold a steady speed on a flat road for 20 seconds.",
    cat: "technical",
    cost: [300,1200]
   },
   {
    k: "belt",
    w: 5,
    p: "Timing belt / water pump due",
    sym: "No belt change in service history",
    sec: "Documents",
    t: "Is there proof that the timing belt and water pump were replaced?",
    how: "Look for an invoice or a stamp in the service book. No proof means: treat as not done.",
    cat: "technical",
    cost: [500,900]
   }
  ],
  more: [
   {
    p: "Carbon deposits (direct injection)",
    sym: "Rough idle, misfires when cold",
    cost: [300,900]
   }
  ]
 },
 {
  id: "polestar-2",
  make: "Polestar",
  model: "Polestar 2",
  wmi: ["YSM","LPS"],
  modelCodes: null,
  years: [2020,2026],
  engine: "Electric",
  fuel: "ev",
  key: "Polestar 2 78 kWh",
  issues: [
   {
    k: "12v",
    w: 9,
    p: "Weak 12 V battery",
    sym: "Car does not wake up, 12 V warning",
    sec: "Interior",
    t: "Does the car wake up and the centre screen start without a 12 V battery warning?",
    how: "Sit in, press the brake and wait 10 seconds. Take a photo of the screen.",
    cat: "technical",
    cost: [200,450],
    photo: true
   },
   {
    k: "hv-ev",
    w: 8,
    p: "HV battery / charging fault",
    sym: "Battery or charging warning, charging does not start",
    sec: "Exterior",
    t: "Is there no battery or charging warning, and does charging start when you plug in?",
    how: "Plug in at the showroom charger for one minute. Note the charge level shown.",
    cat: "technical",
    cost: [500,8000]
   },
   {
    k: "sw",
    w: 7,
    p: "Infotainment / software fault",
    sym: "Screen freezes or restarts, update error",
    sec: "Interior",
    t: "Does the centre screen respond normally, without freezing, restarting or an update error?",
    how: "Open the map, the camera and the settings menu once each.",
    cat: "info",
    cost: [0,300]
   },
   {
    k: "tyre-inner",
    w: 6,
    p: "Heavy tyre wear (EV weight)",
    sym: "Inner edges of tyres worn",
    sec: "Exterior",
    t: "Are the inner edges of the front tyres free of heavy wear?",
    how: "Turn the steering fully and look at the inner edge of both front tyres. Take a photo.",
    cat: "safety",
    cost: [400,1000],
    photo: true
   },
   {
    k: "brakes-ev",
    w: 5,
    p: "Brake disc corrosion (regen braking)",
    sym: "Grinding or pulsing when braking",
    sec: "Test drive",
    t: "Do the brakes feel even, with no grinding or pulsing?",
    how: "EVs brake mostly with the motor, so the discs often rust. Brake firmly twice from 50 km/h.",
    cat: "safety",
    cost: [300,800]
   }
  ],
  more: [
   {
    p: "HV battery state of health",
    sym: "Range lower than expected for the charge level",
    cost: [0,8000]
   }
  ]
 }
],
vehicles:[
 {
  plate: "ETS-625",
  vin: "WAUZZZ8V1GA015268",
  name: "Audi A3 Sportback e-tron",
  year: 2015,
  engine: "1.4 TFSI e-tron, plug-in hybrid",
  power: "110 kW",
  gear: "S tronic automatic",
  drive: "FWD",
  manual: false,
  km: 174000,
  voice: "Ready came on with no hybrid warning. Charging starts fine. Pulls away with a slight judder. No warning lights. Small scratch on the rear bumper.",
  obd: {
   codes: [],
   ready: [4,6]
  },
  profile: "audi-a3-8v-etron"
 },
 {
  plate: "SRA-461",
  vin: "WVWZZZAUZFP579141",
  name: "Volkswagen Golf 1.4 TSI",
  year: 2015,
  engine: "1.4 TSI, petrol",
  power: "103 kW",
  gear: "Not on registration document",
  manual: null,
  km: null,
  insp: "19.10.2026, Seinäjoen Autokatsastus",
  status: "Taken off the road (sales stock)",
  voice: "Coolant is fine. There is a rattle when lifting off the throttle. Engine runs smoothly at steady speed. Tyres are fine. Service book is present.",
  obd: {
   codes: [
    [
     "P0299",
     "Turbocharger underboost",
     "Turboahtimen alipaine (ahtopaine liian matala)",
     [300,1500]
    ]
   ],
   ready: [6,6]
  },
  profile: "vw-golf7-14tsi"
 },
 {
  plate: "YNB-113",
  vin: "YSMVSEGE1PL157998",
  name: "Polestar 2",
  year: 2023,
  engine: "Electric, 78 kWh battery",
  gear: "Automatic (EV)",
  manual: false,
  km: 69000,
  voice: "The screen comes on with no 12 volt warning. Charging starts. The screen froze once in the map. Front tyres have worn inner edges. No strange noises.",
  obd: {
   codes: [],
   ready: null
  },
  profile: "polestar-2"
 }
],
wmi:{WAU:'Audi',WA1:'Audi',TRU:'Audi',WUA:'Audi',WVW:'Volkswagen',WVG:'Volkswagen',WV1:'Volkswagen',WV2:'Volkswagen',WV3:'Volkswagen',TMB:'Škoda',VSS:'SEAT',VS6:'Cupra',WP0:'Porsche',WP1:'Porsche',WBA:'BMW',WBS:'BMW',WBY:'BMW',WMW:'MINI',WDB:'Mercedes-Benz',WDD:'Mercedes-Benz',WDC:'Mercedes-Benz',W1K:'Mercedes-Benz',W1N:'Mercedes-Benz',W1V:'Mercedes-Benz',WME:'smart',W0L:'Opel',W0V:'Opel',WF0:'Ford',WF1:'Ford',VF1:'Renault',VF3:'Peugeot',VR3:'Peugeot',VF7:'Citroën',VR7:'Citroën',VXK:'Opel',ZFA:'Fiat',ZAR:'Alfa Romeo',ZFF:'Ferrari',YV1:'Volvo',YV4:'Volvo',YV2:'Volvo',YSM:'Polestar',LPS:'Polestar',YS3:'Saab',SAL:'Land Rover',SAJ:'Jaguar',SJN:'Nissan',JN1:'Nissan',VSK:'Nissan',SB1:'Toyota',JTD:'Toyota',JTM:'Toyota',JTN:'Toyota',VNK:'Toyota',NMT:'Toyota',JMZ:'Mazda',JM1:'Mazda',JHM:'Honda',SHH:'Honda',KMH:'Hyundai',TMA:'Hyundai',KNA:'Kia',KNE:'Kia',U5Y:'Kia',TSM:'Suzuki',JS1:'Suzuki',JF1:'Subaru',JMB:'Mitsubishi',XP7:'Tesla',LRW:'Tesla','5YJ':'Tesla','7SA':'Tesla',LVS:'Ford',UU1:'Dacia',VGA:'Alpine'},
/* common OBD-II fault codes: [English, Finnish, demo repair estimate in EUR]. Descriptions follow the generic SAE J2012
   meaning; the price ranges are demo estimates, not Kamux data. Codes not listed here show a generic text and no price. */
dtc:{
 P0016:['Crankshaft/camshaft position correlation','Kampiakselin ja nokka-akselin asennon korrelaatio',[300,1500]],
 P0087:['Fuel rail pressure too low','Polttoainekiskon paine liian matala',[200,1200]],
 P0101:['Mass air flow sensor range/performance','Ilmamassamittarin alue/toiminta',[120,450]],
 P0113:['Intake air temperature sensor high input','Imuilman lämpötila-anturin korkea signaali',[60,200]],
 P0128:['Coolant temperature below thermostat regulating temperature','Jäähdytysnesteen lämpötila alle termostaatin säätölämpötilan',[150,400]],
 P0171:['System too lean (bank 1)','Seos liian laiha (rivi 1)',[100,600]],
 P0172:['System too rich (bank 1)','Seos liian rikas (rivi 1)',[100,600]],
 P0299:['Turbocharger underboost','Turboahtimen alipaine (ahtopaine liian matala)',[300,1500]],
 P0300:['Random/multiple cylinder misfire','Satunnainen/useamman sylinterin sytytyskatko',[150,900]],
 P0301:['Cylinder 1 misfire','Sylinterin 1 sytytyskatko',[100,600]],
 P0302:['Cylinder 2 misfire','Sylinterin 2 sytytyskatko',[100,600]],
 P0303:['Cylinder 3 misfire','Sylinterin 3 sytytyskatko',[100,600]],
 P0304:['Cylinder 4 misfire','Sylinterin 4 sytytyskatko',[100,600]],
 P0380:['Glow plug circuit','Hehkutulppapiiri',[150,500]],
 P0401:['EGR flow insufficient','EGR-virtaus riittämätön',[200,900]],
 P0420:['Catalyst efficiency below threshold (bank 1)','Katalysaattorin hyötysuhde alle raja-arvon (rivi 1)',[400,1500]],
 P0442:['EVAP system small leak','Haihtumisjärjestelmän pieni vuoto',[80,350]],
 P0455:['EVAP system large leak','Haihtumisjärjestelmän suuri vuoto',[50,350]],
 P0500:['Vehicle speed sensor','Ajonopeusanturi',[100,400]],
 P0562:['System voltage low','Järjestelmän jännite matala',[100,500]],
 P0606:['Control module processor fault','Ohjainlaitteen prosessorivika',[400,1800]],
 P0700:['Transmission control system fault','Vaihteiston ohjausjärjestelmän vika',[200,2500]],
 P2002:['Diesel particulate filter efficiency below threshold','Hiukkassuodattimen hyötysuhde alle raja-arvon',[300,2000]],
 P2463:['Diesel particulate filter soot accumulation','Hiukkassuodattimen nokikertymä',[150,1500]],
 U0100:['Lost communication with engine control module','Yhteys moottorinohjainlaitteeseen katkennut',[150,1000]]
},
/* model codes per manufacturer family. pos = [from, to) character positions of the model code in the VIN (0-based).
   year: true when this family records the model year in character 10 of European VINs; Mercedes, Renault, PSA, Fiat,
   Ford and Opel do not, so no year is read from their European VINs. */
families:[
 {id:'vag',wmi:['WAU','WA1','TRU','WUA','WVW','WVG','WV1','WV2','WV3','TMB','VSS','VS6'],pos:[6,8],year:true,models:{'8L':'A3 (8L)','8P':'A3 (8P)','8V':'A3 (8V)','8X':'A1 (8X)',GB:'A1 (GB)','8K':'A4 (B8)','8W':'A4 (B9)','8T':'A5 (8T)',F5:'A5 (F5)','4F':'A6 (C6)','4G':'A6 (C7)','4H':'A8 (D4)',GA:'Q2','8U':'Q3 (8U)',F3:'Q3 (F3)','8R':'Q5 (8R)',FY:'Q5 (FY)','4L':'Q7 (4L)','4M':'Q7 (4M)','8J':'TT (8J)',GE:'e-tron',FZ:'Q4 e-tron',
 '1J':'Golf 4','1K':'Golf 5/6','5K':'Golf 6',AU:'Golf 7','5G':'Golf 7',CD:'Golf 8','9N':'Polo (9N)','6R':'Polo (6R)',AW:'Polo (AW)',AA:'up! / Citigo / Mii','13':'Scirocco','3C':'Passat (B6/B7)','3G':'Passat (B8)','3H':'Arteon','1T':'Touran (1T)','5T':'Touran (5T)','7N':'Sharan','5N':'Tiguan (5N)',AD:'Tiguan (AD)',A1:'T-Roc',C1:'T-Cross','7P':'Touareg (7P)',CR:'Touareg (CR)','2K':'Caddy','2H':'Amarok',E1:'ID.3',E2:'ID.4',
 '5J':'Fabia (5J)',NJ:'Fabia (NJ)',PJ:'Fabia (PJ)','1Z':'Octavia (1Z)',NE:'Octavia (5E)',NX:'Octavia (NX)','3T':'Superb (3T)',NP:'Superb (3V)','5L':'Yeti',NH:'Rapid',NU:'Karoq',NS:'Kodiaq',
 '1P':'León (1P)','5F':'León (5F)',KL:'León (KL)','5P':'Altea',KJ:'Ibiza / Arona (KJ)'}},
 {id:'mercedes',wmi:['WDB','WDD','WDC','WDF','W1K','W1N','W1V','W1T'],pos:[3,6],year:false,models:{'169':'A-Class (W169)','176':'A-Class (W176)','177':'A-Class (W177)','245':'B-Class (W245)','246':'B-Class (W246)','247':'B-Class / GLA (W247 / H247)','117':'CLA (C117)','118':'CLA (C118)','156':'GLA (X156)',
 '204':'C-Class (W204)','205':'C-Class (W205)','206':'C-Class (W206)','211':'E-Class (W211)','212':'E-Class (W212)','213':'E-Class (W213)','214':'E-Class (W214)','218':'CLS (C218)','257':'CLS (C257)',
 '221':'S-Class (W221)','222':'S-Class (W222)','223':'S-Class (W223)','164':'M-Class (W164)','166':'M-Class / GLE (W166)','167':'GLE (V167)','292':'GLE Coupé (C292)','253':'GLC (X253)','254':'GLC (X254)',
 '463':'G-Class (W463)','172':'SLK / SLC (R172)','190':'AMG GT (C190)','293':'EQC (N293)','243':'EQA (H243)','295':'EQE (V295)','297':'EQS (V297)','639':'Vito / Viano (W639)','447':'Vito / V-Class (W447)','906':'Sprinter (906)','907':'Sprinter (907)'}},
 {id:'tesla',wmi:['5YJ','7SA','LRW','XP7'],pos:[3,4],year:true,models:{S:'Model S','3':'Model 3',X:'Model X',Y:'Model Y'}},
 {id:'year-only',wmi:['WBA','WBS','WBY','WMW','YV1','YV2','YV4','YSM','LPS','WP0','WP1','KMH','TMA','KNA','KNE','U5Y'],year:true}
],
/* country of manufacture from the first two VIN characters (ISO 3780 ranges, main ones only).
   wmiCountry overrides the range for manufacturers whose code sits outside their country's range. */
wmiCountry:{XP7:'Germany',LRW:'China',SB1:'United Kingdom',VNK:'France',NMT:'Turkey'},
countries:[['W','W','Germany'],['VF','VR','France'],['VS','VW','Spain'],['VA','VE','Austria'],['ZA','ZR','Italy'],['YS','YW','Sweden'],['YF','YK','Finland'],['YA','YE','Belgium'],
 ['TJ','TP','Czech Republic'],['TR','TV','Hungary'],['U5','U7','Slovakia'],['SA','SM','United Kingdom'],['SU','SZ','Poland'],['NL','NR','Turkey'],['J','J','Japan'],['KL','KR','South Korea'],['L','L','China'],
 ['1','1','United States'],['4','5','United States'],['2','2','Canada'],['3A','3W','Mexico']]
};

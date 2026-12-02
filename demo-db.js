/* Kamux Smart Check-in: DEMO vehicle database.
   Stands in for Kamux's own database of vehicles and common problems per model, model year and engine.
   All data here is example data written for the BIPKamux-2 student demo, not real Kamux data.

   profiles: common problems per model family (matched on make, VIN model code and model year)
   vehicles: the demo cars (registration data + which profile they use)
   wmi:      World Manufacturer Identifier table for decoding the first 3 characters of a VIN
   vagModel: Volkswagen Group model codes (VIN characters 7 and 8) */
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
vagModel:{'8V':'A3 (8V)','8Y':'A3 (8Y)','8X':'A1 (8X)',GB:'A1 (GB)','8W':'A4 (B9)','8K':'A4 (B8)',F3:'Q3 (F3)','8U':'Q3 (8U)',FY:'Q5 (FY)','8R':'Q5 (8R)','4G':'A6 (C7)','4A':'A6 (C8)',GE:'e-tron',AU:'Golf 7','5G':'Golf 7',CD:'Golf 8','1K':'Golf 5/6','3G':'Passat (B8)','3C':'Passat (B6/B7)',AW:'Polo (AW)','6R':'Polo (6R)','5N':'Tiguan (5N)',AD:'Tiguan (AD)',E1:'ID.3',E2:'ID.4','5E':'Octavia (5E)',NX:'Octavia (NX)','3V':'Superb (3V)',NS:'Kodiaq',NU:'Karoq',KF:'Leon (KL)','5F':'Leon (5F)'}
};

import * as lfa from '../../cars/lfa/spec.mjs';
import * as dbs from '../../cars/dbs/spec.mjs';
import * as r8 from '../../cars/r8/spec.mjs';
import * as c4s from '../../cars/c4s/spec.mjs';
import * as f1 from '../../cars/f1/spec.mjs';
import * as rx7 from '../../cars/rx7/spec.mjs';

// The collection in the garage. Numbers for the mechanism live in cars/<id>/spec.mjs.
export const CARS = [
  {
    id: 'lfa', brand: 'Lexus', model: 'LFA', title: 'Lexus LFA', label: 'LFA', years: '2010–2012', subtitle: '4.8-litre V10 · 560 PS · 9,000 rpm', spec: lfa, plate: 'Even-firing 72° V10, built by hand with Yamaha',
    facts: { Engine: '4,805 cc V10', Power: '560 PS at 8,700 rpm', Torque: '480 Nm', Gearbox: '6-speed automated', Weight: '1,480 kg', 'Top speed': '325 km/h' },
    paints: [{ n: 'Whitest White', color: '#cfd2d5' }, { n: 'Pearl Blue', color: '#0f2f8f', metal: 0.35 }, { n: 'Absolutely Red', color: '#a60f14' }, { n: 'Pearl Yellow', color: '#e6b012', metal: 0.1 }, { n: 'Steel Gray', color: '#5b6067', metal: 0.7 }, { n: 'Matte Black', color: '#17181a', matte: true }, { n: 'Orange', color: '#d9530f', metal: 0.1 }],
    theme: { bg: ['#1b1e23', '#0b0c0f'], accent: '#ff5a4d', floor: '#191b1f' }, box: { min: [-940, -948, 0], max: [3565, 948, 1222] }, engineBox: { min: [-150, -260, 150], max: [530, 260, 700] }, gearBox: { min: [2040, -120, 180], max: [2760, 120, 480] },
    hinge: { p: [775, 850, 500], u: [0, -0.05, 1], deg: 58 },
    cabin: { eye: [1600, -40, 985], at: [1080, -190, 715], fov: 64 }, valves: [200, -190, 560], timing: [-60, -90, 470], pistons: [215, -140, 440],
  },
  {
    id: 'dbs', brand: 'Aston Martin', model: 'DBS 770 Ultimate', title: 'Aston Martin DBS 770 Ultimate', label: 'DBS 770', years: '2023', subtitle: '5.2-litre twin-turbo V12 · 770 PS', spec: dbs, plate: '', closeD: 1300,
    facts: { Engine: '5,204 cc V12 twin-turbo', Power: '770 PS at 6,500 rpm', Torque: '900 Nm', Gearbox: '8-speed automatic', Weight: '1,845 kg', 'Top speed': '340 km/h' },
    paints: [{ n: 'Podium Green', color: '#0b3b35', metal: 0.45 }, { n: 'Plasma Blue', color: '#0a4c8e', metal: 0.4 }, { n: 'Hyper Red', color: '#a01016', metal: 0.3 }, { n: 'Xenon Grey', color: '#54585c', metal: 0.6 }, { n: 'Onyx Black', color: '#0a0b0d', metal: 0.4 }, { n: 'Lunar White', color: '#d3d6d6', metal: 0.1 }],
    theme: { bg: ['#171d1e', '#090c0d'], accent: '#3fb59b', floor: '#151a1b' }, box: { min: [-915, -985, 0], max: [3800, 985, 1285] }, engineBox: { min: [-140, -430, 150], max: [760, 430, 850] }, gearBox: { min: [2140, -210, 190], max: [2970, 230, 550] },
    hinge: { p: [760, 850, 500], u: [0, -0.2, 1], deg: 60 },
    cabin: { eye: [1900, -345, 1035], at: [1300, -250, 800], fov: 68 }, valves: [300, -230, 610], timing: [-70, -110, 540], pistons: [310, -130, 470],
  },
  {
    id: 'r8', brand: 'Audi', model: 'R8', title: 'Audi R8 V10 performance', label: 'R8', years: '2019–2023', subtitle: '5.2-litre V10 · 620 PS · quattro', spec: r8, plate: '', rear: true, engineVisible: true,
    facts: { Engine: '5,204 cc V10', Power: '620 PS at 8,000 rpm', Torque: '580 Nm', Gearbox: '7-speed dual clutch', Weight: '1,595 kg', 'Top speed': '331 km/h' },
    paints: [{ n: 'Ascari Blue', color: '#12337d', metal: 0.45 }, { n: 'Kemora Grey', color: '#7d8078', metal: 0.3 }, { n: 'Tango Red', color: '#9c0c12', metal: 0.3 }, { n: 'Vegas Yellow', color: '#e3b400' }, { n: 'Ibis White', color: '#d6d9da' }, { n: 'Mythos Black', color: '#0b0c0e', metal: 0.4 }],
    theme: { bg: ['#1a1d23', '#0a0b0e'], accent: '#ff4b41', floor: '#181a1e' }, box: { min: [-993, -970, 0], max: [3436, 970, 1236] }, engineBox: { min: [1880, -390, 130], max: [2560, 280, 850] }, gearBox: { min: [2440, -290, 140], max: [3060, 300, 500] },
    hinge: { p: [455, 862, 500], u: [0, -0.04, 1], deg: 58 },
    cabin: { eye: [1460, -362, 965], at: [860, -330, 760], fov: 66 }, valves: [2180, -330, 590], timing: [2440, -120, 460], pistons: [2180, -200, 440],
  },
  {
    id: 'c4s', brand: 'Porsche', model: '911 Carrera 4S', title: 'Porsche 911 Carrera 4S', label: '911 C4S', years: '2019–2023', subtitle: '3.0-litre twin-turbo flat six · 450 PS · all-wheel drive', spec: c4s, plate: 'Boxer engine behind the rear axle', rear: true, closeD: 1100,
    facts: { Engine: '2,981 cc flat six, twin-turbo', Power: '450 PS at 6,500 rpm', Torque: '530 Nm', Gearbox: '8-speed PDK', Weight: '1,565 kg', 'Top speed': '306 km/h' },
    paints: [{ n: 'Dolphin Grey', color: '#4c5a66', metal: 0.5 }, { n: 'Guards Red', color: '#b3090f' }, { n: 'Racing Yellow', color: '#eec200' }, { n: 'Gentian Blue', color: '#10325f', metal: 0.45 }, { n: 'GT Silver', color: '#a3a6a7', metal: 0.7 }, { n: 'White', color: '#d8dad9' }, { n: 'Jet Black', color: '#0b0c0e', metal: 0.4 }],
    theme: { bg: ['#1c1f24', '#0b0c0f'], accent: '#e8b33a', floor: '#191b1f' }, box: { min: [-1014, -1012, 0], max: [3505, 1012, 1300] }, engineBox: { min: [2540, -560, 190], max: [3400, 560, 820] }, gearBox: { min: [2020, -240, 190], max: [2630, 240, 580] },
    hinge: { p: [570, 815, 500], u: [0, -0.04, 1], deg: 60 },
    cabin: { eye: [1640, -200, 1040], at: [900, -170, 745], fov: 66 }, valves: [2790, -290, 440], timing: [3035, -180, 400], pistons: [2780, -110, 410], spark: [[2850, -110, 300], 30, 45, 2350], // from above: the cylinders lie flat
  },
  {
    id: 'f1', brand: 'McLaren', model: 'F1', title: 'McLaren F1', label: 'F1', years: '1993–1998', subtitle: '6.1-litre V12 · 627 PS · 386 km/h', spec: f1, plate: '', rear: true, engineVisible: false,
    facts: { Engine: '6,064 cc V12 by BMW M', Power: '627 PS at 7,500 rpm', Torque: '651 Nm', Gearbox: '6-speed manual', Weight: '1,140 kg', 'Top speed': '386 km/h' },
    paints: [{ n: 'Magnesium Silver', color: '#a8aaad', metal: 0.8 }, { n: 'Papaya Orange', color: '#e2660c' }, { n: 'Dark Blue', color: '#0c1c4a', metal: 0.4 }, { n: 'Brands Hatch Green', color: '#0b3a2c', metal: 0.35 }, { n: 'Grand Prix Red', color: '#a00f12' }, { n: 'Dandelion Yellow', color: '#e5b80a' }, { n: 'Carbon Black', color: '#0b0c0e', metal: 0.4 }],
    theme: { bg: ['#1f1b16', '#0c0a08'], accent: '#ff8a1f', floor: '#1b1917' }, box: { min: [-970, -910, 0], max: [3317, 910, 1140] }, engineBox: { min: [1840, -420, 110], max: [2540, 420, 890] }, gearBox: { min: [2500, -300, 120], max: [3260, 300, 500] },
    hinge: { p: [300, 740, 640], u: [0.8145, -0.393, 0.426], deg: 76 }, doorsShow: true,
    cabin: { eye: [1310, 0, 940], at: [640, 0, 745], fov: 72 }, valves: [2200, -300, 580], timing: [1900, -130, 470], pistons: [2200, -170, 440],
  },
  {
    id: 'rx7', brand: 'Mazda', model: 'RX-7 Spirit R', title: 'Mazda RX-7 Spirit R Type A', label: 'RX-7', years: '2002', subtitle: '1.3-litre twin-rotor · twin turbo · 280 PS', spec: rx7, plate: 'Two rotors instead of pistons, and two turbochargers that take turns',
    facts: { Engine: '2 × 654 cc rotary, twin turbo', Power: '280 PS at 6,500 rpm', Torque: '314 Nm', Gearbox: '5-speed manual', Weight: '1,270 kg', 'Built': '1,500 Spirit R' },
    paints: [{ n: 'Titanium Gray', color: '#8b8580', metal: 0.75 }, { n: 'Vintage Red', color: '#8f0d12', metal: 0.05 }, { n: 'Innocent Blue Mica', color: '#17306e', metal: 0.5 }, { n: 'Pure White', color: '#d8dad9' }, { n: 'Brilliant Black', color: '#0a0b0c' }],
    theme: { bg: ['#1e1b1b', '#0d0b0b'], accent: '#e5262e', floor: '#1b1918' }, box: { min: [-815, -900, 0], max: [3480, 900, 1240] }, engineBox: { min: [-60, -330, 130], max: [600, 330, 730] }, gearBox: { min: [430, -170, 170], max: [2640, 170, 560] },
    hinge: { p: [800, 800, 500], u: [0, -0.03, 1], deg: 58 },
    cabin: { eye: [1640, 330, 985], at: [1040, 285, 770], fov: 66 }, valves: [180, 0, 365], timing: [240, 60, 400], pistons: [205, 0, 365], spark: [[190, 0, 315], 47, 10, 1250], gearCap: 'gears', diffCap: 'final-drive',
    show: { 48: { s: { cap: 'rotor-housing-front' } }, 56: { p: [[205, 0, 365], 46, 10, 800, 26], s: { cap: 'rotor-front', slow: 120 } }, 65: { p: [[185, 0, 372], 50, 9, 760, 17], s: { cap: 'apex-seals-front', slow: 200 } }, 74: { p: [[290, 190, 380], 158, 14, 980, 26], s: { cap: 'turbo-secondary', slow: 90 } }, 121: { p: [[880, 0, 350], 14, 16, 2300, 26] }, 130: { p: [[2425, 0, 326], 30, 18, 1150, 26] } },
  },
];
export const getCar = (id) => CARS.find((c) => c.id === id) || CARS[0];

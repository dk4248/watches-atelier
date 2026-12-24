// What each machine has to say, in five steps. Cars: body, air, spark, gears, road. Watches: watch, winding,
// gears, tick, hands.
export const CAR_STORY = {
  lfa: [
    ['Ten years for one car', 'Lexus threw away the aluminium body halfway through and started again in carbon fibre, woven on its own looms. 500 were built, one a day.'],
    ['Ten throttles', 'Every cylinder has its own throttle, a hand’s width from its valves. Nothing stands between your foot and the air, so the engine answers at once.'],
    ['Idle to 9,000 in 0.6 seconds', 'The engine revs so fast that a needle could not keep up; that is why the rev counter is a screen. Titanium rods and valves make it possible.'],
    ['The gearbox sits at the back', 'A carbon shaft in a stiff tube carries the power to a six-speed gearbox between the rear wheels. It balances the car: 48 to 52.'],
    ['An even howl', 'Ten cylinders at 72° fire evenly, five times per turn. Yamaha tuned the intake like an instrument, and the note goes straight into the cabin.'],
  ],
  r8: [
    ['The engine is the centre', 'The V10 lies behind the seats, under glass. The dark blades on the flanks feed it with air.'],
    ['Air through twenty valves a side', 'Two throttles fill one big chamber, and ten pipes hand the air to the cylinders. No turbo: the engine breathes by itself.'],
    ['Pistons in pairs', 'Two pistons share each crank pin, one from each bank. That makes the firing uneven, 90° then 54°, and gives this V10 its rough, hoarse voice.'],
    ['Two clutches, seven gears', 'One clutch holds the gear you are in while the other already has the next one ready. The change is one clutch letting go as the other grips.'],
    ['Four driven wheels', 'A shaft runs forward right through the oil sump to the front axle. When the rear wheels slip, the front ones pull.'],
  ],
  dbs: [
    ['The last and strongest DBS', 'Aston Martin closed the series in 2023 with 770 PS and 499 cars. The horseshoe vent in the bonnet lets the heat of the engine out.'],
    ['Two turbos, one lung each', 'Exhaust gas spins a turbine for each bank, and a wheel on the same shaft presses fresh air into the engine, cooled by water on the way.'],
    ['Twelve sparks in two turns', 'The V12 is balanced by nature: six pistons a side cancel each other’s shaking. 900 Nm are ready from 1,800 revs.'],
    ['Eight speeds from four gear sets', 'Inside the gearbox nothing slides. Two brakes and three clutches hold different parts of four planetary sets, and each combination is a gear.'],
    ['Made to cross countries', 'The gearbox sits at the rear axle to balance the weight of the V12. The steering column is bolted solid to the body, so the driver feels more of the road.'],
  ],
  c4s: [
    ['The engine hangs out at the back', 'Behind the rear axle, where almost no one else puts it. The weight presses the driven wheels to the road, and it has been that way since 1963.'],
    ['Two small turbos', 'One turbo sits beside each row of three cylinders. Small wheels spin up quickly, so all 530 Nm are there early.'],
    ['Pistons that box', 'The six cylinders lie flat, three a side, and each pair moves out and in together like boxers’ fists. Their forces cancel, and the engine sits low.'],
    ['Eight gears, two clutches', 'One clutch looks after the odd gears, the other the even ones. The next gear is already waiting when you ask for it.'],
    ['Four driven wheels', 'A shaft runs from the gearbox to the nose. A clutch there decides, moment by moment, how much of the engine the front wheels get.'],
  ],
  f1: [
    ['Three seats, driver in the middle', 'You sit on the centre line like in a racing car, with a passenger on each side, a little behind. The whole car weighs 1,140 kg.'],
    ['Twelve throttles, no turbo', 'The scoop on the roof feeds a carbon box above the engine, and each cylinder has its own throttle below it.'],
    ['A BMW heart', 'BMW built this 6.1-litre V12 for McLaren: 627 PS from 266 kg. In 1998 it took the car to 386 km/h.'],
    ['Six gears, by hand', 'The gearbox lies across the car behind the engine to keep the tail short. Three carbon discs form the clutch, and your left foot does the rest.'],
    ['Lined with gold', 'Gold foil covers the engine bay, 16 grams of it, because nothing throws heat back better. No power steering, no brake servo: only you and the road.'],
  ],
  rx7: [
    ['The last of its kind', 'In 2002 Mazda said goodbye to the RX-7 with 1,500 Spirit R cars. Light, low, and with lamps that rise when it drives off.'],
    ['Two turbos that take turns', 'The first turbo works from low revs. The second is spun up in the background and joins in when the first one runs out of breath.'],
    ['No pistons, no valves', 'Two rounded triangles roll around inside a housing shaped like a figure eight. Each side draws in, squeezes, burns and pushes out, all at the same time.'],
    ['One turn for every three', 'The rotor turns once while the shaft turns three times. From there a five-speed gearbox and a long shaft carry the power to the rear wheels.'],
    ['Small engine, low nose', 'The engine is so short that it sits behind the front axle line. A beam ties gearbox and rear axle together, so the car answers as one piece.'],
  ],
};
export const CAR_LABELS = ['Body', 'Air', 'Spark', 'Gears', 'Road'];
export function watchStory(w, part) {
  const spring = /sbga|spring drive/i.test(`${w.id} ${w.title || ''}`), d = (p, alt, n = 2) => (p?.description ? (p.description.match(/.+?[.!?](?=\s+[A-Z]|$)/gs) || [p.description]).slice(0, n).join('').trim() : alt);
  const wind = part(['rotor', 'oscillating-weight', 'crown']), barrel = part(['mainspring', 'mainspring-barrel', 'barrel']), gears = part(['third-wheel', 'center-wheel', 'fourth-wheel']), tick = spring ? part(['glide-wheel']) : part(['balance-wheel', 'balance']), hands = part(['minute-hand', 'hour-hand']);
  const auto = /rotor|weight/.test(wind?.id || '');
  return [
    { label: 'Watch', title: w.title || w.model, text: `Everything you see here runs, and shows the real time. ${spring ? 'No battery and no tick: a spring drives it, and a magnet keeps it honest.' : 'No battery, no chip: only a spring, gears and a wheel that swings.'}`, view: 'dial' },
    { label: 'Winding', title: auto ? 'Your arm winds it' : 'You wind it', text: auto ? `A half-moon weight swings whenever you move, and its turns tighten the mainspring. ${d(barrel, '', 1)}`.trim() : `Turning the crown tightens a long ribbon of steel. ${d(barrel, '', 1)}`.trim(), part: barrel || wind },
    { label: 'Gears', title: 'Slow becomes fast', text: d(gears, 'Each wheel drives a smaller one, and every step is faster than the last.'), part: gears },
    { label: spring ? 'Glide' : 'The tick', title: spring ? 'The glide' : 'The tick', text: d(tick, 'A wheel swings back and forth and lets the gears move one tooth at a time.'), part: tick },
    { label: 'Hands', title: 'And that is the time', text: d(hands, 'The gears end at the hands.'), part: hands, front: true },
  ];
}

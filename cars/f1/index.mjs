export default {
  id: 'f1',
  sections: [
    { name: 'body', workers: 3, build: async (sc) => (await import('./body.mjs')).buildBody(sc), ao: { dist: 520, edge: 70, rays: 81, bias: 0.6, fineNormals: true, step: 0.03, thin: 0.06 } },
    { name: 'engine', workers: 12, build: async (sc) => (await import('./engine.mjs')).buildEngine(sc), ao: { dist: 130, edge: 40, rays: 81, see: { engine: [], moving: [] }, groups: { moving: { dist: 60 } } } },
    { name: 'driveline', workers: 8, build: async (sc) => (await import('./driveline.mjs')).buildDriveline(sc), ao: { dist: 150, edge: 34, rays: 64, see: { drive: [], moving: [] }, groups: { moving: { dist: 60 } } } },
    { name: 'chassis', workers: 6, build: async (sc) => (await import('./chassis.mjs')).buildChassis(sc), ao: { dist: 260, edge: 40, rays: 81 } },
    { name: 'interior', workers: 6, build: async (sc) => (await import('./interior.mjs')).buildInterior(sc), ao: { dist: 320, edge: 45, rays: 81 } },
  ],
};

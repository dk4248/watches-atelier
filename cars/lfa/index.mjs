import { buildBody } from './body.mjs';
import { buildChassis } from './chassis.mjs';
import { buildEngine } from './engine.mjs';
import { buildDriveline } from './driveline.mjs';
import { buildInterior } from './interior.mjs';
export default {
  id: 'lfa',
  sections: [
    { name: 'body', workers: 3, build: (sc) => { buildBody(sc); }, ao: { dist: 520, edge: 70, rays: 81, bias: 0.6, fineNormals: true, step: 0.03, thin: 0.06 } },
    { name: 'interior', workers: 6, build: (sc) => buildInterior(sc), ao: { dist: 320, edge: 45, rays: 81 } },
    { name: 'engine', workers: 12, build: (sc) => buildEngine(sc), ao: { dist: 130, edge: 24, rays: 81, see: { engine: [], moving: [] }, groups: { moving: { dist: 60 } } } },
    { name: 'driveline', workers: 8, build: (sc) => buildDriveline(sc), ao: { dist: 150, edge: 34, rays: 64, see: { drive: [], moving: [] }, groups: { moving: { dist: 60 } } } },
    { name: 'chassis', workers: 6, build: (sc) => buildChassis(sc), ao: { dist: 260, edge: 40, rays: 81 } },
  ],
};
